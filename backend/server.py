from fastapi import FastAPI, APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import smtplib
import time
import re
from collections import defaultdict
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr, field_validator
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# ── Rate limiter (in-memory, per IP) ─────────────────────────────────────────
RATE_LIMIT_WINDOW = 60   # seconds
RATE_LIMIT_MAX    = 5    # max requests per window per IP
_rate_store: dict = defaultdict(list)

def is_rate_limited(ip: str) -> bool:
    now = time.time()
    window_start = now - RATE_LIMIT_WINDOW
    _rate_store[ip] = [t for t in _rate_store[ip] if t > window_start]
    if len(_rate_store[ip]) >= RATE_LIMIT_MAX:
        return True
    _rate_store[ip].append(now)
    return False

# ── Security headers middleware ───────────────────────────────────────────────
class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["X-XSS-Protection"] = "1; mode=block"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
        return response

# Create the main app without a prefix
app = FastAPI(docs_url=None, redoc_url=None)  # disable docs in production

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ── Models ────────────────────────────────────────────────────────────────────
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactMessage(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(default="", max_length=20)
    message: str = Field(..., min_length=10, max_length=2000)

    @field_validator("name", "message")
    @classmethod
    def strip_and_sanitize(cls, v: str) -> str:
        # Remove HTML tags
        return re.sub(r"<[^>]*>", "", v).strip()

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        if v and not re.match(r"^[\d\s\+\-\(\)]{7,20}$", v):
            raise ValueError("Geçersiz telefon numarası")
        return v.strip() if v else ""


# ── Email helper ──────────────────────────────────────────────────────────────
def send_contact_email(msg: ContactMessage) -> bool:
    smtp_host  = os.environ.get("SMTP_HOST", "")
    smtp_port  = int(os.environ.get("SMTP_PORT", "587"))
    smtp_user  = os.environ.get("SMTP_USER", "")
    smtp_pass  = os.environ.get("SMTP_PASS", "")
    to_email   = os.environ.get("CONTACT_TO_EMAIL", smtp_user)

    if not smtp_host or not smtp_user:
        logger.warning("SMTP not configured, skipping email send")
        return False

    subject = f"Yeni İletişim Mesajı — {msg.name}"
    body = (
        f"Ad Soyad: {msg.name}\n"
        f"E-posta: {msg.email}\n"
        f"Telefon: {msg.phone or '—'}\n\n"
        f"Mesaj:\n{msg.message}\n"
    )

    mime = MIMEMultipart()
    mime["From"]    = smtp_user
    mime["To"]      = to_email
    mime["Subject"] = subject
    mime["Reply-To"] = msg.email
    mime.attach(MIMEText(body, "plain", "utf-8"))

    try:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
            server.ehlo()
            server.starttls()
            server.login(smtp_user, smtp_pass)
            server.sendmail(smtp_user, to_email, mime.as_string())
        return True
    except Exception as e:
        logger.error(f"Email send error: {e}")
        return False


# ── Routes ────────────────────────────────────────────────────────────────────
@api_router.get("/")
async def root():
    return {"message": "OK"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

@api_router.post("/contact")
async def contact(request: Request, body: ContactMessage):
    # Rate limiting per IP
    client_ip = request.headers.get("X-Forwarded-For", request.client.host).split(",")[0].strip()
    if is_rate_limited(client_ip):
        raise HTTPException(status_code=429, detail="Çok fazla istek. Lütfen biraz bekleyin.")

    # Save to DB
    doc = {
        "id": str(uuid.uuid4()),
        "name": body.name,
        "email": body.email,
        "phone": body.phone,
        "message": body.message,
        "ip": client_ip,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
    await db.contact_messages.insert_one(doc)

    # Send email (non-blocking failure)
    send_contact_email(body)

    return {"success": True, "message": "Mesajınız alındı. En kısa sürede dönüş yapacağız."}


# ── App setup ─────────────────────────────────────────────────────────────────
app.include_router(api_router)

# CORS — only allow configured origins (no wildcard in production)
_allowed_origins = [o.strip() for o in os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=_allowed_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)

app.add_middleware(SecurityHeadersMiddleware)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

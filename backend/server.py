from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
import os
import logging
import smtplib
import time
import re
from collections import defaultdict
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, field_validator
from typing import Optional


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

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

# ── App ───────────────────────────────────────────────────────────────────────
_enable_docs = os.environ.get("ENABLE_DOCS", "false").lower() == "true"
app = FastAPI(
    docs_url="/docs" if _enable_docs else None,
    redoc_url="/redoc" if _enable_docs else None,
)

api_router = APIRouter(prefix="/api")

# ── Models ────────────────────────────────────────────────────────────────────
class ContactMessage(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(default="", max_length=20)
    message: str = Field(..., min_length=10, max_length=2000)

    @field_validator("name", "message")
    @classmethod
    def strip_and_sanitize(cls, v: str) -> str:
        return re.sub(r"<[^>]*>", "", v).strip()

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        if v and not re.match(r"^[\d\s\+\-\(\)]{7,20}$", v):
            raise ValueError("Geçersiz telefon numarası")
        return v.strip() if v else ""

# ── Email helper ──────────────────────────────────────────────────────────────
def send_contact_email(msg: ContactMessage) -> bool:
    smtp_host = os.environ.get("SMTP_HOST", "")
    smtp_port = int(os.environ.get("SMTP_PORT", "587"))
    smtp_user = os.environ.get("SMTP_USER", "")
    smtp_pass = os.environ.get("SMTP_PASS", "")
    to_email  = os.environ.get("CONTACT_TO_EMAIL", smtp_user)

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
    mime["From"]     = smtp_user
    mime["To"]       = to_email
    mime["Subject"]  = subject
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

@api_router.post("/contact")
async def contact(request: Request, body: ContactMessage):
    client_ip = request.headers.get("X-Forwarded-For", request.client.host).split(",")[0].strip()
    if is_rate_limited(client_ip):
        raise HTTPException(status_code=429, detail="Çok fazla istek. Lütfen biraz bekleyin.")
    send_contact_email(body)
    return {"success": True, "message": "Mesajınız alındı. En kısa sürede dönüş yapacağız."}

# ── App setup ─────────────────────────────────────────────────────────────────
app.include_router(api_router)

_allowed_origins = [o.strip() for o in os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=_allowed_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)

app.add_middleware(SecurityHeadersMiddleware)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

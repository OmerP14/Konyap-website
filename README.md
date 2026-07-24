<div align="center">

# Konyap Mühendislik — Corporate Website & Content Admin Panel

**A production marketing site and headless CMS-style admin panel for a construction & villa-development company in Konya, Turkey.**

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres_%2B_Auth-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-legacy_service-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Netlify](https://img.shields.io/badge/Deployed_on-Netlify-00C7B7?logo=netlify&logoColor=white)](https://www.netlify.com/)
[![License](https://img.shields.io/badge/License-Portfolio%2FEducational-lightgrey)](#license)

</div>

---

## Overview

This repository powers **[konyapmuhendislik.com](https://konyapmuhendislik.com)**, the live marketing website for Konyap Mühendislik, a residential and commercial construction company based in Konya, Turkey. It is a real client project, not a template or demo: the public site showcases the company's villa and residential projects, services, and contact channels in Turkish, while a custom-built, authenticated admin panel lets the client manage projects, services, leads, and company details without touching code. The stack pairs a React 19 single-page app with Supabase (Postgres, Auth, Row-Level Security) as the backend, and is deployed on Netlify.

## Live Demo

🔗 **[konyapmuhendislik.com](https://konyapmuhendislik.com)**

## Features

### Public site
- **Home / About / Services / Projects / Project Detail / Dreams / Contact** pages, fully localized in Turkish
- **Project portfolio** with status filtering (Tamamlandı / Devam Ediyor / Planlama), a featured/showcase project, image & YouTube video galleries, floor plans, amenities, and nearby points of interest
- **"Konyap Dreams"** — a dedicated custom-project request flow for prospective clients (project type, budget range, location, description)
- **Lead capture forms** (Contact + Dreams) that write directly to Supabase and simultaneously trigger email notifications via Formspree
- **Interactive map** (Leaflet + OpenStreetMap) bounded to the Konya region, with a custom marker for the company office
- **Privacy Policy & Terms** pages

### Admin panel (`/admin`, Supabase Auth-protected)
- Dashboard with live counts for projects, messages, and leads
- Project CRUD with **drag-and-drop reordering** (dnd-kit), publish/unpublish toggle, and "featured project" pinning
- Services content editor
- Contact-message and Dreams-lead inboxes with read/archive state
- Company settings editor (contact info, social links, logo)

### Engineering details
- **SEO**: per-page `<title>`/meta/OG/Twitter tags, JSON-LD structured data (`Organization`, `LocalBusiness`, `WebPage`, `BreadcrumbList`), `sitemap.xml`, `robots.txt`, and static no-JS fallback content in `index.html`
- **Performance**: route-based code splitting, dedicated webpack vendor chunks (Framer Motion, Leaflet, Supabase, dnd-kit), IntersectionObserver-based lazy image loading with WebP sources, hero-image preloading and font `preconnect`
- **Security**: Postgres Row-Level Security policies scoping anonymous inserts, a rate-limited contact endpoint, HTTP security headers middleware, and server + client-side input sanitization (Pydantic and Zod/react-hook-form)
- **CI**: a scheduled GitHub Actions workflow pings Supabase twice a week to prevent the free-tier project from pausing

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router 7, Tailwind CSS, Framer Motion, CRACO |
| Forms & Validation | react-hook-form, Zod |
| Data & Auth | Supabase (Postgres, Auth, Row-Level Security) |
| Maps | Leaflet, React Leaflet, OpenStreetMap tiles |
| Admin UX | @dnd-kit (drag-and-drop reordering) |
| Email delivery | Formspree |
| Legacy backend | Python, FastAPI (rate-limited contact endpoint, security headers) |
| Hosting / CI | Netlify, GitHub Actions |

> The `backend/` FastAPI service implements a hardened `/api/contact` endpoint (rate limiting, security headers, SMTP email) from an earlier iteration of the project. The live site currently submits forms directly to Supabase + Formspree; the FastAPI service is kept in the repo as a reference implementation.

## Screenshots

> Screenshots are captured from the production site. See the [screenshot shot list](#-screenshot-shot-list) below for exact pages, viewport sizes, and capture notes.

![Home](screenshots/01-home.png)
![Projects](screenshots/02-projects.png)
![Project Detail](screenshots/03-project-detail.png)
![Services](screenshots/04-services.png)
![Contact](screenshots/05-contact.png)

## Installation

This is a two-part project: a React frontend and an optional legacy FastAPI backend. The frontend alone is enough to run the site locally against a Supabase project.

```bash
git clone https://github.com/OmerP14/Konyap-website.git
cd Konyap-website/frontend

# Install dependencies
yarn install

# Configure environment variables (see below)
cp .env.local.example .env.local

# Start the dev server
yarn start
```

The app runs at `http://localhost:3000`.

<details>
<summary>Optional: running the legacy FastAPI backend</summary>

```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

uvicorn server:app --reload --port 8000
```
</details>

## Environment Variables

The frontend and backend each load configuration from a local `.env` file (git-ignored). Templates are provided as `.env.example` / `.env.local.example` — copy them and fill in real values; **no secrets are committed to this repository.**

**Frontend** (`frontend/.env.local`)

| Variable | Purpose |
|---|---|
| `REACT_APP_SUPABASE_URL` | Supabase project URL |
| `REACT_APP_SUPABASE_ANON_KEY` | Supabase public/anon key (safe for client-side use under RLS) |

**Backend** (`backend/.env`, only needed if running the legacy service)

| Variable | Purpose |
|---|---|
| `CORS_ORIGINS` | Allowed frontend origins |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Outbound email credentials for the contact endpoint |
| `CONTACT_TO_EMAIL` | Destination inbox for contact form submissions |

## Project Structure

```
├── frontend/
│   ├── src/
│   │   ├── admin/        # Authenticated admin panel (pages, hooks, layout)
│   │   ├── components/   # Shared UI components (Header, Footer, map, SEO, etc.)
│   │   ├── pages/         # Public route pages
│   │   ├── hooks/         # Data-fetching hooks (projects, company settings)
│   │   ├── lib/           # Supabase client, constants, helpers
│   │   └── data/          # Static fallback project data
│   └── public/            # Static assets, images, sitemap, robots.txt
├── backend/                # Legacy FastAPI contact-form service
├── supabase/
│   ├── migrations/         # Versioned SQL schema & RLS policy migrations
│   └── seeds/              # Seed data for the projects table
└── netlify.toml             # Build & cache-header configuration
```

## Performance & SEO

- Lighthouse-oriented setup: preloaded hero images, WebP variants, lazy-loaded below-the-fold images, and per-vendor JS chunking to keep initial bundle size down
- Structured data (JSON-LD) for `LocalBusiness`/`RealEstateAgent` and per-page `WebPage`/`BreadcrumbList` schemas to support rich search results
- Static no-JS fallback content served in `index.html` for crawlers and accessibility
- Long-lived, immutable cache headers for hashed static assets, short-lived cache for HTML (configured in `netlify.toml`)

## Commercial Project

This website was designed and developed for a real client, **Konyap Mühendislik**, and is currently live and in production use at [konyapmuhendislik.com](https://konyapmuhendislik.com). It is shared here as a portfolio piece demonstrating full end-to-end delivery: frontend, database schema/security, admin tooling, SEO, and deployment.

## License

This repository is shared for **portfolio and educational purposes**. The codebase, design, and content are proprietary to Konyap Mühendislik; please do not reuse the branding, imagery, or client content without permission.
</content>

# PRD: Konyap Mühendislik - Premium Construction Website

## Original Problem Statement
Build a premium frontend website for "Konyap Mühendislik", a high-end construction company in Konya, Turkey. Apple-inspired, minimal, modern, luxury, architectural, and elegant with strong typography and cinematic dark layout. Turkish language. Frontend only.

## Pages
- Ana Sayfa (Home): `/`
- Hakkımızda (About): `/hakkimizda`
- Hizmetler (Services): `/hizmetler`
- Projeler (Projects): `/projeler`
- İletişim (Contact): `/iletisim`
- Dreams: `/dreams`

## Tech Stack
- React + Tailwind CSS + Framer Motion
- Leaflet + React-Leaflet (Interactive Map)
- React Router + AnimatePresence (Page Transitions)
- Google Fonts: Outfit, Inter, Great Vibes (signature)

## What's Been Implemented

### Core Components
- **Header:** Fixed glassmorphic, "Dreams" signature (Great Vibes + gold shimmer), mobile responsive
- **Footer:** "Konyap Mühendislik", 2-col mobile grid, quick links (incl. Dreams), services, contact
- **ScrollToTop:** Scrolls to top on route change
- **PageTransition:** Framer Motion fade in/out between pages

### Pages (All Complete)
- **Homepage:** Hero, brand positioning, trust indicators, Leaflet map, featured projects, quality materials, material standards (structural + interior)
- **Hakkımızda:** Hero, brand philosophy, core principles, quality materials, stats
- **Hizmetler:** 4 alternating full-width service sections, process timeline, CTA
- **Projeler:** Featured hero, filter tabs (mobile scrollable), staggered grid, stats bar, CTA
- **İletişim:** Contact info, form with validation
- **Dreams:** Signature hero with reveal animation, 3 dream categories, 4 quality showcase items, dream project form

## Design System
- Background: #050505 / #000000 / #111111
- Gold: #C5A059 / #D4AF37
- Text: #F5F5F7 (primary), #86868B (secondary)
- Fonts: Outfit (headings), Inter (body), Great Vibes (signature)
- Animations: goldShimmer, goldGlow, signatureReveal, page transitions
- Mobile: Responsive breakpoints at sm/md/lg, 2-col footer grid, scrollable filter tabs

## Completed Features
- All 6 pages fully responsive (mobile/tablet/desktop)
- Scroll-to-top on route change
- Page transition animations (AnimatePresence)
- Gold dust shimmer on signature elements
- Interactive Leaflet map with project markers
- Filter tabs on Projects page
- Contact form with validation
- Dream project request form

## Backlog
- P2: Prepare data structure for headless CMS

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
- React Router
- Google Fonts: Outfit, Inter, Great Vibes (signature)

## What's Been Implemented

### Header - COMPLETE
- Fixed glassmorphic on scroll, mobile responsive
- "Dreams" signature text with Great Vibes handwritten font, gold shimmer animation, subtle glow

### Homepage (Ana Sayfa) - COMPLETE
- Cinematic hero, brand positioning, trust indicators (4 stats)
- Interactive Leaflet map with 8 project markers
- Featured projects (3 cards), quality materials section
- Material quality section (split: structural + interior) with signature statement

### Hakkımızda (About) - COMPLETE
- Premium hero, brand philosophy, core principles (4 cards)
- Quality materials section, experience stats

### Hizmetler (Services) - COMPLETE (Premium Redesign)
- Cinematic hero, 4 alternating full-width service sections with images
- Process timeline (4 steps), CTA section

### Projeler (Projects) - COMPLETE (Premium Redesign)
- Featured project hero, filter tabs, staggered project grid (6 projects)
- Stats bar, CTA section

### İletişim (Contact) - COMPLETE
- Contact info, form with validation, success message

### Dreams - COMPLETE (NEW)
- Hero with "Konyap Dreams" signature reveal animation
- 3 dream category cards (Ev, Ticari, Yaşam Alanı)
- 4 material quality showcase items
- Dream project request form (name, phone, email, type, budget, location, description)
- Client-side form handling with success message

### Footer - COMPLETE
- Company name: "Konyap Mühendislik", quick links (including Dreams), services, contact

## Design System
- Background: #050505 / #000000 / #111111
- Gold accent: #C5A059 / #D4AF37
- Text primary: #F5F5F7 | Secondary: #86868B
- Fonts: Outfit (headings), Inter (body), Great Vibes (signature)
- CSS Animations: goldShimmer, goldGlow, signatureReveal, dustFloat
- Glassmorphic effects, gold gradients, hover zoom on images

## Backlog
- P2: Prepare data structure for headless CMS
- P3: Page transition animations between routes

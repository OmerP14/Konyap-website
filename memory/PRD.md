# PRD: Konyap Mühendislik - Premium Construction Website

## Original Problem Statement
Build a premium frontend website for "Konyap Mühendislik", a high-end construction company in Konya, Turkey. Apple-inspired, minimal, modern, luxury, architectural, and elegant with strong typography and cinematic dark layout. Turkish language. Frontend only.

## Pages
- Ana Sayfa (Home): `/`
- Hakkımızda (About): `/hakkimizda`
- Hizmetler (Services): `/hizmetler`
- Projeler (Projects): `/projeler`
- İletişim (Contact): `/iletisim`

## Tech Stack
- React + Tailwind CSS + Framer Motion
- Leaflet + React-Leaflet (Interactive Map)
- React Router

## What's Been Implemented

### Homepage (Ana Sayfa) - COMPLETE
- Cinematic hero with CTA buttons
- Brand positioning section
- Trust indicators (4 stats)
- Interactive Leaflet map with 8 project markers
- Featured projects (3 cards)
- Quality materials section
- Material quality section (split: structural + interior)
- Signature statement
- CTA section

### Hakkımızda (About) - COMPLETE
- Premium hero with "Mimari, Malzeme, Mühendislik"
- Brand philosophy with signature statement
- Core principles (4 cards)
- Quality materials section with image
- Experience stats

### Hizmetler (Services) - COMPLETE (Redesigned)
- Cinematic hero
- 4 alternating full-width service sections (image + text)
  - Konut Projeleri
  - Ticari Yapılar
  - Mühendislik
  - Danışmanlık & Yönetim
- Process timeline (4 steps with center line)
- CTA section

### Projeler (Projects) - COMPLETE (Redesigned)
- Featured project hero (full-bleed)
- Filter tabs (Tümü, Tamamlandı, Devam Ediyor, Planlama)
- Staggered project grid (6 projects)
- Stats bar (300+ units, 40+ projects, 95,000 m², 3 districts)
- CTA section

### İletişim (Contact) - COMPLETE
- Hero section
- Contact info (address, phone, email, hours)
- Contact form with validation
- Success message on submit

### Components
- Header: Fixed, glassmorphic on scroll, mobile responsive
- Footer: Company branding, quick links, services list, contact info
- KonyaMap: Interactive Leaflet map with real Konya coordinates
- FeaturedProjects: 3 project cards with hover effects
- QualityMaterials: Image + checklist layout
- TrustIndicators: 4 animated stats
- OptimizedImage: Lazy loading component

## Design System
- Background: #050505 / #000000 / #111111
- Gold accent: #C5A059 / #D4AF37
- Text primary: #F5F5F7
- Text secondary: #86868B
- Fonts: Outfit (headings), Inter (body)
- Glassmorphic effects, gold gradients, hover zoom on images

## Backlog
- P2: Prepare frontend data structure for headless CMS integration
- P3: Add page transition animations between routes

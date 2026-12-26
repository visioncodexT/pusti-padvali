# Pusti Padvali — Project Instructions & Master Reference

> **Website:** `pustipadavali.org`
> **Artist:** Malhar Gandharva
> **Architecture:** React + Vite (JavaScript) + Tailwind CSS + `lucide-react`

---

## 1. Client Details & Identity

- **Artist Name:** Malhar Gandharva
- **Website Name:** Pusti Padvali (`pustipadavali.org`)
- **Identity:** 8th Generation Haveli Sangeet Artist | B-Grade Artist – Akashvani (All India Radio)
- **Heritage Location:** Kankroli, Rajasthan, India
- **Current Location:** Phoenix, Arizona, USA
- **Target Audience:** Devotees, music lovers, temples, and event organizers in India & USA
- **WhatsApp Booking Number:** `+91 9925626686` (`https://wa.me/919925626686`)
- **YouTube Channel:** Malhar Gandharva – Kirtan Pust Haveli Sangeet (`https://youtube.com/@malhargandharv`)

---

## 2. Design System — "Royal Kankroli & Temple Gold"

Every component, section, and page **must** adhere strictly to this palette and typography.

### Color Palette

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Background (60%)** | `parchment` | `#FAF6EE` | Warm Parchment / Ivory — main page background |
| **Secondary Surface** | `sandalwood` | `#F2EADF` | Soft Sandalwood / Cream — cards, sections, subtle panels |
| **Primary Brand Color** | `maroon` | `#5C1B1E` | Royal Maroon / Kumkum — headers, footer, authority badges |
| **Accent / Action Color** | `saffron` | `#C46210` | Temple Saffron — primary buttons, active states, links |
| **Luxury Highlight** | `gold` | `#B8903D` | Antique Gold — badges, borders, hairline dividers, ornaments |
| **Primary Text** | `charcoal` | `#2B2118` | Deep Charcoal Brown — body copy, headings on light surfaces |
| **WhatsApp CTA Only** | `whatsapp` | `#1F7A4D` | Muted Forest Green — exclusively for WhatsApp booking CTAs |

### Typography

- **Headings (`font-serif`):** `Playfair Display`, Georgia, serif
- **Body (`font-sans`):** `Plus Jakarta Sans`, system-ui, sans-serif

---

## 3. Coding & Responsive Standards

1. **Mobile-First & Responsive:**
   - Design mobile-first (`320px+`) and scale seamlessly across tablet (`md:`) and desktop/laptop (`lg:`, `xl:`).
   - Use generous whitespace, comfortable line heights, and readable measure (`max-w-prose` / `max-w-6xl` containers).
2. **Modular Folder Structure:**
   - `src/components/` — Reusable UI primitives (buttons, cards, section headers, badges, icons).
   - `src/sections/` — Page-level sections (Hero, Lineage, Akashvani & Recognition, YouTube & Recordings, Booking/Contact, Footer).
   - `src/data/` — Centralized configuration and content (`siteConfig.js`). Never hardcode client details, phone numbers, or URLs inside components.
   - `src/assets/` — Static images, portraits, temple motifs, and local media.
3. **Aesthetic Discipline:**
   - Keep layouts spacious, dignified, and devotional.
   - **No** loud modern/neon colors, harsh drop shadows, or cluttered animations.
   - Subtle, reverent transitions only (e.g., gentle opacity/border transitions).
4. **Icons:**
   - Use `lucide-react` for clean, minimal UI icons.
5. **Accessibility & SEO:**
   - Maintain semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`), proper heading hierarchy (`h1` -> `h2` -> `h3`), and accessible contrast ratios.

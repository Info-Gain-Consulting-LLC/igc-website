# IGC Solutions

Corporate website and solution showcase platform for **Info Gain Consulting (IGC)** — a CMMI Level 3-appraised, 8(a) certified Small Business headquartered in Washington, DC with operations in Nairobi, Kenya since 2016. The site presents IGC's technology consulting and program management solutions, features client case studies, lists career opportunities, and drives lead generation through contact forms and demo requests.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (React 18, App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) 3
- **Animations:** [Framer Motion](https://www.framer.com/motion/) 11
- **Icons:** [Lucide React](https://lucide.dev/)
- **PDF:** [@react-pdf/renderer](https://react-pdf.org/) & [react-pdf](https://github.com/wojtekmaj/react-pdf)
- **Email:** [EmailJS](https://www.emailjs.com/) (serverless form submissions)
- **Analytics:** Google Analytics / Google Tag Manager
- **SEO:** next-sitemap, Open Graph metadata, JSON-LD structured data
- **Image Optimization:** Sharp via Next.js Image component
- **Font:** Montserrat (Google Fonts)

## Project Structure

```
src/app/
  assets/             # SVG icon and illustration components
  components/         # Reusable UI components (Navbar, Footer, ContactForm, etc.)
  data/               # Static JSON data (solutions, jobs, client testimonials)
  lib/                # Utility constants
  solutions/          # Solution showcase pages (each with modular sections/)
  casestudies/        # Client case study pages (IPOA, KenTrade, Mowassco)
  careers/            # Job listings and dynamic job detail pages
  aboutus/            # About Us page
  privacypolicy/      # Privacy Policy
  terms-and-conditions/ # Terms & Conditions
  page.js             # Home / landing page
  layout.js           # Root layout with global metadata
  globals.css         # Tailwind directives and global styles
  sitemap.js          # Dynamic sitemap generation
public/               # Static assets (images, dashboards, client logos)
server.js             # Custom Node.js production server
```

## Key Features

### Solution Showcase

Ten dedicated solution pages with detailed features, screenshots, FAQs, testimonials, and demo request forms:

- **CargoForward360** — Cargo and forwarding management
- **LawPro360** — Legal case management
- **Case Management Solution** — General case management
- **Bid & Contract Solution** — Bid and contract management (listed on Microsoft Marketplace)
- **Sub-Delegation & Grants Solution** — Grant and delegation tracking
- **Service Request Solution** — Service request management
- **ICT Infrastructure** — IT infrastructure consulting
- **Business Process Improvement** — BPM consulting
  - AI Risk & Readiness Assessment
  - Healthcare AI Governance Assessment
- **Data Analytics & Visualization** — BI and analytics services

### Case Studies

Three in-depth case studies showcasing real client engagements:

- **IPOA** — Independent Policing Oversight Authority (case management)
- **KenTrade** — Kenya Trade Network Agency (business process management)
- **Mowassco** — Mombasa Water Supply & Sanitation Company (BPM & ERP)

### Lead Generation

- Contact forms on every solution page (powered by EmailJS)
- Resource download forms with email capture
- "Request Demo" call-to-action sidebars
- Success notification modals after submission

### Careers

- Paginated job listings sourced from static JSON data
- Dynamic job detail pages with full descriptions

### SEO & Analytics

- Per-page metadata (title, description, Open Graph, Twitter cards)
- JSON-LD structured data for solutions
- Canonical URLs, robots.txt, and auto-generated sitemap.xml
- Google Analytics and GTM conversion tracking

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Pages auto-update as you edit files.

### Production Build

```bash
npm run build
npm run start
```

The production server runs via a custom `server.js` on port 3000 (or the `PORT` environment variable).

### Linting

```bash
npm run lint
```

## Environment Variables

| Variable   | Default                    | Description              |
| ---------- | -------------------------- | ------------------------ |
| `SITE_URL` | `https://igc.co.ke`       | Base URL for sitemap/SEO |
| `PORT`     | `3000`                    | Production server port   |
| `NODE_ENV` | `development`             | Node environment         |

## Design System

- **Primary Color:** `#394B90` (navy blue)
- **Font:** Montserrat
- **Responsive:** Mobile-first with Tailwind breakpoints (sm, md, lg, xl, 2xl)
- **Animations:** Scroll-triggered fade-ins, staggered reveals, and hover interactions via Framer Motion

## Architecture Notes

- **No backend API** — form submissions are handled client-side via EmailJS; no database required.
- **Static data** — Solutions and job listings are stored in JSON files under `src/app/data/`.
- **Modular sections** — Each solution page is composed of dedicated section components in a local `sections/` directory.
- **Dynamic routes** — Next.js `[id]` segments power solution detail and job detail pages.
- **URL redirects** — Legacy solution URLs (e.g., `/solutions/clearingandforwardingsolution`) redirect to current routes via `next.config.mjs`.

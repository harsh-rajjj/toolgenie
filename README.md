# ToolGenie

**Free, fast, and privacy-first online tools for everyone.**

A high-performance, SEO-optimized utility platform built with Next.js 16, featuring 25+ tools across finance, developer utilities, text processing, image compression, and more. All processing happens client-side - your data never leaves your device.

Live: [toolgenie.vercel.app](https://toolgenie.vercel.app)

---

## Features

- **25+ Professional Tools** across 5 categories
- **100% Client-Side** - zero data uploads, complete privacy
- **Apple Glass OS Design** - premium visionOS-inspired aesthetic
- **Sub-1s Load Times** - Next.js SSG with Turbopack
- **Command Palette** - Ctrl+K instant search across all tools
- **PWA Support** - installable as a native app
- **Full SEO** - per-page metadata, JSON-LD schemas, FAQ rich snippets, sitemap
- **Mobile-First** - responsive design optimized for all devices

## Tools

### Finance (9 tools)
Loan EMI Calculator, Compound Interest, SIP Calculator, GST Calculator, FD Calculator, Income Tax Calculator, Percentage Calculator, Invoice Generator, Salary Calculator (CTC to In-Hand)

### Developer (4 tools)
JSON Formatter, Base64 Encoder/Decoder, UUID Generator, URL Encoder/Decoder

### Text (6 tools)
Word Counter, Case Converter, Age Calculator, Lorem Ipsum Generator, BMI Calculator, Unit Converter

### Image (3 tools)
QR Code Generator, Image Compressor, Color Picker

### Security (3 tools)
Password Generator, Hash Generator (SHA-256/512)

## Tech Stack

| Layer | Technology |
|:---|:---|
| Framework | Next.js 16.2 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Custom CSS (no Tailwind) with CSS variables |
| Icons | Flaticon Uicons (CDN) |
| Animation | Canvas API (floating orbs) + CSS animations |
| Deployment | Vercel (SSG) |

## Getting Started

```bash
# Clone the repository
git clone https://github.com/yourusername/toolgenie.git
cd toolgenie

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Vercel auto-detects Next.js and deploys
4. Add environment variables in Vercel dashboard

### Post-Deployment Checklist

- [ ] Submit `sitemap.xml` to [Google Search Console](https://search.google.com/search-console)
- [ ] Request indexing for top 5 tool pages
- [ ] Apply for [Google AdSense](https://adsense.google.com) (needs 20+ pages, privacy policy, about page)
- [ ] Add AdSense publisher ID to `.env.local` after approval
- [ ] Add Google Analytics 4 measurement ID
- [ ] Monitor Core Web Vitals in Search Console

## Project Structure

```
toolgenie/
  app/
    layout.tsx          # Root layout (head, fonts, scripts)
    page.tsx            # Homepage with tool grid
    globals.css         # Design system (1700+ lines)
    sitemap.ts          # Dynamic sitemap
    about/              # About page
    privacy-policy/     # Privacy policy
    tools/
      loan-emi-calculator/
        layout.tsx      # SEO metadata + JSON-LD schemas
        page.tsx        # Tool UI + logic
      ...25 more tools
  components/
    Header.tsx          # Navigation + search trigger
    Footer.tsx          # Footer with tool links
    CommandPalette.tsx  # Ctrl+K search overlay
    RelatedTools.tsx    # Related tools section
    FloatingOrbs.tsx    # Ambient canvas animation
    AdUnit.tsx          # AdSense component
  lib/
    tools-data.ts       # Tool registry (metadata, icons, SEO)
  public/
    manifest.json       # PWA manifest
```

## SEO Architecture

Every tool page includes:
- Unique `<title>` and `<meta description>`
- `WebApplication` JSON-LD schema
- `BreadcrumbList` JSON-LD schema
- `FAQPage` JSON-LD schema (where applicable)
- Canonical URLs
- Open Graph metadata

## License

MIT

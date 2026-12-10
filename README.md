# ARK Solar and Electricals — Website

Production-ready, multi-page Next.js 14 (App Router) website for **ARK Solar and Electricals**, a solar energy and
electrical solutions provider established in 2024 by Amit Kumar Singh, with a registered office in Kolkata (West
Bengal) and branch offices in Mau (Uttar Pradesh) and Siwan (Bihar).

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**-ready structure, and **Lucide Icons**.

---

## Pages

| Route | Description |
| :--- | :--- |
| `/` | Homepage — hero, services, why choose us, brands/DISCOMs, gallery, process, net metering teaser, FAQ teaser, locations, contact |
| `/about` | Company background, owner, locations |
| `/solar-solutions` | Hub page for all solar services |
| `/solar-solutions/on-grid` | On-grid solar system detail |
| `/solar-solutions/off-grid` | Off-grid solar system detail |
| `/solar-solutions/hybrid` | Hybrid solar system detail |
| `/net-metering` | Net metering/net billing/gross metering guide, billing formula, and an educational bill estimator |
| `/projects` | Full installation photo gallery with category filters and lightbox |
| `/faqs` | Searchable, categorized FAQ accordion |
| `/contact` | Enquiry form + branch locations |
| `/privacy-policy`, `/terms-and-conditions` | Legal pages (general templates — see note below) |

## Centralized Configuration

All business facts — contact numbers, branch addresses, WhatsApp messages, services, solar brands, DISCOMs, gallery
items and FAQs — live in [`src/config/business.ts`](src/config/business.ts). Update this one file to change contact
details or content across the entire site.

## Key Features

- **WhatsApp-first lead generation**: the enquiry form (`ContactSection.tsx`) builds a structured message and opens
  WhatsApp directly — no backend/database is used, and no data is stored by the website.
- **Net Metering Estimator** (`NetMeteringCalculator.tsx`): implements the exact formula supplied for the West Bengal
  Electricity Regulatory Commission (Grid Interactive Rooftop Solar Photovoltaic System for Prosumers) Regulations,
  2025 — `Nmet = {(Eimp − Eexp) − Ebf} × T`, with carry-forward handling when `Eimp < (Eexp + Ebf)`.
- **Searchable FAQ accordion** sourced from the supplied Solar FAQ document, with CESC-specific items clearly
  labeled since several eligibility/fee rules are specific to CESC rather than universal across DISCOMs.
- **Authentic project gallery**: real rooftop solar installation photographs (not stock imagery) with category
  filters and a lightbox.
- **Branch locator** with Google Maps embeds and directions links for all three office locations.
- Organization + WebSite JSON-LD structured data, sitemap.xml and robots.txt.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm run start
```

## Updating Business Information

Edit [`src/config/business.ts`](src/config/business.ts) — phone numbers, branch addresses, services, solar brands,
DISCOMs, gallery captions and FAQs are all defined there and consumed by every page/component.

## Known Follow-Ups

- `next@14.2.x` currently has known upstream advisories fixed in `next@16.x`; upgrading is a breaking change and was
  intentionally **not** performed in this pass to avoid destabilizing the rebuild. Recommended as a follow-up task
  with its own regression pass.
- `/privacy-policy` and `/terms-and-conditions` are general templates reflecting the website's actual behavior (no
  server-side data storage, WhatsApp-based enquiries). Have them reviewed by a lawyer before relying on them for
  compliance.
- See the delivery report provided alongside this rebuild for a full list of items pending client confirmation
  (brand spelling, MNRE/DISCOM documentation, testimonials, etc.).

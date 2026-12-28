# Slate & Shore Roofing

Independent architectural roofing website concept (residential & commercial replacement, repair, inspections, and storm-damage guidance), designed and engineered by **HK Labs**.

## Stack
- Next.js 15 (App Router) + React 19 + TypeScript strict
- Light architectural editorial palette (limestone `#F5F2EC`, slate `#151E26`, mineral `#4A5D6A`, bronze `#9A7448`)
- `Cormorant Garamond`, `Plus Jakarta Sans`, and `IBM Plex Mono` via `next/font/google`
- `lucide-react` icons

## Routes
- `/` — Editorial home page (services, materials, project showcase, homeowner process, inspection CTA)
- `/services` — Roofing services & material comparison guide
- `/projects` — Filterable architectural project archive (concept study entries)
- `/process` — 5-step homeowner installation & site-protection process
- `/about` — Craft standards & pre-launch replacement checklist
- `/contact` — Structured inspection & estimate brief (local preview only)

## Scripts
```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Portfolio Integrity & Production Notes
- Slate & Shore Roofing is a **fictional concept business**. Project cards represent illustrative architectural studies, not completed client engagements.
- No real street address, license number, insurance badge, or warranty guarantee is claimed.
- The `/contact` form generates a local, copyable inspection brief preview. **No backend email/CRM provider is connected**, so nothing is transmitted.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel when connecting a custom domain so canonical URLs, `sitemap.xml`, and `robots.txt` resolve automatically.

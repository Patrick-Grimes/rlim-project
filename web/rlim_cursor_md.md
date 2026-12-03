# CURSOR_SPEC.md — Red Line Impact Model (RLIM) Public Awareness & Policy Brief

## 1. Project Purpose & Framing
Build a clean, modular, editorial policy-research web application titled **Red Line Impact Model (RLIM): Corridor Exposure & Land Policy Along Charlotte's Proposed Commuter Rail**.

- **Core Thesis:** Rather than running speculative local price regressions on a corridor not yet built (~2032 target opening), this site pairs **peer-reviewed econometric evidence from Charlotte's LYNX Blue Line** (Billings, 2011; Yan, Delmelle, & Duncan, 2012; Delmelle & Duncan, 2012) with **empirical spatial exposure metrics** across the 11 planned CATS Red Line stations (Uptown Charlotte to Mount Mourne).
- **Aesthetic:** Editorial civic-research publication (inspired by the Urban Institute, Brookings Metro, and UNC Charlotte Urban Institute). Clean light mode (`#FAFAFA` background, `#FFFFFF` cards, `#1E293B` slate text, `#B91C1C` crimson accents for the CATS Red Line, `#1D4ED8` cobalt accents for the LYNX Blue Line benchmark).
- **Deployment Target:** Next.js (App Router) + TypeScript + Tailwind CSS (`@tailwindcss/typography`), configured for seamless deployment on **Vercel** using static JSON/GeoJSON files in `public/data/` and drop-in Markdown/JSON files in `content/`.

---

## 2. Modular Drop-In Directory Structure
Keep UI components strictly decoupled from prose and data so content can be edited without touching React components:

```text
web/
├── content/                        # DROP-IN CONTENT SLOTS (User edits these directly)
│   ├── literature.json             # Structured peer-reviewed Blue Line study cards
│   ├── policy-brief.md             # Long-form policy brief rendered on /policy
│   └── credits.md                  # Academic bibliography, data notes & acknowledgements rendered on /references
├── public/
│   └── data/                       # PYTHON EXPORTS FROM DUCKDB (Do not hardcode numbers in TSX)
│       ├── red_line_summary.json
│       ├── red_line_walkshed_zoning.json
│       ├── red_line_stations.json
│       ├── corridor_transfers.json
│       └── stations.geojson
└── src/
    ├── app/
    │   ├── layout.tsx              # Shared header, 5-tab navigation bar, and clean footer
    │   ├── page.tsx                # Tab 1: Overview & "Why Now" Awareness Framing
    │   ├── evidence/page.tsx       # Tab 2: Peer-Reviewed Charlotte Blue Line Evidence
    │   ├── explorer/page.tsx       # Tab 3: Interactive Red Line Map & Silver-Layer Charts
    │   ├── policy/page.tsx         # Tab 4: Policy Brief (renders content/policy-brief.md)
    │   └── references/page.tsx     # Tab 5: References & Credits (renders content/credits.md)
    ├── components/
    │   ├── Navbar.tsx              # Sticky top tab navigation with active route indicator
    │   ├── CorridorMap.tsx         # Client-only Leaflet map (SSR disabled via next/dynamic)
    │   ├── RedLineCharts.tsx       # Recharts interactive visualizations
    │   └── MarkdownArticle.tsx     # Server component rendering .md files with typography styling
    └── lib/
        └── data.ts                 # Typed server-side loaders for public/data/*.json and content/*
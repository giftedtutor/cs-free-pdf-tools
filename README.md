# CS PDF Editor Web App

Browser-based PDF workspace — 21 tools, modern desktop layout, and mobile tab bar on small screens.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **21 PDF tools** — merge, split, compress, convert, edit, protect, scan, and more
- **Desktop layout** — dark header, tool hero pages, promo banner, footer
- **Mobile layout** — bottom tab bar (Home, Files, Scan, Tools, Profile)
- **Local storage** — PDFs in **IndexedDB**, metadata in **localStorage** (favorites, recent, history)
- **Delete All Data** — clear everything from Profile page
- **Lucide icons** — no image assets required

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home — recent files, favorites, promo banner |
| `/tools` | All 21 tools grid |
| `/tools/merge` | Merge PDF (and every tool at `/tools/{slug}`) |
| `/files` | Saved files browser |
| `/scanner` | Scan / upload images → PDF |
| `/viewer/[id]` | PDF viewer |
| `/about` | Settings, stats, delete all data |
| `/privacy` | Privacy policy |
| `/terms` | Terms & conditions |

## Tech stack

- Next.js 15 (App Router)
- Tailwind CSS 4
- Lucide React icons
- `@cantoo/pdf-lib` — PDF engine
- `idb-keyval` — IndexedDB blob storage
- `pdfjs-dist` — PDF to JPG export

## Configuration

Edit `src/lib/site.ts` for support email and marketing copy.

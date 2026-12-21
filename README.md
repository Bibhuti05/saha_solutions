# SAHA SOLUTIONS

Landing page for **SAHA SOLUTIONS** — a software & AI agency building APIs, AI workflows, and AI agents for small and local businesses.

## Features

- Next.js 16 (App Router) + React 19 + Tailwind CSS v4
- Scroll-scrubbed, 60 fps background video (`components/background/ScrollVideoBackdrop.tsx`) that plays forward on scroll down and reverses on scroll up
- Green brand palette with the Sansation typeface
- Sections: hero, trust strip, services, use cases, process, differentiators, proof, stack marquee, FAQ, final CTA
- Accessible, responsive layout with reduced-motion support

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Before Launch

- Replace the placeholder `bookingUrl` and `email` in `lib/site.ts`
- Replace the sample proof metrics and testimonial in `lib/content.ts` with real results

## Project Structure

- `app/` — layout, page, global styles, favicon
- `components/background/` — scroll-scrubbed video backdrop
- `components/landing/` — landing page sections
- `components/site/` — header, footer, booking button
- `components/ui/` — shared layout primitives
- `lib/` — site config, content, and section data
- `public/media/` — background video and poster frame

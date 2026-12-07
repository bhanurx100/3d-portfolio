# Bhanuprasad L — The Passage

Portfolio of Bhanuprasad L, product engineer. One continuous, scroll-driven 3D experience built around the flagship product **StayEase** (private build, launching soon) and the services offered to clients.

## Stack

Next.js (App Router, static prerender) · React 19 · React Three Fiber + drei · GSAP ScrollTrigger · Lenis · Framer Motion · Tailwind CSS · Vercel

## Development

```bash
npm --prefix frontend install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Configuration

`frontend/src/data/siteConfig.js` — contact links, optional Formspree / Web3Forms endpoint for the enquiry form, optional GA4 ID.

## Deploying on Vercel

The project root on Vercel must be `frontend` with the **Next.js** framework preset.

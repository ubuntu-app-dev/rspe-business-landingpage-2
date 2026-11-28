# RSPE — IT Solutions Landing Page (Next.js)

A real Next.js (App Router, TypeScript) landing page for **RSPE**, an IT
solutions company offering software solutions, IT consultation, and network
and hardware setup. Goal: build trust with business owners and get them to
request a free consultation or a quote.

This is a full codebase, not a single HTML file. It was built with:

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config in `src/app/globals.css`)
- **shadcn/ui** (`components.json`, Button, Card, Accordion, Input,
  Textarea, Select, Label — see `src/components/ui/`) with **lucide-react**
  icons
- **Spline 3D** (`@splinetool/react-spline`) for the hero and About visuals
- **React Drops** (reactdrops.dev) — see below

## Design

Dark premium design: near-black navy background (`#05070d`), electric blue
and cyan accents, no liquid blob (removed deliberately). Animated
curvy-lines background (flowing SVG curves + a layered sine-wave canvas in
the hero, in cyan / sky / electric blue). Robot-like fonts: **Orbitron**
(logo and headings), **Rajdhani** (body), **Share Tech Mono**
(labels/kickers), loaded via `next/font/google` in `src/app/layout.tsx`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # eslint
```

Requires Node.js 20+ (developed on Node 24).

## Project structure

```
src/app/
  layout.tsx        # fonts (Orbitron / Rajdhani / Share Tech Mono), SEO metadata
  page.tsx          # page composition + shared "selected service" state
  globals.css       # Tailwind v4 theme, dark palette, curvy-line keyframes
src/components/
  site-header.tsx   # sticky nav + mobile menu
  hero.tsx          # hero + React Drops + Spline
  services.tsx      # 4 service cards; buttons pre-fill the contact form
  why-rspe.tsx      # Why Choose RSPE (4 points)
  process.tsx       # Consult → Plan → Implement → Support
  about.tsx         # About + mission + Spline visual
  faq.tsx           # shadcn Accordion, 5 questions
  cta-banner.tsx    # bold CTA banner
  contact-form.tsx  # validated form + placeholder contact details
  site-footer.tsx   # footer
  curvy-lines.tsx   # RSPE's own animated SVG curvy lines
  sine-wave-canvas.tsx
  spline-scene.tsx  # Spline wrapper (client-only, graceful fallback)
  section-heading.tsx
  topographic-flow.* / refracted-text.*   # React Drops (installed, see below)
  ui/               # shadcn/ui components
src/lib/
  spline.ts         # Spline scene URL — swap it here
  utils.ts          # shadcn `cn` helper
```

## React Drops components used

Installed with the shadcn CLI (real installs, verified in
`src/components/`):

```bash
npx shadcn@latest add https://reactdrops.dev/r/topographic-flow.json
npx shadcn@latest add https://reactdrops.dev/r/refracted-text.json
```

| Component | Where it is used |
| --- | --- |
| **Topographic Flow** (`TopographicFlow`, preset `survey` / `ocean`, cyan line colour) | Full-bleed evolving contour-line background in the hero and the CTA banner — the curvy-lines background |
| **Refracted Text** (`RefractedText`) | Glass display word “RSPE” at the top of the hero (decorative; the semantic `<h1>` headline is plain text for accessibility/SEO) |

Both components live in `src/components/` with their supporting files
(`topographic-*.ts`, `refracted-*.ts`, and their `.css` files), as
installed by the registry. No React Drops component was substituted.

Note: `npm run lint` reports 0 errors and 3 warnings, all inside those
installed React Drops files (`refracted-text.tsx`,
`topographic-flow.tsx`, `topographic-renderer.ts`). One upstream pattern
in `refracted-text.tsx` (writing an options ref during render) needed a
scoped `eslint-disable react-hooks/refs` comment at the top of that file;
its behaviour was left untouched.

## Spline 3D — swap the scene

The scene URL is a single constant in **`src/lib/spline.ts`**:

```ts
export const SPLINE_SCENE_URL =
  "https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode";
```

That is the **Spline docs example scene — a placeholder**. To use RSPE's
own scene, publish one in Spline, copy its URL (ending in
`/scene.splinecode`), and replace the constant. The hero and About sections
both read it. If the Spline CDN or scene fails to load, a fallback panel is
shown instead of a blank area (plus a 15-second timeout fallback).

## Contact form — how it works

The form validates name, email, phone (optional), service, and message
client-side. **It does not send anything to a server.** On submit it
prepares an email (`mailto:`) and a copyable request text, and says so on
the page. To make it send for real, wire the submit handler in
`src/components/contact-form.tsx` to your backend / form service.

## Placeholders — replace before launch

- Contact email: `hello@rspe.example` (`PLACEHOLDER_EMAIL` in
  `src/components/contact-form.tsx`)
- Phone: `+00 000 000 0000`, address: `123 Placeholder Street, City,
  Country`, hours: `Mon–Fri, 9:00–17:00` (same file)
- Social links in `src/components/site-footer.tsx` point to `#`
- Spline scene: docs example scene (see above)
- No testimonials, client logos, statistics, or certifications are
  included anywhere — none were invented.

## Accessibility

Semantic HTML (`header` / `main` / `section` / `footer`, labelled
navigation, `aria-invalid` + `role="alert"` on form errors), keyboard
navigation (focus-visible styles, mobile menu with `aria-expanded`),
good contrast on the dark palette, and `prefers-reduced-motion` support
(curvy lines, canvas waves, and Spline parallax all calm down).

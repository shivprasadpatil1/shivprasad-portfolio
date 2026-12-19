# Shivprasad Patil — MERN Stack Developer Portfolio

A premium, fully responsive developer portfolio built with **React + Vite + TypeScript + Tailwind CSS v4**.
It positions Shivprasad as a MERN Stack / Full Stack Developer for both job opportunities and freelance clients.

This is a clean rebuild. No files or assets were copied from the old portfolio repository — the project
previews are original CSS/SVG illustrations, and all content uses verified facts only.

## Run locally

```bash
npm install
npm run dev
```

## Build & preview

```bash
npm run build     # type-check (tsc -b) + production build into dist/
npm run typecheck # TypeScript check only
npm run preview   # preview the production build locally
npm run lint      # ESLint check
```

## Deploy

**Netlify** (same place the old portfolio lives):
- Build command: `npm run build`
- Publish directory: `dist`
- Or drag the `dist/` folder into Netlify's manual deploy.

**Vercel:**
- Framework preset: Vite
- Build command: `npm run build`, output directory: `dist`

To publish this into the existing GitHub `Portfolio-` repo, replace the repo contents with this
project's files (keep your own `.git` folder), then commit and push yourself.

After deploying to a new domain, update the canonical / Open Graph URL in `index.html`
(it currently points to the existing Netlify URL).

## Editing content

All text, links, skills and projects live in one file:

```
src/data/portfolio.ts
```

Edit there — components render from that data. Only add claims that are true.

## Replacing the resume

The Download Resume buttons serve:

```
public/Shivprasad-Patil-MERN-Resume.pdf
```

Replace that file with a newer PDF using the **same filename**, or update `profile.resume`
in `src/data/portfolio.ts` if you rename it.

## Contact form — important

Messages are sent directly to `shivprasadpatil398@gmail.com` through **FormSubmit**
(https://formsubmit.co) — no backend or account needed. The form POSTs to
`https://formsubmit.co/ajax/shivprasadpatil398@gmail.com` from
`src/components/Contact.tsx`, with validation, a honeypot field, and honest
success / error states.

**One-time activation (important):** the first submission sends an
"Activate Form" email to the inbox. Click that link once (check Spam/Promotions
if it does not arrive), then submit the form again — after that, every message
lands in the inbox. Until activation, the page shows an activation notice
instead of pretending the message was sent.

After activation FormSubmit emails a random-string alias for the endpoint.
Replace the email address in the endpoint URL in `Contact.tsx` with that alias
so the raw address is not visible in the page source.

## Design & animation choices

- Warm paper + ink + one burnt-orange accent. No purple/blue gradients, glassmorphism or blobs.
- Typography: Fraunces (display serif), Inter (body), JetBrains Mono (labels).
- Cinematic intro (name → role → reveal) plays **once per session**, about 2 seconds,
  with a Skip button. It is skipped for `prefers-reduced-motion`, and page content renders
  underneath so the site is never blocked.
- Animations are pure CSS + IntersectionObserver — no Framer Motion dependency, keeping
  the bundle small and mobile performance high.
- Mobile-first responsive layout with `clamp()` type, 44px+ touch targets, safe-area padding,
  an accessible full-screen mobile menu (Escape to close, scroll lock), visible focus states
  and a skip link.

## Project structure

```
src/
  data/portfolio.ts        <- all content + types (edit here)
  components/
    Intro.tsx              <- cinematic entrance animation
    Navbar.tsx             <- sticky nav, active section, mobile menu
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx           <- StayNest, QuickCompare, AccuKnox + CodeWonders
    ProjectPreview.tsx     <- original illustrated UI previews
    Experience.tsx
    Services.tsx           <- What I Do
    WhyWorkWithMe.tsx
    Contact.tsx
    Footer.tsx
    Reveal.tsx             <- scroll-reveal wrapper + section heading
    icons.tsx              <- inline SVG icons
  App.tsx                  <- composition only
  main.tsx
  index.css                <- Tailwind v4 theme + design tokens + animations
public/
  Shivprasad-Patil-MERN-Resume.pdf
  favicon.svg
  robots.txt
```

## Notes

- Company name **Ishwarya BI Technologies Pvt. Ltd** is used throughout, as confirmed.
- Project previews are labelled illustrations, not screenshots. Replace them with real
  screenshots later if you prefer — keep the same aspect and add descriptive `alt` text.
- QuickCompare preview prices are illustrative samples, labelled as such on the card.

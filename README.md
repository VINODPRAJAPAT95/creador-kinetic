# VERTIKA — Elevator & Lift Engineering Website

A premium, cinematic marketing website for a lift & elevator installation
company, built with React (Vite), Tailwind CSS, Framer Motion, React Router,
Lucide icons, Lenis smooth scroll, React CountUp and React Intersection
Observer.

Design language: luxury white/silver/dark palette, sharp square-cornered
panels with hairline borders (no rounded corners, by request), glassmorphism,
and a recurring "digital floor indicator" motif used in the preloader and the
footer's back-to-top control.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

Requires Node.js 18+.

## Project structure

```
src/
  components/
    layout/     Header, Footer, page Layout wrapper, scroll-to-top
    ui/         Buttons, headings, floor indicator, page hero — shared primitives
    sections/   Preloader, Hero, Services, About, Elevator Types, Presence,
                Projects, Why Choose Us, Testimonials, Contact, CTA
  pages/        Home, About, Services, Our Work, Contact, Blog, 404
  hooks/        useLenis (smooth scroll)
  data/         content.js — all copy, stats and image URLs in one place
```

## Customizing content

Almost everything text-based — company name, nav links, stats, services,
project list, testimonials, contact details — lives in `src/data/content.js`.
Edit that file first; most pages will update automatically.

## Replacing placeholder imagery

All images currently point to `picsum.photos` placeholder URLs so the site
renders immediately. For a real launch, replace these with:

- Actual project photography / architecture renders for the hero, services,
  about, elevator-types and projects sections (`src/data/content.js`).
- A short looped video (or a small set of them) for the hero background —
  the `Hero.jsx` component currently cross-fades still images; swapping in
  `<video>` elements is a drop-in change if you'd rather have motion there.
- Real team photos in `src/pages/AboutPage.jsx`.
- Your own Google Maps embed link in `CONTACT_INFO.mapEmbed`.

## Notes

- The "India presence map" is an intentionally abstract, stylized outline
  rather than a literal geographic trace — in keeping with the minimal,
  architectural visual direction.
- The contact form is front-end only; wire the `handleSubmit` function in
  `src/components/sections/Contact.jsx` to your email/CRM endpoint of choice.
- `lucide-react` is pinned to `0.383.0` because newer major versions dropped
  brand/social icons (Instagram, LinkedIn, Facebook) used in the footer.

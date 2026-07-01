# ACHS MCJROTC Website

Official Version 1 website for the Abraham Clark High School Marine Corps JROTC program in Roselle, New Jersey. Built with React + Vite.

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser. Production build:

```bash
npm run build
npm run preview
```

## Tech Stack

- **React 19** with functional components and hooks
- **Vite** for tooling and dev server
- **React Router 7** for client-side routing (all pages are lazy-loaded)
- **lucide-react** for icons

## Project Structure

```
src/
  assets/            Static assets (images go here as they become available)
  components/
    layout/          Navbar, Footer, Layout, PageBanner, ScrollToTop
    ui/              Reusable UI building blocks (cards, Hero, CTASection, etc.)
  data/              Placeholder content (announcements, events, staff, etc.)
  hooks/             Shared hooks (scroll reveal, document title)
  pages/             One folder per route, each with its own .jsx + .css
  styles/            Design tokens (variables.css) and global base styles
  utils/             Small helpers (date formatting, icon lookup map)
```

## Content Notes

This is a Version 1 build. All content — announcements, events, staff bios, photos,
and the S-5 Control Center staff dashboard — uses **placeholder data** located in
`src/data/`. Swap in real content by editing those files; no component code needs
to change. The staff dashboard at `/staff` is a front-end mockup only — there is no
authentication or backend wired up yet.
# achs-mcjrotc-website

# Sandip Maity — Personal Portfolio

> Personal portfolio of Sandip Maity, full-stack software engineer.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-black?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-black?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-black?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

---

## 1. Overview

The site presents three products (My-ERP, SyncSpace and PeopleOS), client work, AI engineering work and a career timeline.

- All content lives in [`src/lib/data.ts`](src/lib/data.ts), so text changes do not touch components.
- Project screenshots are in `public/projects/` and come from the running apps.
- The build is a static export with light and dark themes, an interactive terminal and a resume download.

---

## 2. Quick Start

### Prerequisites
- Node.js 18+ or 20+ (tested on Node.js 26)
- npm or pnpm

### Development Server

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the live site.

### Production Static Export

```bash
npm run build
```

The optimized static build is emitted into `out/`, ready to deploy to GitHub Pages, Vercel, Netlify, Cloudflare Pages, or Render.

---

## 3. Directory Layout

```
sandip-portfolio/
├── public/
│   ├── sandip.jpg            # High-resolution professional portrait
│   └── Sandip_Resume.pdf     # Downloadable PDF resume
├── src/
│   ├── app/
│   │   ├── globals.css       # Design tokens, themes, glow effects
│   │   ├── layout.tsx        # SEO metadata, OpenGraph, local font loaders
│   │   └── page.tsx          # Page entry point
│   ├── components/
│   │   ├── Navigation.tsx    # Floating pill header with active section tracking
│   │   ├── hero/
│   │   │   └── Hero.tsx      # Split hero, availability badge, live timezones
│   │   ├── sections/
│   │   │   ├── About.tsx     # Architectural philosophy & 4 core pillars
│   │   │   ├── FeaturedProjects.tsx # Project case studies with screenshots
│   │   │   ├── SkillsMatrix.tsx     # Periodic table & element inspector
│   │   │   ├── ExperienceTimeline.tsx # Chronological drawing spine
│   │   │   └── ContactSection.tsx   # Direct channels, timezones & mail composer
│   │   ├── terminal/
│   │   │   └── InteractiveTerminal.tsx # Interactive developer shell
│   │   ├── Footer.tsx        # Minimalist technical footer
│   │   └── App.tsx           # Main application wrapper
│   ├── fonts/                # Local zero-latency web fonts
│   └── lib/
│       ├── data.ts           # Central typed profile & portfolio dataset
│       └── scroll.tsx        # Smooth scrolling provider (Lenis)
├── next.config.mjs           # Next.js static export configuration
├── postcss.config.mjs        # PostCSS with Tailwind v4
└── tsconfig.json             # TypeScript compiler settings
```

---

## 4. Author

- **Sandip Maity**
- **Email**: [sandipmaity21052003@gmail.com](mailto:sandipmaity21052003@gmail.com)
- **Phone**: +91 7908729570
- **GitHub**: [@San-Dip-Maity](https://github.com/San-Dip-Maity)


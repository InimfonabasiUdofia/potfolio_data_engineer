# Inimfonabasi Samuel Udofia — Data Engineer Portfolio

A personal portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Showcases data engineering projects, experience, skills, and education for Inimfonabasi Samuel Udofia.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build tool**: Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Custom inline SVGs
- **Fonts**: Inter, Instrument Serif, JetBrains Mono (via Google Fonts)

## Project Structure

```
potfolio/
├── index.html
├── vite.config.ts
├── tailwind config (via @tailwindcss/vite plugin)
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── Monochrome Confident Portrait Cutout.png
├── src/
│   ├── App.tsx                  # Root component — composes all sections
│   ├── index.css                # Theme colors, base styles, animations
│   ├── main.tsx                 # React entry point
│   ├── data.ts                  # All portfolio content (skills, projects, experience, etc.)
│   ├── components/
│   │   ├── Background.tsx       # Not currently used (page background wrapper)
│   │   ├── BackToTop.tsx        # Floating back-to-top button
│   │   ├── Contact.tsx          # Contact section (CV, LinkedIn, GitHub, email, portrait)
│   │   ├── CountUp.tsx          # Animated number counter for hero stats
│   │   ├── DynamicBackground.tsx# Animated particle canvas background
│   │   ├── Education.tsx        # Education section
│   │   ├── Experience.tsx       # Career timeline
│   │   ├── Footer.tsx           # Site footer with links
│   │   ├── Hero.tsx             # Hero section with headline and terminal card
│   │   ├── Icons.tsx            # All SVG icons (Check, Arrow, Download, LinkedIn, GitHub, etc.)
│   │   ├── Nav.tsx              # Sticky navigation bar
│   │   ├── Projects.tsx         # Projects grid with cover illustrations
│   │   ├── Reveal.tsx           # Scroll-reveal animation component
│   │   ├── ScrollProgress.tsx   # Top scroll-progress bar
│   │   ├── SectionHeading.tsx   # Reusable eyebrow/title/description block
│   │   ├── Skills.tsx           # Skills category cards
│   │   ├── Services.tsx         # Services offerings
│   │   └── TechMarquee.tsx      # Infinite scrolling tech stack marquee
│   └── assets/
│       └── hero.png
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Then open `http://localhost:5173` (or the port shown in your terminal).

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Customizing

### Content

Edit `src/data.ts` to update:

- **stack** — tech items in the scrolling marquee
- **services** — service offerings
- **skills** — skill categories and tools
- **projects** — project case studies (add GitHub links)
- **experience** — work history
- **siteLinks** — CV, LinkedIn, GitHub, and email URLs
- **education** — degrees and certifications
- **profile** — name, role, email, summary

### Profile image

Replace `public/Monochrome Confident Portrait Cutout.png` with your own photo, then update the `src` in `src/components/Contact.tsx`.

### CV

Add your CV as `public/cv.pdf` and update the `download` filename in `src/components/Contact.tsx` and `siteLinks.cv` in `src/data.ts`.

## Sections

1. **Nav** — Sticky navigation with logo, section links, LinkedIn, CTA, and mobile menu
2. **Hero** — Headline, intro, animated stats, CV/CTA buttons, terminal card
3. **TechMarquee** — Infinite scrolling tech stack
4. **About** — Profile photo, bio, key stats, current role
5. **Services** — Pipeline engineering, data modeling, orchestration & DevOps
6. **Skills** — Tool categories with spotlight hover effect
7. **Projects** — Project cards with cover art and metrics
8. **Experience** — Career timeline
9. **Education** — Degrees and certificates
10. **Contact** — Dark section with particle background, CV download, social links, email button, portrait
11. **Footer** — Copyright and social links
12. **BackToTop** — Floating back-to-top button

## Design Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Cream | `#f3efe8` | Page background, card backgrounds |
| Paper | `#fbf8f2` | Light surface cards |
| Ink | `#1b1c14` | Primary text, dark buttons |
| Sage Deep | `#55604d` | Contact section background, accents |
| Sage | `#7c8471` | Secondary accents, particle color |
| Sage Light | `#b8bfae` | Muted text, secondary elements |

## License

MIT

# Shashank Kalwa — Personal Portfolio

Interactive personal portfolio website for **Shashank Laxman Kalwa** (Full-Stack & AI Systems Engineer), built with **React 18**, **Vite 6**, and **Tailwind CSS 3**.

- **Live Site**: [shashank-kalwa-dev.vercel.app](https://shashank-kalwa-dev.vercel.app/)
- **Repository**: [github.com/ShashankKalwa/Portfolio](https://github.com/ShashankKalwa/Portfolio)

## Tech Stack

- **Framework**: React 18 + Vite 6 (JavaScript / JSX)
- **Styling**: Tailwind CSS 3 (`tailwind.config.js`, custom 3D text extrusion, marquee utilities, `:focus-visible` outlines, and `prefers-reduced-motion` rules in `src/index.css`)
- **UI & Motion Components**: React Bits JS-TW (`src/components/reactbits/` — `SpotlightCard`, `DecryptedText`, `ScrollReveal`, `LogoLoop`, `ClickSpark`), backed by `gsap` (`ScrollTrigger`) and `motion`
- **Icons & Typography**: `lucide-react` + Google Fonts (`Syne`, `Space Grotesk`, `JetBrains Mono`, `Inter`)
- **Assets**: Transparent WebP cutouts (`public/*.webp`) and downloadable résumé (`public/resume.pdf`)

## Key Sections & Features

- **Session Preloader** (`src/components/Preloader.jsx`): ~1s animated 0–100% loader shown once per browser session (`sessionStorage`) and skipped automatically when `prefers-reduced-motion: reduce` is active.
- **Global Interactions & Accessibility** (`src/App.jsx`, `src/components/CustomCursor.jsx`, `src/components/BackToTop.jsx`, `src/hooks/usePrefersReducedMotion.js`):
  - Subtle `ClickSpark` feedback (`disabled` under reduced motion), custom `mix-blend-difference` dot cursor on fine pointers, floating `BackToTop` button after scrolling `>400px`, skip-to-main-content link, high-contrast `:focus-visible` focus rings, and `prefers-reduced-motion` compliance.
- **Floating Navbar & Mobile Drawer** (`src/components/Navbar.jsx`): Responsive pill navigation bar with an accessible mobile drawer and direct **RÉSUMÉ** (`/resume.pdf`) download links.
- **3D Parallax Hero & Tech Strip** (`src/components/HeroReference.jsx`, `src/components/TechLogoStrip.jsx`): Centered WebP portrait cutout (`/hero-portrait.webp`), 3D `SHASHANK KALWA` marquee, oversized layered background typography parallax, résumé download & social CTAs, followed by a `LogoLoop` strip displaying core stack technologies.
- **About Me** (`src/components/AboutZeroGravity.jsx`): Monochrome sticker portrait (`/about-portrait-sticker.webp`) with a radial cursor/touch color-reveal spotlight, paired with engineering background and education details.
- **Design Philosophy** (`src/components/KineticManifesto.jsx`): `DecryptedText` eyebrow with GSAP `ScrollReveal` statement banner and core stack overview.
- **Flagship Work** (`src/components/CurvedRibbonCarousel.jsx`): Interactive case-study switcher (`01. VeritasAI` / `02. TradeX`) with Problem / Approach / Result breakdown, tech stack tags, repo/demo links, and 4 accent-tuned `SpotlightCard` telemetry tiles per project.
- **Tech Matrix** (`src/components/ArchitectureStack.jsx`): Filterable 5-category skills matrix (`Languages & Core CS`, `AI, LLMs & RAG Pipelines`, `Databases, Realtime & Caching`, `Frontend & Web Development`, `DevOps, CI/CD & Hosting`) built with accent-matched `SpotlightCard`s.
- **Academic & Engineering Profile** (`src/components/StatCounters.jsx`): Résumé-backed credential highlights (`B.Tech CSE`, `Java + Python`, `CI/CD + AI`, `4 Languages`) in accent-tuned `SpotlightCard`s.
- **Services & Capabilities** (`src/components/ServicesAccordion.jsx`): Accessible expandable accordion outlining full-stack, RAG, real-time, and CI/CD offerings.
- **Contact & Footer** (`src/components/Footer.jsx`): Direct email copy control, phone, GitHub/LinkedIn links, education summary, and back-to-top button.

## Project Structure

```text
my-portfolio/
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── vite.config.js
├── public/
│   ├── hero-portrait.webp
│   ├── about-portrait-sticker.webp
│   ├── about-portrait.webp
│   ├── resume.pdf
│   └── favicon.ico
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── hooks/
    │   └── usePrefersReducedMotion.js
    └── components/
        ├── Preloader.jsx
        ├── CustomCursor.jsx
        ├── Navbar.jsx
        ├── HeroReference.jsx
        ├── TechLogoStrip.jsx
        ├── AboutZeroGravity.jsx
        ├── KineticManifesto.jsx
        ├── CurvedRibbonCarousel.jsx
        ├── ArchitectureStack.jsx
        ├── StatCounters.jsx
        ├── ServicesAccordion.jsx
        ├── Footer.jsx
        ├── BackToTop.jsx
        └── reactbits/
            ├── ClickSpark.jsx
            ├── DecryptedText.jsx
            ├── LogoLoop.jsx
            ├── ScrollReveal.jsx
            └── SpotlightCard.jsx
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server** (runs on port `3000` per `vite.config.js`):
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview the production build**:
   ```bash
   npm run preview
   ```

## Adding More Projects

To add a project to **Flagship Work**, append a new object with `id`, `title`, `subtitle`, `badge`, `timeline`, `accent`, `surfaceGradient`, `repoUrl`, `demoUrl`, `problem`, `approach`, `result`, `tags`, and `metrics` to the `PROJECTS` array inside [src/components/CurvedRibbonCarousel.jsx](src/components/CurvedRibbonCarousel.jsx).

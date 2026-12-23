# Shashank Kalwa — Personal Portfolio

Interactive personal portfolio website for **Shashank Laxman Kalwa** (Full-Stack & AI Systems Engineer), built with **React 18**, **Vite**, and **Tailwind CSS**.

## Tech Stack

- **Framework**: React 18 + Vite 6
- **Styling**: Tailwind CSS 3 (`tailwind.config.js`, custom 3D extrusion & marquee utilities in `src/index.css`)
- **Icons**: `lucide-react`
- **Typography**: Google Fonts (`Syne`, `Space Grotesk`, `JetBrains Mono`, `Inter`)

## Key Sections & Features

- **Preloader** (`src/components/Preloader.jsx`): Animated 0–100% progress counter and smooth transition into the Hero section, with scroll-to-top reset on load/refresh.
- **Custom Cursor & Floating Navbar** (`src/components/CustomCursor.jsx`, `src/components/Navbar.jsx`): Minimal dot cursor (`mix-blend-difference`) on pointer devices and a responsive floating pill navigation bar with mobile drawer.
- **3D Parallax Hero** (`src/components/HeroReference.jsx`): Centered portrait cutout anchored to the baseline, continuous 3D name marquee (`SHASHANK KALWA`), and oversized layered background typography with multi-plane interactive mouse parallax.
- **About Me** (`src/components/AboutZeroGravity.jsx`): Monochrome sticker portrait with a radial cursor/touch color-reveal spotlight, paired with engineering background and education highlights.
- **Design Philosophy** (`src/components/KineticManifesto.jsx`): Editorial statement banner and core stack summary.
- **Flagship Work Carousel** (`src/components/CurvedRibbonCarousel.jsx`): Interactive 3D curved project carousel featuring **VeritasAI** alongside upcoming project slots (supports buttons, dot indicators, card clicks, and touch swipe).
- **Tech Matrix** (`src/components/ArchitectureStack.jsx`): Filterable technical skills matrix across Languages & Core CS, AI/LLMs & RAG, Databases/Realtime, Frontend, and DevOps/CI-CD.
- **Engineering Metrics** (`src/components/StatCounters.jsx`): Scroll-triggered animated counters.
- **Services & Capabilities** (`src/components/ServicesAccordion.jsx`): Expandable accordion detailing full-stack, RAG pipeline, real-time streaming, and deployment capabilities.
- **Contact & Footer** (`src/components/Footer.jsx`): Direct email copy, phone/social links, education summary, and smooth scroll-to-top trigger.

## Project Structure

```text
my-portfolio/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── public/
│   ├── hero-portrait.png
│   ├── about-portrait-sticker.png
│   └── favicon.ico
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    └── components/
        ├── Preloader.jsx
        ├── CustomCursor.jsx
        ├── Navbar.jsx
        ├── HeroReference.jsx
        ├── AboutZeroGravity.jsx
        ├── KineticManifesto.jsx
        ├── CurvedRibbonCarousel.jsx
        ├── ArchitectureStack.jsx
        ├── StatCounters.jsx
        ├── ServicesAccordion.jsx
        └── Footer.jsx
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server** (configured to run on port `3000` in `vite.config.js`):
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

To add new projects to the **Flagship Work** carousel, edit the `projects` array inside `src/components/CurvedRibbonCarousel.jsx`.

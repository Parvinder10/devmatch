# DevMatch — Explainable Developer Role Discovery & Match Lens

[![Live Demo](https://img.shields.io/badge/Live_Demo-devmatch--rose.vercel.app-black.svg?logo=vercel)](https://devmatch-rose.vercel.app)
[![React](https://img.shields.io/badge/React-19-61dafb.svg?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)

DevMatch is a candidate-centric developer career discovery platform focused on transparent, deterministic skill-to-role evaluation (`Match Lens`) and actionable qualitative readiness feedback.

> **Live Deployment:** [https://devmatch-rose.vercel.app](https://devmatch-rose.vercel.app)

---

## Product Concept

### "Don't just find jobs. Find the ones that fit."

Standard job boards are filled with arbitrary percentage values (e.g. "94% Match") and black-box matching algorithms that leave developers guessing what hiring teams actually value. 

DevMatch solves this by making the technical reasoning fully visible. Instead of using a score, it provides the **Match Lens™**: a dynamic, logic-driven panel that parses candidates' selected skills and interests, maps them against specific job specs, and exposes:
- **Strong Matches**: Core competencies you satisfy immediately.
- **Your Edge**: Qualitative interest alignments and preferred skill bonuses.
- **Opportunities**: Gaps in technical capabilities that represent growth areas.
- **Suggested Interview Focus**: Core topics to emphasize based on stack matches.
- **Next Step Action Plan**: Targeted recommendations (e.g., specific test refactors, architecture reviews) to prepare before speaking with hiring managers.

---

## Core Features

1. **Reactive Match Workspace**:
   - **Candidate Profile**: Toggle skills and interests inside the profile card using real React state.
   - **Opportunity Feed**: View job cards updating their match indicators (Strong Fit, Good Fit, Explore) reactively.
   - **Match Lens**: Inspect detailed, qualitative fits dynamically computed from active candidate-job matrices.
2. **Editorial Sections**:
   - **Modern Hero**: Highlights the primary value proposition with a live viewport of the dashboard.
   - **Problem Context**: Outlines the three core challenges of search (Too many tabs, Too little context, Too much guesswork).
   - **Visual Deep Dive**: Playground showing the connection from profile toggles to requirement maps and final action steps.
   - **Opportunity Explorer**: Interactive listing feed with custom dropdown selectors for Engineering Domain, Work Style, and Experience targets.
   - **Career Paths**: Evaluates alignment scores across Frontend, Design Systems, and Developer Experience paths, redirecting filters on click.
   - **Storytelling Timeline**: Horizontal how-it-works progression.
   - **Mini Demo Widget**: Compact profile toggle widget for rapid sandbox tests.
   - **Accessible Accordion FAQ**: Keyboard-navigable, screen-reader friendly Q&A.
3. **Developer Easter Egg**:
   - Toggling `Ctrl + Shift + D` opens the **Diagnostics Drawer**, showing the live JSON representation of the active Candidate Profile, Job Listing parameters, and the calculated match matrix.

---

## Technical Stack

- **Core**: React 19, TypeScript 6
- **Build System**: Vite 8
- **Styling**: Tailwind CSS v3 (custom developer slate/mint palette)
- **Icons**: Lucide React
- **A11y**: Semantic HTML, screen-reader ARIA landmarks, keyboard-navigable components, and full reduced-motion styling overrides.

---

## Installation & Local Development

### 1. Clone & Set Up Directory
Ensure you are in the project folder containing `package.json`.

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Production Build & Verification

To verify typescript compilation, linting, and compile the bundle:
```bash
npm run build
```
This builds static assets into the `/dist` directory.

To preview the built production bundle locally:
```bash
npm run preview
```

---

## Deployment Instructions

### Deploying to Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run command: `vercel` (follow prompts to link and deploy)
3. For production release: `vercel --prod`

### Deploying to GitHub Pages
1. Configure `base` in `vite.config.ts` to your repository name (e.g. `base: '/repo-name/'`).
2. Build assets: `npm run build`.
3. Push `/dist` content to the `gh-pages` branch or configure GitHub Actions to deploy automatically.

# Technical Decisions & Trade-offs — DevMatch

This document outlines the architectural choices, engineering trade-offs, and tool usage during the development of the **DevMatch Premium Home Page (Part 2)**.

---

## 1. Why this approach over the obvious alternative you rejected?

### Rejected Alternative: Static Layout / Pre-baked Matching States
An obvious, fast alternative would be to hardcode the five states for each job card (creating static copy arrays directly on the job mock data). When a user clicks a job card, the UI simply swap-renders that card’s hardcoded properties.

### Chosen Approach: Pure Dynamic State Math Engine
We built a pure dynamic client state matching engine (`src/utils/matchEngine.ts`). It computes matches, edges, and gaps dynamically based on the candidates' active skills/interests arrays combined with the job's requirements.

**Why?**
1. **High-fidelity systems thinking**: Toggling a skill in the sidebar updates the match categories of *all* cards in the opportunity feed and explorer simultaneously, rather than just updating the details panel.
2. **Infinite state coverage**: It supports any permutation of user skill toggles, reflecting correct fit classifications reactively. This mimics production-ready product architectures.
3. **UI Sync**: It allows synchronization of the Career Pathways filters with the Opportunity Explorer.

---

## 2. One trade-off you made under the time limit, and what you would do with a real week?

### Time-Limit Trade-off: Client-Side Demo Sandboxing
To meet the delivery time limit, all data (listings and profiles) resides in local memory state variables (`src/data/mockData.ts`). There is no persistent backend database or session synchronization.

### If given a real week:
1. **Persistent Backend and API integration**:
   - Build a Node/Express API connected to a PostgreSQL database storing user profiles and postings.
   - Store user configuration in local storage or synched accounts.
2. **Resume Parsing**:
   - Implement PDF drag-and-drop parser processing with NLP (using standard libraries or vector search indices) to extract skills and populate candidate vectors.
3. **Advanced Flow Connectors**:
   - Build SVG canvas connector pathways that draw bezier paths linking active skills to required job tokens on the screen, adding animations.

---

## 3. Where did you use AI tools, and what did you personally verify or change afterward?

### AI Tool Usage
The Antigravity AI coding assistant was used to scaffold the React component layout, define type structures, write CSS Tailwind themes, and draft the core matching engine algorithms based on candidate-job inputs.

### Developer Verification & Manual Adjustments:
1. **Vite TypeScript Compilation Fixes**:
   - The initial scaffold used standard ES module import statements for types (`import { Job } from './types'`). When compiling, Vite's configuration of `verbatimModuleSyntax: true` threw errors. The developer verified this and adjusted the imports across all files to type-only declarations (`import type { Job } from './types'`).
2. **Clean-up of Unused Imports**:
   - The developer removed unused icon packages (e.g. `Compass`, `Zap`, `Check`, `X`) from Lucide React imports that triggered TypeScript compile warnings (`noUnusedLocals` rule).
3. **Keyboard and Focus States**:
   - Hand-tested focus states for accessibility (`focus-visible` styling overrides inside `index.css`), ensuring interactive skill tags and accordions are fully keyboard-navigable (using `Tab`, `Enter`, and `Space` controls).
4. **Layout Verification (390px vs 1440px)**:
   - Hand-tested viewport responsiveness, validating that column elements collapse smoothly on 390px mobile screens without clipping or horizontal overflow.

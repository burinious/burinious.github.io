# Portfolio Transformation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan.
> **For agentic workers:** Use superpowers:test-driven-development for every behavior change.

**Spec:** `docs/superpowers/specs/2026-12-02-portfolio-transformation-design.md`

**Goal:** Build a polished, static, GitHub Pages-compatible portfolio for Burinious with truthful, centralized project data and verified release checks.

## Global constraints

- Do not deploy, merge, publish, or add confidential information.
- Do not invent metrics, screenshots, testimonials, outcomes, awards, client counts, job titles, or launch states.
- Keep the B2B payments platform anonymous.
- Preserve a zero-runtime-dependency architecture.
- Use accessible landmarks, focus states, reduced-motion support, and semantic links.

## File map

- `index.html` — document shell, metadata, accessible app mount, and noscript fallback.
- `src/data.js` — profile, role, experience, capability, and project data with disclosure/status metadata.
- `src/app.js` — hash router, render functions, filters, theme toggle, menu toggle, and contact/CV interactions.
- `src/styles.css` — design tokens, page layouts, components, responsive behavior, and motion rules.
- `public/favicon.svg` — custom brand favicon.
- `public/robots.txt` — crawler policy.
- `public/sitemap.xml` — static route inventory.
- `public/cv-placeholder.md` — release note for the missing approved CV until a real PDF is supplied.
- `scripts/check.mjs` — release/content integrity checks.
- `scripts/build.mjs` — clean-copy static build to `dist/`.
- `package.json` — local preview, check, and build commands.
- `README.md` — local preview, deployment, rollback, evidence, and confirmation notes.

## Tasks

### Task 1: Establish the static project shell and design tokens

1. Create `package.json`, `.gitignore`, `index.html`, `src/styles.css`, `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`, and the CV placeholder.
2. Add semantic document landmarks, skip link, theme color, Open Graph/Twitter metadata, Person JSON-LD, and a noscript message.
3. Implement color, typography, spacing, container, grid, button, card, and focus tokens with light/dark theme variables.
4. Add responsive rules for desktop, tablet, and mobile plus reduced-motion behavior.
5. Run `npm run check` after the check script exists; expected result is a clean structural baseline.

### Task 2: Add centralized portfolio content and validation

1. Create `src/data.js` with typed JSDoc records for profile, capabilities, experience, and the eleven named projects.
2. Include only evidence-supported copy from the brief and public profile; use “development”, “private”, “pending confirmation”, or “anonymized” labels where public proof is unavailable.
3. Add homepage selection flags for the strongest six projects.
4. Implement `scripts/check.mjs` to validate required fields, unique slugs, allowed disclosure/status values, anonymous payments naming, and forbidden unsupported claims.
5. Run `npm run check`; expected result is zero validation errors.

### Task 3: Implement the routed portfolio application

1. Create `src/app.js` with a small hash router for home, about, work directory, project case study, contact, and 404 states.
2. Add render functions for site chrome, hero, selected work, capabilities, experience, project cards, case-study sections, directory filters, and contact panel.
3. Add theme persistence, theme button labels, mobile menu behavior, Escape handling, focus-visible states, filter updates, and external link safety.
4. Use evidence panels/architecture diagrams for project visuals and show an explicit pending-evidence state for unapproved screenshots.
5. Run the static check and manual browser preview; expected result is all routes render without console errors.

### Task 4: Add build, release documentation, and final verification

1. Create `scripts/build.mjs` to copy the static app into `dist/` and run the validator.
2. Create `README.md` with local preview, GitHub Pages deployment, rollback, verified content, pending confirmation, and confidentiality notes.
3. Run `npm run check` and `npm run build`.
4. Start a local server and inspect desktop/mobile layouts, theme switching, routing, filters, links, CV behavior, and 404 recovery in a browser.
5. Capture actual browser/test findings, fix concrete issues, then rerun the full verification commands.

## Completion contract

- `npm run check` exits 0.
- `npm run build` exits 0 and creates a usable `dist/` directory.
- Home, about, work, case-study, contact, and 404 routes render.
- No unsupported numeric claims or confidential names appear in the content model.
- Release instructions clearly state that deployment and CV replacement still require user approval/material.

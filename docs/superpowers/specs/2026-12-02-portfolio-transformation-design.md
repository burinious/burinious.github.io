# Burinious Portfolio Transformation Design

## Intent

Replace the outdated one-page web-developer portfolio with a premium, recruiter-ready portfolio for Akomolafe Ayoyinka (Burinious), positioned as a Product Systems Engineer with supporting roles in technical product management, full-stack product building, and ICT operations.

The primary audience is international and Nigerian employers, collaborators, and clients evaluating product thinking, engineering judgment, systems ownership, and delivery maturity.

## Goals

- Lead with the truthful positioning: “I turn complex problems into practical digital systems.”
- Make the strongest six projects easy to scan while preserving a fuller project directory.
- Separate personal products, client engagements, employment-related work, and institutional systems.
- Show engineering and product depth through case-study structure, architecture notes, decisions, constraints, and status labels.
- Ship a fast, accessible, GitHub Pages-compatible site with light/dark themes, keyboard-friendly navigation, SEO metadata, and a working CV link.
- Preserve confidentiality by anonymising the B2B payments platform and marking unverified public evidence as pending confirmation.

## Non-goals

- No deployment, merge, or publication to the production site.
- No claim of metrics, outcomes, client counts, awards, testimonials, or years of experience without evidence.
- No private repository inspection, proprietary source disclosure, internal URLs, credentials, or unapproved screenshots.
- No paid services, CMS, backend, analytics, or account system.

## Anti-goals

- Generic template language or “AI-generated” visual filler.
- Decorative dashboards presented as authentic product screenshots.
- Heavy animation, excessive gradients, glassmorphism, or dependency-heavy infrastructure.
- Presenting development-stage work as launched.

## Current-state findings

- The local workspace is empty and is not currently a Git repository.
- The live site is an older one-page W3Layouts-based portfolio with the title “Web Developer”, generic service cards, unsupported figures (70 completed projects, 12 in process, 3 awards, 105 happy clients), generic testimonials, and a 2023 footer.
- The public GitHub profile describes Ayoyinka as a learning web developer/data analyst and exposes a small set of pinned learning projects. It does not provide enough public evidence to verify every project named in the brief.

## Approaches considered

1. **Static HTML/CSS/vanilla JS (chosen).** Best fit for an empty GitHub Pages workspace, zero runtime dependencies, predictable routing, low maintenance, and fast loading. Reusable components are represented by render functions and centralized data; type safety is handled through JSDoc typedefs and validation checks.
2. **Vite + React + TypeScript.** Strong component ergonomics and type safety, but introduces dependency installation and a build pipeline without an existing application to preserve. It is unnecessary for this content-led static site and increases GitHub Pages failure surface.
3. **Astro or Next.js static export.** Excellent content architecture, but more framework and deployment configuration than this site needs. The local repository has no existing framework, server, or content collection to justify the migration.

The static approach is selected because the site is primarily structured editorial content with a small amount of interaction, and GitHub Pages compatibility is a first-order requirement.

## Experience architecture

- **Home:** hero, current role signal, selected work, capability map, experience timeline, concise about/operating model, contact CTA.
- **About:** positioning, working principles, roles, experience context, and CV download.
- **Work:** searchable/filterable directory of all evidence-backed or pending-confirmation projects.
- **Case study:** project overview, problem, role, requirements, architecture, decisions, constraints, status, evidence/public links.
- **Contact:** direct email, LinkedIn, GitHub, and a short availability message.
- **404:** useful recovery links and a clear route back to work/home.

Project data is centralized in `src/data.js`. Each project has a disclosure label (`personal`, `client`, `institutional`, `employment`, or `confidential`), status, verification state, stack, and evidence links. The B2B payments project is named only “B2B Payments Platform”.

## Visual system

- Graphite foundation, warm off-white surfaces, and restrained electric blue accents.
- Editorial typography using system fallbacks: a high-contrast display face for headings and a neutral sans/mono pairing for interface details.
- Responsive grid with bento-like project cards, generous whitespace, thin rules, compact metadata, and deliberate asymmetry.
- Motion limited to reveal transitions, hover/focus states, and theme changes; all motion respects `prefers-reduced-motion`.
- Project visuals are evidence panels and architecture diagrams built from verified content, never fabricated screenshots. Unapproved visual evidence is explicitly labelled.

## Technical architecture

- `index.html` contains the shell, metadata, accessible landmarks, and noscript fallback.
- `src/app.js` contains routing, render functions, theme state, filters, and progressive enhancement.
- `src/data.js` contains profile, experience, capability, and project data.
- `src/styles.css` contains tokens, layout, components, responsive rules, and reduced-motion rules.
- `public/` contains favicon, CV placeholder/readme guidance, `robots.txt`, and `sitemap.xml`.
- `scripts/check.mjs` validates required routes, project data shape, forbidden unsupported claims, and links/assets before release.
- `package.json` exposes local preview and verification scripts without requiring third-party runtime dependencies.

Routing uses normal hash paths (`#/`, `#/about`, `#/work`, `#/work/:slug`, `#/contact`) so direct navigation remains compatible with GitHub Pages. A query-style project fallback is not needed because the hash is preserved by static hosting.

## Content decisions

- The homepage’s strongest six: SapaTracker, B2B Payments Platform, NailFolio, Exam Pilot, BOUESTI AI Assistant, and BOUESTI ID Manager. Selection is based on breadth of product/engineering signal, not invented performance.
- Additional projects remain discoverable in the directory but are labelled by status and evidence state.
- Existing testimonials and statistics are removed from the new content model pending explicit confirmation.
- The CV link is wired to `public/cv.pdf` and the release checklist flags it until the real approved CV is added.

## Verification

- `npm run check` validates content and required release files.
- `npm run build` copies the static site into `dist/` and runs the content check.
- Browser inspection will cover desktop and mobile widths, theme switching, route navigation, filters, focus states, links, CV fallback, and console errors.
- Lighthouse or an equivalent browser audit will be attempted if the local browser tooling supports it; actual results will be reported rather than estimated.

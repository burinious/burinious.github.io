# Release hardening QA

Date: 2026-12-02
Branch: `portfolio-transformation`
Base commit: `94a454f9bad53c87761669f83c8f1b1a3117873a`

## Automated checks

- `npm test` — passed, including the native-browser stylesheet regression check.
- `npm run check` — passed: 11 projects, 6 featured, required public assets present.
- `npm run build` — passed: static `dist/` generated.
- CV download endpoint — `200 OK` at `/public/cv.pdf`; public-safe PDF generated from the supplied CV.
- Public CV safety scan — passed: no phone number, residential address, date of birth, country/location label, or private original PDF content included.
- Lighthouse — unavailable in the local environment; no `lighthouse` executable or installed Playwright package was present.

## Browser review

Verified in Chrome against `http://127.0.0.1:4173/`:

- Home, Work, About, Contact, B2B Payments case study, and 404 routes.
- Work filters, including the Client filter returning three projects.
- Theme switching from dark to light.
- Confidential case-study labelling and sanitized disclosure copy.
- CV links resolve to the current release-note placeholder.
- Desktop and mobile viewport captures were captured locally for review but are excluded from the public branch because the Windows capture includes browser chrome. The top and lower-page captures together cover the long home page because the local Windows capture API is viewport-bounded.

## Release blockers

- Confirm public evidence/release status for projects marked `pending` or `pending-confirmation`.
- Run Lighthouse in a browser environment with the CLI or Playwright available.

No merge or deployment was performed.

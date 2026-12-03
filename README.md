# Burinious Portfolio

Premium, dependency-light portfolio for Akomolafe Ayoyinka (Burinious), positioned as a Product Systems Engineer.

## Local preview

This project has no runtime dependency installation step.

```powershell
npm.cmd run check
npm.cmd test
npm.cmd run build
npm.cmd run dev
```

Open `http://localhost:4173` for the source preview. To preview the built output, run `npm.cmd run preview` after the build.

## What is included

- Home, About, Work directory, case-study, Contact, and 404 views.
- Hash routing for GitHub Pages compatibility.
- Light/dark theme switch with local persistence.
- Responsive layouts, keyboard focus states, reduced-motion support, and filterable project directory.
- Centralized project and profile data in `src/data.js`.
- Public evidence, sanitized, private, development, and pending-confirmation labels.
- SEO metadata, Open Graph metadata, sitemap, robots policy, Person structured data, and favicon.

## Evidence and content boundaries

The project data intentionally avoids unsupported outcomes, testimonials, awards, client counts, and launch claims. The B2B payments work is presented only as **B2B Payments Platform**. Private repositories, internal URLs, credentials, financial data, and unapproved screenshots are not included.

The project directory contains the eleven named projects from the brief. Six are selected for the homepage based on breadth of product and engineering signal. Most public links, screenshots, classifications, exact technologies, and results remain marked pending confirmation because they were not verifiable from the available workspace or public profile.

The current public GitHub profile and live site were audited as context. The older site’s legacy numeric claims and generic testimonials were not carried forward.

## Resume release

The About and Contact actions use the approved public-safe `Akomolafe-Ayoyinka-Resume.pdf`, hosted on the personal Cloudinary cloud `burinious` in the dedicated `burinious-portfolio` folder. The stable delivery and download URLs are centralized in `src/config.js`; no résumé PDF or Cloudinary secret is stored in the repository or build output. Replacing the Cloudinary asset at the same public ID updates the résumé without rebuilding the site.

## GitHub Pages deployment

1. Add any cleared project screenshots.
2. Run `npm.cmd test`, `npm.cmd run check`, and `npm.cmd run build`.
3. Publish the repository root through GitHub Pages, or publish the `dist/` directory using the repository’s chosen Pages workflow.
4. Verify the deployed URL, hash routes, Resume view/download, theme switch, and external links.

No deployment or production merge was performed in this session.

## Rollback

The work is isolated on the `portfolio-transformation` branch. To roll back a published version, redeploy the last approved commit or switch GitHub Pages back to the previous production branch. Do not delete the branch until the new release has been accepted.

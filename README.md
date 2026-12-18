# Shivam Kumar Jha — Engineering & Research

Personal portfolio focused on mechanical engineering, additive manufacturing, materials science and predictive modeling.

## Run locally

Requires Node.js 20 or newer. No application dependencies or API keys are needed.

```sh
npm run dev
```

Open http://127.0.0.1:4175.

## Build and check

```sh
npm run build
npm run check
```

The build copies the home page, two project pages, printable resume, styles, scripts and visual assets into `dist/`. Deploy that directory to a static host. `vercel.json` configures the build and output directory for Vercel.

## Edit the portfolio

- `index.html`: dark hero, selected projects, about section and contact links.
- `titanium-research.html` and `smart-irrigation.html`: individual project case studies.
- `resume.html`: printable resume; use the browser print dialog to save a PDF.
- `styles.css`: responsive layout and visual design.
- `script.js`: mobile navigation, copy-email button and footer year.
- `favicon.svg`: site icon.

The previous React source in `src/` and its configuration are retained as reference. They are not used by the new static build. There is no backend or API-key requirement. Google Fonts is optional; fallback fonts are included.

The project illustrations are conceptual schematics, not experimental results. The hero uses the public artwork from Shivam3152's GitHub profile and labels it as such; it is not a photograph of Shivam. Replace this with an approved personal portrait when available. Project photographs and verified technical results are also pending. Content comes from the existing public portfolio; no numerical results have been invented.

## Hosting

Uploading this repository does not itself configure a custom domain. If this repository is already connected to Vercel, pushes to its production branch can trigger a deployment. Otherwise import this repository into Vercel and associate the existing domain through the hosting settings.

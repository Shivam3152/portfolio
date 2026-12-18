# Shivam Kumar Jha — Engineering & Research

Personal portfolio focused on mechanical engineering, additive manufacturing, materials science and predictive modeling.

## Run locally

Requires Node.js 20 or newer. No application dependencies or API keys are needed.

```sh
npm run dev
```

Open http://127.0.0.1:4173.

## Build and check

```sh
npm run build
npm run check
```

The build copies the four website files into `dist/`. Deploy that directory to a static host. `vercel.json` configures the build and output directory for Vercel.

## Edit the portfolio

- `index.html`: content, projects, education and contact links.
- `styles.css`: responsive layout and visual design.
- `script.js`: mobile navigation, copy-email button and footer year.
- `favicon.svg`: site icon.

The previous React source in `src/` and its configuration are retained as reference. They are not used by the new static build. The new page uses native HTML disclosures for project details and has no backend or API-key requirement. Google Fonts is optional; fallback fonts are included.

The project illustrations are conceptual schematics, not experimental results. Content comes from the existing public portfolio. Add verified project reports and a public CV when available.

## Hosting

Uploading this repository does not itself configure a custom domain. If this repository is already connected to Vercel, pushes to its production branch can trigger a deployment. Otherwise import this repository into Vercel and associate the existing domain through the hosting settings.

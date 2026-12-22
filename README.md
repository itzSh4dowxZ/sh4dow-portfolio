# sh4dow-portfolio

Carlos Ortega’s English-language portfolio. Astro generates five static HTML pages with strict TypeScript and plain CSS. The blog is a “Coming soon” message for a future independent site.

## Run locally

Use Node.js 24 and npm. No API keys or environment variables are needed.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. To validate and preview the production build, run:

```sh
npm run check
npm run build
npm run preview
```

The output directory is `dist/`. Fonts are bundled locally via Fontsource. The npm override pins the patched css-what parser used by SVGO until its upstream dependency range supports it.

## Update the portfolio

- Edit profiles, credentials, events and projects in `src/content/portfolio.json`. Zod validates the data at build time in `src/content/data.ts`.
- The first event appears on Home. Use ISO dates (YYYY-MM-DD). Year filters derive from the event list. With only one year, both controls show the same result.
- Leave leaderboard and attachment fields null until verified public HTTPS URLs are available. Sanitize evidence before publishing it.
- Edit the introduction in `src/components/Hero.astro` and biography in `src/pages/about.astro`. Keep the reduced-motion PNG alongside the GIF in `public/assets/`.
- Shared layout, navigation and design tokens live under `src/layouts`, `src/components` and `src/styles`.

## Review before release

Check /, /about/, /ctfs/, /projects/ and /contact/ at 390 and 1440 pixels. Try Tab, Enter and Escape in the mobile menu, the featured result link, both year filters and Back to top. Verify the animation pause button and the still image with reduced motion enabled. Confirm repository and social links before publishing.

## Later deployment to Vercel Hobby

After review and merge, import the repository into Vercel, select the Astro preset, use the repository root, Node.js 24, `npm ci`, build command `npm run build` and output directory `dist`. No server adapter, functions or secrets are required. This repository does not initiate a deployment.

# Zohaib Ahmed — Portfolio

Next.js 16 (App Router), TypeScript, Tailwind CSS v4. Deployed on Vercel from the `main` branch at [www.zohaibkhoso.dev](https://www.zohaibkhoso.dev).

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start   # production build
```

## Where things live

- `app/site.ts`: email, CV path, social links and site URL
- `app/page.tsx`: the order of the page sections
- `components/`: one file per section
- `app/globals.css`: colours and fonts (`@theme`) and the shared layout classes
- `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`: SEO files
- `public/Zohaib_Ahmed_Backend_Developer_CV.pdf`: the CV. The old `/Zohaib_Ahmed_CV.pdf` address redirects to it (see `next.config.ts`)

## Adding a project demo video

In `components/Projects.tsx`, set the project's `demo` field to the full video URL:

```ts
demo: "https://www.youtube.com/watch?v=...",
```

The "Demo video" link appears only when `demo` is not empty.

## Updating the CV

Replace `public/Zohaib_Ahmed_Backend_Developer_CV.pdf` with a file of the same name.

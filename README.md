# Dr. Dharna Gupta · Women Care Clinic

Production website for Dr. Dharna Gupta and Women Care Clinic, Dwarka.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Server and Client Components

## Commands

```bash
npm install
npm run dev
npm run build
npm start
npm run export
```

Node.js 20.9 or newer is required. `npm run export` creates a static noindex preview copy in `out/`; that folder is not part of the production deployment.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/` | Routes, metadata, generated icons, XML/plain-text endpoints and route handlers |
| `components/` | Page templates and interface components |
| `lib/` | Site facts, page content, treatment guides, schema and SEO utilities |
| `public/` | Images, icons and public static files |

## Environment

`NEXT_PUBLIC_SITE_URL` may be set when the production origin differs from the canonical value in `lib/seo/url.ts`.

IndexNow is optional and inactive until `INDEXNOW_KEY` and `INDEXNOW_SUBMISSION_SECRET` are configured in the hosting environment. Configure them before deployment; never commit their values.

## Deployment

Deploy on Vercel or another Node.js host using:

```bash
npm run build
npm start
```

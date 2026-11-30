# AWS Portfolio – Talha

Personal portfolio built with React + Vite, deployed on AWS using S3 and CloudFront, and shipped through an automated GitHub Actions pipeline.

## Highlights

- React 19 + Vite 7 for a fast developer and runtime experience
- Static hosting on S3 with global delivery via CloudFront
- CI/CD with GitHub Actions and OIDC-based AWS authentication
- Automated CloudFront cache invalidation on every deployment

## Architecture

- `vite build` generates the static `dist/` output.
- The `dist/` folder is synced to the S3 bucket `portfolio-website-talha-2026`.
- CloudFront serves the site globally from the S3 origin.
- GitHub Actions builds and deploys on every push to `main`.

## Prerendering and SEO

`pnpm build` runs three steps: the client build, a server build of
`src/entry-server.tsx`, and `scripts/prerender.mjs`, which renders every route
to its own HTML file (`dist/about/index.html`, `dist/projects/<slug>/index.html`,
`dist/404.html`) with page-specific title, description, canonical URL and Open
Graph tags, then writes `dist/sitemap.xml`. Routes come from `getIndexableRoutes()`
in `src/lib/seo.ts`, so a new project entry is picked up automatically.

CloudFront needs a small URL-rewrite function and a 404 error page to serve these
files; see `infra/README.md`.

## CI/CD Pipeline

Workflow: `.github/workflows/deploy.yml`

Steps:

1. Checkout code
2. Setup Node.js 22
3. Install dependencies and build
4. Assume AWS role via OIDC
5. Sync `dist/` to S3
6. Invalidate CloudFront cache

## Getting Started

Prerequisites:

- Node.js 22+
- pnpm 10+

Install dependencies:

```
pnpm install
```

Start the dev server:

```
pnpm run dev
```

Production build:

```
pnpm run build
```

Preview the production build:

```
pnpm run preview
```

## Required GitHub Secrets

- `AWS_ROLE_ARN` – IAM role for OIDC-based deployment
- `CLOUDFRONT_DISTRIBUTION_ID` – CloudFront distribution to invalidate

## Project Structure

- `src/` – React application source
- `.github/workflows/deploy.yml` – CI/CD pipeline
- `dist/` – Vite production build output (generated)

## Notes

- AWS region is set to `eu-north-1` in the workflow.
- Update the S3 bucket name in the workflow if deploying to a different bucket.

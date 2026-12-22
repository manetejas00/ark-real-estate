# Deployment

The documented host is Vercel, framework preset Next.js. No deploy was run from this change.

## Environment

Copy `.env.example` to `.env.local` only when a value must change. Production can leave the variables empty and serve demo data.

Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin when the canonical host is a custom domain. Otherwise metadata uses `VERCEL_PROJECT_PRODUCTION_URL` when Vercel provides it.

`DATA_SOURCE=remote` requires `BACKEND_API_URL` and, when the API demands it, `BACKEND_API_KEY`. Both stay on the server.

## Release checks

1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. `npm run typecheck`
5. Playwright against that build, with `BASE_URL=http://localhost:3000`

## Rollback

Vercel keeps previous deployments. Roll back in the Vercel project to the last good deployment. There is no database migration to reverse. Do not force-push `main` to imitate a rollback.

## Not in this repo

Docker, Nginx, Apache, and DNS zone files. TLS is terminated by the host. There is no in-app log drain or error tracker. Add those on the verified Vercel project, not by guessing a server stack.

The production site is `https://ark-sooty-sigma.vercel.app`. Confirm that this GitHub project is the one connected to that Vercel project before treating the URL as production.

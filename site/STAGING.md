# Kubin Automotive website v2 (redesign) — STAGING

- Branch: `redesign-v2`. **Never merge into `main` without Sam's go.** `main` is the live static site at kubinautomotive.com.
- App: Next.js 16.5 + Tailwind 4 + Velite MDX, in `site/` (the Vercel project's root directory).
- Gate: `src/proxy.ts` reads `SITE_PASSWORD` (Preview env, this branch only). Unset = no gate.
- Noindex: every deploy is noindex unless `NEXT_PUBLIC_DEPLOY_ENV=production`.
- The service request form sends nothing. There is no API route for it.
- Local: `cd site && npm install && npm run dev` (port 3085).

- Preview URL (Vercel login required, then the staging password): https://kubinautomotiveweb-git-redesign-v2-aeopic.vercel.app

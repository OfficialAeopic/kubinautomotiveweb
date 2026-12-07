# Kubin Automotive website v3 (redesign, "The Bay Door") — STAGING

- Branch: `redesign-v3` (off `redesign-v2`; v2 is untouched and keeps its own preview). **Never merge into `main` without Sam's go.** `main` is the live static site at kubinautomotive.com.
- App: Next.js 16.5 + Tailwind 4 + Velite MDX, in `site/` (the Vercel project's root directory).
- Gate: `src/proxy.ts` reads `SITE_PASSWORD` (Preview env, set per branch: `redesign-v3` has its own entry). Unset = no gate.
- Noindex: every deploy is noindex unless `NEXT_PUBLIC_DEPLOY_ENV=production`.
- The service request form sends nothing. There is no API route for it.
- Local: `cd site && npm install && npm run dev` (port 3086; v2 stays on 3085).

- Preview URL (Vercel login required, then the staging password): https://kubinautomotiveweb-git-redesign-v3-aeopic.vercel.app (v2: https://kubinautomotiveweb-git-redesign-v2-aeopic.vercel.app)
- Motion effects come from `shared/effects-kit/` (copied into `src/components/effects/`): exploded view, parallax scene, image accordion, liquid distortion, dither, before/after, liquid button. Fix an effect in the kit too.

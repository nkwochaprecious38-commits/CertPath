# CertPath

Automated compliance (SOC 2, ISO 27001, HIPAA, GDPR and more) with continuous control tracking, an evidence vault, risk and vendor management, questionnaire automation, a Trust Center and an AI assistant.

Stack: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres, Storage, RLS) · Gemini API · Selar payment links.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (see table below).
3. **Run the database migration once**: Supabase Dashboard → SQL editor → paste `supabase/migrations/0001_certpath.sql` → Run.
   All tables are prefixed `cp_` so they don't collide with anything else in the project. A trigger creates a workspace, SOC 2 starter controls and a welcome notification for every new user, so accounts created *before* the migration have no workspace — sign up again after running it.
4. `npm run dev`

## Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client + server | Supabase project |
| `NEXT_PUBLIC_SITE_URL` | client + server | Absolute site URL (metadata, auth redirects) |
| `NEXT_PUBLIC_PAY_STARTER` / `_GROWTH` / `_SCALE` | client | Selar checkout links ($47 / $57 / $97 per month) |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Billing webhook plan activation |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | **server only** | AI features (policy drafts, vendor summaries, questionnaire answers) |
| `BILLING_WEBHOOK_SECRET` | **server only** | Shared secret for `POST /api/billing/webhook` |

In Supabase → Authentication → URL configuration, add your site URL and `<site>/auth/callback` to the redirect allow-list (needed for password-reset links).

## What is real and what is not
- **Real:** sign-up / log-in / log-out / password reset, protected `/app` routes, org-scoped data with RLS, frameworks + controls, evidence uploads to private storage with signed downloads, policies, risk register (deterministic likelihood × impact scoring, heat map), vendors, questionnaires, Trust Center publishing, usage metering and plan limits, notifications, settings, billing records, AI (needs `GEMINI_API_KEY`).
- **Payments:** pricing buttons go to your Selar links. A redirect is never treated as payment. Plans are activated only by `POST /api/billing/webhook` (header `x-webhook-secret`, body `{email, plan, reference}`), which needs `SUPABASE_SERVICE_ROLE_KEY`. Confirm whether Selar can call a webhook for your account; otherwise call this endpoint yourself after verifying an order. Customers can submit a "reported payment" which stays `reported` until you confirm.
- **Not implemented:** live integration syncing (needs per-provider OAuth credentials; integrations are recorded for scoping only), Trust Center live control status on the public page, email notifications.
- **Placeholder content:** customer logos, quotes, stats and analyst panel are labelled illustrative samples. Replace them with real, approved content. Legal pages are templates for counsel to replace.

## Deploy (Vercel)
Import the repo, set the env vars above, deploy. Set `NEXT_PUBLIC_SITE_URL` to the production URL.

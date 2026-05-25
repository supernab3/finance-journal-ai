# Finance Journal AI

Premium mobile-first personal finance journal built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Supabase Auth/Postgres/RLS, Recharts, and Google Gemini via `@google/genai`.

This repo is standardized on `pnpm` via Corepack (`packageManager: pnpm@11.3.0`).

## Features

- Landing, login, register, dashboard, transactions, budgets, reports, AI assistant, and settings pages
- Supabase Auth with protected dashboard routes
- Transaction create, edit, delete, and filtering by month, type, and category
- Dashboard analytics for balance, income, expenses, net savings, and top spending category
- Recharts visualizations for income vs expense, expense category mix, and daily cashflow
- Category budget tracking with progress and overspending states
- Gemini AI insight API route using structured JSON output
- Gmail report API placeholder that stores report drafts safely server-side
- RLS-first Supabase SQL schema in `supabase/schema.sql`

## Setup

1. Install dependencies:

```bash
corepack pnpm install
```

2. Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
SUPABASE_SERVICE_ROLE_KEY=

# Optional: comma-separated mobile/device dev origins such as
# NEXT_ALLOWED_DEV_ORIGINS=http://192.168.100.4:3000
NEXT_ALLOWED_DEV_ORIGINS=
```

3. In Supabase, run `supabase/schema.sql` in the SQL editor.

4. Enable Supabase email/password authentication. For email confirmation redirects, point your site URL to your local or deployed app.

5. Start development:

```bash
corepack pnpm dev
```

6. Production build:

```bash
corepack pnpm build
```

## Security Notes

- Never expose `GEMINI_API_KEY` or `SUPABASE_SERVICE_ROLE_KEY` to the browser.
- The app only uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` client-side.
- Server actions and route handlers derive `user_id` from the authenticated Supabase session.
- RLS policies in `supabase/schema.sql` restrict every user-owned table to `auth.uid()`.
- Gemini and email report routes run server-side only.
- Do not create `NEXT_PUBLIC_GEMINI_API_KEY` or `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY`; the server routes intentionally fail if those public-prefixed secret names are detected.

## Important Routes

- `/dashboard` monthly overview
- `/transactions` transaction journal and filters
- `/transactions/new` add transaction
- `/transactions/[id]/edit` edit transaction
- `/budgets` category budgets
- `/reports` charts and email report preparation
- `/ai` Gemini-powered financial insight
- `/settings` profile, fixed IDR currency, savings goal, and sign out

## Deployment

Deploy on Vercel with the same environment variables. Supabase public URL/key can be exposed as `NEXT_PUBLIC_*`; keep `GEMINI_API_KEY` server-only.

## Production Checklist

- [ ] Run `corepack pnpm lint` and `corepack pnpm build` locally before deployment.
- [ ] Run `supabase/schema.sql` in Supabase and confirm RLS is enabled on all five app tables.
- [ ] Confirm Supabase Auth email/password is enabled and site URLs/redirect URLs include your Vercel domain.
- [ ] Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel.
- [ ] Set `GEMINI_API_KEY` and optional `GEMINI_MODEL` in Vercel as server-only variables.
- [ ] Keep `SUPABASE_SERVICE_ROLE_KEY` server-only if you add future admin jobs; this app does not need it for normal user flows.
- [ ] Confirm no `NEXT_PUBLIC_*` variable contains Gemini or Supabase service-role secrets.
- [ ] Verify the app timezone is Asia/Jakarta and the default currency is Indonesian Rupiah (`IDR`).
- [ ] Register, log in, add a transaction, create a budget, generate an AI insight, and open reports on mobile width.
- [ ] Configure real Gmail OAuth or a mail provider before enabling actual report sending.
- [ ] Review Vercel deployment logs for Supabase/Gemini runtime errors after first deploy.

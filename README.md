# Orbit — by Irfan Tanvir 91

A restyled, extended SaaS starter built on **Next.js** (App Router), **Postgres + Drizzle**,
**Stripe** and **shadcn/ui**. Auth, teams, billing and a dashboard are already wired up.

> **Heavy restyle by Irfan Tanvir 91** — new brand (Orbit), new visual identity, all-new landing page,
> pricing page, login screen, header and dashboard accents. Based on
> [`nextjs/saas-starter`](https://github.com/nextjs/saas-starter) (MIT). See [Credits & licence](#credits--licence).

## What's inside

- **Landing page** — dark hero with animated terminal, 6 feature cards, 3-step "how it works", CTA band, footer
- **Pricing page** — two tiers wired to Stripe Checkout, "Most popular" highlight, free-trial note
- **Auth** — email + password with JWT cookies, sign-in and sign-up screens in the Orbit theme
- **Teams & roles** — invite teammates with expiring links, Owner / Member permissions
- **Dashboard** — team settings, activity log, security, general pages
- **Stripe** — checkout, webhooks, customer portal and subscription state
- **Postgres + Drizzle** — typed schema, migrations and seed script

## Run it

```bash
pnpm install
cp .env.example .env       # add POSTGRES_URL + Stripe test keys
pnpm db:setup
pnpm db:seed
pnpm dev
```

Open http://localhost:3000. Test login: `test@test.com` / `admin123` (from `pnpm db:seed`).

Stripe test keys and a free Postgres (Neon / Supabase) are enough — nothing paid is required to run it.

## Tech

| | |
|---|---|
| Framework | Next.js 15 (App Router) · React 19 |
| Styling | Tailwind CSS v4 · shadcn/ui · Orbit teal + amber theme |
| Database | Postgres · Drizzle ORM |
| Payments | Stripe (checkout, webhooks, customer portal) |
| Auth | JWT session cookies (jose), bcrypt passwords |

## Restyle notes (what changed vs the original)

- New **Orbit** brand: logo mark, wordmark, "by Irfan Tanvir 91" signature in the header and footer
- New **colour system** — deep teal `#0f4051` + amber `#f5b942` replacing the default orange/neutral
- **Landing page rewritten**: hero, features, steps, CTA, footer
- **Pricing page rewritten**: card layout, highlight tier, new copy
- **Login / sign-up** screen rebranded
- Header and dashboard accent colours swapped project-wide
- `package.json` renamed to `orbit-saas-starter`

---

## Credits & licence

- **Original project:** [nextjs/saas-starter](https://github.com/nextjs/saas-starter) © 2025 Vercel, MIT licence.
- **This version:** redesigned and extended by **Irfan Tanvir 91** (2026).
- **Licence:** MIT — see [`LICENSE`](LICENSE). The original notice is kept alongside the modifications notice.

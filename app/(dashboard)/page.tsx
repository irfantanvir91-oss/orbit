import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Database,
  Activity,
  Lock,
  Rocket,
  Users,
  Sparkles
} from 'lucide-react';
import { Terminal } from './terminal';

const features = [
  {
    icon: ShieldCheck,
    title: 'Auth that works',
    text: 'Email + password sign-in with JWT cookies, protected routes and server-action validation out of the box.'
  },
  {
    icon: Users,
    title: 'Teams & roles',
    text: 'Invite teammates with expiring links and assign Owner or Member roles without writing another line.'
  },
  {
    icon: CreditCard,
    title: 'Stripe billing',
    text: 'Checkout, webhooks and the customer portal are wired up — subscriptions and trials just work.'
  },
  {
    icon: Database,
    title: 'Postgres + Drizzle',
    text: 'Typed schema, migrations and seed data. Swap in any Postgres host with a single connection string.'
  },
  {
    icon: Activity,
    title: 'Activity log',
    text: 'Every important action is recorded per team so you can see who changed what, and when.'
  },
  {
    icon: Rocket,
    title: 'Ships anywhere',
    text: 'Standard Next.js App Router project — deploy to Vercel, a container or your own server.'
  }
];

const steps = [
  { n: '01', t: 'Clone & configure', d: 'Copy the repo, add your Postgres URL and Stripe test keys.' },
  { n: '02', t: 'Run the setup', d: 'One command creates the schema, seeds a demo account and starts the app.' },
  { n: '03', t: 'Make it yours', d: 'Swap the branding, add your product logic and go live.' }
];

export default function HomePage() {
  return (
    <main className="bg-[#f5f8f9]">
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden bg-[#0b2b38] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(245,185,66,0.38),transparent_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-52 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(92,200,255,0.22),transparent_65%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-amber-200">
                <Sparkles className="h-3.5 w-3.5" /> Orbit · restyled SaaS starter
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
                Ship your SaaS in days,{' '}
                <span className="text-amber-400">not months.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-teal-100/85">
                Auth, teams, Stripe billing, a Postgres schema and an activity log — already built,
                already connected. You bring the idea; Orbit handles the boilerplate.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-base font-bold text-[#0b2b38] shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
                >
                  Start free <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
                >
                  See pricing
                </Link>
              </div>
              <p className="mt-4 text-xs text-teal-100/60">
                No credit card required · 7-day free trial on paid plans
              </p>
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <Terminal />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- features ---------- */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
              Everything included
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              The boring parts, already done.
            </h2>
            <p className="mt-3 text-lg text-gray-600">
              Six pieces every SaaS needs on day one — wired together, typed end to end and ready
              for your product.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0f4051] text-amber-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-gray-200 p-8 sm:p-10 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n}>
                  <div className="text-4xl font-extrabold tracking-tight text-amber-500/80">
                    {s.n}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-gray-900">{s.t}</h3>
                  <p className="mt-1 text-sm text-gray-600">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- cta ---------- */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0f4051] px-8 py-12 sm:px-12 sm:py-14 text-white">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(245,185,66,0.45),transparent_65%)]"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to orbit?
                </h2>
                <p className="mt-2 max-w-xl text-teal-100/80">
                  Create an account, invite your team and connect Stripe in an afternoon.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-bold text-[#0b2b38] transition hover:bg-amber-300"
                >
                  Create your account <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="https://github.com/nextjs/saas-starter"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <Lock className="h-4 w-4" /> Original source
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-500">
          <span>
            <strong className="text-[#0f4051]">Orbit</strong> — restyled &amp; extended by{' '}
            <strong className="text-gray-800">Irfan Tanvir 91</strong>
          </span>
          <span>
            Based on{' '}
            <a
              className="underline hover:text-gray-800"
              href="https://github.com/nextjs/saas-starter"
              target="_blank"
              rel="noreferrer"
            >
              nextjs/saas-starter
            </a>{' '}
            (MIT)
          </span>
        </div>
      </footer>
    </main>
  );
}

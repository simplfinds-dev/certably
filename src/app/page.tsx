import Link from "next/link";
import {
  ShieldCheck,
  Scale,
  Sparkles,
  Radar,
  FileCheck2,
  Store,
  Check,
  X,
  ArrowRight,
} from "lucide-react";
import { Scanner } from "@/components/scanner";

const FEATURES = [
  {
    Icon: Radar,
    title: "Real browser scanning",
    body: "We load your site in a real headless Chromium and run the industry-standard axe-core engine against WCAG 2.2 A & AA — catching issues static checkers miss.",
  },
  {
    Icon: Sparkles,
    title: "Plain-English fixes",
    body: "Every issue comes with a clear explanation and exactly what to change. No jargon, no guessing — fixes even non-developers can action.",
  },
  {
    Icon: Radar,
    title: "24/7 monitoring",
    body: "Sites change every day. Certably re-scans on a schedule and alerts you the moment a new accessibility risk appears.",
  },
  {
    Icon: FileCheck2,
    title: "Legal-ready reports",
    body: "Generate shareable compliance reports and a VPAT-style summary your legal and procurement teams can rely on.",
  },
  {
    Icon: Store,
    title: "Built for stores",
    body: "Tuned for Shopify, WooCommerce and other e-commerce platforms — the sites most targeted by ADA demand letters.",
  },
  {
    Icon: Scale,
    title: "Lawsuit protection",
    body: "Thousands of ADA web lawsuits are filed every year. Stay ahead of them for the price of a coffee a day.",
  },
];

export default function Home() {
  return (
    <>
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-[var(--color-border)]/60 bg-[var(--color-bg)]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-[#04140d]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="text-lg tracking-tight">Certably</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-[var(--color-muted)] md:flex">
            <a href="#how" className="hover:text-[var(--color-fg)]">How it works</a>
            <a href="#features" className="hover:text-[var(--color-fg)]">Features</a>
            <a href="#pricing" className="hover:text-[var(--color-fg)]">Pricing</a>
          </nav>
          <a
            href="#scan"
            className="rounded-lg bg-white/[0.06] px-4 py-2 text-sm font-medium hover:bg-white/[0.1]"
          >
            Scan your site
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="scan" className="glow relative">
        <div className="grid-texture absolute inset-0 -z-10 opacity-40" />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 text-sm text-[var(--color-muted)]">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Real audits — not a fake accessibility widget
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Is your website an{" "}
            <span className="text-brand-400">ADA lawsuit</span> waiting to happen?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--color-muted)]">
            Scan any site for WCAG 2.2 & ADA compliance issues in seconds. Get a
            compliance score, the exact fixes, and continuous monitoring so you
            never get caught out.
          </p>

          <div className="mt-10">
            <Scanner />
          </div>
        </div>
      </section>

      {/* Social proof / stats */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-elev)]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 text-center md:grid-cols-4">
          {[
            ["4,600+", "ADA web lawsuits filed in 2024"],
            ["96%", "of top sites have WCAG failures"],
            ["$25k+", "typical cost to settle a claim"],
            ["<15s", "to get your Certably score"],
          ].map(([stat, label]) => (
            <div key={label}>
              <div className="text-3xl font-bold text-brand-400">{stat}</div>
              <div className="mt-1 text-sm text-[var(--color-muted)]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Anti-widget positioning */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Overlay widgets don&apos;t make you compliant
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            In 2025 the FTC fined a major accessibility-widget vendor for
            claiming otherwise. Real compliance means fixing your actual code —
            that&apos;s exactly what Certably helps you do.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 md:grid-cols-2">
          <div className="card p-6">
            <div className="mb-3 inline-flex items-center gap-2 text-[var(--color-critical)]">
              <X className="h-5 w-5" /> Overlay widgets
            </div>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              <li>Bolt-on script that hides problems</li>
              <li>Named in dozens of lawsuits anyway</li>
              <li>No record of what&apos;s actually wrong</li>
            </ul>
          </div>
          <div className="card p-6" style={{ borderColor: "var(--color-brand-700)" }}>
            <div className="mb-3 inline-flex items-center gap-2 text-brand-400">
              <Check className="h-5 w-5" /> Certably
            </div>
            <ul className="space-y-2 text-sm text-[var(--color-fg)]/90">
              <li>Audits the real, rendered page</li>
              <li>Tells you the precise fixes to ship</li>
              <li>Keeps a compliance history you can prove</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-[var(--color-border)] bg-[var(--color-bg-elev)]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            From URL to fixed in three steps
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ["Scan", "Paste your URL. We load it in a real browser and run a full WCAG 2.2 audit."],
              ["Understand", "Get a clear score and every issue explained in plain English, sorted by risk."],
              ["Fix & monitor", "Ship the fixes, then let Certably watch your site and alert you to new issues."],
            ].map(([title, body], i) => (
              <div key={title} className="relative">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-[#04140d]">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Everything you need to stay compliant
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ Icon, title, body }) => (
            <div key={title} className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-[var(--color-border)] bg-[var(--color-bg-elev)]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Simple pricing. Cheaper than one lawsuit.
          </h2>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-3">
            {[
              {
                name: "Free scan",
                price: "$0",
                blurb: "See where you stand.",
                features: ["1 page scan", "Full issue list", "Plain-English fixes"],
                cta: "Scan now",
                highlight: false,
              },
              {
                name: "Monitor",
                price: "$49",
                blurb: "Per site / month.",
                features: [
                  "Weekly full-site scans",
                  "Email + Slack alerts",
                  "AI code-level fixes",
                  "Compliance badge",
                ],
                cta: "Start protecting",
                highlight: true,
              },
              {
                name: "Agency",
                price: "$299",
                blurb: "Per month.",
                features: [
                  "Up to 25 sites",
                  "White-label reports",
                  "VPAT export",
                  "Priority support",
                ],
                cta: "Talk to us",
                highlight: false,
              },
            ].map((p) => (
              <div
                key={p.name}
                className="card relative flex flex-col p-6"
                style={p.highlight ? { borderColor: "var(--color-brand-500)" } : undefined}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-[#04140d]">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{p.price}</span>
                </div>
                <p className="mt-1 text-sm text-[var(--color-muted)]">{p.blurb}</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-brand-500" /> {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition-colors ${
                    p.highlight
                      ? "bg-brand-500 text-[#04140d] hover:bg-brand-400"
                      : "bg-white/[0.06] hover:bg-white/[0.1]"
                  }`}
                >
                  {p.cta} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-[var(--color-muted)] sm:flex-row">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-brand-500" />
          <span>Certably — accessibility compliance made simple.</span>
        </div>
        <span>© {new Date().getFullYear()} Certably. Built for a more inclusive web.</span>
      </footer>
    </>
  );
}

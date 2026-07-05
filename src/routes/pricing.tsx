import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BrandStar } from "@/components/brand-star";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Anoxia" },
      {
        name: "description",
        content:
          "Monthly plans for content, social and the full studio, plus web builds priced per project. Pick where you start and add the rest when you're ready.",
      },
      { property: "og:title", content: "Pricing — Anoxia" },
      {
        property: "og:description",
        content: "Simple monthly plans. Start with content, scale to the full studio.",
      },
    ],
  }),
  component: Pricing,
});

// Retainer plans and rates from the Anoxia agency deck.
const plans = [
  {
    no: "01",
    tag: "Essentials",
    accent: "var(--lava-1)",
    price: "$750",
    cadence: "/ month",
    summary: "For brands who want a steady presence without running it themselves.",
    points: [
      "Strategy audit to start",
      "Social management, end to end",
      "8 posts a month",
      "Monthly performance report",
    ],
    cta: "Start with Essentials",
    featured: false,
  },
  {
    no: "02",
    tag: "Growth",
    accent: "var(--lava-3)",
    price: "$2,000",
    cadence: "/ month",
    summary: "Full production and a calendar that stays ahead of you.",
    points: [
      "Everything in Essentials",
      "Content production, shot or briefed",
      "16 posts and 4 Reels a month",
      "Paid campaign management",
      "Bi-weekly strategy calls",
    ],
    cta: "Grow with us",
    featured: true,
  },
  {
    no: "03",
    tag: "Custom",
    accent: "var(--lava-5)",
    price: "Let's talk",
    cadence: "",
    summary: "For brands running multiple channels or bigger campaigns.",
    points: [
      "Multi-channel campaigns",
      "A dedicated team",
      "Quarterly strategic reviews",
      "Scoped to your goals",
    ],
    cta: "Book a call",
    featured: false,
  },
];

function Pricing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <header className="relative overflow-hidden px-6 pb-20 pt-44">
        <div className="brand-wash pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-screen-xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            What it costs
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.75rem,9vw,7rem)] italic leading-[0.88]">
            Simple monthly plans.
            <br />
            <span className="font-sans not-italic font-bold tracking-tight text-rainbow">
              Priced up front.
            </span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            One retainer a month, billed the same each time. Start on Essentials and move up when
            the work earns it. Three-month minimum, then month to month.
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            $500 onboarding · 3-month minimum · custom available
          </p>
        </div>
      </header>

      {/* Plans */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-screen-xl gap-px border border-border bg-border md:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.tag}
              className="relative flex flex-col bg-surface p-8 md:p-10"
            >
              <span
                className="absolute left-0 top-0 h-full w-1"
                style={{ background: p.accent }}
              />
              {p.featured && (
                <span className="absolute right-6 top-8 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  Most brands
                </span>
              )}

              <div className="flex items-baseline justify-between">
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.3em]"
                  style={{ color: p.accent }}
                >
                  {p.tag}
                </span>
                <span
                  className="font-display text-4xl italic opacity-30"
                  style={{ color: p.accent }}
                >
                  {p.no}
                </span>
              </div>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-5xl italic">{p.price}</span>
                {p.cadence && (
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {p.cadence}
                  </span>
                )}
              </div>

              <p className="mt-4 text-muted-foreground">{p.summary}</p>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <BrandStar
                      className="mt-1 size-2.5 shrink-0"
                      style={{ color: p.accent }}
                    />
                    {pt}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="group mt-10 inline-flex items-center justify-between gap-4 border border-border px-6 py-4 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-primary hover:text-primary"
              >
                {p.cta}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </article>
          ))}
        </div>

        {/* Web sits inside the retainer, or as a one-off build. */}
        <div className="mx-auto mt-px flex max-w-screen-xl flex-col gap-4 border border-border bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.3em]"
              style={{ color: "var(--lava-6)" }}
            >
              Web
            </span>
            <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight md:text-3xl">
              Landing pages, built in.
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Growth and Custom include a landing page with lead capture. Need a one-off build on
              its own? We'll quote it after a quick call.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center gap-4 bg-foreground px-8 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Ask about web
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Reassurance line */}
        <div className="mx-auto mt-20 flex max-w-screen-xl flex-col items-center gap-6 text-center">
          <BrandStar className="size-8 text-primary" />
          <h2 className="font-display text-3xl italic md:text-5xl">Not sure where to start?</h2>
          <p className="max-w-md text-muted-foreground">
            Tell us what you're trying to grow and we'll point you at the plan that fits. If none of
            them do, we'll build one that does.
          </p>
          <Link
            to="/contact"
            className="group mt-2 inline-flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
          >
            Talk to us
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

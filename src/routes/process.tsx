import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BrandStar } from "@/components/brand-star";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — Anoxia" },
      {
        name: "description",
        content:
          "Four steps from your first call to a feed that runs itself: strategy, production, distribution and reporting. Each phase has a timeline and a deliverable.",
      },
      { property: "og:title", content: "Process — Anoxia" },
      {
        property: "og:description",
        content: "How we work: strategy, production, distribution, reporting.",
      },
    ],
  }),
  component: Process,
});

const steps = [
  {
    no: "i",
    tag: "Strategy",
    when: "Week 1",
    accent: "var(--lava-1)",
    body: "We audit your feed and your numbers, then hand you a roadmap for the quarter ahead. You sign off before anything ships.",
    artefact: "A content roadmap you approve.",
  },
  {
    no: "ii",
    tag: "Production",
    when: "Ongoing",
    accent: "var(--lava-3)",
    body: "We shoot on location, or you send raw phone footage. Either way you get photos and Reels cut, captioned and ready to post.",
    artefact: "Ready-to-post assets, every week.",
  },
  {
    no: "iii",
    tag: "Distribution",
    when: "Ongoing",
    accent: "var(--lava-5)",
    body: "We schedule and post across the channels your audience actually uses, then reply to comments and DMs so nothing goes cold.",
    artefact: "A live posting calendar.",
  },
  {
    no: "iv",
    tag: "Reporting",
    when: "Monthly",
    accent: "var(--lava-6)",
    body: "Once a month we walk you through what moved, what stalled, and what we're changing next. You always know where the money goes.",
    artefact: "A monthly performance report.",
  },
];

function Process() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <header className="relative overflow-hidden px-6 pb-20 pt-44">
        <div className="brand-wash pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-screen-xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            How we work
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.75rem,9vw,7rem)] italic leading-[0.88]">
            Four steps,
            <br />
            <span className="font-sans not-italic font-bold tracking-tight text-rainbow">
              start to live.
            </span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            You see the whole path before you commit. Each phase runs on a fixed timeline and ends
            with something you can hold.
          </p>
        </div>
      </header>

      {/* Steps — editorial index with phase + deliverable columns */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-screen-xl divide-y divide-border border-y border-border">
          {steps.map((s) => (
            <article
              key={s.tag}
              className="grid gap-8 py-14 md:grid-cols-[auto_1fr_1fr] md:items-start md:gap-12"
            >
              {/* index + phase */}
              <div className="flex items-baseline gap-4 md:flex-col md:items-start md:gap-3">
                <span
                  className="font-display text-6xl italic md:text-8xl"
                  style={{ color: s.accent }}
                >
                  {s.no}
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                    {s.tag}
                  </span>
                  <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                    {s.when}
                  </span>
                </div>
              </div>

              {/* the work */}
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground md:pt-2">
                {s.body}
              </p>

              {/* the deliverable */}
              <div className="md:pt-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  You get
                </p>
                <p
                  className="mt-3 flex items-start gap-3 font-display text-xl italic md:text-2xl"
                  style={{ color: s.accent }}
                >
                  <BrandStar className="mt-2 size-3 shrink-0" style={{ color: s.accent }} />
                  {s.artefact}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Close */}
        <div className="mx-auto mt-20 flex max-w-screen-xl flex-col items-center gap-6 text-center">
          <BrandStar className="size-8 text-primary" />
          <h2 className="font-display text-4xl italic md:text-6xl">Start week one.</h2>
          <p className="max-w-md text-muted-foreground">
            The first strategy call is free. Tell us what you're growing and we'll map the roadmap
            from there.
          </p>
          <Link
            to="/contact"
            className="group mt-2 inline-flex items-center gap-4 bg-foreground px-10 py-5 font-mono text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Book the call
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

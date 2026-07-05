import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BrandStar } from "@/components/brand-star";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Anoxia" },
      {
        name: "description",
        content:
          "Content, social, web and strategy. One studio that turns raw footage and inconsistent posting into bookings on autopilot.",
      },
      { property: "og:title", content: "Services — Anoxia" },
      {
        property: "og:description",
        content: "Content · Social · Web · Strategy — a studio for ambitious brands.",
      },
    ],
  }),
  component: Services,
});

const pillars = [
  {
    no: "01",
    tag: "Content",
    pain: "Raw phone footage",
    title: "Reels that book clients.",
    accent: "var(--lava-1)",
    points: [
      "Monthly shot list, briefed to you",
      "Photo + video editing",
      "Captions and hashtags",
      "Ready-to-post deliverables",
    ],
  },
  {
    no: "02",
    tag: "Social",
    pain: "Inconsistent posting",
    title: "A calendar that compounds.",
    accent: "var(--lava-3)",
    points: [
      "3–4 posts per week, scheduled",
      "1 Reel per week, minimum",
      "Comment + DM replies daily",
      "Hashtag and trend research",
    ],
  },
  {
    no: "03",
    tag: "Web",
    pain: "DMs and missed leads",
    title: "Bookings, on autopilot.",
    accent: "var(--lava-5)",
    points: [
      "Landing page live in five days",
      "Lead capture and email flow",
      "Mobile-first, fast loading",
      "Link-in-bio setup",
    ],
  },
  {
    no: "04",
    tag: "Strategy",
    pain: "Guesswork",
    title: "Numbers you can act on.",
    accent: "var(--lava-6)",
    points: [
      "Monthly performance report",
      "Audience and content insights",
      "15-min strategy call each month",
      "Quarterly direction review",
    ],
  },
];

function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <header className="relative overflow-hidden px-6 pb-24 pt-44">
        <div className="brand-wash pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-screen-xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            What we do
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.75rem,9vw,7rem)] italic leading-[0.88]">
            Four services.
            <br />
            <span className="font-sans not-italic font-bold tracking-tight text-rainbow">
              One signal.
            </span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            Content, social, web and strategy under one roof — built to turn attention into
            bookings, not just likes.
          </p>
        </div>
      </header>

      {/* Pillars — an editorial, colour-coded index */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-screen-xl divide-y divide-border border-y border-border">
          {pillars.map((p) => (
            <article
              key={p.tag}
              className="group grid gap-8 py-16 md:grid-cols-[auto_1fr_1fr] md:items-start md:gap-12"
            >
              {/* index */}
              <div className="flex items-center gap-4 md:flex-col md:items-start">
                <span
                  className="font-display text-6xl italic md:text-8xl"
                  style={{ color: p.accent }}
                >
                  {p.no}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  {p.tag}
                </span>
              </div>

              {/* the pitch */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  The problem
                </p>
                <p className="mt-2 font-display text-2xl italic text-muted-foreground md:text-3xl">
                  {p.pain}
                </p>
                <h2 className="mt-6 font-sans text-3xl font-bold tracking-tight md:text-4xl">
                  {p.title}
                </h2>
              </div>

              {/* the deliverables */}
              <ul className="grid gap-3 md:pt-1">
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-3 border-l-2 pl-4 text-muted-foreground"
                    style={{ borderColor: p.accent }}
                  >
                    <BrandStar
                      className="size-3 shrink-0"
                      style={{ color: p.accent }}
                    />
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-20 flex max-w-screen-xl flex-col items-center gap-6 text-center">
          <BrandStar className="size-8 text-primary" />
          <h2 className="font-display text-4xl italic md:text-6xl">Want all four?</h2>
          <p className="max-w-md text-muted-foreground">
            The full studio runs content, social, web and strategy as one system — so everything
            compounds.
          </p>
          <Link
            to="/contact"
            className="group mt-2 inline-flex items-center gap-4 bg-foreground px-10 py-5 font-mono text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Start a project
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

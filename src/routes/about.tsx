import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import opener from "@/assets/brand/opener_v2.png.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Anoxia" },
      {
        name: "description",
        content:
          "Anoxia is a one-roof studio for ambitious brands — content, social, web and strategy moving at the same frequency. Based in Auckland, NZ.",
      },
      { property: "og:title", content: "About — Anoxia" },
      {
        property: "og:description",
        content: "The studio and the philosophy behind Anoxia.",
      },
      { property: "og:image", content: opener.url },
    ],
  }),
  component: About,
});

const stats = [
  { stat: "5 days", label: "Landing page live" },
  { stat: "3–4", label: "Posts per week" },
  { stat: "1+", label: "Reel per week" },
  { stat: "Monthly", label: "Performance report" },
];

const principles = [
  {
    no: "01",
    title: "We ship less",
    body: "Most of what could go in your feed shouldn't. We cut the filler and post the few things that earn a save or a booking.",
  },
  {
    no: "02",
    title: "We show up every week",
    body: "One post going viral is luck you can't repeat. A calendar you keep is one you can. We publish on schedule whether or not it's convenient.",
  },
  {
    no: "03",
    title: "We count bookings, not likes",
    body: "Likes don't pay you. We watch the path from a Reel to a DM to a booking, then fix wherever people drop off.",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <header className="px-6 pb-20 pt-44">
        <div className="mx-auto max-w-screen-xl">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
              01 / Hello
            </span>
            <h1 className="mt-6 font-display text-[clamp(3rem,9vw,7rem)] italic leading-[0.9]">
              Hi.
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              Anoxia runs content, social, web and strategy for a handful of brands at a time. One
              team handles all four, so the person cutting your Reels talks to the person building
              your landing page. You brief us once and the whole thing moves together.
            </p>
            <div className="mt-8 h-px w-24 bg-primary" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Social · Web · Content — Auckland, NZ
            </p>
          </div>
        </div>
      </header>

      <section className="border-y border-border px-6 py-16">
        <div className="mx-auto grid max-w-screen-xl grid-cols-2 gap-px bg-border md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-background p-8">
              <div className="font-mono text-3xl text-primary md:text-4xl">{s.stat}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-32">
        <div className="mx-auto max-w-screen-xl">
          <h2 className="mb-16 font-display text-4xl italic md:text-5xl">How we operate</h2>
          <div className="grid gap-px border border-border bg-border md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.no} className="bg-background p-10">
                <span className="block font-mono text-5xl italic text-muted-foreground/40">
                  {p.no}
                </span>
                <h3 className="mt-6 text-2xl font-bold">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

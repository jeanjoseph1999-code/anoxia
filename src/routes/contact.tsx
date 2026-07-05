import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site-header";
import { Sphere } from "@/components/sphere";
import { AnoxiaMark } from "@/components/anoxia-logo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Anoxia" },
      {
        name: "description",
        content:
          "Start a project with Anoxia. We take on a limited number of brands at a time. Tell us what you want to scale.",
      },
      { property: "og:title", content: "Contact — Anoxia" },
      {
        property: "og:description",
        content: "Your move. Tell us about your brand and what you want to grow.",
      },
    ],
  }),
  component: Contact,
});

const services = ["Content", "Social", "Web", "Strategy", "Full Studio"];

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState<string>("Full Studio");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <header className="relative overflow-hidden px-6 pb-16 pt-44">
        <Sphere className="pointer-events-none absolute -right-24 -top-10 size-96 opacity-40" />
        <div className="relative mx-auto max-w-screen-xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            06 / 06
          </span>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,7rem)] italic leading-[0.9]">
            your move.
          </h1>
        </div>
      </header>

      <section className="px-6 pb-32">
        <div className="mx-auto grid max-w-screen-xl gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-10">
            <p className="max-w-sm text-lg leading-relaxed text-muted-foreground">
              We take on a limited number of brands at a time so the work stays sharp. Tell us where
              you want to go and we'll map the first move.
            </p>
            <div className="flex flex-col gap-6 font-mono text-sm uppercase tracking-widest">
              <div>
                <div className="text-[10px] text-muted-foreground">Email</div>
                <a href="mailto:hello@anoxia.studio" className="hover:text-primary">
                  hello@anoxia.studio
                </a>
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">Based in</div>
                <span>Auckland, NZ — working worldwide</span>
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">Response time</div>
                <span>Within 48 hours</span>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="flex flex-col items-start justify-center gap-6 border border-border p-12">
              <Sphere className="size-20">
                <AnoxiaMark className="text-[7px]" />
              </Sphere>
              <h2 className="font-display text-3xl italic">Message received</h2>
              <p className="max-w-md text-muted-foreground">
                Thanks for reaching out. We'll review your brand and respond within 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid gap-8 md:grid-cols-2">
                <Field label="Name" name="name" placeholder="Your name" />
                <Field label="Email" name="email" type="email" placeholder="you@brand.com" />
              </div>
              <Field label="Brand" name="company" placeholder="Brand or business" />

              <div className="flex flex-col gap-3">
                <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Interested in
                </label>
                <div className="flex flex-wrap gap-3">
                  {services.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setService(s)}
                      className={`rounded-full px-5 py-2 font-mono text-xs uppercase tracking-widest ring-1 transition-all ${
                        service === s
                          ? "bg-primary text-primary-foreground ring-primary"
                          : "ring-border hover:ring-primary"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label
                  htmlFor="message"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
                >
                  What do you want to scale?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your brand and your goals."
                  className="resize-none border border-input bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-fit items-center gap-4 bg-foreground px-10 py-5 font-mono text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Send it
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <label
        htmlFor={name}
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="border border-input bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
      />
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { Sphere } from "@/components/sphere";
import { AnoxiaMark } from "@/components/anoxia-logo";

const social = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-surface px-6 pb-12 pt-28">
      <div className="mx-auto flex max-w-screen-xl flex-col items-center text-center">
        <Sphere className="size-44 animate-pulsate md:size-56">
          <AnoxiaMark className="text-[10px]" />
        </Sphere>

        <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
          06 / 06
        </p>
        <h2 className="mt-6 font-display text-6xl italic leading-none md:text-8xl">your move.</h2>

        <Link
          to="/contact"
          className="group mt-12 inline-flex items-center gap-4 bg-foreground px-10 py-5 font-mono text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Link in bio
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>

        <div className="mt-24 flex w-full flex-col justify-between gap-8 border-t border-border pt-8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:flex-row">
          <span>&copy; {new Date().getFullYear()} Anoxia</span>
          <div className="flex gap-8">
            {social.map((s) => (
              <a key={s.label} href={s.href} className="transition-colors hover:text-primary">
                {s.label}
              </a>
            ))}
          </div>
          <span>Social · Web · Content — Auckland, NZ</span>
        </div>
      </div>
    </footer>
  );
}

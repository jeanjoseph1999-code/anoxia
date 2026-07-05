import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnoxiaWordmark } from "@/components/anoxia-logo";

const links = [
  { to: "/services", label: "Services" },
  { to: "/process", label: "Process" },
  { to: "/pricing", label: "Pricing" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full px-6 py-6 mix-blend-difference">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between">
        <Link to="/" aria-label="Anoxia home">
          <AnoxiaWordmark />
        </Link>

        <div className="hidden items-center gap-12 font-mono text-[10px] uppercase tracking-[0.2em] md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="rounded-full px-5 py-2 ring-1 ring-foreground/30 transition-all hover:text-primary hover:ring-primary"
          >
            Start a project
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="font-mono text-[10px] uppercase tracking-[0.2em] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="mt-6 flex flex-col items-end gap-4 text-right font-mono text-sm uppercase tracking-[0.2em] md:hidden">
          {[...links, { to: "/contact", label: "Start a project" }].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

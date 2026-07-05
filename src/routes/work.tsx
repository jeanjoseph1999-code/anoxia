import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BrandStar } from "@/components/brand-star";
import profile from "@/assets/brand/anoxia-profile-pic.png.asset.json";
import cover from "@/assets/brand/carousel_v2_1_cover.png.asset.json";
import content from "@/assets/brand/carousel_v2_2_content.png.asset.json";
import social from "@/assets/brand/carousel_v2_3_social.png.asset.json";
import web from "@/assets/brand/carousel_v2_4_web.png.asset.json";
import strategy from "@/assets/brand/carousel_v2_5_strategy.png.asset.json";
import cta from "@/assets/brand/carousel_v2_6_cta.png.asset.json";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Anoxia" },
      {
        name: "description",
        content:
          "Anoxia's own feed — our personal project. Client work is private for now; here's what we post for ourselves.",
      },
      { property: "og:title", content: "Work — Anoxia" },
      {
        property: "og:description",
        content: "Our personal project — the Anoxia feed.",
      },
      { property: "og:image", content: cover.url },
    ],
  }),
  component: Work,
});

const posts = [cover.url, content.url, social.url, web.url, strategy.url, cta.url];

function Work() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <header className="relative px-6 pb-12 pt-44 text-center">
        <div className="brand-wash pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            03 / Our personal project
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.5rem,7vw,5rem)] italic leading-[0.95]">
            we practise
            <br />
            <span className="text-rainbow">what we post.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-md text-muted-foreground">
            Client work stays private for now. So here's our own feed — the studio,
            building in public.
          </p>
        </div>
      </header>

      {/* The phone — our Instagram, our posts. */}
      <section className="flex justify-center px-6 pb-32">
        <PhoneFrame posts={posts} />
      </section>

      <SiteFooter />
    </div>
  );
}

/**
 * Counts up to a base figure once in view, then keeps ticking upward — we're
 * growing, so the number never settles.
 */
function useLiveFollowers(base = 2412, duration = 1800) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const lastValue = useRef(-1);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let raf = 0;
    const commit = (next: number) => {
      if (next !== lastValue.current) {
        lastValue.current = next;
        setValue(next);
      }
    };

    const run = () => {
      if (started.current) return;
      started.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(elapsed / duration, 1);
        if (t < 1) {
          const eased = 1 - Math.pow(1 - t, 3);
          commit(Math.round(eased * base));
        } else {
          // Keep growing forever — visibly past 2.4k instead of settling there.
          commit(base + Math.floor((elapsed - duration) / 120));
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && run()),
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [base, duration]);

  return { value, ref };
}

function formatCount(n: number) {
  return n.toLocaleString("en-US");
}

function PhoneFrame({ posts }: { posts: string[] }) {
  const followers = useLiveFollowers(2412);

  return (
    <div className="relative w-full max-w-[380px]">
      {/* glow behind the device */}
      <div className="brand-conic absolute inset-0 -z-10 scale-110 rounded-[3.5rem] opacity-30 blur-3xl" />

      <div className="relative overflow-hidden rounded-[3rem] border border-border bg-[oklch(0.1_0.01_265)] p-3 shadow-2xl ring-1 ring-white/5">
        {/* screen */}
        <div className="relative overflow-hidden rounded-[2.3rem] bg-background">
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-[oklch(0.1_0.01_265)]" />

          {/* status bar */}
          <div className="flex items-center justify-between px-6 pb-2 pt-3 font-mono text-[10px] text-foreground/70">
            <span>9:41</span>
            <span className="tracking-widest">5G ◢ ▮</span>
          </div>

          {/* IG top bar */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="inline-flex items-center font-display text-lg italic">
              anoxia__studio
            </span>
            <div className="flex gap-4 text-foreground/70">
              <span className="text-lg leading-none">＋</span>
              <span className="text-lg leading-none">☰</span>
            </div>
          </div>

          {/* profile header */}
          <div className="px-4 pt-4">
            <div className="flex items-center gap-5">
              {/* spinning multicolour ring; profile image stays still inside it */}
              <div className="relative size-[4.75rem] shrink-0">
                <div className="brand-conic animate-spin-slow absolute inset-0 rounded-full" />
                <img
                  src={profile.url}
                  alt="Anoxia profile"
                  className="absolute inset-[3px] size-[calc(100%-6px)] rounded-full bg-background object-cover"
                />
              </div>
              <div ref={followers.ref} className="flex flex-1 justify-around text-center">
                <div>
                  <p className="text-sm font-bold">6</p>
                  <p className="text-[11px] text-muted-foreground">posts</p>
                </div>
                <div>
                  <p className="text-sm font-bold tabular-nums text-primary">
                    {formatCount(followers.value)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">followers</p>
                </div>
                <div>
                  <p className="text-sm font-bold">88</p>
                  <p className="text-[11px] text-muted-foreground">following</p>
                </div>
              </div>
            </div>

            <div className="mt-3">
              <BrandStar className="size-3 text-primary" />
              <p className="mt-1 text-sm font-semibold">ANOXIA STUDIO</p>
              <p className="text-[12px] text-muted-foreground">Strategy. Content. Growth.</p>
              <p className="mt-1 text-[12px]">A studio for ambitious brands.</p>
              <p className="text-[12px] text-primary">Auckland, NZ · your move →</p>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 rounded-md bg-foreground py-1.5 text-[12px] font-semibold text-background">
                Follow
              </button>
              <button className="flex-1 rounded-md border border-border py-1.5 text-[12px] font-semibold">
                Message
              </button>
            </div>
          </div>

          {/* tab row */}
          <div className="mt-4 grid grid-cols-3 border-y border-border text-center text-foreground/70">
            <span className="border-b-2 border-foreground py-2 text-sm">▦</span>
            <span className="py-2 text-sm">▷</span>
            <span className="py-2 text-sm">𖣓</span>
          </div>

          {/* post grid — our actual posts */}
          <div className="grid grid-cols-3 gap-[2px] pb-6">
            {posts.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Anoxia post ${i + 1}`}
                loading="lazy"
                width={400}
                height={400}
                className="aspect-square w-full object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

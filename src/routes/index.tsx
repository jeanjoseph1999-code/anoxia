import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  type MotionValue,
} from "motion/react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Sphere } from "@/components/sphere";

import { BrandStar } from "@/components/brand-star";
import cover from "@/assets/brand/carousel_v2_1_cover.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anoxia — A studio for ambitious brands" },
      {
        name: "description",
        content:
          "A social, web and content studio for ambitious brands. We turn raw footage, inconsistent posting and missed leads into bookings on autopilot.",
      },
      { property: "og:title", content: "Anoxia — A studio for ambitious brands" },
      {
        property: "og:description",
        content: "Social · Web · Content. Based in Auckland, NZ.",
      },
      { property: "og:image", content: cover.url },
    ],
  }),
  component: Index,
});

const services = [
  {
    no: "02",
    tag: "Content",
    pain: "Raw phone footage",
    title: "Reels that book clients.",
    accent: "var(--lava-1)",
  },
  {
    no: "03",
    tag: "Social",
    pain: "Inconsistent posting",
    title: "A calendar that compounds.",
    accent: "var(--lava-3)",
  },
  {
    no: "04",
    tag: "Web",
    pain: "DMs and missed leads",
    title: "Bookings, on autopilot.",
    accent: "var(--lava-5)",
  },
  {
    no: "05",
    tag: "Strategy",
    pain: "Guesswork",
    title: "Numbers you can act on.",
    accent: "var(--lava-6)",
  },
];

const outcomes = [
  { figure: "3×", label: "More engagement", note: "In your first 90 days.", accent: "var(--lava-1)" },
  { figure: "10+", label: "Leads a month", note: "Once the funnel is running.", accent: "var(--lava-3)" },
  { figure: "1", label: "Brand voice", note: "Consistent across every channel.", accent: "var(--lava-5)" },
  { figure: "0", label: "Guesswork", note: "Monthly numbers, monthly reviews.", accent: "var(--lava-6)" },
];

const LAVA = [
  "var(--lava-1)",
  "var(--lava-2)",
  "var(--lava-3)",
  "var(--lava-4)",
  "var(--lava-5)",
  "var(--lava-6)",
];

// A single shard of the sphere, flung outward as the orb detonates on scroll.
type ShardSpec = {
  angle: number;
  dist: number;
  size: number;
  color: string;
  spin: number;
  radius: number;
};

// Motion (v12) does not write `opacity` to the DOM when it's bound through
// `style` on a scroll-linked MotionValue (transforms update fine, opacity stays
// frozen). We bind opacity imperatively so fades actually run on scroll.
function useOpacityRef<T extends HTMLElement>(opacity: MotionValue<number>) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const apply = (v: number) => {
      if (ref.current) ref.current.style.opacity = String(v);
    };
    apply(opacity.get());
    return opacity.on("change", apply);
  }, [opacity]);
  return ref;
}

// A plain (non-transformed) element whose opacity is driven by a MotionValue.
function FadeSpan({
  opacity,
  className,
  children,
}: {
  opacity: MotionValue<number>;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useOpacityRef<HTMLSpanElement>(opacity);
  return (
    <span ref={ref} className={className} style={{ opacity: opacity.get() }}>
      {children}
    </span>
  );
}

function Shard({ spec, progress }: { spec: ShardSpec; progress: MotionValue<number> }) {
  // Detonate at ~45% scroll — a sharp burst of colour dots.
  const x = useTransform(progress, [0.45, 0.82], [0, Math.cos(spec.angle) * spec.dist]);
  const y = useTransform(progress, [0.45, 0.82], [0, Math.sin(spec.angle) * spec.dist]);
  const opacity = useTransform(progress, [0.44, 0.5, 0.74, 0.9], [0, 1, 1, 0]);
  const scale = useTransform(progress, [0.45, 0.55, 0.82], [0, 1, 0.6]);
  const ref = useOpacityRef<HTMLSpanElement>(opacity);

  return (
    <motion.span
      ref={ref}
      style={{
        x,
        y,
        scale,
        opacity: opacity.get(),
        width: `${spec.size}px`,
        height: `${spec.size}px`,
        borderRadius: "9999px",
        backgroundColor: spec.color,
        boxShadow: `0 0 12px 1px ${spec.color}`,
      }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-screen will-change-transform"
    />
  );
}

function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // The orb holds, then detonates at ~45% and scales away to reveal the studio.
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1.5, 11]);
  const sphereOpacity = useTransform(scrollYProgress, [0, 0.44, 0.54], [1, 1, 0]);
  // The ANO·IA lettering fades out very early (before it can pixelate); the
  // brand star is an SVG, so it stays razor-sharp at any scale and lingers
  // until the detonation.
  const lettersOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const starOpacity = useTransform(scrollYProgress, [0.42, 0.5], [1, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.28], [0, -40]);
  const revealOpacity = useTransform(scrollYProgress, [0.6, 0.95], [0, 1]);
  const revealY = useTransform(scrollYProgress, [0.6, 0.95], [60, 0]);

  // Imperative opacity refs (see useOpacityRef for why).
  const introTopRef = useOpacityRef<HTMLDivElement>(introOpacity);
  const introBottomRef = useOpacityRef<HTMLDivElement>(introOpacity);
  const scrollHintRef = useOpacityRef<HTMLDivElement>(introOpacity);
  const sphereRef = useOpacityRef<HTMLDivElement>(sphereOpacity);
  const revealRef = useOpacityRef<HTMLDivElement>(revealOpacity);

  // Sphere follows the cursor — a gentle 3D tilt toward the pointer.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawY, { stiffness: 60, damping: 14 });
  const rotateY = useSpring(rawX, { stiffness: 60, damping: 14 });

  function handlePointer(e: React.PointerEvent<HTMLDivElement>) {
    const px = e.clientX / window.innerWidth - 0.5;
    const py = e.clientY / window.innerHeight - 0.5;
    rawX.set(px * 55);
    rawY.set(-py * 55);
  }

  // Explosion debris — a colourful spray of small dots, generated once.
  const shards = useMemo<ShardSpec[]>(() => {
    // Deterministic pseudo-random so SSR and client render identically.
    const rand = (n: number) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: 60 }).map((_, i) => {
      const angle = rand(i + 1) * Math.PI * 2;
      const dist = 220 + rand(i + 2) * 560;
      const size = Math.round(4 + rand(i + 3) * 9);
      return {
        angle,
        dist,
        size,
        color: LAVA[i % LAVA.length],
        spin: 0,
        radius: size,
      };
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Scroll stage: sphere enters spinning + tracking the cursor, then detonates */}
      <section ref={heroRef} className="relative h-[300vh]">
        <div
          onPointerMove={handlePointer}
          className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6"
        >
          {/* soft colour wash behind everything */}
          <div className="brand-wash pointer-events-none absolute inset-0 opacity-70" />

          <motion.div
            ref={introTopRef}
            style={{ opacity: introOpacity.get(), y: introY }}
            className="pointer-events-none absolute left-6 top-28 z-10 max-w-xs md:left-12"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
              01 / Hello
            </span>
            <h1 className="mt-4 font-display text-6xl italic leading-[0.95] md:text-8xl">Hi.</h1>
          </motion.div>

          {/* explosion debris layer */}
          <div className="pointer-events-none absolute inset-0">
            {shards.map((spec, i) => (
              <Shard key={i} spec={spec} progress={scrollYProgress} />
            ))}
          </div>

          <motion.div
            ref={sphereRef}
            style={{
              scale,
              opacity: sphereOpacity.get(),
              rotateX,
              rotateY,
              transformPerspective: 900,
            }}
            className="will-change-transform"
          >
            <Sphere className="size-[min(64vw,30rem)]">
              <div className="flex flex-col items-center gap-[0.32em] font-sans text-[12px] font-light leading-none tracking-0 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] md:text-base">
                <FadeSpan opacity={lettersOpacity}>A</FadeSpan>
                <FadeSpan opacity={lettersOpacity}>N</FadeSpan>
                <FadeSpan opacity={lettersOpacity}>O</FadeSpan>
                <FadeSpan opacity={starOpacity} className="my-[0.05em] block">
                  <BrandStar className="size-[1.3em]" />
                </FadeSpan>
                <FadeSpan opacity={lettersOpacity}>I</FadeSpan>
                <FadeSpan opacity={lettersOpacity}>A</FadeSpan>
              </div>
            </Sphere>
          </motion.div>

          <motion.div
            ref={introBottomRef}
            style={{ opacity: introOpacity.get(), y: introY }}
            className="pointer-events-none absolute bottom-16 right-6 z-10 max-w-xs text-right md:right-12"
          >
            <p className="font-display text-2xl italic leading-snug md:text-3xl">
              A studio for
              <br />
              ambitious brands.
            </p>
            <div className="mt-5 ml-auto h-px w-24 brand-conic" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Social · Web · Content
              <br />
              Auckland, NZ
            </p>
          </motion.div>

          <motion.div
            ref={scrollHintRef}
            style={{ opacity: introOpacity.get() }}
            className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
          >
            scroll to detonate ↓
          </motion.div>

          {/* What we actually do — revealed as the sphere blows apart */}
          <motion.div
            ref={revealRef}
            style={{ opacity: revealOpacity.get(), y: revealY }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
              01 / 06
            </span>
            <h2 className="mt-6 font-display text-5xl italic leading-[0.95] md:text-8xl">
              what <span className="not-italic font-sans font-bold">we</span>
              <br />
              <span className="text-rainbow">actually</span>{" "}
              <span className="font-sans font-bold not-italic">DO.</span>
            </h2>
            <p className="mt-8 max-w-md text-muted-foreground">
              Four moving parts, one studio. Keep scrolling to see exactly what you get.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kinetic brand band — breaks the rhythm after the sphere expands */}
      <section className="overflow-hidden border-y border-border bg-surface py-6">
        <div className="flex w-max animate-marquee items-center gap-8 font-display text-3xl italic md:text-5xl">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-rainbow">Content</span>
              <BrandStar className="size-5 md:size-7" style={{ color: LAVA[1] }} />
              <span className="text-rainbow">Social</span>
              <BrandStar className="size-5 md:size-7" style={{ color: LAVA[2] }} />
              <span className="text-rainbow">Web</span>
              <BrandStar className="size-5 md:size-7" style={{ color: LAVA[4] }} />
              <span className="text-rainbow">Strategy</span>
              <BrandStar className="size-5 md:size-7" style={{ color: LAVA[5] }} />
            </span>
          ))}
        </div>
      </section>

      {/* What we do — a compact 2×2 grid, deliberately different from /services */}
      <section className="relative px-6 py-28 md:py-40">
        <div className="brand-wash pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-screen-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
                01 / The studio
              </span>
              <h2 className="mt-5 max-w-xl font-display text-4xl italic leading-[1] md:text-6xl">
                One studio. <span className="text-rainbow">Four moving parts.</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
            >
              Full services →
            </Link>
          </div>

          <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.tag}
                className="group relative overflow-hidden bg-surface p-8 md:p-12"
              >
                <span
                  className="absolute left-0 top-0 h-full w-1"
                  style={{ background: s.accent }}
                />
                <div className="flex items-baseline justify-between">
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.3em]"
                    style={{ color: s.accent }}
                  >
                    {s.tag}
                  </span>
                  <span
                    className="font-display text-5xl italic opacity-30 transition-opacity group-hover:opacity-70"
                    style={{ color: s.accent }}
                  >
                    {s.no}
                  </span>
                </div>
                <p className="mt-6 font-display text-lg italic text-muted-foreground">
                  {s.pain}
                </p>
                <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight md:text-3xl">
                  {s.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What changes — outcomes, straight from the numbers we report */}
      <section className="border-t border-border px-6 py-28 md:py-36">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
                01 / What changes
              </span>
              <h2 className="mt-5 max-w-xl font-display text-4xl italic leading-[1] md:text-6xl">
                What <span className="text-rainbow">success</span> looks like.
              </h2>
            </div>
            <Link
              to="/process"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
            >
              How we get there →
            </Link>
          </div>

          <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((o) => (
              <div key={o.label} className="bg-surface p-8 md:p-10">
                <div className="font-display text-6xl italic md:text-7xl" style={{ color: o.accent }}>
                  {o.figure}
                </div>
                <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.25em]">
                  {o.label}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{o.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof line */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center gap-8 text-center">
          <p className="max-w-3xl font-display text-2xl italic leading-snug text-muted-foreground md:text-4xl">
            We turn raw footage, inconsistent posting and missed leads into{" "}
            <span className="text-rainbow not-italic font-sans font-bold">bookings on autopilot.</span>
          </p>
          <Link
            to="/work"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
          >
            See the work →
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

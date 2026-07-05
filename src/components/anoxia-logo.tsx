import { BrandStar } from "@/components/brand-star";

type AnoxiaMarkProps = {
  className?: string;
};

/**
 * Stacked ANO✳IA brand mark — the star reads as the "X" in ANOXIA.
 * Matches the profile mark: each letter is vertically stacked, with the brand
 * star between O and I. Override colour via className.
 */
export function AnoxiaMark({ className }: AnoxiaMarkProps) {
  return (
    <span
      className={`flex flex-col items-center gap-[0.32em] font-sans font-light leading-none tracking-0 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] ${className ?? ""}`}
      aria-label="Anoxia"
    >
      <span>A</span>
      <span>N</span>
      <span>O</span>
      <BrandStar className="my-[0.05em] size-[1.08em]" />
      <span>I</span>
      <span>A</span>
    </span>
  );
}

export function AnoxiaWordmark({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center font-display text-2xl italic tracking-tight ${className ?? ""}`}
    >
      ano
      <BrandStar className="mx-[0.05em] size-[0.62em] -translate-y-[0.02em] text-primary" />
      ia
    </span>
  );
}

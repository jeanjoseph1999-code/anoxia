import type { ReactNode } from "react";

type SphereProps = {
  /** Tailwind size classes, e.g. "size-64 md:size-80". */
  className?: string;
  /** Centered, non-spinning overlay (usually the brand mark). */
  children?: ReactNode;
  /** Spin the colour field continuously. */
  spin?: boolean;
};

/**
 * The ANOXIA brand sphere — a lava-lamp orb.
 * A field of blurred colour blobs drifts and slowly rotates inside the orb,
 * while a fixed specular sheen keeps it reading as a 3D sphere.
 */
export function Sphere({ className, children, spin = true }: SphereProps) {
  return (
    <div className={`relative aspect-square rounded-full sphere-glow ${className ?? ""}`}>
      <div className={`absolute inset-0 sphere-surface ${spin ? "animate-spin-slow" : ""}`}>
        <span className="lava-blob lava-1" />
        <span className="lava-blob lava-2" />
        <span className="lava-blob lava-3" />
        <span className="lava-blob lava-4" />
        <span className="lava-blob lava-5" />
        <span className="lava-blob lava-6" />
      </div>
      <div className="absolute inset-0 sphere-sheen" />
      {children ? (
        <div className="absolute inset-0 grid place-items-center">
          {/* soft dark halo so the brand mark stays legible over bright blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 size-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.1 0.03 270 / 0.85) 0%, oklch(0.1 0.03 270 / 0.55) 45%, transparent 72%)",
            }}
          />
          <div className="relative">{children}</div>
        </div>
      ) : null}
    </div>
  );
}

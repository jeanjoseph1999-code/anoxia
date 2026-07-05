type BrandStarProps = {
  className?: string;
  style?: React.CSSProperties;
};

/**
 * The ANOXIA star — the simple six-armed asterisk lifted from the brand
 * profile mark. Three rounded bars crossing at the centre. This replaces every
 * literal "*" across the site so the glyph stays consistent.
 * Inherits `currentColor`, so colour it with a text-* class on the element.
 */
export function BrandStar({ className, style }: BrandStarProps) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      role="img"
      aria-label="star"
      className={className}
      style={style}
      fill="currentColor"
    >
      {[0, 60, 120].map((angle) => (
        <rect
          key={angle}
          x={-7}
          y={-46}
          width={14}
          height={92}
          rx={7}
          transform={`rotate(${angle})`}
        />
      ))}
    </svg>
  );
}

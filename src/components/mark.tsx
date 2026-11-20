type MarkVariant = "brand" | "onDark" | "mono";

export function Mark({
  className,
  variant = "brand",
}: {
  className?: string;
  variant?: MarkVariant;
}) {
  // Gold far range, navy near range — same silhouette as the business card.
  // On navy, one shared opacity made the ranges collapse into a single shape.
  // Split the wash so the far range stays lighter than the near range.
  const farClass =
    variant === "mono" ? "fill-current opacity-[0.10]" : "fill-accent";
  const nearClass =
    variant === "brand"
      ? "fill-primary"
      : variant === "onDark"
        ? "fill-primary-foreground"
        : "fill-current opacity-[0.22]";

  return (
    <svg
      viewBox="0 0 90 46"
      aria-hidden="true"
      className={className}
    >
      {/* Far range: gold peaks that show on the left flank and in the saddle. */}
      <path className={farClass} d="M1 46 L16 20 L26 32 L42 8 L68 46 Z" />
      {/* Near range: two navy peaks, the right one is the summit. */}
      <path className={nearClass} d="M6 46 L32 12 L44 30 L66 4 L89 46 Z" />
    </svg>
  );
}

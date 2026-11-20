type MarkVariant = "brand" | "onDark" | "wash";

export function Mark({
  className,
  variant = "brand",
}: {
  className?: string;
  variant?: MarkVariant;
}) {
  const isWash = variant === "wash";

  return (
    <svg
      viewBox="-2 -2 94 50"
      aria-hidden="true"
      overflow="visible"
      className={className}
    >
      {/* Far range sits behind. Opaque navy in front so this gold cannot darken it. */}
      <path
        className={isWash ? "fill-accent/50" : "fill-accent"}
        d="M1 46 L16 20 L26 32 L42 8 L68 46 Z"
      />
      <path
        className={
          variant === "onDark"
            ? "fill-primary-foreground"
            : isWash
              ? "fill-primary stroke-background"
              : "fill-primary"
        }
        d="M6 46 L32 12 L44 30 L66 4 L89 46 Z"
        strokeLinejoin={isWash ? "round" : undefined}
        strokeLinecap={isWash ? "round" : undefined}
        strokeWidth={isWash ? 0.55 : undefined}
      />
    </svg>
  );
}

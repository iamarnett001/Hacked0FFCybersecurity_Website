export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      {/* Twin peaks and a ridgeline — the climb, then the view. */}
      <path
        d="M3 24 L12 9 L16 15.5 L21.5 6 L29 24"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M3 24 H29"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <circle cx="21.5" cy="6" r="1.55" fill="currentColor" />
    </svg>
  );
}

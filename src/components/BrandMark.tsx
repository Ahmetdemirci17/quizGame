interface BrandMarkProps {
  className?: string;
}

/**
 * Minimal organic squircle-shield mark in Apple icon language.
 */
export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <rect
        width="36"
        height="36"
        rx="10"
        className="fill-foreground"
      />
      <path
        d="M18 8C22.4 8 26 9.5 26 11V17.4C26 22.3 22.5 26.3 18 28.2C13.5 26.3 10 22.3 10 17.4V11C10 9.5 13.6 8 18 8Z"
        className="fill-background/14 stroke-background"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="17.3" r="3.2" className="fill-primary" />
    </svg>
  );
}

/** Small line icons, drawn on a 24-unit grid. */
type P = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const BagIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 8h14l-1.2 11.1a1.6 1.6 0 0 1-1.6 1.4H7.8a1.6 1.6 0 0 1-1.6-1.4z" />
    <path d="M9 10V7a3 3 0 0 1 6 0v3" />
  </svg>
);

export const ArrowIcon = ({ className, dir = "right" }: P & { dir?: "left" | "right" }) => (
  <svg {...base} className={className} style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const PlusIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 16 16" className={className}>
    <path d="M4 8h8M8 4v8" />
  </svg>
);

export const MinusIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 16 16" className={className}>
    <path d="M4 8h8" />
  </svg>
);

export const CloseIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const MenuIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 8h16M4 16h10" />
  </svg>
);

export const CheckIcon = ({ className }: P) => (
  <svg {...base} strokeWidth={2.4} className={className}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.5-.7-2.2-1.4-.6-.5-1-1.2-1.2-1.6-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"
    />
  </svg>
);

/** Brand mark: a little cake with a candle. */
export const CakeMark = ({ className }: P) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden>
    <path d="M20 4c1.8 2 2.3 3.6 1.4 4.8a1.8 1.8 0 0 1-2.8 0C17.7 7.6 18.2 6 20 4z" fill="#F6C96F" />
    <rect x="18.8" y="10" width="2.4" height="6" rx="1.2" fill="currentColor" />
    <path
      d="M7 22a13 4.5 0 0 1 26 0v9.5c0 2.5-5.8 4.5-13 4.5S7 34 7 31.5z"
      fill="currentColor"
      opacity=".95"
    />
    <path
      d="M7 22c0 2.5 5.8 4.5 13 4.5S33 24.5 33 22v3.2c0 1.6-1.6 2.6-3.2 1.7-1.3-.8-2.6.6-4 .9-1.6.4-2.6-1.2-4.2-.8-1.4.4-2.6 1.4-4 .9-1.5-.5-2.4-1.7-3.9-1.1-1.4.6-2.9.3-3.6-.8-.5-.8-2.1-.4-3.1.1z"
      fill="#fff"
      opacity=".85"
    />
  </svg>
);

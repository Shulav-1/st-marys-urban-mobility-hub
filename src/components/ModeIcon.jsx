// Small hand-drawn-style line icons per mode, avoiding a generic icon
// font/library so the four glyphs feel purpose-made for this app.
const PATHS = {
  bus: (
    <>
      <rect x="3" y="6" width="18" height="11" rx="2" />
      <path d="M3 12h18" />
      <circle cx="7.5" cy="19.5" r="1.5" />
      <circle cx="16.5" cy="19.5" r="1.5" />
      <path d="M6 6V4h12v2" />
    </>
  ),
  rail: (
    <>
      <rect x="5" y="3" width="14" height="14" rx="3" />
      <path d="M5 11h14" />
      <circle cx="9" cy="14" r="1" />
      <circle cx="15" cy="14" r="1" />
      <path d="M8 21l-2-3M16 21l2-3" />
    </>
  ),
  cycle: (
    <>
      <circle cx="6" cy="17" r="3.2" />
      <circle cx="18" cy="17" r="3.2" />
      <path d="M6 17l4-9h4l4 9" />
      <path d="M10 8h3M10 8l3 5h5" />
    </>
  ),
  walk: (
    <>
      <circle cx="13" cy="4.5" r="1.7" />
      <path d="M11 8l-2 4 3 2-1 6M11 8l4 1 2 4M12 12l4 1 2 5" />
    </>
  ),
};

export default function ModeIcon({ mode, size = 22, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[mode] || PATHS.walk}
    </svg>
  );
}

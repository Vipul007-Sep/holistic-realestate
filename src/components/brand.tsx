/**
 * Brand details drawn from the official logo.
 * The logo files themselves are never altered: see public/brand/.
 */

/** The gold ribbon, echoing the curved bridge in the logo monogram. */
export function Arc({ className = "", strokeWidth = 2.4 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 800 260" aria-hidden="true" focusable="false" fill="none">
      <path
        d="M0 260C140 60 360-10 560 40c100 26 180 110 240 210"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M0 260C150 90 360 20 560 70c90 24 170 100 230 186l10-6C740 150 660 66 560 40 360-10 140 60 0 260Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Three pillars, from the logo's three towers. Use as a small section marker. */
export function Pillars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex h-8 items-end gap-[5px] ${className}`} aria-hidden="true">
      <i className="block h-[60%] w-[7px] bg-emerald" />
      <i className="block h-[82%] w-[7px] bg-gold" />
      <i className="block h-full w-[7px] bg-emerald" />
    </span>
  );
}

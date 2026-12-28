/** A single arch: the brand's smallest unit, used in the logo, portraits and article art. */
export function ArchMark({ className, strokeWidth = 1.5 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 40 48" className={className} fill="none" aria-hidden="true">
      <path d="M6 46 V20 A14 14 0 0 1 34 20 V46" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M12 46 V21 A8 8 0 0 1 28 21 V46" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" opacity="0.6" />
      <path d="M20 3 L23 6 L20 9 L17 6 Z" fill="currentColor" />
    </svg>
  );
}

export const LEASED_LINE_PERSON_GLOW_CLASS =
  "[filter:drop-shadow(0_0_8px_rgba(148,197,255,0.26))_drop-shadow(0_0_20px_rgba(30,58,138,0.22))]";

export function LeasedLinePersonAura() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-visible"
    >
      {/* Soft radial cool slate-blue ambient backlight behind the person cutout */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_62%_at_52%_58%,rgba(96,165,250,0.14)_0%,rgba(30,58,138,0.10)_45%,transparent_75%)]" />
    </div>
  );
}

type ChapterKickerProps = {
  chapter?: string;
  label: string;
  accent?: "crimson" | "cobalt" | "slate";
};

const accentClass = {
  crimson: "text-[#B91C1C]",
  cobalt: "text-[#1D4ED8]",
  slate: "text-slate-500",
} as const;

/** Maglr-style chapter marker: 01 · Label — adapted to light civic theme. */
export default function ChapterKicker({
  chapter,
  label,
  accent = "crimson",
}: ChapterKickerProps) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-[0.18em] sm:text-[0.8125rem] ${accentClass[accent]}`}
    >
      {chapter ? (
        <>
          <span className="tabular-nums tracking-[0.12em]">{chapter}</span>
          <span className="font-light text-slate-300" aria-hidden>
            /
          </span>
        </>
      ) : null}
      <span>{label}</span>
    </p>
  );
}

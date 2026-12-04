import { getLiterature } from "@/lib/data";

type EvidenceSectionProps = {
  /** Use page-level h1 on dedicated routes; keep h2 on the scroll homepage. */
  standalone?: boolean;
};

export default async function EvidenceSection({
  standalone = false,
}: EvidenceSectionProps) {
  const studies = await getLiterature();
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#1D4ED8]">
          Peer-reviewed evidence
        </p>
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
          Charlotte LYNX Blue Line
        </Title>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600">
          Econometric findings from Charlotte&apos;s existing light-rail
          corridor inform Red Line station-area policy. These studies measure
          capitalization around the Blue Line — they are not causal forecasts
          for the unbuilt Red Line.
        </p>
      </header>

      <div className="grid gap-6">
        {studies.map((study) => (
          <article
            key={study.id}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">
                  {study.authors} · {study.year}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-slate-800">
                  {study.title}
                </h3>
                <p className="mt-1 text-sm italic text-slate-500">
                  {study.journal}
                </p>
              </div>
              <span className="rounded-md bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                {study.corridor}
              </span>
            </div>

            <p className="mt-4 inline-block rounded-md bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800">
              {study.headline_metric}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {study.summary}
            </p>

            <div className="mt-4 border-l-2 border-[#B91C1C] pl-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                Red Line implication
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {study.red_line_implication}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

import ChapterKicker from "@/components/ChapterKicker";
import { getLiterature } from "@/lib/data";
import type { LiteratureTable } from "@/lib/types";

type EvidenceSectionProps = {
  /** Use page-level h1 on dedicated routes; keep h2 on the scroll homepage. */
  standalone?: boolean;
  chapter?: string;
};

function StudyTable({ table }: { table: LiteratureTable }) {
  return (
    <figure className="mt-6">
      <figcaption className="mb-2 max-w-[68ch] text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-slate-500">
        {table.caption}
      </figcaption>
      <div className="rlim-table-scroll rlim-evidence-table">
        <table>
          <thead>
            <tr>
              {table.columns.map((col) => (
                <th key={col} scope="col">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={`${table.caption}-${i}`}>
                {row.map((cell, j) => (
                  <td key={`${i}-${j}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote ? (
        <p className="mt-2 max-w-[68ch] text-[0.8125rem] text-slate-500">
          {table.footnote}
        </p>
      ) : null}
    </figure>
  );
}

export default async function EvidenceSection({
  standalone = false,
  chapter,
}: EvidenceSectionProps) {
  const { studies, methodological_note } = await getLiterature();
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-10 sm:space-y-12">
      <header className="max-w-[42rem] space-y-4">
        <ChapterKicker
          chapter={chapter}
          label="Peer-reviewed evidence"
          accent="cobalt"
        />
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-[2rem] lg:text-[2.25rem]">
          Charlotte LYNX Blue Line
        </Title>
        <p className="max-w-[68ch] text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-[1.55]">
          Billings, Yan, Bardaka, and related Charlotte work supply the
          mechanisms behind the Policy Brief: neighborhood capitalization,
          freight-corridor phases, anticipation timing, and urban–suburban
          sorting. They measure Blue Line outcomes, and therefore do not act as
          a 1:1 for the upcoming Red Line.
        </p>
      </header>

      {methodological_note ? (
        <aside className="max-w-[68ch] border-l-2 border-slate-300 bg-slate-50/80 px-5 py-4">
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-slate-500">
            How to use these studies
          </p>
          <p className="mt-2 text-[0.9875rem] leading-relaxed text-slate-600">
            {methodological_note}
          </p>
        </aside>
      ) : null}

      <div className="grid gap-10 sm:gap-12">
        {studies.map((study, i) => (
          <article
            key={study.id}
            className="border-t border-slate-200 pt-9 first:border-t-0 first:pt-0"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="max-w-[42rem]">
                <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  <span className="tabular-nums text-[#1D4ED8]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mx-2 text-slate-300">·</span>
                  {study.authors} · {study.year}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold tracking-tight text-slate-800 sm:text-[1.35rem]">
                  {study.title}
                </h3>
                <p className="mt-1 text-[0.9375rem] italic text-slate-600">
                  {study.journal}
                </p>
              </div>
              <span className="rounded-sm bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold tracking-wide text-[#1D4ED8]">
                {study.corridor}
              </span>
            </div>

            <p className="mt-5 inline-block max-w-[68ch] border-l-2 border-[#1D4ED8]/40 pl-3 text-[0.9875rem] font-medium leading-relaxed text-slate-800">
              {study.headline_metric}
            </p>

            <p className="mt-4 max-w-[68ch] text-[1.0125rem] leading-relaxed text-slate-600">
              {study.summary}
            </p>

            {study.table ? <StudyTable table={study.table} /> : null}

            <div className="mt-5 max-w-[68ch] border-l-2 border-[#B91C1C] pl-4">
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[#B91C1C]">
                Red Line implication
              </p>
              <p className="mt-1.5 text-[1.0125rem] leading-relaxed text-slate-700">
                {study.red_line_implication}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

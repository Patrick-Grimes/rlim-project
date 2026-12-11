import ChapterKicker from "@/components/ChapterKicker";
import {
  getRedLineStations,
  getRedLineSummary,
  hasMecklenburgMetrics,
  isMountMourne,
  MOUNT_MOURNE_NOTE,
} from "@/lib/data";

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

type HeroOverviewProps = {
  /** When true, CTAs jump to in-page sections instead of dedicated routes. */
  scrollMode?: boolean;
  chapter?: string;
};

export default async function HeroOverview({
  scrollMode = false,
  chapter,
}: HeroOverviewProps) {
  const [summary, stations] = await Promise.all([
    getRedLineSummary(),
    getRedLineStations(),
  ]);

  const meckStations = stations.filter((s) => !isMountMourne(s.station_name));
  const dataHref = scrollMode ? "#data" : "/explorer";
  const evidenceHref = scrollMode ? "#evidence" : "/evidence";

  return (
    <div className="space-y-14 sm:space-y-16">
      <header className="max-w-[42rem] space-y-6">
        <ChapterKicker
          chapter={chapter}
          label="Public awareness · Policy research"
          accent="crimson"
        />
        <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-slate-800 sm:text-[2.75rem] lg:text-[3.15rem]">
          Red Line Impact Report
        </h1>
        <p className="max-w-[68ch] text-lg leading-relaxed text-slate-600 sm:text-xl sm:leading-[1.55]">
          The Red Line is underway, and long-term effects are worth thinking
          about while planning is still early. This site looks at peer-reviewed
          LYNX Blue Line evidence alongside walkshed data around the proposed
          Red Line stations, so the corridor is easier to read before trains
          arrive.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={dataHref}
            className="inline-flex items-center rounded-md bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            {scrollMode ? "View Red Line data" : "Open corridor explorer"}
          </a>
          <a
            href={evidenceHref}
            className="inline-flex items-center rounded-md border border-slate-300/90 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            Blue Line evidence
          </a>
        </div>
      </header>

      <div className="grid gap-8 border-y border-slate-200/90 py-9 sm:grid-cols-3 sm:gap-8 sm:py-11">
        <StatBlock
          label="Half-mile walkshed parcels"
          value={formatNumber(summary.half_mi_parcels)}
          hint={`of ${formatNumber(summary.total_corridor_parcels)} corridor parcels`}
        />
        <StatBlock
          label="Half-mile acres"
          value={formatNumber(summary.half_mi_acres)}
          hint={`${formatNumber(summary.quarter_mi_parcels)} parcels within 0.25 mi`}
        />
        <StatBlock
          label="Assessed market value"
          value={`$${summary.half_mi_assessed_billions.toFixed(2)}B`}
          hint={`${summary.half_mi_pct_pre1985}% of walkshed stock pre-1985`}
        />
      </div>

      <section className="space-y-6">
        <div className="max-w-[68ch] space-y-2">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-800 sm:text-[1.85rem]">
            Why now
          </h2>
          <p className="text-[0.9375rem] leading-relaxed text-slate-600">
            Start with what Blue Line research already shows, then look at Red
            Line walkshed exposure on the ground.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-3 border-l-2 border-[#B91C1C]/70 pl-5">
            <h3 className="font-serif text-lg font-semibold text-slate-800">
              Evidence before speculation
            </h3>
            <p className="max-w-[68ch] text-[1.0125rem] leading-relaxed text-slate-600">
              Charlotte&apos;s LYNX Blue Line generated measurable property-value
              capitalization within station walksheds (Billings, 2011; Yan,
              Delmelle &amp; Duncan, 2012). Markets often price in access during
              engineering, not only on opening day. RLIM puts that evidence next
              to Red Line exposure metrics so you can see the pattern without
              treating it as a finished forecast.
            </p>
          </div>
          <div className="space-y-3 border-l-2 border-[#1D4ED8]/60 pl-5">
            <h3 className="font-serif text-lg font-semibold text-slate-800">
              Planning window
            </h3>
            <p className="max-w-[68ch] text-[1.0125rem] leading-relaxed text-slate-600">
              With 30% engineering moving forward, land acquisition, housing
              preservation, and station-area zoning can&apos;t really wait for
              opening day. It&apos;s important to consider what possible
              gentrification and displacement risk could mean for communities
              around the proposed Red Line.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-800 sm:text-[1.85rem]">
            Planned stations
          </h2>
          <p className="text-[0.9375rem] text-slate-600">
            {meckStations.length} Mecklenburg stations · Mount Mourne noted
            separately
          </p>
        </div>
        <div className="overflow-x-auto border border-slate-200/90 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Station</th>
                <th className="px-4 py-3 font-medium">Miles to CBD</th>
                <th className="px-4 py-3 font-medium">Parcels 0.50 mi</th>
                <th className="px-4 py-3 font-medium">Assessed ($M)</th>
                <th className="px-4 py-3 font-medium">SFR / MFR / Comm</th>
              </tr>
            </thead>
            <tbody>
              {stations.map((s) => {
                if (isMountMourne(s.station_name)) {
                  return (
                    <tr
                      key={s.station_name}
                      className="border-b border-slate-100 bg-amber-50/60"
                    >
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {s.station_name}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {s.miles_to_cbd.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-amber-900" colSpan={3}>
                        {MOUNT_MOURNE_NOTE}
                      </td>
                    </tr>
                  );
                }
                const ok = hasMecklenburgMetrics(s);
                return (
                  <tr
                    key={s.station_name}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {s.station_name}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {s.miles_to_cbd.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {ok ? formatNumber(s.parcels_half_mi ?? 0) : "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {ok
                        ? formatNumber(s.assessed_millions_half_mi ?? 0)
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {ok
                        ? `${s.pct_sfr}% / ${s.pct_mfr}% / ${s.pct_comm_tod}%`
                        : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function StatBlock({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-slate-600">
        {label}
      </p>
      <p className="font-serif text-3xl font-semibold tracking-tight text-[#B91C1C] sm:text-[2.35rem]">
        {value}
      </p>
      <p className="text-[0.9375rem] leading-snug text-slate-600">{hint}</p>
    </div>
  );
}

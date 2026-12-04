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
};

export default async function HeroOverview({
  scrollMode = false,
}: HeroOverviewProps) {
  const [summary, stations] = await Promise.all([
    getRedLineSummary(),
    getRedLineStations(),
  ]);

  const meckStations = stations.filter((s) => !isMountMourne(s.station_name));
  const dataHref = scrollMode ? "#data" : "/explorer";
  const evidenceHref = scrollMode ? "#evidence" : "/evidence";

  return (
    <div className="space-y-12">
      <section className="space-y-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#B91C1C]">
          Public awareness · Policy research
        </p>
        <h1 className="max-w-3xl font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
          Red Line Impact Model
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
          Corridor exposure and land policy along Charlotte&apos;s proposed CATS
          Red Line — pairing peer-reviewed LYNX Blue Line evidence with empirical
          walkshed metrics, not speculative price forecasts.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={dataHref}
            className="inline-flex items-center rounded-md bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#991B1B]"
          >
            {scrollMode ? "View Red Line data" : "Open corridor explorer"}
          </a>
          <a
            href={evidenceHref}
            className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Blue Line evidence
          </a>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Half-mile walkshed parcels"
          value={formatNumber(summary.half_mi_parcels)}
          hint={`of ${formatNumber(summary.total_corridor_parcels)} corridor parcels`}
        />
        <StatCard
          label="Half-mile acres"
          value={formatNumber(summary.half_mi_acres)}
          hint={`${formatNumber(summary.quarter_mi_parcels)} parcels within 0.25 mi`}
        />
        <StatCard
          label="Assessed market value"
          value={`$${summary.half_mi_assessed_billions.toFixed(2)}B`}
          hint={`${summary.half_mi_pct_pre1985}% of walkshed stock pre-1985`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-800">
          Why now
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-serif text-lg font-semibold text-slate-800">
              Evidence before speculation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Charlotte&apos;s LYNX Blue Line generated measurable property-value
              capitalization within station walksheds (Billings, 2011; Yan,
              Delmelle &amp; Duncan, 2012). Markets capitalize access during
              engineering—not only on opening day. RLIM surfaces that evidence
              alongside Red Line exposure metrics without inventing causal Red
              Line price predictions.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-serif text-lg font-semibold text-slate-800">
              Planning window
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              With ~2032 target opening and 30% engineering advancing, municipal
              land acquisition, NOAH preservation, and station-area zoning
              updates cannot wait for revenue service. This site is for civic
              researchers, planners, advisors, and residents who need
              authoritative, non-partisan corridor facts.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold text-slate-800">
            Planned stations
          </h2>
          <p className="text-sm text-slate-500">
            {meckStations.length} Mecklenburg stations · Mount Mourne noted
            separately
          </p>
        </div>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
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

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-2 font-serif text-3xl font-semibold text-[#B91C1C]">
        {value}
      </p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
    </div>
  );
}

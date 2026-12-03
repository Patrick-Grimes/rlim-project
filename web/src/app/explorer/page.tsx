import CorridorMapLoader from "@/components/CorridorMapLoader";
import RedLineCharts from "@/components/RedLineCharts";
import {
  getCorridorTransfers,
  getRedLineStations,
  getWalkshedZoning,
} from "@/lib/data";

export default async function ExplorerPage() {
  const [stations, zoning, transfers] = await Promise.all([
    getRedLineStations(),
    getWalkshedZoning(),
    getCorridorTransfers(),
  ]);

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#B91C1C]">
          Interactive explorer
        </p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
          Map &amp; silver-layer charts
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600">
          Station geometry with 0.25 / 0.50 mi walkshed buffers, plus parcel
          exposure, land-use mix, zoning inventory, and corridor transfer
          trends drawn from{" "}
          <code className="rounded bg-slate-100 px-1 text-sm">public/data</code>
          .
        </p>
      </header>

      <CorridorMapLoader />

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-800">
          Corridor metrics
        </h2>
        <RedLineCharts
          stations={stations}
          zoning={zoning}
          transfers={transfers}
        />
      </section>
    </div>
  );
}

import CorridorMapLoader from "@/components/CorridorMapLoader";
import RedLineCharts from "@/components/RedLineCharts";
import {
  getCorridorTransfers,
  getRedLineStations,
  getWalkshedZoning,
} from "@/lib/data";

type DataSectionProps = {
  standalone?: boolean;
};

export default async function DataSection({
  standalone = false,
}: DataSectionProps) {
  const [stations, zoning, transfers] = await Promise.all([
    getRedLineStations(),
    getWalkshedZoning(),
    getCorridorTransfers(),
  ]);
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#B91C1C]">
          Red Line data
        </p>
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
          Map &amp; silver-layer charts
        </Title>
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
        <h3 className="font-serif text-2xl font-semibold text-slate-800">
          Corridor metrics
        </h3>
        <RedLineCharts
          stations={stations}
          zoning={zoning}
          transfers={transfers}
        />
      </section>
    </div>
  );
}

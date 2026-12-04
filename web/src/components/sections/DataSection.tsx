import ChapterKicker from "@/components/ChapterKicker";
import CorridorMapLoader from "@/components/CorridorMapLoader";
import RedLineCharts from "@/components/RedLineCharts";
import {
  getCorridorTransfers,
  getRedLineStations,
  getWalkshedZoning,
} from "@/lib/data";

type DataSectionProps = {
  standalone?: boolean;
  chapter?: string;
};

export default async function DataSection({
  standalone = false,
  chapter,
}: DataSectionProps) {
  const [stations, zoning, transfers] = await Promise.all([
    getRedLineStations(),
    getWalkshedZoning(),
    getCorridorTransfers(),
  ]);
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-10 sm:space-y-12">
      <header className="max-w-3xl space-y-4">
        <ChapterKicker
          chapter={chapter}
          label="Red Line data"
          accent="crimson"
        />
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl lg:text-[2.65rem]">
          Map &amp; silver-layer charts
        </Title>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Station geometry with 0.25 / 0.50 mi walkshed buffers, plus parcel
          exposure, land-use mix, zoning inventory, and corridor transfer
          trends drawn from{" "}
          <code className="rounded bg-white px-1 text-sm ring-1 ring-slate-200">
            public/data
          </code>
          .
        </p>
      </header>

      <CorridorMapLoader />

      <section className="space-y-5">
        <div className="space-y-1">
          <h3 className="font-serif text-2xl font-semibold tracking-tight text-slate-800">
            Corridor metrics
          </h3>
          <p className="text-sm text-slate-500">
            Empirical walkshed exposure — not a Red Line price forecast.
          </p>
        </div>
        <RedLineCharts
          stations={stations}
          zoning={zoning}
          transfers={transfers}
        />
      </section>
    </div>
  );
}

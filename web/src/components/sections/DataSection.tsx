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
      <header className="max-w-[42rem] space-y-4">
        <ChapterKicker
          chapter={chapter}
          label="Red Line data"
          accent="crimson"
        />
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-[2rem] lg:text-[2.25rem]">
          Exploratory Data Analysis
        </Title>
        <p className="max-w-[68ch] text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-[1.55]">
          Station geometry with 0.25 / 0.50 mi walkshed buffers, plus parcel
          exposure, land-use mix, zoning inventory, and corridor deed-transfer
          velocity (Blue Line, BLE, Red Line corridor, Matthews control) from
          recorded SALEDATE fields, as liquidity context around the corridor.
        </p>
      </header>

      <CorridorMapLoader />

      <section className="space-y-5">
        <div className="space-y-1">
          <h3 className="font-serif text-2xl font-semibold tracking-tight text-slate-800 sm:text-[1.85rem]">
            Corridor metrics
          </h3>
          <p className="text-[0.9375rem] text-slate-600">
            Exploring empirical walkshed exposure around proposed Red Line
            stations.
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

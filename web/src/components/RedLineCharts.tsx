"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  CorridorTransferRow,
  RedLineStation,
  WalkshedZoningRow,
} from "@/lib/types";
import { hasMecklenburgMetrics, isMountMourne } from "@/lib/types";

type RedLineChartsProps = {
  stations: RedLineStation[];
  zoning: WalkshedZoningRow[];
  transfers: CorridorTransferRow[];
};

const RED = "#B91C1C";
const BLUE = "#1D4ED8";
const BLE = "#3B82F6";
const CONTROL = "#64748B";
const SFR = "#94A3B8";
const MFR = "#F59E0B";
const COMM = "#0F766E";

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="rounded-sm border border-slate-200 bg-white p-4 sm:p-5">
      <figcaption>
        <h3 className="font-serif text-base font-semibold text-slate-800 sm:text-lg">
          {title}
        </h3>
        <p className="mb-4 mt-1 text-[0.9375rem] text-slate-600">{subtitle}</p>
      </figcaption>
      <div className="h-64 w-full sm:h-72" role="img" aria-label={title}>
        {children}
      </div>
    </figure>
  );
}

export default function RedLineCharts({
  stations,
  zoning,
  transfers,
}: RedLineChartsProps) {
  const chartStations = stations.filter((s) => !isMountMourne(s.station_name));

  const parcelExposure = chartStations.map((s) => ({
    name: shortName(s.station_name),
    fullName: s.station_name,
    "0.25 mi": s.parcels_quarter_mi ?? 0,
    "0.50 mi": s.parcels_half_mi ?? 0,
  }));

  const landUseMix = chartStations
    .filter(hasMecklenburgMetrics)
    .map((s) => ({
      name: shortName(s.station_name),
      fullName: s.station_name,
      SFR: s.pct_sfr ?? 0,
      MFR: s.pct_mfr ?? 0,
      "Comm / TOD": s.pct_comm_tod ?? 0,
    }));

  const zoningByTier = aggregateZoning(zoning);
  const transferSeries = pivotTransfers(transfers);

  return (
    <div className="space-y-6">
      <div className="rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-[0.9375rem] leading-relaxed text-slate-600">
        <strong className="font-medium text-slate-800">Mount Mourne:</strong>{" "}
        charts omit this station. It sits across the Iredell County line
        (Mooresville withdrew; Davidson is the tentative northern terminus), so
        Mecklenburg parcel metrics are not applicable. Charts are visual
        summaries — legends and tooltips supplement color encodings.
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard
          title="Parcel exposure by walkshed"
          subtitle="Tax parcels within 0.25 mi and 0.50 mi of each Mecklenburg station"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={parcelExposure} margin={{ left: 0, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-30} textAnchor="end" height={60} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(value) =>
                  typeof value === "number" ? value.toLocaleString() : String(value ?? "")
                }
                labelFormatter={(_, payload) =>
                  (payload?.[0]?.payload?.fullName as string) || ""
                }
              />
              <Legend />
              <Bar dataKey="0.25 mi" fill={RED} radius={[2, 2, 0, 0]} />
              <Bar dataKey="0.50 mi" fill="#F87171" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Half-mile land-use mix"
          subtitle="Zoning share (%) of parcels in the 0.50 mi walkshed"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={landUseMix} margin={{ left: 0, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-30} textAnchor="end" height={60} />
              <YAxis
                tick={{ fontSize: 11 }}
                unit="%"
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                allowDecimals={false}
              />
              <Tooltip
                formatter={(value) =>
                  typeof value === "number" ? `${value.toFixed(1)}%` : String(value ?? "")
                }
                labelFormatter={(_, payload) =>
                  (payload?.[0]?.payload?.fullName as string) || ""
                }
              />
              <Legend />
              <Bar dataKey="SFR" stackId="a" fill={SFR} />
              <Bar dataKey="MFR" stackId="a" fill={MFR} />
              <Bar dataKey="Comm / TOD" stackId="a" fill={COMM} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Walkshed zoning inventory"
          subtitle="Corridor-wide parcel counts by buffer tier and zoning category"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={zoningByTier} margin={{ left: 0, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="tier" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(value) =>
                  typeof value === "number" ? value.toLocaleString() : String(value ?? "")
                }
              />
              <Legend />
              <Bar dataKey="SFR" stackId="z" fill={SFR} />
              <Bar dataKey="MFR" stackId="z" fill={MFR} />
              <Bar dataKey="OTHER_COMMERCIAL" name="Commercial" stackId="z" fill={COMM} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Corridor deed transfers over time"
          subtitle="Annual recorded transfers — Blue Line, BLE, Red Line corridor, and Matthews control"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={transferSeries} margin={{ left: 0, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="BL" name="Blue Line" stroke={BLUE} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="BLE" name="BLE" stroke={BLE} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Red Line" name="Red Line" stroke={RED} strokeWidth={2} dot={false} />
              <Line
                type="monotone"
                dataKey="Control_Matthews"
                name="Control (Matthews)"
                stroke={CONTROL}
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

function shortName(name: string): string {
  return name
    .replace("Charlotte Gateway Station", "Gateway")
    .replace("Camp North End", "Camp NE")
    .replace("Sam Furr", "Sam Furr")
    .replace("Mount Mourne", "Mt Mourne")
    .replace("Huntersville", "Hunt.")
    .replace("Cornelius", "Corn.")
    .replace("Davidson", "Dav.");
}

function aggregateZoning(rows: WalkshedZoningRow[]) {
  const order = [
    "QUARTER_MILE_WALK",
    "HALF_MILE_WALK",
    "ONE_MILE_ACCESS",
    "OUTSIDE_WALKSHED",
  ];
  const labels: Record<string, string> = {
    QUARTER_MILE_WALK: "0.25 mi",
    HALF_MILE_WALK: "0.50 mi",
    ONE_MILE_ACCESS: "1.0 mi",
    OUTSIDE_WALKSHED: "Outside",
  };

  const byTier = new Map<
    string,
    { tier: string; SFR: number; MFR: number; OTHER_COMMERCIAL: number }
  >();

  for (const tier of order) {
    byTier.set(tier, {
      tier: labels[tier] ?? tier,
      SFR: 0,
      MFR: 0,
      OTHER_COMMERCIAL: 0,
    });
  }

  for (const row of rows) {
    const bucket = byTier.get(row.transit_buffer_tier);
    if (!bucket) continue;
    if (row.zoning_category === "SFR") bucket.SFR += row.parcel_count;
    else if (row.zoning_category === "MFR") bucket.MFR += row.parcel_count;
    else if (row.zoning_category === "OTHER_COMMERCIAL")
      bucket.OTHER_COMMERCIAL += row.parcel_count;
  }

  return order.map((t) => byTier.get(t)!);
}

function pivotTransfers(rows: CorridorTransferRow[]) {
  const byYear = new Map<
    number,
    {
      year: number;
      BL: number;
      BLE: number;
      "Red Line": number;
      Control_Matthews: number;
    }
  >();

  for (const row of rows) {
    let entry = byYear.get(row.sale_year);
    if (!entry) {
      entry = {
        year: row.sale_year,
        BL: 0,
        BLE: 0,
        "Red Line": 0,
        Control_Matthews: 0,
      };
      byYear.set(row.sale_year, entry);
    }
    if (row.corridor === "BL") entry.BL = row.transfer_count;
    else if (row.corridor === "BLE") entry.BLE = row.transfer_count;
    else if (row.corridor === "Red Line") entry["Red Line"] = row.transfer_count;
    else if (row.corridor === "Control_Matthews")
      entry.Control_Matthews = row.transfer_count;
  }

  return [...byYear.values()].sort((a, b) => a.year - b.year);
}

export type RedLineSummary = {
  total_corridor_parcels: number;
  quarter_mi_parcels: number;
  half_mi_parcels: number;
  half_mi_acres: number;
  half_mi_assessed_billions: number;
  half_mi_pct_pre1985: number;
};

export type RedLineStation = {
  station_name: string;
  miles_to_cbd: number;
  total_parcels_2mi: number;
  parcels_quarter_mi: number | null;
  parcels_half_mi: number | null;
  acres_half_mi: number | null;
  assessed_millions_half_mi: number | null;
  median_assessed_ppsf_half_mi: number | null;
  pct_pre1985_half_mi: number | null;
  pct_sfr: number | null;
  pct_mfr: number | null;
  pct_comm_tod: number | null;
};

export type WalkshedZoningRow = {
  transit_buffer_tier: string;
  zoning_category: string;
  parcel_count: number;
  total_acres: number;
  mean_dist_m: number;
};

export type CorridorTransferRow = {
  sale_year: number;
  corridor: string;
  transfer_count: number;
};

export type LiteratureTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  footnote?: string;
};

export type LiteratureStudy = {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  corridor: string;
  headline_metric: string;
  summary: string;
  red_line_implication: string;
  table?: LiteratureTable;
};

export type LiteratureContent = {
  methodological_note: string;
  studies: LiteratureStudy[];
};

/** Mount Mourne sits in Iredell County; Mecklenburg parcel metrics are not applicable. */
export const MOUNT_MOURNE_NOTE =
  "Mount Mourne is across the Iredell County line (Mooresville withdrew from the Red Line extension; Davidson is the tentative northern terminus). Mecklenburg County parcel metrics are not applicable for this station.";

export function isMountMourne(stationName: string): boolean {
  return stationName.trim().toLowerCase() === "mount mourne";
}

export function hasMecklenburgMetrics(station: RedLineStation): boolean {
  if (isMountMourne(station.station_name)) return false;
  return (
    station.parcels_half_mi != null &&
    station.assessed_millions_half_mi != null &&
    station.pct_sfr != null
  );
}

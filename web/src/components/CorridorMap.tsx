"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Circle,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L, { type LatLngExpression } from "leaflet";
import type { FeatureCollection, Point } from "geojson";
import "leaflet/dist/leaflet.css";

type BufferMiles = 0.25 | 0.5;

type LineName = "Red Line" | "BL" | "BLE" | "Control_Matthews" | string;

type StationFeatureProps = {
  stop_id?: string;
  stop_name?: string;
  station_name?: string;
  name?: string;
  line_name?: LineName;
  is_planned?: boolean;
  opening_year?: number | null;
  [key: string]: unknown;
};

type StationPoint = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  line: LineName;
  isPlanned: boolean;
  openingYear: number | null;
};

const DEFAULT_CENTER: LatLngExpression = [35.35, -80.84];
const DEFAULT_ZOOM = 10;

const LINE_COLORS: Record<string, string> = {
  "Red Line": "#B91C1C",
  BL: "#1D4ED8",
  BLE: "#3B82F6",
  Control_Matthews: "#64748B",
};

function lineColor(line: LineName): string {
  return LINE_COLORS[line] ?? "#1E293B";
}

function lineLabel(line: LineName): string {
  if (line === "BL") return "LYNX Blue Line";
  if (line === "BLE") return "Blue Line Extension";
  if (line === "Control_Matthews") return "Matthews control";
  if (line === "Red Line") return "CATS Red Line (planned)";
  return String(line);
}

function makeStationIcon(color: string) {
  return L.divIcon({
    className: "",
    html: `<span style="display:block;width:12px;height:12px;border-radius:9999px;background:${color};border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35)"></span>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
}

function FitToPoints({ points }: { points: StationPoint[] }) {
  const map = useMap();
  const pointKey = points.map((p) => p.id).join("|");

  useEffect(() => {
    if (points.length === 0) return;

    const bounds = L.latLngBounds(points.map((p) => L.latLng(p.lat, p.lng)));
    if (!bounds.isValid()) return;

    const apply = () => {
      map.invalidateSize();
      map.fitBounds(bounds, { padding: [48, 48] });
    };

    // Leaflet can miss the first fit if the container just mounted.
    const t = window.setTimeout(apply, 75);
    map.whenReady(apply);
    return () => window.clearTimeout(t);
  }, [map, pointKey, points]);

  return null;
}

function stationLabel(props: StationFeatureProps | null | undefined): string {
  if (!props) return "Station";
  return (
    props.stop_name ||
    props.station_name ||
    props.name ||
    props.stop_id ||
    "Station"
  );
}

export default function CorridorMap() {
  const [points, setPoints] = useState<StationPoint[]>([]);
  const [loadState, setLoadState] = useState<
    "loading" | "ready" | "empty" | "error"
  >("loading");
  const [bufferMiles, setBufferMiles] = useState<BufferMiles>(0.5);
  const [showBlue, setShowBlue] = useState(true);
  const [showControl, setShowControl] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadStations() {
      try {
        const res = await fetch("/data/stations.geojson");
        if (!res.ok) {
          if (!cancelled) {
            setLoadState("error");
            setMessage(
              "Could not load /data/stations.geojson. Confirm the file is present under web/public/data/.",
            );
          }
          return;
        }
        const data = (await res.json()) as FeatureCollection;
        if (cancelled) return;

        const nextPoints: StationPoint[] = [];
        for (const feature of data.features || []) {
          if (!feature.geometry || feature.geometry.type !== "Point") continue;
          const [lng, lat] = (feature.geometry as Point).coordinates;
          if (typeof lat !== "number" || typeof lng !== "number") continue;
          const props = (feature.properties || {}) as StationFeatureProps;
          const line = (props.line_name || "Red Line") as LineName;
          const label = stationLabel(props);
          const id =
            props.stop_id != null
              ? `${props.stop_id}-${line}`
              : `${label}-${line}-${lng.toFixed(5)}-${lat.toFixed(5)}`;
          nextPoints.push({
            id,
            lat,
            lng,
            label,
            line,
            isPlanned: Boolean(props.is_planned),
            openingYear:
              typeof props.opening_year === "number" ? props.opening_year : null,
          });
        }

        if (nextPoints.length === 0) {
          setPoints([]);
          setLoadState("empty");
          setMessage(
            "stations.geojson loaded but contains no point features yet.",
          );
          return;
        }

        setPoints(nextPoints);
        setLoadState("ready");
        setMessage(null);
      } catch {
        if (!cancelled) {
          setLoadState("error");
          setMessage("Could not parse stations.geojson.");
        }
      }
    }

    void loadStations();
    return () => {
      cancelled = true;
    };
  }, []);

  const bufferMeters = useMemo(() => bufferMiles * 1609.344, [bufferMiles]);

  const redPoints = useMemo(
    () => points.filter((p) => p.line === "Red Line"),
    [points],
  );

  const visiblePoints = useMemo(() => {
    return points.filter((p) => {
      if (p.line === "Red Line") return true;
      if (p.line === "BL" || p.line === "BLE") return showBlue;
      if (p.line === "Control_Matthews") return showControl;
      return true;
    });
  }, [points, showBlue, showControl]);

  const counts = useMemo(() => {
    const c = { red: 0, blue: 0, control: 0 };
    for (const p of points) {
      if (p.line === "Red Line") c.red += 1;
      else if (p.line === "BL" || p.line === "BLE") c.blue += 1;
      else if (p.line === "Control_Matthews") c.control += 1;
    }
    return c;
  }, [points]);

  const mapView = useMemo(() => {
    const focus = redPoints.length > 0 ? redPoints : visiblePoints;
    if (focus.length === 0) {
      return { center: DEFAULT_CENTER, zoom: DEFAULT_ZOOM };
    }
    const lats = focus.map((p) => p.lat);
    const lngs = focus.map((p) => p.lng);
    return {
      center: [
        (Math.min(...lats) + Math.max(...lats)) / 2,
        (Math.min(...lngs) + Math.max(...lngs)) / 2,
      ] as LatLngExpression,
      // Tall N–S Red Line corridor in a wide pane needs a higher zoom than citywide.
      zoom: 11,
    };
  }, [redPoints, visiblePoints]);

  return (
    <div className="overflow-hidden rounded-sm border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5">
        <div>
          <h3 className="font-serif text-lg font-semibold text-slate-800">
            Corridor station map
          </h3>
          <p className="mt-0.5 text-[0.9375rem] text-slate-600">
            Red Line walkshed buffers · Blue Line / BLE benchmarks
            {loadState === "ready"
              ? ` · ${counts.red} Red · ${counts.blue} Blue/BLE`
              : ""}
          </p>
        </div>
        <div
          className="inline-flex rounded-md bg-slate-100 p-1 text-sm"
          role="group"
          aria-label="Walkshed buffer distance"
        >
          {([0.25, 0.5] as const).map((miles) => (
            <button
              key={miles}
              type="button"
              onClick={() => setBufferMiles(miles)}
              className={`rounded px-3 py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                bufferMiles === miles
                  ? "bg-white text-[#B91C1C] shadow-sm ring-1 ring-slate-200"
                  : "text-slate-700 hover:text-slate-900"
              }`}
              aria-pressed={bufferMiles === miles}
            >
              {miles.toFixed(2)} mi
            </button>
          ))}
        </div>
      </div>

      {loadState === "ready" && (
        <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 px-4 py-2.5 text-[0.8125rem] text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: LINE_COLORS["Red Line"] }}
              aria-hidden
            />
            Red Line (planned) · buffers
          </span>
          <label className="inline-flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              className="rounded border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              checked={showBlue}
              onChange={(e) => setShowBlue(e.target.checked)}
            />
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: LINE_COLORS.BL }}
              aria-hidden
            />
            Blue Line / BLE
          </label>
          <label className="inline-flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              className="rounded border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              checked={showControl}
              onChange={(e) => setShowControl(e.target.checked)}
            />
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: LINE_COLORS.Control_Matthews }}
              aria-hidden
            />
            Matthews control
          </label>
        </div>
      )}

      {message && (
        <div
          className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900"
          role="status"
        >
          {message}
        </div>
      )}

      <p className="border-b border-slate-100 bg-slate-50/80 px-4 py-2 text-[0.8125rem] leading-relaxed text-slate-600">
        Map pan/zoom is pointer-oriented (Leaflet). Use the buffer buttons and
        layer checkboxes above for keyboard-accessible controls; station details
        open from markers.
      </p>

      <div className="relative h-[560px] w-full bg-slate-100 sm:h-[640px]">
        {loadState === "loading" ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-600">
            Loading station geometry…
          </div>
        ) : (
          <MapContainer
            key={`map-${redPoints.length}-${mapView.zoom}`}
            center={mapView.center}
            zoom={mapView.zoom}
            scrollWheelZoom
            className="h-full w-full"
            style={{ background: "#e8eef5" }}
            aria-label="Corridor stations map with walkshed buffers"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {visiblePoints.length > 0 && (
              <>
                <FitToPoints points={redPoints.length > 0 ? redPoints : visiblePoints} />
                {redPoints.map((p) => (
                  <Circle
                    key={`c-${p.id}-${bufferMiles}`}
                    center={[p.lat, p.lng]}
                    radius={bufferMeters}
                    pathOptions={{
                      color: LINE_COLORS["Red Line"],
                      fillColor: LINE_COLORS["Red Line"],
                      fillOpacity: 0.22,
                      weight: 2.5,
                      opacity: 0.9,
                    }}
                  />
                ))}
                {visiblePoints.map((p) => {
                  const color = lineColor(p.line);
                  return (
                    <Marker
                      key={`m-${p.id}`}
                      position={[p.lat, p.lng]}
                      icon={makeStationIcon(color)}
                      zIndexOffset={p.line === "Red Line" ? 200 : 0}
                    >
                      <Popup>
                        <strong>{p.label}</strong>
                        <br />
                        {lineLabel(p.line)}
                        {p.openingYear != null && p.openingYear < 9000 ? (
                          <>
                            <br />
                            {p.isPlanned
                              ? `Planned ~${p.openingYear}`
                              : `Opened ${p.openingYear}`}
                          </>
                        ) : null}
                        {p.line === "Red Line" ? (
                          <>
                            <br />
                            {bufferMiles.toFixed(2)} mi walkshed
                          </>
                        ) : null}
                        {p.label.toLowerCase().includes("mount mourne") ? (
                          <>
                            <br />
                            <em>
                              Iredell County — Mecklenburg parcel metrics N/A
                              (Mooresville withdrew; Davidson tentative northern
                              terminus)
                            </em>
                          </>
                        ) : null}
                      </Popup>
                    </Marker>
                  );
                })}
              </>
            )}
          </MapContainer>
        )}
      </div>
    </div>
  );
}

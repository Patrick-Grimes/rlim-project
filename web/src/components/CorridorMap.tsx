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

type StationFeatureProps = {
  station_name?: string;
  name?: string;
  Station?: string;
  [key: string]: unknown;
};

type StationPoint = {
  lat: number;
  lng: number;
  label: string;
};

const DEFAULT_CENTER: LatLngExpression = [35.35, -80.84];
const DEFAULT_ZOOM = 10;

const stationIcon = L.divIcon({
  className: "",
  html: `<span style="display:block;width:12px;height:12px;border-radius:9999px;background:#B91C1C;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35)"></span>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

function FitToPoints({ points }: { points: StationPoint[] }) {
  const map = useMap();

  useEffect(() => {
    if (points.length === 0) return;
    const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng] as [number, number]));
    if (bounds.isValid()) {
      map.fitBounds(bounds.pad(0.2));
    }
  }, [points, map]);

  return null;
}

function stationLabel(props: StationFeatureProps | null | undefined): string {
  if (!props) return "Station";
  return props.station_name || props.name || props.Station || "Red Line station";
}

export default function CorridorMap() {
  const [points, setPoints] = useState<StationPoint[]>([]);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "empty" | "error">(
    "loading",
  );
  const [bufferMiles, setBufferMiles] = useState<BufferMiles>(0.5);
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
              "stations.geojson is missing. Add the CATS station export to public/data/ (force-add if gitignored).",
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
          nextPoints.push({
            lat,
            lng,
            label: stationLabel(feature.properties as StationFeatureProps),
          });
        }

        if (nextPoints.length === 0) {
          setPoints([]);
          setLoadState("empty");
          setMessage(
            "Station map placeholder loaded — awaiting real stations.geojson export. Patrick: git add -f web/public/data/stations.geojson",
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

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div>
          <h3 className="font-serif text-lg font-semibold text-slate-800">
            Red Line station corridor
          </h3>
          <p className="text-sm text-slate-500">
            Pedestrian walkshed buffers around planned CATS stations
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
              className={`rounded px-3 py-1.5 font-medium transition-colors ${
                bufferMiles === miles
                  ? "bg-white text-[#B91C1C] shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              aria-pressed={bufferMiles === miles}
            >
              {miles.toFixed(2)} mi
            </button>
          ))}
        </div>
      </div>

      {message && (
        <div
          className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900"
          role="status"
        >
          {message}
        </div>
      )}

      <div className="relative h-[420px] w-full bg-slate-100 sm:h-[520px]">
        {loadState === "loading" ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            Loading station geometry…
          </div>
        ) : (
          <MapContainer
            center={DEFAULT_CENTER}
            zoom={DEFAULT_ZOOM}
            scrollWheelZoom
            className="h-full w-full"
            style={{ background: "#e8eef5" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {points.length > 0 && (
              <>
                <FitToPoints points={points} />
                {points.map((p) => (
                  <Circle
                    key={`c-${p.label}-${bufferMiles}`}
                    center={[p.lat, p.lng]}
                    radius={bufferMeters}
                    pathOptions={{
                      color: "#B91C1C",
                      fillColor: "#B91C1C",
                      fillOpacity: 0.12,
                      weight: 1.5,
                    }}
                  />
                ))}
                {points.map((p) => (
                  <Marker
                    key={`m-${p.label}`}
                    position={[p.lat, p.lng]}
                    icon={stationIcon}
                  >
                    <Popup>
                      <strong>{p.label}</strong>
                      <br />
                      {bufferMiles.toFixed(2)} mi walkshed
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
                ))}
              </>
            )}
          </MapContainer>
        )}
      </div>
    </div>
  );
}

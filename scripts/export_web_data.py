"""
scripts/export_web_data.py
Exports 100% empirical Red Line spatial metrics, visualize_silver.py chart datasets,
and station GeoJSON from DuckDB for the RLIM Next.js awareness website.
"""

import json
from pathlib import Path
import duckdb

DB_PATH = "data/transit_warehouse.duckdb"
WEB_DATA_DIR = Path("web/public/data")
WEB_DATA_DIR.mkdir(parents=True, exist_ok=True)

con = duckdb.connect(DB_PATH, read_only=True)
con.install_extension("spatial")
con.load_extension("spatial")

# 1. Headline Red Line KPIs (Overview Tab)
df_kpis = con.execute("""
    SELECT 
        COUNT(*) AS total_corridor_parcels,
        SUM(CASE WHEN dist_to_station_ft <= 1320.0 THEN 1 ELSE 0 END) AS quarter_mi_parcels,
        SUM(CASE WHEN dist_to_station_ft <= 2640.0 THEN 1 ELSE 0 END) AS half_mi_parcels,
        ROUND(SUM(CASE WHEN dist_to_station_ft <= 2640.0 THEN calc_acreage ELSE 0 END), 0) AS half_mi_acres,
        ROUND(SUM(CASE WHEN dist_to_station_ft <= 2640.0 THEN assessed_val ELSE 0 END) / 1e9, 2) AS half_mi_assessed_billions,
        ROUND(100.0 * SUM(CASE WHEN dist_to_station_ft <= 2640.0 AND struct_year BETWEEN 1900 AND 1985 THEN 1 ELSE 0 END) /
              NULLIF(SUM(CASE WHEN dist_to_station_ft <= 2640.0 AND struct_year > 1900 THEN 1 ELSE 0 END), 0), 1) AS half_mi_pct_pre1985
    FROM silver.parcels_spatial
    WHERE nearest_line = 'Red Line';
""").df()
(WEB_DATA_DIR / "red_line_summary.json").write_text(
    json.dumps(df_kpis.to_dict(orient="records")[0], indent=2)
)

# 2. Red Line Walkshed Tier & Zoning Breakdown (Adapted from visualize_silver.py Panels 1 & 2)
df_walkshed_zoning = con.execute("""
    SELECT 
        transit_buffer_tier,
        zoning_category,
        COUNT(*) AS parcel_count,
        ROUND(SUM(calc_acreage), 1) AS total_acres,
        ROUND(AVG(dist_to_station_meters), 1) AS mean_dist_m
    FROM silver.parcels_spatial
    WHERE nearest_line = 'Red Line'
    GROUP BY transit_buffer_tier, zoning_category
    ORDER BY mean_dist_m ASC, zoning_category;
""").df()
df_walkshed_zoning.to_json(WEB_DATA_DIR / "red_line_walkshed_zoning.json", orient="records", indent=2)

# 3. Red Line Station-by-Station Transect (Uptown to Mount Mourne)
df_stations = con.execute("""
    SELECT 
        p.nearest_station_name AS station_name,
        ROUND(AVG(p.dist_to_cbd_ft) / 5280.0, 2) AS miles_to_cbd,
        COUNT(*) AS total_parcels_2mi,
        SUM(CASE WHEN p.dist_to_station_ft <= 1320.0 THEN 1 ELSE 0 END) AS parcels_quarter_mi,
        SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 THEN 1 ELSE 0 END) AS parcels_half_mi,
        ROUND(SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 THEN p.calc_acreage ELSE 0 END), 1) AS acres_half_mi,
        ROUND(SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 THEN p.assessed_val ELSE 0 END) / 1e6, 1) AS assessed_millions_half_mi,
        ROUND(MEDIAN(CASE WHEN p.dist_to_station_ft <= 2640.0 AND p.shape_area_sqft > 0 
                          THEN p.assessed_val / p.shape_area_sqft END), 2) AS median_assessed_ppsf_half_mi,
        ROUND(100.0 * SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 AND p.struct_year BETWEEN 1900 AND 1985 THEN 1 ELSE 0 END) /
              NULLIF(SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 AND p.struct_year > 1900 THEN 1 ELSE 0 END), 0), 1) AS pct_pre1985_half_mi,
        ROUND(100.0 * SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 AND p.zoning_category = 'SFR' THEN 1 ELSE 0 END) / 
              NULLIF(SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 THEN 1 ELSE 0 END), 0), 1) AS pct_sfr,
        ROUND(100.0 * SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 AND p.zoning_category = 'MFR' THEN 1 ELSE 0 END) / 
              NULLIF(SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 THEN 1 ELSE 0 END), 0), 1) AS pct_mfr,
        ROUND(100.0 * SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 AND p.zoning_category IN ('OTHER_COMMERCIAL', 'TOD') THEN 1 ELSE 0 END) / 
              NULLIF(SUM(CASE WHEN p.dist_to_station_ft <= 2640.0 THEN 1 ELSE 0 END), 0), 1) AS pct_comm_tod
    FROM silver.parcels_spatial p
    WHERE p.nearest_line = 'Red Line'
    GROUP BY p.nearest_station_name
    ORDER BY miles_to_cbd ASC;
""").df()
df_stations.to_json(WEB_DATA_DIR / "red_line_stations.json", orient="records", indent=2)

# 4. Recorded Deed Transfer Activity Across Corridors (Adapted from visualize_silver.py Panel 4)
df_transfers = con.execute("""
    SELECT 
        s.sale_year,
        p.nearest_line AS corridor,
        COUNT(*) AS transfer_count
    FROM silver.sales_standardized s
    JOIN silver.parcels_spatial p ON s.parcel_id = p.parcel_id
    WHERE p.nearest_line IN ('Red Line', 'BL', 'BLE', 'Control_Matthews')
      AND p.dist_to_station_ft <= 2640.0
      AND s.sale_year BETWEEN 2012 AND 2025
    GROUP BY s.sale_year, p.nearest_line
    ORDER BY s.sale_year ASC, p.nearest_line;
""").df()
df_transfers.to_json(WEB_DATA_DIR / "corridor_transfers.json", orient="records", indent=2)

# 5. Station Coordinates GeoJSON for Interactive Leaflet Map
stations_geo = con.execute("""
    SELECT 
        stop_id,
        stop_name,
        line_name,
        is_planned,
        opening_year,
        stop_lat,
        stop_lon
    FROM bronze.gtfs_stops
    WHERE line_name IN ('Red Line', 'BL', 'BLE', 'Control_Matthews');
""").df()

features = [
    {
        "type": "Feature",
        "geometry": {
            "type": "Point",
            "coordinates": [float(row["stop_lon"]), float(row["stop_lat"])]
        },
        "properties": {
            "stop_id": row["stop_id"],
            "stop_name": row["stop_name"],
            "line_name": row["line_name"],
            "is_planned": bool(row["is_planned"]),
            "opening_year": int(row["opening_year"])
        }
    }
    for _, row in stations_geo.iterrows()
]
(WEB_DATA_DIR / "stations.geojson").write_text(
    json.dumps({"type": "FeatureCollection", "features": features}, indent=2)
)

con.close()
print(f"✓ Exported empirical Red Line web assets to {WEB_DATA_DIR}/")

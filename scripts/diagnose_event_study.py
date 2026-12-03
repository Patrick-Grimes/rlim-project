"""
scripts/diagnose_event_study.py
Generates econometric descriptive statistics and data-quality diagnostics
for the DiD walkshed sample (BLE vs. Control_Matthews, <= 0.5 mi).
"""

import duckdb
import numpy as np
import pandas as pd

DB_PATH = "data/transit_warehouse.duckdb"
con = duckdb.connect(DB_PATH, read_only=True)

print("=" * 85)
print("1. YEAR-BY-YEAR SAMPLE SIZE, PRICE & LOT FOOTPRINT (DID WALKSHED COHORT)")
print("=" * 85)
df_yearly = con.execute("""
    SELECT 
        sale_year,
        nearest_line AS cohort,
        COUNT(*) AS n_sales,
        ROUND(MEDIAN(nominal_price), 0) AS med_nominal,
        ROUND(MEDIAN(real_price_2026), 0) AS med_real_2026,
        ROUND(MEDIAN(shape_area_sqft), 0) AS med_sqft,
        ROUND(MEDIAN(ppsf_real_2026), 2) AS med_ppsf,
        ROUND(AVG(log_real_ppsf), 3) AS mean_log_ppsf,
        ROUND(STDDEV(log_real_ppsf), 3) AS sd_log_ppsf
    FROM gold.hedonic_sample
    WHERE nearest_line IN ('BLE', 'Control_Matthews')
      AND in_walkshed = 1
      AND nominal_price >= 10000
      AND ppsf_real_2026 >= 0.50
    GROUP BY sale_year, nearest_line
    ORDER BY sale_year, nearest_line;
""").df()
print(df_yearly.to_string(index=False))

print("\n" + "=" * 85)
print("2. ZONING MIX & SHARE OF COMMERCIAL/TOD SALES BY YEAR AND COHORT (%)")
print("=" * 85)
df_zoning_mix = con.execute("""
    SELECT 
        sale_year,
        nearest_line AS cohort,
        COUNT(*) AS total_n,
        ROUND(100.0 * SUM(CASE WHEN zoning_category = 'SFR' THEN 1 ELSE 0 END) / COUNT(*), 1) AS pct_sfr,
        ROUND(100.0 * SUM(CASE WHEN zoning_category = 'MFR' THEN 1 ELSE 0 END) / COUNT(*), 1) AS pct_mfr,
        ROUND(100.0 * SUM(CASE WHEN zoning_category IN ('OTHER_COMMERCIAL', 'TOD') THEN 1 ELSE 0 END) / COUNT(*), 1) AS pct_comm_tod
    FROM gold.hedonic_sample
    WHERE nearest_line IN ('BLE', 'Control_Matthews')
      AND in_walkshed = 1
      AND nominal_price >= 10000
      AND ppsf_real_2026 >= 0.50
    GROUP BY sale_year, nearest_line
    ORDER BY sale_year, nearest_line;
""").df()
print(df_zoning_mix.to_string(index=False))

print("\n" + "=" * 85)
print("3. STATION-LEVEL CONTRIBUTION & SPATIAL BALANCE (BLE VS. MATTHEWS)")
print("=" * 85)
df_stations = con.execute("""
    SELECT 
        nearest_line AS cohort,
        nearest_station_name,
        COUNT(*) AS n_sales,
        ROUND(AVG(dist_to_cbd_miles), 2) AS avg_cbd_miles,
        ROUND(MEDIAN(shape_area_sqft), 0) AS med_lot_sqft,
        ROUND(MEDIAN(ppsf_real_2026), 2) AS med_ppsf,
        ROUND(AVG(log_real_ppsf), 3) AS mean_log_ppsf
    FROM gold.hedonic_sample
    WHERE nearest_line IN ('BLE', 'Control_Matthews')
      AND in_walkshed = 1
      AND nominal_price >= 10000
      AND ppsf_real_2026 >= 0.50
    GROUP BY nearest_line, nearest_station_name
    ORDER BY nearest_line, n_sales DESC;
""").df()
print(df_stations.to_string(index=False))

print("\n" + "=" * 85)
print("4. MULTI-PARCEL BULK DEED CHECK (IDENTICAL PRICE + YEAR ACROSS MULTIPLE PARCELS)")
print("=" * 85)
df_bulk = con.execute("""
    WITH grouped_deeds AS (
        SELECT 
            sale_year,
            nearest_line,
            nominal_price,
            COUNT(*) AS parcels_in_transfer,
            MAX(ppsf_real_2026) AS max_ppsf_in_group
        FROM gold.hedonic_sample
        WHERE nearest_line IN ('BLE', 'Control_Matthews')
          AND in_walkshed = 1
          AND nominal_price >= 10000
        GROUP BY sale_year, nearest_line, nominal_price
        HAVING COUNT(*) >= 3
    )
    SELECT 
        sale_year,
        nearest_line,
        COUNT(*) AS bulk_events,
        SUM(parcels_in_transfer) AS affected_parcel_rows,
        ROUND(MAX(max_ppsf_in_group), 2) AS peak_ppsf
    FROM grouped_deeds
    GROUP BY sale_year, nearest_line
    ORDER BY sale_year, nearest_line;
""").df()
print(df_bulk.to_string(index=False))

print("\n" + "=" * 85)
print("5. COVARIATE BALANCE TABLE (PRE-OPENING 2012-2017: TREATED VS. CONTROL)")
print("=" * 85)
df_balance = con.execute("""
    SELECT 
        nearest_line AS cohort,
        COUNT(*) AS n_obs,
        ROUND(AVG(ppsf_real_2026), 2) AS mean_ppsf,
        ROUND(STDDEV(ppsf_real_2026), 2) AS sd_ppsf,
        ROUND(AVG(log_real_ppsf), 3) AS mean_log_ppsf,
        ROUND(AVG(dist_to_cbd_miles), 2) AS mean_cbd_miles,
        ROUND(AVG(dist_to_station_meters), 1) AS mean_station_m,
        ROUND(AVG(calc_acreage), 3) AS mean_acres
    FROM gold.hedonic_sample
    WHERE nearest_line IN ('BLE', 'Control_Matthews')
      AND in_walkshed = 1
      AND sale_year <= 2017
      AND nominal_price >= 10000
      AND ppsf_real_2026 >= 0.50
    GROUP BY nearest_line;
""").df()
print(df_balance.to_string(index=False))

con.close()

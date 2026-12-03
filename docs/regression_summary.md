# RLIM Econometric Output: Hedonic Baseline & Difference-in-Differences

## Model Summary Table (Station-Clustered Standard Errors)

| Model | Specification | Dependent Variable | Primary Estimator | Coef | Station-Clustered SE | p-value | Implied % Impact |
|---|---|---|---|---|---|---|---|
| **Model 1** | Intra-Corridor Hedonic OLS | $\ln(\text{Real PPSF})$ | Distance to Station (per km) | `-0.0520` | `0.0320` | `1.0421e-01` | `-5.07%` per km |
| **Model 2** | Quasi-Experimental DiD | $\ln(\text{Real PPSF})$ | Treated $\times$ Post (2018+) | `0.2114` | `0.0710` | `2.9106e-03` | `+23.54%` premium |

### Methodological Summary
* **Lot-Size & Intra-Corridor Controls:** Controls for log parcel footprint (`ln(shape_area_sqft)`), distance to Charlotte CBD, zoning categories (`SFR`, `MFR`, `OTHER_COMMERCIAL`, `TOD`), and corridor fixed effects (`C(nearest_line)`).
* **Clean Northeast Treatment Group:** Excludes Uptown core platforms (`7th Station`, `9 Station`) from `BLE` so treatment isolates the 2018 Northeast Extension.
* **Clustered Inference:** Standard errors are clustered at the station platform level (`nearest_station_name`) to account for localized spatial correlation.

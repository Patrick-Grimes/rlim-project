# References, Data Methodology & Acknowledgements

## Academic References

- **Billings, S. B. (2011).** Estimating the value of a new transit option. *Regional Science and Urban Economics*, 41(6), 525–536.
- **Yan, S., Delmelle, E., & Duncan, M. (2012).** The impact of a new light rail system on single-family property values in Charlotte, North Carolina. *Journal of Transport and Land Use*, 5(2), 60–67.
- **Bardaka, E., Liu, C., Schmidt, A., & Pelletier, J. (2023).** NCDOT Project 2020-37 Part I (Report No. FHWA/NC/2020-37). North Carolina Department of Transportation / Federal Highway Administration.
- **Debrezion, G., Pels, E., & Rietveld, P. (2007).** The impact of railway stations on residential and commercial property value: A meta-analysis. *Journal of Real Estate Finance and Economics* / *Transportation Research Part A* (as cited in secondary literature).
- **Nilsson, I., & Delmelle, E. C. (2018).** Transit investments and neighborhood change: On the likelihood of change. *Journal of Transport Geography*.
- **Canales, K. L., Nilsson, I., & Delmelle, E. (2019).** Do light rail transit investments increase employment opportunities? Evidence from Charlotte. (Billings proposed-corridors counterfactual applied to Blue Line station buffers.)
- **Delmelle, E., Nilsson, I., & Schuch, J. C. (2021).** Mixed-methods study of Charlotte’s Blue Line Extension (NSF Grant No. 1759714, September 2021). UNC Charlotte.
- **Dubé, J., Thériault, M., & Des Rosiers, F. (2013).** Commuter rail accessibility and house values: The case of the Montreal South Shore. *Transportation Research Part A*.
- **Ko, K. (2021).** Twin Cities evaluation of LRT value transfer and transferability of rail capitalization estimates. (Summarizing U.S. single-family and multifamily ranges used as methodological guardrails.)
- **Journal of Transport and Land Use (vol. 16.1).** Repeat-sales and hedonic analysis of six suburban Metrorail stations in Prince George’s County, Maryland (housing prices +4.6% per mile farther from the station at 1 mile—suburban parking/traffic disamenity).
- **Le, H., Lim, W. L., & Leong, W. Y.** Urban rail land enhancement and intensification (ScienceDirect S096669231830228X). Full text unavailable due to publisher access restrictions; estimates omitted from RLIM.

---

## Spatial Data & Pipeline Methodology

- **Cadastral & Valuation Data:** Mecklenburg County Tax Parcel Polygons (`EPSG:2264`, NC State Plane Feet) sourced via NC OneMap / Mecklenburg County GIS (2025 Assessor Market Valuation snapshot `PARVAL`, building vintage `STRUCTYEAR`, and recorded deed transfer dates `SALEDATE`).
- **Transit Alignment & Station Nodes:** Charlotte Area Transit System (CATS) Red Line corridor station plans alongside existing LYNX Blue Line and Blue Line Extension (`BLE`) station coordinates.
- **Spatial Processing Engine:** Reproducible DuckDB spatial warehouse (`Bronze → Silver → Gold`) computing exact Euclidean station distances, pedestrian catchment tiers (`0.25 mi`, `0.50 mi`, `1.0 mi`), and harmonized zoning classifications.
- **Transfer Velocity:** Annual corridor deed-transfer series (`corridor_transfers.json`) compare Blue Line, BLE, Red Line corridor, and Matthews control counts from recorded `SALEDATE` fields—exposure and liquidity context, not a Red Line price model.
- **County Boundary Caveat:** Mount Mourne sits in Iredell County; Mecklenburg parcel metrics are not applicable and are shown with an explanatory note rather than raw nulls.

---

## Acknowledgements

- **Author:** Patrick Grimes, Davidson College (Class of 2027), Data Science & German Studies.
- **Institutional Support:** Davidson College Data Science Capstone & Davidson College HPC Computing Environment.

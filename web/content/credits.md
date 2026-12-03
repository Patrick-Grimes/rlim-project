# References, Data Methodology & Acknowledgements

<!-- DROP IN YOUR FULL BIBLIOGRAPHY AND ACKNOWLEDGEMENTS BELOW -->

## Academic References

- **Billings, S. B. (2011).** Estimating the value of a new transit option. *Regional Science and Urban Economics*, 41(6), 525–536.
- **Yan, S., Delmelle, E., & Duncan, M. (2012).** The impact of a new light rail system on single-family property values in Charlotte, North Carolina. *Journal of Transport and Land Use*, 5(2), 60–67.
- **Delmelle, E. C., & Duncan, M. (2012).** Transit-oriented development in Charlotte, NC: Institutional challenges and spatial patterns.

---

## Spatial Data & Pipeline Methodology

- **Cadastral & Valuation Data:** Mecklenburg County Tax Parcel Polygons (`EPSG:2264`, NC State Plane Feet) sourced via NC OneMap / Mecklenburg County GIS (2025 Assessor Market Valuation snapshot `PARVAL`, building vintage `STRUCTYEAR`, and recorded deed transfer dates `SALEDATE`).
- **Transit Alignment & Station Nodes:** Charlotte Area Transit System (CATS) Red Line corridor station plans alongside existing LYNX Blue Line and Blue Line Extension (`BLE`) station coordinates.
- **Spatial Processing Engine:** Reproducible DuckDB spatial warehouse (`Bronze → Silver → Gold`) computing exact Euclidean station distances, pedestrian catchment tiers (`0.25 mi`, `0.50 mi`, `1.0 mi`), and harmonized zoning classifications.

---

## Acknowledgements

- **Author:** Patrick Grimes, Davidson College (Class of 2027), Data Science & German Studies.
- **Institutional Support:** Davidson College Data Science Capstone & Davidson College HPC Computing Environment.

# Policy Brief: Preparing Mecklenburg County Walksheds for the CATS Red Line

## Opening: Alignment Certainty and Modal Differentiation

On October 26, 2026, Charlotte City Council approved authorization for the City Manager to negotiate and execute a preliminary engineering agreement with Norfolk Southern.

We’ve taken a look into the effect of light rail on Charlotte, but commuter rail is a bit of a different ball game, and for that reason they are important to differentiate. Debrezion et al. noted that commuter rail has “a significantly higher impact on property values compared to light or heavy railway/Metro stations” in a meta-analysis of econometric papers diving into rail’s effect on property values.

Across Charlotte’s South Corridor, Stephen B. Billings (2011) estimated neighborhood-level hedonic property value premiums of 4.0% for single-family homes and 11.3% for condominiums sold within one mile of light-rail stations. No statistically significant neighborhood-level effects were identified for commercial properties.

Billings also identified an interesting concept. The estimated price gradients associated with proximity to stations were actually statistically insignificant, and instead he identified a broader neighborhood-level capitalization effect within a one-mile area. The neighborhood effect describes how a new rail line may change how a neighborhood is perceived and valued: the neighborhood becomes more connected to amenities and the central business district; buyers and commercial developers view it as up and coming, with an expectation of restaurants and apartments; and the rail investment signals public commitment to the area’s economic future. Someone may pay more for a condo 0.8 miles from the station because they still want to live in an area connected to the rail network. In lower-density, auto-oriented cities like Charlotte, light rail operates less as a region-wide commuting utility and more as an economic development catalyst for targeted station neighborhoods overall.

These Blue Line premiums are **historical benchmarks**, not Red Line price forecasts. Consistent with Ko (2021) and Billings (2011), RLIM does not run a speculative Red Line price calculator.

---

## Empirical Evidence and Policy Synthesis

Peer-reviewed evaluations of Charlotte’s LYNX Blue Line and Blue Line Extension (BLE) demonstrate that rail transit alters nearby property markets unevenly across property types, project phases, and urban-to-suburban contexts rather than delivering a uniform price jump at opening day. Rather than forecasting hypothetical Red Line prices, RLIM pairs verified Charlotte mechanisms with the warehouse’s empirical cadastral inventory of **6,922** half-mile walkshed parcels, **6,175** acres, **$7.47 billion** in 2025 assessed market value, and **34.9%** pre-1985 building stock across the **10 Mecklenburg County** Red Line stations.

| Study & Publication | Geography & Period | Methodology & Controls | Key Empirical Estimates | Relevance to RLIM |
| :--- | :--- | :--- | :--- | :--- |
| Billings (2011), *Regional Science and Urban Economics* | Original Blue Line; 1994–2008; 1-mi buffer | Hedonic & repeat-sales vs. rejected Mecklenburg planned rail corridors | +4.0% SFR (hedonic) / +4.0%–10.6% (repeat-sales); +11.3% condo 1 mi / +13.4% 0.5 mi (hedonic) / +9.0%–30.2% (repeat-sales); null commercial effect | Shows multifamily/condo land captures steeper premiums than SFR; validates unbuilt-corridor control logic |
| Yan, Delmelle, & Duncan (2012), *J. Transport and Land Use* | Original Blue Line; 1997–2008; n = 6,381 SFR within 1 mi | 4-phase HPA using ln(network distance) & 34 block-group FEs | Distance coef +0.123* to +0.169* pre-opening dropped to +0.052 (n.s.) upon opening | Freight/industrial alignment penalty vanishes only after revenue service begins—directly relevant to O-Line |
| Bardaka et al. (2023), NCDOT RP 2020-37 Part I | Original Blue Line & BLE; 30-yr housing & 1998–2019 business data | DiD vs. 1.5–2 mi, Silver Line, & PSM; Negative Binomial on 0.25-mi grids | Peak gains at 0.25–0.5 mi; 2016 SFR +71.3% (low-SSI) & +28.5% (med-SSI); BLE lacked anticipation due to 2007–09 recession; fewer business exits in 0.25–0.5 mi, surge in chain entries | Proves anticipation depends on macro timing; distinguishes local business survival from chain entry |
| Le, Lim, & Leong (S096669231830228X) | Urban rail land enhancement (ScienceDirect text unavailable) | Bibliographic record only | Specific empirical figures unavailable due to access restrictions | Transparently omitted; replaced with retrieved Charlotte *J. Transport Geography* studies |

\* Statistically significant at p < 0.05 where marked in source tables.

Detailed study cards, including the Yan et al. four-phase distance-coefficient table, appear on the **Evidence** tab.

---

## Typological Regimes Along the Red Line

Cross-walking the RLIM DuckDB Silver-layer inventory—65,598 parcels within 2 miles of the alignment, and 6,922 parcels covering 6,175 acres, $7.47 billion in 2025 assessed market value, and 34.9% pre-1985 building stock inside the 0.5-mile Mecklenburg County walkshed—against Charlotte’s peer-reviewed evidence divides the corridor into three distinct typological regimes.

**Mount Mourne note:** Mount Mourne registers zero half-mile parcels inside Mecklenburg County because it lies across the Iredell County border (Mooresville withdrew from hosting the northern terminus; Davidson is the expected terminus pending final CATS decisions). Mecklenburg County parcel metrics are not applicable for that station; RLIM does not surface raw nulls.

| Typological Regime & RLIM Stations | RLIM 0.5-Mile Walkshed Inventory | Applicable Empirical Mechanisms | Primary Implementation Priority |
| :--- | :--- | :--- | :--- |
| **Inner-Core Infill & NOAH Exposure:** Charlotte Gateway (1.44 mi CBD), Camp North End (2.11 mi), Derita (4.96 mi) | 3,196 parcels (46.2% of walkshed stock), 2,254.4 acres, $4.46B assessed value (59.7% of total). Gateway is 75.0% MFR ($3.68B); Camp North End is 75.5% pre-1985 (71.4% SFR, 21.6% Comm/TOD); Derita is 93.4% SFR (37.5% pre-1985). | Billings (2011): MFR/condo premiums (+11.3%–30.2%) strongly outpace SFR (+4.0%). Delmelle et al. (2021): in-mover demographic sorting concentrates near Uptown. Yan et al. (2012): freight-corridor discounts vanish at opening. | Pair dense TOD value capture at Gateway with early NOAH acquisition and anti-displacement trusts around Camp North End and Derita before O-Line freight conversion raises land bids. |
| **Mid-Corridor Commercial & Assembly Zone:** Harris (6.19 mi), Eastfield (8.61 mi), Hambright (10.62 mi) | 500 parcels (7.2% of stock), 1,480.0 acres, $940.8M assessed value. Eastfield is 61.7% Comm/TOD (6.51 acres/parcel avg, $7.27/sqft median, 10.0% pre-1985); Harris is 38.0% Comm/TOD; Hambright is 84.7% SFR (3.7% pre-1985, $64.68/sqft). | Debrezion et al. (2007): commercial rail premiums average +16.4% (+12.2% over residential within 0.25 mi), with stronger gains for commuter rail. Bardaka et al. (2023): non-local chain entries rise while incumbent service firms stay. | Leverage large, low-vintage commercial tracts at Eastfield and Harris for planned mixed-income TOD master development and small-business lease stabilization. |
| **North Mecklenburg Town Centers & Terminal Node:** Huntersville (12.95 mi), Sam Furr (15.39 mi), Cornelius (17.49 mi), Davidson (18.62 mi) | 3,226 parcels (46.6% of stock), 2,440.4 acres, $2.07B assessed value. Predominantly SFR (78.5%–87.1%) with high pre-1985 shares in Davidson (69.6%, $761.9M) and Huntersville (53.7%), plus 1,324 parcels in Cornelius (461 in 0.25 mi). | Delmelle et al. (2021): suburban areas saw minimal quantitative gentrification compared to center-city stops. Suburban WMATA study: auto-oriented stations risk parking/traffic disamenities (+4.6% higher price 1 mi farther away). | Protect Davidson’s historic pre-1985 downtown from unmanaged Iredell park-and-ride spillover under Dec 2026 terminus plans; enable context-sensitive missing-middle infill. |

---

## Red Line Milestones and the 2024–2026 Market Certainty Window

Whereas the Blue Line Extension’s early anticipation window coincided with the 2007–2009 Great Recession, recent legal, financial, and alignment developments between 2024 and December 2026 have created concrete alignment certainty along Charlotte’s northern corridor while altering the northern terminus:

1. **Norfolk Southern O-Line Acquisition (September 2024):** After stalling under Norfolk Southern’s 2013 passenger rail policy, the City of Charlotte voted 10–1 in early September 2024 and closed on September 9, 2024 on a $74 million purchase of the 22-mile O-Line right-of-way (a 100-foot-wide charter corridor carrying low-volume freight from Uptown north to the Mecklenburg County line) alongside $17 million for 1.6 acres adjacent to Charlotte Gateway Station. The Comprehensive Rail Agreement preserves infrequent freight service and grants a future purchase or lease option for the 7-mile Iredell County segment at $17.75 million, subject to Mooresville and Iredell approval.

2. **P.A.V.E. Act and Sales Tax Referendum (June–November 2025):** Enacted in June 2025, North Carolina’s P.A.V.E. Act (SL 2025-39) authorized a 1-cent countywide transit sales tax referendum, which Mecklenburg County voters approved on November 4, 2025 by 52.13%—raising the local sales tax from 7.25% to 8.25% effective July 1, 2026. Official Town of Huntersville summaries project $19.4 billion in sales tax revenue over 30 years ($25.3 billion total assuming $5.8 billion in federal funds), dedicating 40% to municipal roads, intersections, and sidewalks and reimbursing Charlotte for the O-Line purchase. Local real estate reporting notes that 40% of tax proceeds go to rail and that state law requires the Red Line to reach at least 50% completion before sales tax funds can pay for other rail lines.

3. **30% Engineering Design Launch (July 2026):** Following completion of the 15% design update in October 2025, CATS initiated an 18–24 month 30% design phase in July 2026 to finalize station locations, vehicle maintenance facility siting, vehicle technology (evaluating 30-minute peak and hourly off-peak service), NEPA documentation, and updated cost estimates. Local real estate commentary has estimated roughly a decade before trains operate (~2035), contingent on non-guaranteed federal grants—not a firm opening projection.

4. **Northern Alignment Realignment (December 2026):** According to a December 3, 2026 Lake Norman real estate report summarizing recent town board action, Mooresville declined to host the northern terminus at Mount Mourne—citing uncontrolled growth pressure, unfunded road upgrades (prioritizing the $249 million NC 150 widening), unbudgeted police substation staffing costs, and lack of voting representation on the transit authority. Consequently, Davidson is now expected to serve as the line’s northern terminus, though CATS states no final decisions have been made and the Norfolk Southern agreement preserves the Iredell County extension option.

---

## Five Policy Actions for 2026–2028

1. **Front-load NOAH preservation during 30% design (2026–2028).** Prioritize municipal housing-trust acquisition and right-of-first-refusal partnerships in high-exposure walksheds—particularly **Camp North End (75.5% pre-1985)**, **Davidson (69.6%)**, and **Huntersville (53.7%)**—before construction-era bids harden.

2. **Differentiate station-area zoning across the urban-to-suburban transect.** Pair high-density mixed-use TOD around Gateway and Eastfield with context-sensitive, form-based missing-middle standards in the northern towns (Cornelius 78.8% SFR; Huntersville 86.9%; Davidson 87.1%).

3. **Design Davidson as a managed multimodal terminus rather than an unbuffered park-and-ride.** Protect the historic college downtown ($37.33/sqft median assessed value) from unmanaged Iredell spillover while enabling first/last-mile walking and cycling connections.

4. **Target small-business stabilization toward chain-entry competition.** At Camp North End, Harris, and Eastfield, use lease-stabilization and local-retail set-asides informed by Bardaka et al.’s finding that incumbent service firms can retain while non-local chain entries rise.

5. **Link early value capture to longitudinal pre/post tracking.** With **$7.47 billion** in existing walkshed tax base and P.A.V.E. Red Line prioritization rules, capture a modest share of incremental transit-induced appreciation for affordable housing and first/last-mile infrastructure, while logging socioeconomic metrics (ATLAS-style monitoring) and watching **corridor deed-transfer velocity**—already charted in RLIM’s Data / Explorer section from Mecklenburg SALEDATE records—rather than inventing standalone hedonic Red Line price regressions.

---

## Methodological Guardrails

Three guardrails keep RLIM’s website defensible under academic review:

1. Present Charlotte Blue Line premiums strictly as historical benchmarks; commuter rail operates with wider stop spacing, lower frequencies (30-minute peak / 60-minute off-peak), and park-and-ride catchments that behave differently from high-frequency urban light rail.
2. Whereas monocentric CBD distance drives regional pricing along South End, North Mecklenburg towns operate polycentrically: Davidson’s station site sits directly inside its historic college downtown, conflating local main-street amenity with future rail proximity.
3. Because Mecklenburg County’s public GIS parcel snapshot records 2025 assessed market valuations (PARVAL) and most-recent deed dates (SALEDATE) rather than longitudinal arm’s-length sale prices—and because single-family parcel valuations blend structural capital (STRUCTYEAR) with raw land—RLIM restricts its own data visualizations to transparent cadastral exposure, housing vintage, and transfer velocity rather than standalone hedonic price regressions.

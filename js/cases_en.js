// 24 Verified Country Case Dossiers (English)
// Strictly synthesized from primary studies, World Bank ICRs, FAO/EU evaluations, and government audits cited in docs/*.docx.
// Zero internal-file citations; zero invented statistics.

export const CASE_DOSSIERS_EN = [
  // =========================================================================
  // THEME 1: THE LAND
  // =========================================================================
  {
    id: "T1_CIV_GHA",
    theme: "T1",
    country: "Côte d'Ivoire & Ghana",
    title: "2020 National Forest & Cocoa Land-Cover Mapping",
    sectorYears: "Cocoa & Forestry · 2014–2026",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "Submitting an open, field-checked 2020 national map for independent EU JRC validation helps resolve satellite disputes before exporters face customs checks.",
    challenge: "Côte d'Ivoire and Ghana supply up to 61% of the world's cocoa, yet cocoa expansion and small-scale gold mining drove heavy forest loss. Generic global satellite maps struggled to tell shade-grown cocoa apart from natural forest.",
    govDid: "Côte d'Ivoire's BNETD built a public 2020 national land-cover map separating cocoa from forest and submitted it for independent EU Joint Research Centre (JRC) validation. Ghana's Forestry Commission and COCOBOD aligned formally to build a 2020 cocoa-region forest map with EFI and FAO.",
    privateDid: "Exporters and farmer extension networks aligned plot screening with national datasets, while international partners (JRC, EFI, FAO, GIZ, UK DESNZ) supplied validation protocols.",
    results: "The EU JRC independently validated Côte d'Ivoire's 2020 national map under Copernicus4GEOGLAM protocols; across 13 Ghana FIP districts, independently verified forest cover rose by +1.2% (689,116 ha to 697,585 ha) with 3.5 MtCO2e net emissions avoided.",
    financing: "Standalone 2020 map costs are not broken out in evaluations; donor support came from GIZ, UK DESNZ, and Team Europe. Ghana's broader FIP landscape programme disbursed US$41.89M in SCF grants.",
    warning: "Persistent cloud cover in West Africa's humid zone caused large optical satellite errors until field audits intervened; frequent World Bank task-team turnover also slowed continuity.",
    sources: [
      { label: "World Bank (2024), Ghana FIP Implementation Completion Report (ICR)", url: "https://documents1.worldbank.org/curated/en/099122324124519549/pdf/BOSIB1fea7bdc401b1a55d1591d91f5b0a9.pdf" },
      { label: "Thünen Institute / EFI / FAO (2025), Benchmarking Cocoa & Forest Maps in Ghana and Côte d'Ivoire", url: "https://literatur.thuenen.de/digbib_extern/dn071126.pdf" },
      { label: "European Commission JRC (2025), Cocoa and Forest Monitoring Assessment (JRC142321)", url: "https://zerodeforestationhub.eu/wp-content/uploads/2025/11/JRC142321_01.pdf" }
    ]
  },
  {
    id: "T1_RWA_LTR",
    theme: "T1",
    country: "Rwanda",
    title: "Nationwide Land Tenure Regularization (LTR) & Digital Registry (LAIS)",
    sectorYears: "Rural & Urban Land · 2008–2021",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "Whole-area participatory mapping using aerial imagery mapped ~10–11.4 million plots at under US$6 per parcel—but high flat rural transfer fees later pushed updates back offline.",
    challenge: "Severe land scarcity and post-conflict boundary disputes left rural farmers without secure tenure, holding back soil conservation and credit.",
    govDid: "Rwanda passed unified land and inheritance laws first, then ran compulsory whole-area demarcation using aerial photos and public objection periods (2009–2013), issuing renewable 99-year leases stored in a central digital registry (LAIS) backed by ~400 decentralized Sector Land Managers.",
    privateDid: "Local communities participated directly in boundary demarcation and dispute verification; urban banks expanded mortgage lending (US$2.6B in urban mortgages) once titles were digital.",
    results: "World Bank documentation reports 11.4 million of ~11.5 million parcels demarcated in under 3 years (AfDB reports 10.04 million, 97%). Peer-reviewed impact studies found large gains in soil conservation investment, especially among women-headed households.",
    financing: "UK DFID and international partners provided ~US$40M; mass demarcation cost ~US$5–6 per parcel (<US$5 in Ali et al.). Ongoing LAIS upkeep relies on public budgets and transaction fees.",
    warning: "Flat rural transfer fees proved too high for small farms, pushing rural sales and subdivisions off-registry; early rules also hurt unmarried women until procedures were revised.",
    sources: [
      { label: "Ali, Deininger & Goldstein (2014), Journal of Development Economics, 110, 262–275", url: "https://openknowledge.worldbank.org/entities/publication/ff4d4172-79c6-5e32-8941-2c8724e4b30f" },
      { label: "Ali, Deininger, Mahofa & Nyakulama (2021), Land Use Policy, 110, 104317", url: "https://ideas.repec.org/a/eee/lauspo/v110y2021ics026483772031214x.html" }
    ]
  },
  {
    id: "T1_PER_PATROL",
    theme: "T1",
    country: "Peru",
    title: "Satellite Alerts for Community Patrols (Loreto RCT) & OSINFOR Audits",
    sectorYears: "Forestry & Indigenous Territories · 2008–2025",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "Giving trained, paid community monitors satellite deforestation alerts cut Year-1 tree cover loss in half—while linking supervision to a Ministry of Finance budget line sustained audits.",
    challenge: "Peru lost ~2.4 million hectares of Amazon forest between 2001 and 2019, and widespread timber laundering threatened compliance with US and EU trade commitments.",
    govDid: "Peru relaunched an independent forest regulator (OSINFOR), built the national GeoBosques satellite alert portal, and expanded domestic Ministry of Economy and Finance funding (budget programme PP0130, adding S/ 17M) for field audits.",
    privateDid: "Trained, remunerated Indigenous community monitors patrolled 76 Loreto communities using monthly satellite alerts, replacing unpaid patrols that suffered from free-riding.",
    results: "A randomized controlled trial across 76 Indigenous communities (mean 6,493 ha each) found alerts plus training and patrolling incentives averted -8.4 ha of tree cover loss per community in Year 1 (-52% vs. control).",
    financing: "USAID/USFS technical assistance helped unlock recurring domestic Ministry of Finance budget increases (PP0130, including a S/ 17M additional transfer) for OSINFOR staffing and IT upgrades.",
    warning: "Patrolling effects weakened noticeably in Year 2 once external incentives tapered; steep OSINFOR fines (~US$50,000) can also fall harshly on Indigenous communities exploited by outside loggers.",
    sources: [
      { label: "Slough, Kopas & Urpelainen (2021), PNAS, 118(29), e2015171118", url: "https://www.pnas.org/doi/10.1073/pnas.2015171118" },
      { label: "FAO (2021), Evaluation of FAO–EU FLEGT Programme Phase III — Peru Case Study", url: "https://openknowledge.fao.org/server/api/core/bitstreams/0b0d78f2-2caa-40e2-a672-08e2b427fda8/content" }
    ]
  },
  {
    id: "T1_BRA_CAR",
    theme: "T1",
    country: "Brazil",
    title: "Rural Environmental Registry (CAR / SICAR) Validation Gap",
    sectorYears: "Soy, Beef & Timber · 2008–2025",
    outcome: "cautionary",
    evidenceLevel: "Level A",
    takeaway: "Credit rules scaled self-declared mapping to 7.65 million farms—but with only ~3.3% validated by late 2024, self-declarations neither stopped illegal clearing nor satisfied EU buyers.",
    challenge: "From 2002 to 2009, ~69% of Amazon deforestation occurred on properties without publicly registered boundaries, preventing authorities and buyers from linking forest loss to specific landholders.",
    govDid: "Brazil required all rural landholders to upload self-declared GPS polygons into the federal SICAR portal, tying subsidized rural credit to registration and offering a 1% interest-rate bonus for validated records.",
    privateDid: "Large landholders hired private surveyors to register polygons; state helpdesks (such as FaleCAR) helped producers fix errors, while buyers began screening farms against CAR.",
    results: "Registrations scaled to 7.65 million properties nationwide by November 2024, yet only ~3.3% had completed validation. Spatial econometrics showed 18–22% of Amazon/Cerrado EU-bound soy and at least 17% of EU-bound beef (up to 46% in Mato Grosso/Pará with indirect suppliers) remained potentially linked to illegal clearing.",
    financing: "Public agencies subsidized smallholder CAR registration (holdings up to 4 fiscal modules), while larger estates paid private surveyors; state budgets fund validation staff.",
    warning: "Without automated system blocks and field validation, opportunistic actors registered overlapping polygons over protected lands; repeated federal ministry handovers slowed verification.",
    sources: [
      { label: "Azevedo et al. (2017), Limits of Brazil's Forest Code, PNAS, 114(29), 7653–7658", url: "https://www.pnas.org/doi/10.1073/pnas.1604768114" },
      { label: "Rajão et al. (2020), The Rotten Apples of Brazil's Agribusiness, Science, 369(6501), 246–248", url: "http://www.lagesa.org/wp-content/uploads/documents/Rajao_20_Rotten%20apples_w_SM.pdf" },
      { label: "Lopes et al. / CPI PUC-Rio (2024), Where Does Brazil Stand with the Forest Code?", url: "https://www.climatepolicyinitiative.org/publication/where-does-brazil-stand-with-the-implementation-of-the-forest-code-2024-edition/" }
    ]
  },

  // =========================================================================
  // THEME 2: THE PRODUCER
  // =========================================================================
  {
    id: "T2_IDN_SVLK",
    theme: "T2",
    country: "Indonesia",
    title: "Mandatory Timber Legality System (SVLK) & EU FLEGT Licensing",
    sectorYears: "Timber, Plywood & Furniture · 2007–2026",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "Making legality checks mandatory across all timber exports and embedding civil-society monitors unlocked the world's first FLEGT licences—but user-pays audit fees squeezed small firms.",
    challenge: "Widespread illegal logging and overlapping land claims exposed Indonesian plywood, furniture, pulp, and paper exports to import bans under the EU Timber Regulation and US/Australian laws.",
    govDid: "Indonesia built a multi-stakeholder legality standard (SVLK) mandatory for all timber exports, paired with barcode log tagging, accredited private auditors, and formal oversight by civil society (JPIK).",
    privateDid: "Concessions and mills paid accredited private Conformity Assessment Bodies (CABs) for legality audits and maintained traceability documentation.",
    results: "SVLK reached 98.7%–99% of concession area by 2019, and Indonesia issued the world's first EU-recognized FLEGT licences in November 2016. Econometric analysis found modest plywood export-value gains, though aggregate volume gains were contested and SMEs struggled with audit fees.",
    financing: "FAO FLEGT-III funded 19 projects totaling US$1.81M alongside UK Multistakeholder Forestry Programme support; firms pay recurring private CAB audit fees.",
    warning: "Pure user-pays audit fees excluded many micro and small wood firms; civil society also documented uneven audit rigor and 'auditor shopping' when checks only verified paper permits.",
    sources: [
      { label: "Prasada, Nugroho & Lakner (2022), Forest Policy and Economics, 144", url: "https://ideas.repec.org/a/eee/forpol/v144y2022ics1389934122001617.html" },
      { label: "Maryudi et al. (2021), Forest Policy and Economics", url: "https://www.sciencedirect.com/journal/forest-policy-and-economics" }
    ]
  },
  {
    id: "T2_MEX_CFE",
    theme: "T2",
    country: "Mexico",
    title: "Community Forest Enterprises (CFEs) & PROCYMAF",
    sectorYears: "Natural Timber & Community Forestry · 1997–2026",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "Secure collective forest ownership paired with demand-driven public technical support enabled nearly 1,000 community timber enterprises—most of them profitable.",
    challenge: "Roughly 70% of Mexico's 55–65 million hectares of forest is owned collectively by agrarian ejidos and Indigenous communities, yet communities lacked approved harvesting plans and sawmills while deforestation averaged 819,591 ha/year in 1994–2000.",
    govDid: "Mexico backed constitutional collective tenure with the 2002 Sustainable Forestry Law, created a decentralized National Forestry Commission (CONAFOR, >US$100M/year budget from 2007), and funded community technical planning through PROCYMAF.",
    privateDid: "Roughly 992 community forest enterprises organized timber harvesting and vertical integration into community-owned sawmills to sell legal sawn lumber.",
    results: "A benchmark survey of 30 community enterprises (mean 12,269 ha) found 29 of 30 profitable in forest management, 22 of 30 profitable in harvesting, and 18 of 23 sawmill-owning communities profitable (222 FSC certificates nationwide).",
    financing: "World Bank PROCYMAF I & II plus Environmental Services projects (including US$80.66M IBRD and US$7.68M GEF) complemented permanent CONAFOR federal budgets (>US$100M/yr).",
    warning: "14 of 30 surveyed enterprises harvested above annual forest growth in 2011 (leaving 53% simultaneously sustainable and profitable), and high unit costs expose small community sawmills to cheaper lumber imports.",
    sources: [
      { label: "USDA Forest Service & CONAFOR (2015), Community Forestry Enterprises in Mexico: Sustainability and Competitiveness", url: "https://research.fs.usda.gov/download/treesearch/48871.pdf" },
      { label: "Blackman, Goff & Rivera Planter (2018), Journal of Environmental Economics and Management, 89, 306–333", url: "https://ideas.repec.org/a/eee/jeeman/v89y2018icp306-333.html" },
      { label: "World Bank (2004), Mexico Community Forestry Project (PROCYMAF I) ICR (Report No. 29582)", url: "https://documents1.worldbank.org/curated/en/763291468761379023/pdf/29582.pdf" }
    ]
  },
  {
    id: "T2_ETH_SLLC",
    theme: "T2",
    country: "Ethiopia",
    title: "First- & Second-Level Land Certification (FLLC / SLLC) & NRLAIS",
    sectorYears: "Smallholder Agriculture & Rural Land · 1998–2025",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "Issuing low-cost village use-right certificates first—then adding mapped GPS parcels (~US$5.10/parcel) and an open-source digital registry—secured 20M+ plots without land privatization.",
    challenge: "Periodic state land redistributions created deep tenure insecurity and boundary disputes (linked by local authorities to 80% of rural crime), discouraging tree planting and land investment.",
    govDid: "Regional bureaus mobilized village adjudication committees to issue low-cost First-Level use-right certificates, then added aerial-imagery spatial mapping (SLLC under LIFT and REILA) and an open-source National Rural Land Administration Information System (NRLAIS).",
    privateDid: "Village committees mediated boundaries; poorer labour-constrained households safely rented out certified plots to productive farmers and accessed SLLC-linked microfinance.",
    results: "First-Level certification registered ~20 million plots across 6 million households in five years; Second-Level spatial mapping scaled across millions of additional parcels with documented gains in soil conservation, tree planting, and rental market activity.",
    financing: "FLLC was domestically funded at very low cost; SLLC averaged ~US$5.10/parcel with support from UK DFID/FCDO (LIFT) and Finland (REILA I: €12.8M).",
    warning: "Many surveyed SLLC parcels faced delays receiving printed certificates, and where communal pastures/forests were not demarcated upfront, certification triggered encroachment onto shared lands.",
    sources: [
      { label: "Deininger, Ali, Holden & Zevenbergen (2008), World Development, 36(10), 1786–1812", url: "https://ideas.repec.org/a/eee/wdevel/v36y2008i10p1786-1812.html" },
      { label: "Deininger, Ali & Alemu (2008/2011), World Bank Policy Research Working Paper 4764", url: "https://openknowledge.worldbank.org/entities/publication/6b29a2df-57d4-5b6d-85a8-59e3078986c4" },
      { label: "DFID (2019), Securing Land Rights at Scale: Lessons from Land Tenure Programmes", url: "https://www.researchgate.net/publication/333658289_Securing_land_rights_at_scale_Lessons_and_guiding_principles_from_DFID_land_tenure_regularisation_and_land_sector_support_programmes" }
    ]
  },
  {
    id: "T2_LBR_PUP",
    theme: "T2",
    country: "Liberia",
    title: "Private Use Permits (PUPs) Loophole & Executive Moratorium",
    sectorYears: "Commercial Forestry · 2006–2021",
    outcome: "cautionary",
    evidenceLevel: "Level C",
    takeaway: "Tightening standard concessions while leaving small/private permits unregulated allowed 63 permits to cover 23% of Liberia's land area in two years before a presidential moratorium stopped it.",
    challenge: "Liberia's 2006 Forestry Reform Law required competitive bidding for regular concessions, but Section 5.6 allowed Private Use Permits (PUPs) without implementing regulations—creating an unregulated clearance-logging loophole.",
    govDid: "After agency staff ignored an initial Board freeze, President Ellen Johnson Sirleaf appointed a Special Independent Investigating Body (SIIB, Aug 2012), issued Executive Order No. 44 halting PUPs, suspended FDA leadership, and later enacted Regulation No. 102-21.",
    privateDid: "One corporate group drove rapid PUP expansion while the private chain-of-custody contractor was cited by SIIB for breaching the initial February 2012 moratorium; civil society exposed the abuses.",
    results: "SIIB's official audit uncovered 63 PUPs covering 2,532,501 hectares—23% of Liberia's total land area (~30% of its forests)—including 1.46M ha issued in four months around the 2011 election. Executive Order No. 44 halted unlawful log laundering into EU supply chains.",
    financing: "Follow-on reform under the World Bank Liberia Forest Sector Project (P154114) had US$36.7M approved (US$14.1M / 38.4% disbursed by April 2020 amid three-year delays).",
    warning: "Early legality checklists only checked whether a land deed and owner signature existed—not whether deeds were authentic or environmental rules were met.",
    sources: [
      { label: "Special Independent Investigating Body — SIIB (2012), Report on the Issuance of Private Use Permits", url: "https://loggingoff.info/wp-content/uploads/2015/09/517-1.pdf" },
      { label: "Yiah / Chatham House (2012), Private Use Permits in Liberia", url: "https://www.chathamhouse.org/sites/default/files/public/Research/Energy,%20Environment%20and%20Development/1212yiah.pdf" }
    ]
  },

  // =========================================================================
  // THEME 3: THE SUPPLY CHAIN
  // =========================================================================
  {
    id: "T3_URY_SNIG",
    theme: "T3",
    country: "Uruguay",
    title: "National Cattle Traceability (SNIG) & Slaughterhouse System (SEIIC)",
    sectorYears: "Beef & Livestock · 2001–2025",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "Layering digital individual tracking onto an existing property registry—and funding it as a universal public good—tracked 10.4M cattle for 20 years without excluding small ranches.",
    challenge: "A 2001 foot-and-mouth disease outbreak caused ~US$730M in losses and shut Uruguay—which exports ~80% of its beef—out of premium European and US markets.",
    govDid: "The Agriculture Ministry (MGAP) built digital ear-tag tracking (SNIG) directly atop its 1973 mandatory property registry (DICOSE), phasing from a 2001 pilot to universal coverage in 2011 and linking it to electronic slaughterhouse scales (SEIIC).",
    privateDid: "Ranchers apply ear tags and log movements; slaughterhouses run SEIIC hardware; the joint public–private meat institute (INAC) manages standards auditing and international branding.",
    results: "Tracks ~10.4 million cattle and 13 million sheep across ~50,000 farms (94% of agricultural land), placing ~2.5 million ear tags annually. Beef exports to the EU rose from 19% of export value (2005) to 30.6% (2011), though the IDB notes global beef prices also contributed.",
    financing: "Initial rollout used World Bank loans (IBRD-70700 / 74210, US$23.2M disbursed total; ~US$6M for monitoring/SNIG build); permanent running costs are covered domestically by MGAP and INAC.",
    warning: "Producers did not earn automatic price premiums simply for tagging cattle, and replicating SNIG directly is harder in larger countries without formal land tenure or strong fiscal capacity.",
    sources: [
      { label: "World Bank (2011), Uruguay Foot and Mouth Disease Emergency Recovery Project ICR (ICR1535)", url: "https://documents1.worldbank.org/curated/en/900811468314987616/pdf/ICR15350P074540e0only0900BOX361515B.pdf" },
      { label: "Inter-American Development Bank (2014), Meat Traceability in Uruguay (IDB-WP-501)", url: "https://www.econstor.eu/bitstream/10419/115478/1/IDB-WP-501.pdf" },
      { label: "World Bank (2024), Implementation of Public Agrifood Digital Traceability Platforms (P181430)", url: "https://documents1.worldbank.org/curated/en/099010124154533452/pdf/P1814301bcfa750919f361620f57a835ac.pdf" }
    ]
  },
  {
    id: "T3_GHA_GWTS",
    theme: "T3",
    country: "Ghana",
    title: "Ghana Wood Tracking System (GWTS) & Retained Forestry Fees",
    sectorYears: "Timber & Wood Products · 2009–2026",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "Embedding digital timber tracking inside the statutory Forestry Commission—funded partly by retained sector fees—enabled Africa's first FLEGT licences in 2025, though it took 16 years.",
    challenge: "Illegal logging, informal chainsaw milling, and tax leakage shrank Ghana's formal timber sector while EU markets—Ghana's top buyer for value-added wood—tightened legality rules.",
    govDid: "Ghana maintained its raw log export ban, developed legal public-procurement rules, and built the digital Ghana Wood Tracking System (GWTS) inside the Forestry Commission to reconcile harvest permits with mill and export volumes.",
    privateDid: "525 registered timber businesses report harvest and processing flows in GWTS; civil society participated in VPA governance and community-rights oversight.",
    results: "Ghana reached operational FLEGT licensing in 2025 (Africa's first), with 525 timber businesses registered by Q1 2026 and ~€27.9M in EU timber exports in 2025 (~30% of Ghana's timber exports).",
    financing: "Standalone GWTS IT costs are not broken out, but a World Bank review documented Forestry Commission income of GH¢ 503.5M (~US$86.5M in 2020), with 26.8% from internally generated forestry fees reducing donor dependence.",
    warning: "A 15–16 year build timeline is far too slow for EUDR deadlines, and timber tracking alone did not stop non-timber deforestation from illegal gold mining (galamsey) or farm clearing.",
    sources: [
      { label: "European Parliament (2026), Study on FLEGT VPAs and EUDR Implications (EXPO_STU(2026)783627)", url: "https://www.europarl.europa.eu/RegData/etudes/STUD/2026/783627/EXPO_STU(2026)783627_EN.pdf" },
      { label: "World Bank (2023), Ghana Country Forest Note (P175989)", url: "https://documents1.worldbank.org/curated/en/099121002072329755/pdf/P1759890df863f00209c030ceea9c881108.pdf" },
      { label: "Forestry Commission of Ghana (2026), EU–Ghana Forum Statement", url: "https://fc.gov.gh/flegt-is-rebuilding-trust-in-timber-gyimah-presents-roadmap-for-sustainability-at-eu-ghana-forum-at-cib-nantes/" }
    ]
  },
  {
    id: "T3_KOR_HUB",
    theme: "T3",
    country: "Republic of Korea",
    title: "Co-Financed Regional Wood Industry Complexes",
    sectorYears: "Small-Firm Wood Processing · 2018–2025",
    outcome: "worked",
    evidenceLevel: "Level C",
    takeaway: "Requiring local timber cooperatives to put in 30%+ upfront equity alongside 50% national and 20% local grants (~US$3.76M per hub) kept capital costs realistic and filtered for serious operators.",
    challenge: "Korea's maturing domestic forests mostly fed low-value panels, pulp, and biomass because fragmented regional sawmills could not afford modern drying and structural wood equipment.",
    govDid: "From 2018, the Korea Forest Service (KFS) co-financed regional Wood Industry Complexes as capital subsidies while staying out of daily plant management, pairing supply hubs with public wooden-building demand.",
    privateDid: "Regional processors formed member-owned cooperatives (such as Hwasun's Eco-Friendly Wood Construction Cooperative), raised 30%–41.7% equity, installed machinery, and ran daily manufacturing.",
    results: "Three regional complexes reached physical completion (Jecheon, Chuncheon in 2023, and Hwasun in April 2025 covering 6,600 m²); national wood self-sufficiency ticked up from 15.1% (2022) to 17.4% (2023).",
    financing: "Baseline funding is KRW 5.0B (~US$3.76M) over 3 years per hub: 50% national government, 20% local government, and 30% cooperative equity (Hwasun reached KRW 6.0B / ~US$4.62M with extra cooperative equity).",
    warning: "Regional hubs remain exposed to domestic construction slowdowns (flagged by Jecheon operators), and long-term plant profitability is not yet independently audited.",
    sources: [
      { label: "Korea Forest Service (2024–2025), Wood Industry Complex Self-Evaluations & Timber Supply-Demand Statistics", url: "https://english.forest.go.kr/" }
    ]
  },
  {
    id: "T3_GAB_NKOK",
    theme: "T3",
    country: "Gabon",
    title: "Nkok Special Economic Zone & TraCer Verification Suspension",
    sectorYears: "Timber Processing Enclave · 2010–2025",
    outcome: "cautionary",
    evidenceLevel: "Level B",
    takeaway: "A log export ban plus serviced export enclave rapidly grew wood processing—but 10-year tax breaks cost more than sector corporate taxes, and the zone's TraCer control system was suspended in 2023.",
    challenge: "Before 2010, Gabon exported mostly raw logs with only 82 domestic wood-processing plants, capturing little local value added.",
    govDid: "Gabon banned raw log exports (2010) and partnered with GSEZ/Arise IIP to build the Nkok Special Economic Zone with serviced land, customs one-stop shop, and long corporate tax exemptions (originally 10 years, shortened in 2021 to 5 years renewable once).",
    privateDid: "Mostly foreign timber investors built veneer, plywood, and sawnwood mills inside Nkok; GSEZ and FRM Gabon launched TraCer Nkok (2018) with NGO Brainforest to check logs entering the zone.",
    results: "Processed wood exports surged and Nkok became a flagship industrial hub; however, fiscal audits found tax exemptions outweighed sector corporate tax revenues, and authorities suspended TraCer in 2023 amid governance irregularities.",
    financing: "Public–private enclave infrastructure paired with extensive corporate income tax, VAT, and customs exemptions; domestic micro-sawmills largely lacked capital to enter the zone.",
    warning: "Building export enclaves with oversized tax breaks and enclave-only traceability creates heavy fiscal costs and credibility shocks if verification controls are suspended.",
    sources: [
      { label: "World Bank (2024), Gabon Economic Update: Designing Fiscal Policies for Sustainable Forestry", url: "https://documents1.worldbank.org/curated/en/099092524143030496/pdf/P181230-20e78193-cbb4-473b-b7c6-2a6fccdafa23.pdf" },
      { label: "World Bank (2026), Gabon Fiscal Policy Report (P507530)", url: "https://documents1.worldbank.org/curated/en/099091526150531930/pdf/P507530-4126042d-6852-42fc-811f-acd68520ecea.pdf" },
      { label: "OECD (2022), Africa's Development Dynamics — Integrating Wood Value Chains in Central Africa", url: "https://www.oecd.org/en/publications/2022/05/africa-s-development-dynamics-2022_8e128a8d/full-report/component-10.html" }
    ]
  },

  // =========================================================================
  // THEME 4: THE BORDER
  // =========================================================================
  {
    id: "T4_IPPC_EPHYTO",
    theme: "T4",
    country: "Global (incl. Uganda, Ghana, Kenya, Morocco, Senegal)",
    title: "IPPC ePhyto Hub & Free Generic National System (GeNS)",
    sectorYears: "Agricultural & Plant Exports · 2011–2026",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "Plugging into one global digital switchboard (built for US$1.73M total) saved lower-income countries millions compared with building bespoke bilateral IT links.",
    challenge: "Paper plant-health certificates caused courier delays, transcription errors, lost documents, and forgery—yet building separate IT bridges between every pair of countries was prohibitively expensive.",
    govDid: "Through the IPPC, governments harmonized one digital certificate format and built two shared UN-hosted public goods: the ePhyto Hub (central encrypted switch) and GeNS (a free cloud app for countries without national software).",
    privateDid: "Exporters submit digital applications to National Plant Protection Organizations, eliminating courier bottlenecks and enabling direct link-up with EU TRACES.",
    results: "127 countries connected to the Hub by July 2023 (75–80 actively exchanging), including 49 developing countries adopting GeNS; monthly volume jumped from 7,983 certificates (Dec 2019) to 168,169 (July 2023).",
    financing: "Total global build cost US$1.728M (US$1.12M STDF grant + US$608K in-kind); annual global hosting/operations rose from ~US$500K (2022) to ~US$900K (2025). Countries that built custom interfaces instead of using GeNS often spent more than the entire global budget.",
    warning: "Deferring a binding post-donor financing model created ongoing operational vulnerability, and unreliable local internet still constrains some national offices.",
    sources: [
      { label: "STDF (2023), Independent Evaluation of the IPPC ePhyto Solution Project (STDF/PG/504)", url: "https://www.standardsfacility.org/sites/default/files/STDF_PG_504_Evaluation.pdf" },
      { label: "STDF (2025), SPS Electronic Certification: Lessons and Impacts", url: "https://www.standardsfacility.org/sites/default/files/2025-04/STDF_SPS_eCertification_Web_E.pdf" },
      { label: "Global Alliance for Trade Facilitation (2023), Accelerating eCertification Adoption", url: "https://www.tradefacilitation.org/wp-content/uploads/2024/01/2023-accelerating-ecertification-adoption.pdf" }
    ]
  },
  {
    id: "T4_SACU_CONN",
    theme: "T4",
    country: "Southern Africa (SACU — 5 Countries)",
    title: "Pair-by-Pair Customs Connectivity & Trusted Trader Recognition",
    sectorYears: "Cross-Border Customs · 2014–2026",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "Linking customs agencies two countries at a time using a shared shipment ID worked—whereas customs-only IT links still left forestry and agriculture permits disconnected.",
    challenge: "Despite sharing a customs union, SACU's five members ran incompatible customs IT platforms, forcing duplicate border data entry and slowing regional transit.",
    govDid: "With WCO support, SACU members adopted a Unique Consignment Reference (2015), signed a legal data-exchange pact (Annex E & Dec 2022 automatic exchange), rolled out live bilateral links (starting with South Africa–Eswatini), and signed an Authorized Economic Operator (AEO) mutual recognition agreement (May 2023).",
    privateDid: "Accredited trusted traders gained faster border processing; however, only 176 firms held AEO status across all five countries by mid-2023.",
    results: "Delivered operational pair-by-pair live customs data exchange anchored on SARS's 99.76%-uptime platform and a 5-country AEO mutual recognition framework.",
    financing: "Sweden (Sida) financed the WCO-SACU Connect project with €1.4M across all five states; after the 2018 handover, national revenue budgets absorbed recurring IT operations.",
    warning: "Customs-only IT links left forestry and agriculture agencies offline, small informal traders were largely excluded from AEO fast-tracks, and electronic links never fix missing upstream paperwork.",
    sources: [
      { label: "WTO (2023), Trade Policy Review: Southern African Customs Union (WT/TPR/S/447)", url: "https://www.wto.org/english/tratop_e/tpr_e/s447-01_e.pdf" },
      { label: "SACU (2025), SACU Integrated Annual Report 2023/24", url: "https://www.sacu.int/uploads/documents/2024%20SACU%20Integrated%20Annual%20Report-150725-125052.pdf" },
      { label: "Eswatini Revenue Service (2018), Annual Report 2017/18", url: "https://ers.org.sz/publication-files/1713940123087-ERS_Annual_Report_2017_18.pdf" }
    ]
  },
  {
    id: "T4_LKA_ECITES",
    theme: "T4",
    country: "Sri Lanka (with Mozambique benchmark)",
    title: "Electronic CITES Permitting (eCITES@ASYCUDA)",
    sectorYears: "CITES Flora & Timber Permitting · 2018–2026",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "An open-standard, ready-to-deploy eCITES module (~US$113K setup, US$40K/yr upkeep) cut permit waiting times by 67.5%—from 5 days to 39 hours—and plugs straight into ASYCUDA customs.",
    challenge: "Paper CITES permits for regulated tree and wildlife species took 5 to 20 days, suffered clerical errors and forgery, and left border officers unable to check export quotas in real time.",
    govDid: "Sri Lanka became the first developing country (2020) to deploy UNCTAD and CITES's open-standard eCITES@ASYCUDA cloud platform (later adopted in Africa by Mozambique), automating online applications, fee payment, and customs verification.",
    privateDid: "Exporters and customs brokers submit permit applications and supporting documents online, lowering border detention risks.",
    results: "UNCTAD ASYCUDA data recorded average permit processing time dropping 67.5%—from 120 hours (5 days) in 2020 to 39 hours in 2022 (43 hours in 2023).",
    financing: "Published UNCTAD/CITES costing (2020): US$113,000 initial country deployment and US$40,000/year country support, with host countries retaining full source-code ownership.",
    warning: "Digital permits stop paper forgery but cannot verify physical timber species or biological sustainability—which still require Scientific Authority checks and species identification.",
    sources: [
      { label: "UNCTAD ASYCUDA (2022–2024), eCITES@ASYCUDA Implementation & Impact Reports", url: "https://asycuda.org/" },
      { label: "CITES / UNCTAD (2020), eCITES BaseSolution Standardized Costing", url: "https://cites.org/" }
    ]
  },
  {
    id: "T4_VNM_VNTLAS",
    theme: "T4",
    country: "Viet Nam",
    title: "Timber Legality System (VNTLAS) & Imported-Timber Bottleneck",
    sectorYears: "Timber Processing & Re-Exports · 2018–2026",
    outcome: "cautionary",
    evidenceLevel: "Level B",
    takeaway: "Even a US$16.3B wood exporter closed only 40% of its VPA–VNTLAS gaps over five years—showing how hard it is to police imported raw timber entering domestic processing hubs.",
    challenge: "As the world's fifth-largest wood-product exporter (US$16.3B in 2024), Viet Nam processes vast volumes of imported raw timber alongside domestic smallholder plantations, complicating origin proof for EU rules.",
    govDid: "After signing its EU FLEGT VPA (2018), Viet Nam issued Decree 102/2020 and Decree 120/2024 to classify enterprise risk, consolidate customs import declarations, and publish positive country/species lists.",
    privateDid: "Importers, processors, and furniture exporters submit consolidated import declarations and run enterprise due diligence.",
    results: "By 2025, Viet Nam had enacted core decrees and run pre-assessment field trips, yet closed only ~40% of identified VPA–VNTLAS gaps and had not reached FLEGT licensing—leaving exporters without automated legality clearance when EUDR starts.",
    financing: "Germany (BMZ/GIZ) committed up to €4.3M (2021–2025) for technical support; domestic VNFOREST and customs IT expenditures are not publicly broken out.",
    warning: "Countries processing or transiting raw timber from neighbours face multi-year verification bottlenecks unless bilateral origin-check agreements are built early.",
    sources: [
      { label: "USDA Foreign Agricultural Service (2024), Vietnam Decree 120/2024 on VNTLAS (GAIN VM2024-0036)", url: "https://apps.fas.usda.gov/" },
      { label: "WTO (2025/2026), Trade Policy Review: European Union (WT/TPR/S/492)", url: "https://www.wto.org/english/news_e/news_docs/S492.pdf" },
      { label: "FAO, Viet Nam Timber Legality Assurance System (VNTLAS)", url: "https://www.fao.org/in-action/legal-sustainable-wood-assurance-programme/publication/2/en" }
    ]
  },

  // =========================================================================
  // THEME 5: TRUST AND MARKETS
  // =========================================================================
  {
    id: "T5_GAB_FSC",
    theme: "T5",
    country: "Gabon",
    title: "Differential Forest Area Tax & Certification Mandate",
    sectorYears: "Industrial Forestry · 2018–2026",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "Charging uncertified concessions a higher area tax (1,000 FCFA/ha proposed) while discounting certified concessions (300 FCFA/ha) helped lift FSC area to ~2.4M ha—even after the 2022 blanket mandate stalled.",
    challenge: "Gabon holds 23.56M ha of forest (91.4% of land area, 15.68M ha production forest) across 120 concessions, and sought to prove sustainability to European buyers while preserving fiscal revenues.",
    govDid: "Gabon announced a universal FSC target (initially 2022, postponed to 2025), structured a 'bonus–malus' surface area tax favoring certified concessions, recognized both FSC and regional PAFC/PEFC schemes, and tied log-sale approvals to tax receipts.",
    privateDid: "Industrial concessionaires (including UFIGA members) expanded certified forest area and aligned PAFC standards with EUDR requirements (Sept 2025).",
    results: "FSC-certified area reached ~2.4 million hectares by December 2024 with documented worker-safety gains, though certification still covers a minority of Gabon's 15.68M ha production forest.",
    financing: "Revenue-neutral 'bonus–malus' fiscal design: tax discounts on certified land are offset by surcharges on uncertified concessions.",
    warning: "Setting an unbacked universal deadline (2022) without implementing decrees forced postponement; political transitions (2023–2024) also disrupted concession permits and operational plans.",
    sources: [
      { label: "World Bank (2024), Gabon Economic Update: Designing Fiscal Policies for Sustainable Forestry", url: "https://documents1.worldbank.org/curated/en/099092524143030496/pdf/P181230-20e78193-cbb4-473b-b7c6-2a6fccdafa23.pdf" },
      { label: "World Bank (2026), Gabon Fiscal Policy Report (P507530)", url: "https://documents1.worldbank.org/curated/en/099091526150531930/pdf/P507530-4126042d-6852-42fc-811f-acd68520ecea.pdf" },
      { label: "Forest Trends (2024), IDAT Risk Dashboard: Gabon", url: "https://www.forest-trends.org/idat_countries/gabon/" }
    ]
  },
  {
    id: "T5_CMR_SNOIE",
    theme: "T5",
    country: "Cameroon (with Congo Basin comparators)",
    title: "Standardized Independent Forest Observation (SNOIE)",
    sectorYears: "Timber & Forestry · 2001–2021",
    outcome: "worked",
    evidenceLevel: "Level D",
    takeaway: "Certifying civil-society forest monitoring to ISO 9001:2015 removed official pretexts to dismiss field reports and sharply raised ministry response rates.",
    challenge: "Cameroon lost over 2 million hectares of tree cover (2001–2023), and 55% of its forest exports went to regulated markets where buyers worried about illegal logging and weak state transparency.",
    govDid: "Cameroon pioneered mandated independent monitoring (2007–2013, inspecting ~14% of concessions/yr) and later engaged with domestic civil-society reports submitted to MINFOF.",
    privateDid: "Domestic NGO FODER launched SNOIE (2015), obtained ISO 9001:2015 quality certification (2018) with an independent ethics committee, and uploaded verified infraction reports to WRI's Open Timber Portal.",
    results: "Across the Congo Basin, 11 independent monitoring groups published 482 mission reports (346 in Cameroon); Chatham House's review of FODER tracking showed SNOIE's standardized, ISO-certified reports substantially increased ministry follow-up.",
    financing: "Donor-dependent (FCDO/EU grants); in neighbouring DRC, centralized Kinshasa missions cost ~US$20,000 each, prompting a provincial NGO network (RENOI) to cut costs.",
    warning: "Civil-society monitors still depend on erratic state data disclosures (MINFOF permit lists went un-updated for years) and face intimidation risks and fragile post-grant funding.",
    sources: [
      { label: "Chatham House (2020/2021), Forest Sector Accountability in Cameroon and Ghana", url: "https://www.chathamhouse.org/2020/10/forest-sector-accountability-cameroon-and-ghana" },
      { label: "World Resources Institute (2022), Independent Forest Monitoring in the Congo Basin", url: "https://publications.wri.org/forest-monitoring-congo-basin" },
      { label: "Forest Trends (2024), Timber Legality Risk Dashboard: Cameroon", url: "https://www.forest-trends.org/wp-content/uploads/2022/01/Dashboard-Cameroon_Aug-2024-1-1.pdf" }
    ]
  },
  {
    id: "T5_THA_IUU",
    theme: "T5",
    country: "Thailand",
    title: "Lifting the EU IUU Fishing Yellow Card",
    sectorYears: "Marine Fisheries & Seafood Exports · 2015–2019",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "An EU yellow card cuts bilateral exports by ~23% on average (and a red card by ~83%); Cabinet-level coordination, strict vessel tracking, and milestone dialogues lifted Thailand's card in 4 years.",
    challenge: "Illegal fishing and forced-labour abuses in Thailand's US$3.56B seafood sector (650,000+ workers) triggered a formal EU IUU yellow card warning in April 2015, threatening an outright EU import ban.",
    govDid: "Within weeks, Thailand created an inter-agency Command Center (CCCIF) under the Prime Minister's Office uniting fisheries, navy, customs, and labour, overhauled its 1947 Fisheries Act, installed 24/7 vessel tracking (VMS), and opened Port-In/Port-Out (PIPO) inspection centres.",
    privateDid: "Major seafood processors tightened corporate supply-chain compliance to protect European retail contracts while NGOs (EJF, HRW) monitored labour safeguards.",
    results: "The EU lifted Thailand's yellow card in January 2019, preventing an EU red-card ban (associated with an 83% export collapse in global gravity models across 27 carded countries; yellow cards average -23%).",
    financing: "UNDP BIOFIN noted an initial THB 1,000M (~US$30M) public allocation after the yellow card; recurring PIPO and vessel-tracking costs were absorbed into permanent national fisheries budgets.",
    warning: "Rapid top-down enforcement hit small-scale fishers hard, and post-2023 domestic pressure to loosen rules highlights how political durability requires ongoing vigilance.",
    sources: [
      { label: "Global Structural Gravity Study (2024), Economic Impacts of the EU Carding System on Global Fish Trade", url: "https://www.researchgate.net/publication/381870954_Economic_impacts_of_the_European_Union_carding_system_on_global_fish_trade" },
      { label: "IUU Watch (2018), The Impact of the EU IUU Regulation on Seafood Trade", url: "https://www.iuuwatch.eu/wp-content/uploads/2018/02/TDA_report_IUUwatch_LQ.pdf" }
    ]
  },
  {
    id: "T5_GUY_MRVS",
    theme: "T5",
    country: "Guyana",
    title: "National Forest Monitoring (MRVS) & Post-Payment Rebound",
    sectorYears: "Forestry & Sovereign Carbon · 2009–2026",
    outcome: "cautionary",
    evidenceLevel: "Level A",
    takeaway: "Verified satellite monitoring plus conditional payments cut tree cover loss by 35% during 2010–2015—but deforestation doubled in 2016–2017 as soon as payments paused.",
    challenge: "With ~88% forest cover (18–18.9M ha) and rising gold-mining pressure, Guyana needed independently verified deforestation accounts to qualify for Norway's US$250M REDD+ partnership.",
    govDid: "The Guyana Forestry Commission built an annual wall-to-wall satellite MRVS with driver attribution (mining, forestry, farming) and third-party accuracy audits, later transitioning to ART-TREES jurisdictional carbon credits (2022).",
    privateDid: "Independent verifiers audited annual MRVS accounts; Hess Corporation signed a 2022 contract for 37.5M jurisdictional carbon credits (US$15–25/credit minimum).",
    results: "A peer-reviewed synthetic-control study (Roopsind et al., 2019, PNAS) found the partnership cut tree cover loss by 35% in 2010–2015 (avoiding 12.8 MtCO2), and verified MRVS unlocked commercial carbon sales.",
    financing: "Norway committed up to US$250M in Phase I results-based payments (disbursing >US$151M into LCDS projects); MRVS transitioned to national budgets and carbon revenues.",
    warning: "Permanence proved fragile: forest loss doubled in 2016–2017 once conditional payments stopped, underscoring that monitoring must be paired with lasting domestic enforcement.",
    sources: [
      { label: "Roopsind, Sohngen & Brandt (2019), PNAS, 116(49), 24492–24499", url: "https://www.pnas.org/doi/10.1073/pnas.1904027116" },
      { label: "Guyana Forestry Commission / GRIF (2014), Institutional Strengthening Project Final Report", url: "https://www.guyanareddfund.org/wp-content/uploads/2023/09/IS-Project-Report-Final-GFC-Component-2014.pdf" }
    ]
  },

  // =========================================================================
  // THEME 6: MAKING IT WORK
  // =========================================================================
  {
    id: "T6_MYS_MSPO",
    theme: "T6",
    country: "Malaysia",
    title: "Mandatory MSPO, Permanent Sector Cess & Smallholder Clusters",
    sectorYears: "Oil Palm & Smallholders · 2015–2026",
    outcome: "worked",
    evidenceLevel: "Level B",
    takeaway: "A permanent statutory production levy (MYR 16/tonne) insulated Malaysia's palm board from annual budget fights and funded 1,000–2,000-farmer clusters that brought >87% of planted area into compliance.",
    challenge: "Tightening European palm-oil rules threatened ~260,353 independent Malaysian smallholders (0.99M ha) who could not afford individual audits or GPS mapping.",
    govDid: "Malaysia made MSPO mandatory (2020), upgraded to MSPO 2.0 to align with EUDR's 2020 cut-off and GeoPalm mapping, and had the Malaysian Palm Oil Board (MPOB) group independent growers into 1,000–2,000-farmer Sustainable Palm Oil Clusters (SPOCs) with full public coverage of audit and training costs.",
    privateDid: "Estates and mills pay the statutory MYR 16/tonne production cess and run accredited audits under MPOCC.",
    results: "Covered 87.4% (WEF 2026) to 94.4% (MPOB 2021) of Malaysia's planted oil palm area—more than double Indonesia's ~40% ISPO coverage—and secured EU recognition of MSPO's framework (while Malaysia remains EUDR Standard Risk).",
    financing: "Core regulatory, R&D, and smallholder cluster operations are permanently funded by the mandatory MYR 16/tonne palm-oil cess (~US$64M/yr benchmark) plus technology royalties.",
    warning: "Civil-society groups questioned state-led audit independence relative to RSPO, and extension staff remain stretched (~1 officer per 1,500 independent smallholders).",
    sources: [
      { label: "World Economic Forum (2026), Institutional Lessons from the Malaysian Palm Oil Board", url: "https://reports.weforum.org/docs/WEF_Institutional_Lessons_from_the_Malaysian_Palm_Oil_Board_for_Strengthening_Indonesias_Palm_Oil_Governance_2026.pdf" },
      { label: "ISIS Malaysia (2024), Policy Brief 2: Malaysia Data Readiness for EUDR", url: "https://www.isis.org.my/wp-content/uploads/2024/11/Policy-brief-2-Malaysia-data-readiness-for-EUDR_layout2.pdf" },
      { label: "Senawi et al. / MPOB (2020), Journal of Oil Palm Research", url: "https://jopr.mpob.gov.my/" }
    ]
  },
  {
    id: "T6_CHL_FOGAPE",
    theme: "T6",
    country: "Chile",
    title: "FOGAPE Partial Credit Guarantee Scheme for SMEs",
    sectorYears: "SME & Agribusiness Finance · 2000–Present",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "Auctioning partial credit guarantees to banks willing to accept lower coverage kept 20%–30% risk with lenders and unlocked US$0.65 in genuinely new SME credit per guaranteed dollar.",
    challenge: "Chilean SMEs generated over 50% of employment yet faced severe bank credit rationing due to thin collateral—blocking capital upgrades needed for export standards.",
    govDid: "Instead of lending directly, Chile capitalized a public Partial Credit Guarantee fund (FOGAPE) run by BancoEstado, auctioning guarantee quotas to banks bidding the lowest coverage rates (averaging 65%) and excluding banks with high defaults or <80% quota use.",
    privateDid: "28–32 commercial banks screened SME borrowers, originated loans, and remained legally responsible for loan recovery on default.",
    results: "Econometric analysis of banking microdata (Cowan, Drexler & Yañez, 2015) found every US$1 of guarantee generated US$0.65 in net additional SME credit (US$0.35 substitution) without triggering moral-hazard default spikes.",
    financing: "Capitalized up to US$130M by 2009; ongoing claims and administration are funded by a 1%–2% guarantee commission paid on guaranteed loans.",
    warning: "5–6 major banks absorbed 90% of guarantees, and a generic credit guarantee does not enforce environmental or EUDR compliance unless paired with clear eligibility criteria.",
    sources: [
      { label: "Cowan, Drexler & Yañez (2015), Journal of Banking & Finance, 59, 98–110", url: "https://ideas.repec.org/a/eee/jbfina/v59y2015icp98-110.html" },
      { label: "World Bank (2017), Are Public Credit Guarantees Worth the Hype?", url: "https://documents1.worldbank.org/curated/en/431261511201811430/pdf/Are-public-credit-guarantees-worth-the-hype.pdf" }
    ]
  },
  {
    id: "T6_TUN_FAMEX",
    theme: "T6",
    country: "Tunisia",
    title: "FAMEX II Export Matching Grants",
    sectorYears: "Exporting SMEs & Food/Manufacturing · 2004–2012",
    outcome: "worked",
    evidenceLevel: "Level A",
    takeaway: "Reimbursing 50% of approved export-readiness plans (up to ~US$71K/firm) pushed SMEs into new markets and quality certifications—though requiring own firm capital was essential.",
    challenge: "Tunisian SMEs lacked market intelligence and hesitated to pay upfront for quality certifications, product upgrading, and buyer outreach needed to enter European markets.",
    govDid: "Tunisia's Ministry of Trade and the World Bank ran FAMEX II, reimbursing 50% of approved export business plans (capped at 100,000 TND / ~US$71,000 per firm) focused on new exporters (31%), new markets (49%), or new products (20%).",
    privateDid: "Participating SMEs financed the other 50% upfront, hired technical/certification consultants, and executed multi-year export plans.",
    results: "Impact evaluations (Cadot et al., 2011/2015) documented strong short-term export growth and market diversification among beneficiary firms relative to matched controls, though gains moderated after grants ended.",
    financing: "Co-financed by the Government of Tunisia and World Bank Second Export Development Project (EDP II), structured strictly on a 50/50 reimbursement basis.",
    warning: "Matching grants require strong independent administration to avoid funding firms that would have invested anyway, and benefits fade if firms lack follow-on commercial credit.",
    sources: [
      { label: "Cadot, Fernandes, Gourdon & Mattoo (2011), Can Matching Grants Promote Exports? Evidence from Tunisia's FAMEX II, World Bank", url: "https://openknowledge.worldbank.org/" },
      { label: "World Bank IEG (2014), Evaluation of World Bank Group Experience with Targeted Support to SMEs", url: "https://openknowledge.worldbank.org/server/api/core/bitstreams/fde31bad-5fd9-562d-a409-4713f4932b56/content" }
    ]
  },
  {
    id: "T6_ACTO_AMZ",
    theme: "T6",
    country: "Amazon Basin (8 ACTO Countries)",
    title: "Regional Forest Monitoring Rooms (ACTO / Amazon Fund)",
    sectorYears: "Regional Forest Monitoring · 2013–2018",
    outcome: "cautionary",
    evidenceLevel: "Level B",
    takeaway: "US$11.85M in regional grants built 7 Observation Rooms and 7 Research Rooms—but few countries hired the planned researchers, and systems drifted apart once donor grants ended.",
    challenge: "While Brazil operated mature satellite monitoring (PRODES/DETER via INPE), seven neighbouring Amazonian countries lacked comparable national capacity and harmonized forest-loss methods.",
    govDid: "ACTO partnered with Brazil's BNDES (Amazon Fund) and INPE to build National Coordination Units, equip 7 Observation Rooms and 7 Research Rooms, and train national technicians across member states.",
    privateDid: "Public ministries and INPE led implementation; independent regional NGOs (Amazon Conservation / RAISG) later audited actual cross-border data compatibility.",
    results: "All 7 Observation Rooms and 7 Research Rooms were physically built (covering ~7.5M km² on paper), yet specialized national staffing lagged badly and independent audits found member-state methodologies diverged again after grant closure.",
    financing: "Amazon Fund non-reimbursable grant of BRL 23.69M (~US$11.85M out of BRL 27.67M total value) covered equipment and training—with no binding domestic staffing budget afterward.",
    warning: "Paying for buildings and hardware with regional grants while leaving domestic staff salaries unfunded guarantees post-project decay.",
    sources: [
      { label: "Amazon Fund / BNDES (2024), Project 4319576 Final Evaluation Summary: Regional Amazon Monitoring", url: "https://www.amazonfund.gov.br/en/projeto/Monitoring-Forest-Coverage-in-the-Regional-Amazon/" },
      { label: "Amazon Fund / ECLAC (2019), Mid-Term Effectiveness Evaluation Report (2008–2018)", url: "https://www.fundoamazonia.gov.br/en/" },
      { label: "André & Ramos-Tallada (2025), Banque de France Working Paper #998", url: "https://www.banque-france.fr/system/files/2025-07/WP998.pdf" }
    ]
  }
];

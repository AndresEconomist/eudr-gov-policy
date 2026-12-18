// Fact-checked English content for:
// "From Plot to Port: The Role of Governments in Facilitating Access to EU Markets under the EUDR"
// Aligned with handover/EUDR_Navigator_Handover_Note.md (incl. §9 corrections) and docs/EUDR_Reference_Sheet.md.

export const APP_META = {
  title: "From Plot to Port",
  fullTitle: "From Plot to Port: The Role of Governments in Facilitating Access to EU Markets under the EUDR",
  subtitle: "See what EU deforestation rules put at stake for African exports, what must be proven from plot to port, and how governments and industry can act.",
  contactOwner: "Andres F. Garcia, Senior Economist, World Bank",
  disclaimer: "Signals from public data suggest where readiness gaps are likely; they never establish that a country has a problem. This tool is not legal advice, does not certify compliance, and its programme outputs are indicative and for discussion only."
};

export const CORE_MESSAGES = [
  "Firms comply; governments make compliance cheaper and more credible.",
  "Compliance protects market access; it rarely earns a price premium.",
  "Interventions depend on each other — sequence and combination matter.",
  "Verify, do not just accept declarations.",
  "Fund the people and running costs, not just the platform.",
  "Connect before you build.",
  "Regional cooperation matters but is slow — start with bilateral pilots.",
  "The private sector is a partner, not just a beneficiary."
];

export const GLOSSARY = [
  { term: "Operator", cite: "Art. 2(15), Art. 4 (as amended by Reg. 2025/2650)", def: "The natural or legal person who first places a relevant product on the EU market or exports it from the EU. Under Reg. (EU) 2025/2650, only the first operator files a Due Diligence Statement." },
  { term: "Trader", cite: "Art. 2(17), Art. 5", def: "Any person in the supply chain other than the operator who makes relevant products available on the EU market. Downstream traders collect and keep upstream reference numbers." },
  { term: "Geolocation", cite: "Art. 2(28)", def: "The geographical coordinates of the plots of land where commodities were produced — a latitude/longitude point for plots under 4 hectares (and all cattle establishments), or a boundary polygon for plots over 4 hectares." },
  { term: "Polygon", cite: "Art. 2(28)", def: "A closed shape of latitude and longitude coordinates tracing the perimeter of a production plot larger than 4 hectares." },
  { term: "Cut-off date", cite: "Art. 2(13)", def: "31 December 2020. Land must not have been deforested (or, for wood, degraded) after this date." },
  { term: "Due Diligence Statement (DDS)", cite: "Art. 4, Art. 33", def: "An electronic declaration filed by the EU operator in the EUDR Information System confirming negligible deforestation and illegality risk, generating a customs reference number." },
  { term: "Risk tier", cite: "Art. 29, Impl. Reg. (EU) 2025/1093", def: "The EU benchmarking class (Low, Standard, or High) assigned to the country of production. It sets EU authority check rates (1%, 3%, or 9%) and whether simplified due diligence applies." },
  { term: "Segregation", cite: "Art. 9, Art. 10(2)(j)", def: "Keeping EUDR-compliant commodities physically separate from commodities of unknown or non-compliant origin throughout transport, storage, and processing." },
  { term: "Chain of custody", cite: "Guidance C/2026/3896", def: "The unbroken record linking each exported batch back to the exact plots of land where its raw material was grown or harvested." },
  { term: "Substantiated concern", cite: "Art. 31", def: "An evidence-based notification submitted by any natural or legal person to EU competent authorities alleging potential non-compliance." }
];

export const INTRO_SCREENS = [
  {
    id: 1,
    tag: "Screen 1 of 5 · Scope",
    title: "Seven commodities and their derived products",
    keyIdea: "The EUDR covers cattle, cocoa, coffee, oil palm, rubber, soya, and wood—plus specified products made from them.",
    body: "Under Regulation (EU) 2023/1115 (Arts. 1–2, Annex I), products placed on, made available on, or exported from the EU market must comply. Annex I was updated by Regulation (EU) 2025/2650 (removing Chapter 49 printed matter) and Delegated Regulation (EU) 2026/2102 (removing cattle hides/leather and certain rubber goods, while adding soluble coffee and palm oleochemicals from 30 December 2027).",
    cite: "Regulation (EU) 2023/1115, Arts. 1–2 & Annex I, as amended by Reg. (EU) 2025/2650 and Del. Reg. (EU) 2026/2102.",
    check: {
      prompt: "A ministry asks: 'Since our exporters ship processed cocoa butter and sawn timber rather than raw beans or logs, are they exempt?'",
      options: [
        { label: "Yes — only raw agricultural commodities are covered.", correct: false, feedback: "Consequence: Shipments of cocoa butter (HS 1804) and sawn wood (HS 4407) would be blocked at EU customs. Annex I explicitly covers derived products." },
        { label: "No — Annex I covers both raw commodities and specified processed products.", correct: true, feedback: "Correct. Cocoa paste, butter, powder, chocolate, sawn wood, panels, pulp, paper, and wooden furniture are all listed in Annex I." }
      ]
    }
  },
  {
    id: 2,
    tag: "Screen 2 of 5 · Three Conditions",
    title: "Three conditions, one statement",
    keyIdea: "Every covered shipment must be deforestation-free, legally produced, and backed by a Due Diligence Statement.",
    body: "Article 3 sets three cumulative rules: (1) deforestation-free after 31 December 2020 (and degradation-free for wood), (2) produced in accordance with eight domains of national legislation in the country of production (Art. 2(40)), and (3) covered by an electronic Due Diligence Statement (or simplified declaration for eligible micro/small primary operators in low-risk countries).",
    cite: "Regulation (EU) 2023/1115, Arts. 2(13), 2(40), and 3.",
    check: {
      prompt: "An exporter proves its cocoa came from land cleared in 2015, but lacks land-use permits required by national law. Can an EU buyer place it on the market?",
      options: [
        { label: "Yes — being deforestation-free after 2020 is sufficient.", correct: false, feedback: "Consequence: The shipment fails Article 3(b). Both deforestation-free status AND compliance with national legality (Art. 2(40)) are mandatory." },
        { label: "No — both deforestation-free status and national legality must be proven.", correct: true, feedback: "Correct. EUDR requires all three conditions under Article 3 to be met simultaneously." }
      ]
    }
  },
  {
    id: 3,
    tag: "Screen 3 of 5 · Roles",
    title: "Firms comply; government enables",
    keyIdea: "The legal duty sits with EU operators—governments provide public goods so domestic suppliers stay competitive.",
    body: "Producer-country governments have no direct legal obligation under the EUDR. However, the evidence EU buyers need (2020 forest baselines, plot registries, verifiable permits, customs links) consists largely of public goods. Governments make compliance cheaper, faster, and more inclusive—working with the private sector as a co-investing partner.",
    cite: "Regulation (EU) 2023/1115, Arts. 3–5 & 30; EC Green Forum, 'Countries and partnerships'.",
    check: {
      prompt: "Should a ministry build a new state agency to file EU Due Diligence Statements on behalf of all national exporters?",
      options: [
        { label: "Yes — government should take over the operator's legal filing.", correct: false, feedback: "Consequence: Unnecessary fiscal burden and legal confusion. Only the EU operator (or their authorised representative) can file a DDS in the EU Information System." },
        { label: "No — firms file and comply; government provides public maps, verifiable permits, and shared infrastructure.", correct: true, feedback: "Correct. Government's comparative advantage is providing credible public goods and lowering compliance costs for SMEs and smallholders." }
      ]
    }
  },
  {
    id: 4,
    tag: "Screen 4 of 5 · Country Benchmarking",
    title: "Risk tiers change checking rates, not evidence",
    keyIdea: "Even in Low-Risk countries, buyers still need plot geolocation and legality records.",
    body: "Under Implementing Regulation (EU) 2025/1093, 25 African countries are classified as Low Risk (1% annual EU operator checks; simplified due diligence under Art. 13) and 29 as Standard Risk (3% checks; full risk assessment and mitigation). Crucially, the country of production—not transit—determines the tier, and geolocation plus legality information remain mandatory in every tier.",
    cite: "Regulation (EU) 2023/1115, Arts. 13, 16, 29; Commission Implementing Regulation (EU) 2025/1093.",
    check: {
      prompt: "If a country is classified as Low Risk under Implementing Regulation (EU) 2025/1093, do its exporters no longer need plot GPS coordinates?",
      options: [
        { label: "Correct — Low Risk exempts exporters from geolocation.", correct: false, feedback: "Consequence: Buyers would reject shipments at port. Under Article 13, simplified due diligence removes risk assessment/mitigation steps, NOT Article 9 geolocation and legality collection." },
        { label: "Incorrect — geolocation and legality records are still required in Low Risk countries.", correct: true, feedback: "Correct. Low Risk reduces buyer due-diligence steps and EU check rates (1% vs. 3%), but plot-level data remains mandatory." }
      ]
    }
  },
  {
    id: 5,
    tag: "Screen 5 of 5 · What Is at Stake",
    title: "Market access, not price premiums",
    keyIdea: "Compliance protects existing EU export revenues; the biggest social risk is exclusion of smallholders.",
    body: "Evidence shows EUDR compliance protects market access rather than generating reliable price premiums. When compliance costs per tonne are high or plot data are missing, EU buyers tend to drop fragmented smallholder supply chains in favour of large, already-mapped estates. Public action determines whether small producers stay in the market.",
    cite: "Handover Note §2 & §5.1; Eurostat Comext DS-045409 (2016–2025); Key dates: 30 Dec 2026 (large/medium) & 30 Jun 2027 (micro/small).",
    check: {
      prompt: "How should a Trade Ministry frame EUDR readiness to Cabinet and exporters?",
      options: [
        { label: "As a guaranteed way to earn higher export prices in Europe.", correct: false, feedback: "Consequence: Creates unrealistic expectations among producers and weakens buy-in when premiums fail to materialise." },
        { label: "As protecting current EU market access and preventing smallholder exclusion.", correct: true, feedback: "Correct. The economic case is defending exports at risk—€21.55B across Africa in 2025—and keeping smallholders connected." }
      ]
    }
  }
];

export const ACTORS = [
  { id: "all", label: "All actors" },
  { id: "forestry_ag", label: "Forestry & Agriculture" },
  { id: "lands", label: "Lands & Cadastre" },
  { id: "customs_trade", label: "Customs & Trade" },
  { id: "finance", label: "Finance & Economy" },
  { id: "coordination", label: "Coordination Office" },
  { id: "private", label: "Private Sector" },
  { id: "regional", label: "Regional Bodies" }
];

export const COMMODITIES = ["All", "Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"];

export const THEMES = [
  {
    id: "T1",
    num: 1,
    name: "The land",
    color: "#2D6A4F",
    buyerQuestion: "Where was it grown, and was that land forest in 2020?",
    regCodes: "EUDR Arts. 2(3–7), 2(13), 2(28), 9 (Internal codes: 1, 2)",
    whatBuyerMustProve: "Buyers must prove each plot was not deforested after 31 December 2020 (and, for wood, not degraded) and submit plot coordinates: a point for plots under 4 hectares or cattle establishments, and a polygon for plots over 4 hectares.",
    whyGovRole: "Global satellite maps often disagree with national forest definitions and each other. Individual smallholders cannot afford systematic land registration or national baseline reconciliation alone.",
    govCanDo: {
      policyLaw: "Publish an official, ground-validated 2020 forest baseline and national definition reconciled with global datasets; set open geospatial standards (e.g., GeoJSON) and data-privacy safeguards.",
      publicSystems: "Run national forest monitoring linking satellite alerts to field inspections; maintain validated registries of concessions, permits, and land parcels.",
      institutions: "Establish a clear inter-agency procedure to resolve map disagreements between national ministries and EU/global tools.",
      supportFirms: "Fund systematic area-by-area mapping campaigns for smallholders with explicit safeguards for women's land rights."
    },
    privateDoes: [
      "Map supply-shed polygons and keep producer coordinates updated.",
      "Screen sourcing plots against national baselines and open tools (e.g., WHISP).",
      "Partner through cooperatives to map member plots collectively."
    ],
    workingTogether: "Joint public–industry mapping campaigns using shared national baselines and cooperative data-sharing agreements that protect farmer privacy while giving buyers verifiable polygons.",
    casesWorked: [
      { title: "Côte d'Ivoire 2020 national land-cover map", detail: "Built with field validation across multiple institutions, published openly, and compared with EU Joint Research Centre (JRC) maps.", source: "Handover Note §6.4, 2026" },
      { title: "Rwanda & Ethiopia parcel registration", detail: "Systematic imagery-based registration achieved about US$5–6 per parcel (one source notes US$10) and increased land investment, including by women-headed households.", source: "World Bank / Land Registration Comparative Analysis, 2024" },
      { title: "Uganda area-by-area registration", detail: "Shifting from sporadic case-by-case titling to systematic area registration cut rural parcel cost from ~US$842 to ~US$25.", source: "World Bank Completion Report" },
      { title: "Peru community monitoring & Brazil DETER/PPCDAm", detail: "Community patrols using satellite alerts halved first-year forest loss in a randomised trial; Brazil's alerts tied to inspections and credit restrictions cut deforestation sharply in the 2000s–early 2010s.", source: "Forest Monitoring Impact Review, 2024" }
    ],
    casesStruggled: [
      { title: "Brazil's self-declared rural registry (CAR)", mechanism: "Self-declared boundaries with only a few percent validated filled with overlaps and were used as informal title claims.", warning: "Registrations rising rapidly while field validation stays flat." },
      { title: "Guyana & post-2019 Brazil", mechanism: "Deforestation rebounded once external results-based payments stopped or field enforcement weakened.", warning: "Monitoring and enforcement funded solely by temporary external grants." }
    ],
    costs: [
      { item: "National forest monitoring system (annual operation)", range: "€1.0M – €3.5M / year", source: "Forest Monitoring Impact Review (verify exact country scope)" },
      { item: "Systematic rural parcel registration", range: "US$5 – US$25 / parcel", source: "Rwanda / Ethiopia / Uganda World Bank reports" }
    ],
    questionsMinistry: [
      "Do we have an official 2020 forest baseline reconciled with the EU JRC map, and a procedure to resolve discrepancies?",
      "Are concession and smallholder parcel registries validated against overlaps rather than purely self-declared?"
    ],
    questionsIndustry: [
      "What share of our EU-bound sourcing already has GeoJSON polygons (>4 ha) or GPS points (<4 ha)?",
      "Are cooperatives equipped to map member plots without creating duplicate records?"
    ],
    whatWeDoNotKnow: "Exact compliance cost per smallholder when combining boundary mapping with multi-year polygon maintenance across fragmented agroforestry zones.",
    nextBridge: "Once you know where the commodity was grown, buyers next ask who produced it and whether it complied with national laws."
  },
  {
    id: "T2",
    num: 2,
    name: "The producer",
    color: "#B96B20",
    buyerQuestion: "Who produced it, and was it legal?",
    regCodes: "EUDR Art. 2(40) — eight legal domains (Internal codes: 3, B, K)",
    whatBuyerMustProve: "Buyers must demonstrate production complied with country-of-production laws across eight domains: land use rights, environmental protection, forest rules, third-party rights, labour rights, human rights, free prior and informed consent (FPIC), and tax/anti-corruption/trade/customs rules.",
    whyGovRole: "Only the state defines, issues, and authenticates legal permits, land tenure, and tax receipts. Without clear legal checklists and affordable formalisation, small operators are pushed into informal domestic markets.",
    govCanDo: {
      policyLaw: "Map national legislation against all eight Art. 2(40) domains, close loopholes in small/alternative logging permits, clarify tree tenure within land registries, and submit national laws to the EU/ITC EUDR Legislation Repository (opened Dec 2026).",
      publicSystems: "Digitise harvesting permits, tax receipts, and labour clearances so buyers can verify validity online.",
      institutions: "Create a simple, low-cost formalisation pathway for smallholders and artisanal operators.",
      supportFirms: "Require verified legal products in public procurement to sustain domestic demand for legal supply."
    },
    privateDoes: [
      "Maintain complete legality dossiers per shipment.",
      "Document labour compliance and community consent (FPIC).",
      "Organise producer cooperatives to hold and update members' legal records."
    ],
    workingTogether: "Industry associations co-design simplified formalisation checklists while ministries publish authoritative legal matrices in the EUDR Legislation Repository.",
    casesWorked: [
      { title: "Indonesia timber legality system (SVLK)", detail: "Mandatory legality assurance across concessions with a formal role for independent monitors; enabled EU FLEGT licensing.", source: "Global Legality Reforms Review" },
      { title: "Mexico & Guatemala community forestry", detail: "Communities holding secure collective tenure managed forests under approved plans with public technical backing.", source: "World Bank Completion Report (Mexico)" },
      { title: "FAO-EU FLEGT legal-text grants", detail: "Targeted grants helped draft implementing texts for Côte d'Ivoire's 2019 Forest Code and Peru's public procurement rules.", source: "Global Legality Reforms Review" }
    ],
    casesStruggled: [
      { title: "Small-permit loopholes (Liberia & Cameroon)", mechanism: "Private use permits and small logging titles were used to harvest large areas outside regular concession controls.", warning: "Sudden surge in volumes moving under small or salvage permits." },
      { title: "Ghana's separate tree registration", mechanism: "Separate bureaucratic tree registration saw low farmer uptake; embedding tree rights inside land registration works better.", warning: "Standalone paper registries that farmers avoid." },
      { title: "Two-tier market displacement", mechanism: "Tightening export rules without domestic legal-procurement demand pushes small operators into informal local markets.", warning: "Formal volumes drop while informal domestic timber prices hold steady." }
    ],
    costs: [
      { item: "National legal-gap mapping against Art. 2(40)", range: "US$100K – US$250K (technical assistance)", source: "FAO-EU FLEGT / UN-REDD benchmarks" },
      { item: "Digital smallholder registration & ID onboarding", range: "US$22 / farmer (digital, down from US$225–300 paper)", source: "World Bank AgriBook / CGAP (2014–2018)" },
      { item: "Village-level compliance & legal literacy outreach", range: "~€300 (~US$325) / village", source: "Lund University peer-reviewed study (2023)" }
    ],
    questionsMinistry: [
      "Have we submitted our relevant laws across all eight Art. 2(40) domains to the EC/ITC Legislation Repository?",
      "Are small or salvage permits creating a compliance loophole?"
    ],
    questionsIndustry: [
      "Can our suppliers produce verifiable land-use, labour, and tax documentation for every batch?",
      "Do producer groups have legal personality and record-keeping capacity?"
    ],
    whatWeDoNotKnow: "How EU competent authorities will evaluate customary tenure documentation where formal titles are absent.",
    nextBridge: "Legal, mapped production still fails EUDR if compliant batches are mixed with unknown supply along the chain."
  },
  {
    id: "T3",
    num: 3,
    name: "The supply chain",
    color: "#6B3E26",
    buyerQuestion: "Where did it go, and was it kept separate?",
    regCodes: "EUDR Arts. 9, 10(2)(j) (Internal codes: 4, D, I)",
    whatBuyerMustProve: "Buyers must trace every exported batch back to its plots of origin and prove compliant material was physically segregated from unknown or non-compliant material (mass-balance mixing is not permitted).",
    whyGovRole: "Fragmented SMEs cannot each build interoperable national tracking backbones or finance shared drying/milling infrastructure alone. Governments set common tracking standards and cross-check databases to stop paper-credit fraud.",
    govCanDo: {
      policyLaw: "Set mandatory chain-of-custody data standards and clear governance rules for shared processing zones; verify origin of raw material imported from neighbouring countries.",
      publicSystems: "Operate a public traceability backbone connected to customs, cross-checking forest inventories, transport waybills, mill intake, and satellite records.",
      institutions: "Ring-fence domestic fees or levies to fund staff, field connectivity, and system maintenance after donor projects end.",
      supportFirms: "Co-finance shared processing facilities only where raw-material supply and fiscal discipline are secured."
    },
    privateDoes: [
      "Tag and log batches at each transfer point; maintain physical segregation in yards and mills.",
      "Integrate company ERP/traceability software with the public backbone.",
      "Co-invest equity in shared processing hubs and guarantee raw supply."
    ],
    workingTogether: "Public-private co-financing of shared processing centres (e.g., cooperative equity + public capital) paired with automated cross-checks between industry intake logs and state transport permits.",
    casesWorked: [
      { title: "Uruguay national cattle tracking", detail: "Launched with a ~US$6M World Bank loan, has tracked all cattle for ~20 years as a domestically funded public good, protecting premium market access.", source: "Traceability Systems Review / WB" },
      { title: "Ghana wood tracking system", detail: "Operational running costs funded through retained stumpage fees, reducing dependence on donor renewals.", source: "Traceability Systems Review" },
      { title: "Japan hub-and-spoke (Saiki) & Korea wood complexes", detail: "Small mills primary-saw logs while shared plants dry and finish; Korea co-financed complexes ~50% national, 20% local, 30% cooperative (about KRW 5.0B total, KRW 3.5B public share).", source: "Shared Wood Processing Facility Models, 2026" }
    ],
    casesStruggled: [
      { title: "Brazil paper-credit timber fraud", mechanism: "Digital systems without cross-database verification shifted fraud into fake digital credits sold by mills that harvested nothing.", warning: "Mill output records exceeding verified harvest volumes." },
      { title: "Cameroon SIGIF 2 & Gabon Nkok TraCer", mechanism: "Offline/manual checkpoints eroded buyer trust (SIGIF 2); Gabon's Nkok zone grew exports but tax exemptions exceeded sector corporate tax and its TraCer control system was suspended in 2023 over irregularities.", warning: "Offline field posts, unverified exemptions, or suspended verification controls." },
      { title: "Under-supplied subsidised facilities (Japan / Korea)", mechanism: "Subsidised mills missed output targets because they could not secure steady raw-material supply.", warning: "Building processing hardware before securing legal supply contracts." }
    ],
    costs: [
      { item: "National livestock/commodity tracking system", range: "~US$6M initial build (Uruguay WB loan) + ring-fenced domestic opex", source: "World Bank / Traceability Review" },
      { item: "Shared national platform vs. proprietary firm systems", range: "Up to 3× lower per-firm cost on shared national backbones", source: "IDH Sector Analysis (2025–2026)" },
      { item: "Regional shared wood-processing complex", range: "~KRW 5.0B (~US$3.7M) total (~KRW 3.5B public share) over 3 yrs", source: "Shared Wood Processing Facility Models (2026)" }
    ],
    questionsMinistry: [
      "Are our transport, mill-intake, and export databases cross-checked automatically?",
      "Is there a dedicated domestic budget line (fees/levies) for traceability staff and field connectivity?"
    ],
    questionsIndustry: [
      "Can our mills and warehouses physically segregate EUDR-compliant lots from domestic-only lots?",
      "Are we connected to existing sector platforms rather than building isolated spreadsheets?"
    ],
    whatWeDoNotKnow: "Long-term utilisation and profitability of Korea's newer co-financed regional wood complexes are not yet reported.",
    nextBridge: "Even a fully segregated, traceable supply chain fails if the data cannot reach EU buyers and customs systems cleanly."
  },
  {
    id: "T4",
    num: 4,
    name: "The border",
    color: "#1D5B79",
    buyerQuestion: "Can the data reach the buyer and EU customs?",
    regCodes: "EUDR Arts. 4, 9, 33 & EU CSW-CERTEX (Internal codes: 6, H, J)",
    whatBuyerMustProve: "EU operators file electronic Due Diligence Statements with geolocation data in the EUDR Information System (TRACES) and include the DDS reference number in customs declarations checked via EU CSW-CERTEX. Goods crossing neighbours need unbroken origin records.",
    whyGovRole: "Customs single windows, electronic phytosanitary/CITES permits, and cross-border transit protocols are sovereign infrastructure. Connecting to global hubs is far cheaper than building bespoke bilateral links.",
    govCanDo: {
      policyLaw: "Adopt international data standards (e.g., GeoJSON, ePhyto, eCITES) so one producer dossier satisfies EUDR, CITES, FLEGT, and UK/US regimes.",
      publicSystems: "Connect forestry and agriculture registries to national customs single windows and global hubs.",
      institutions: "Negotiate bilateral customs & origin-verification corridors with neighbouring transit countries first (rather than waiting for full regional treaties).",
      supportFirms: "Strengthen CITES scientific authorities and pre-clearance export desks."
    },
    privateDoes: [
      "Submit complete, validated geolocation and legality packages ahead of shipment.",
      "Test DDS data hand-offs directly with EU buyers before peak season.",
      "Ensure cross-border transporters maintain unbroken origin seals and transit logs."
    ],
    workingTogether: "Joint customs–industry pilots testing end-to-end data transfer from exporter ERP systems through national single windows to EU buyer DDS filings.",
    casesWorked: [
      { title: "Global ePhyto Hub", detail: "A shared global hub for electronic phytosanitary certificates used by many agencies—much cheaper than building one-to-one bilateral links.", source: "Forest Legality and Customs Systems, 2026" },
      { title: "SACU customs connectivity", detail: "Rolled out one pair of countries at a time before SACU-wide absorption, enabling mutual recognition of trusted traders.", source: "Forest Legality and Customs Systems, 2026" },
      { title: "Ethiopia coffee traceability lookup", detail: "Enables international buyers to look up coffee batches and download plot polygons directly.", source: "Producer Country Export Compliance Cases" }
    ],
    casesStruggled: [
      { title: "Viet Nam FLEGT licensing delays", mechanism: "Verifying the legal origin of imported raw timber transiting into export manufacturing slowed licence issuance for years.", warning: "High share of re-exported or transited raw material without origin agreements." },
      { title: "Data link without complete records (SACU)", mechanism: "Electronic customs links alone did not speed clearance where underlying trader records were incomplete.", warning: "Assuming IT integration fixes missing upstream documents." }
    ],
    costs: [
      { item: "Connecting to global hubs (ePhyto / eCITES)", range: "US$100K – US$500K integration (far cheaper than bespoke bilateral links)", source: "Forest Legality and Customs Systems (2026)" },
      { item: "Importer / exporter one-off DDS IT setup (per firm)", range: "€5,000 (SME) – €90,000 (large firm)", source: "European Commission SWD(2021) 326" }
    ],
    questionsMinistry: [
      "Can our national customs single window exchange reference numbers with forestry/agriculture agencies?",
      "Do we have a bilateral origin-verification protocol with neighbours whose timber or cocoa transits our ports?"
    ],
    questionsIndustry: [
      "Have we run a live test file with our EU buyers using the EUDR Information System format?",
      "Are CITES permits and phytosanitary certificates aligned with the same batch IDs?"
    ],
    whatWeDoNotKnow: "Exact clearance-time reductions from SACU's bilateral customs connectivity have not been formally measured.",
    nextBridge: "Once data flows smoothly to the EU border, the decisive question becomes whether buyers and EU authorities trust the system."
  },
  {
    id: "T5",
    num: 5,
    name: "Trust and markets",
    color: "#5E4B7A",
    buyerQuestion: "Will buyers and the EU believe it, and is it worth it?",
    regCodes: "EUDR Arts. 10, 29, 30, 31 (Internal codes: 5, 7, 8, A, F)",
    whatBuyerMustProve: "Buyers must assess and mitigate risk (unless Low Risk) and respond to any Art. 31 substantiated concerns. A single credible NGO or media complaint can freeze a buyer's entire supply chain.",
    whyGovRole: "Credibility is a collective national public good: one scandal taints all exporters in a country. Only government can publish official concession/enforcement data, empower independent monitors, engage the EU on risk benchmarking (Art. 29), and run a rapid complaint-response protocol.",
    govCanDo: {
      policyLaw: "Mandate public disclosure of concessions, permits, and enforcement outcomes; establish a formal complaint-investigation protocol under Art. 31.",
      publicSystems: "Publish open-data portals (e.g., Open Timber Portal participation) and submit verified national deforestation data for EU benchmarking reviews.",
      institutions: "Give independent forest monitors a formal mandate and track ministry response rates; coordinate structured Art. 30 dialogue with the EU.",
      supportFirms: "Co-fund group certification uptake (rather than inventing new national labels) and support market diversification intelligence."
    },
    privateDoes: [
      "Adopt credible third-party certification (including smallholder group schemes) as a risk-assessment aid.",
      "Disclose sourcing maps and respond rapidly to buyer due-diligence queries.",
      "Co-fund industry-wide market promotion and quality upgrading."
    ],
    workingTogether: "Tripartite transparency compacts (government + industry + civil-society independent monitors) paired with rapid-response desks to investigate Art. 31 complaints.",
    casesWorked: [
      { title: "Gabon FSC incentives & Congo Basin management plans", detail: "Approved management plans strongly reduced deforestation; Gabon reached ~2.4M ha FSC-certified (Dec 2024) using fiscal incentives, adding worker-safety and social gains.", source: "Certification Review / Handover §9, 2024" },
      { title: "Independent monitoring in Cameroon", detail: "Formalising independent monitoring substantially increased the ministry's response rate to field infraction reports.", source: "Global Legality Reforms Review" },
      { title: "Thailand fisheries 'yellow card' reform", detail: "Closest analogue to responding to an EU market-access warning: comprehensive legal, vessel-tracking, and enforcement reforms lifted the EU yellow card and restored market access.", source: "Producer Country Export Compliance Cases" }
    ],
    casesStruggled: [
      { title: "Certification as a solo guarantee or price premium", mechanism: "Studies show little extra deforestation impact where management plans already exist, and certification yields no reliable price premium.", warning: "Treating certification as a substitute for geolocation or state enforcement." },
      { title: "Cameroon FLEGT VPA termination (2025)", mechanism: "As timber exports shifted toward Asian markets with lower legality barriers, leverage faded and the VPA ended in 2025.", warning: "Reform fatigue when EU market share falls without broader buyer alignment." },
      { title: "Rebutting Art. 31 complaints", mechanism: "No well-documented case exists yet of a producer government successfully rebutting a formal EU substantiated concern.", warning: "Having no investigation protocol before the first complaint arrives." }
    ],
    subPages: {
      credibility: {
        title: "5A. Credibility, Monitoring & Complaint Response",
        summary: "Publish concession/permit registries openly, give independent monitors a formal mandate, and maintain a rapid 14-day investigation protocol for Art. 31 substantiated concerns before the first complaint arrives."
      },
      marketStrategy: {
        title: "5B. Market Relationship & Sector Competitiveness",
        summary: "Engage the European Commission under Art. 30 with ground-validated forest data for Art. 29 risk benchmarking; shift timber exports from raw logs toward compliant value-added sawn wood, veneer, and joinery while grounding the business case in market access rather than price premiums."
      }
    },
    costs: [
      { item: "FSC forest management pre-certification setup", range: "~US$2.01 / hectare (baseline assessment)", source: "WWF / SFM Benchmark (2015–2019)" },
      { item: "FSC annual surveillance & maintenance", range: "US$2.64 – US$4.16 / ha / yr (~US$3.71 / m³ harvested)", source: "WWF / The Borneo Initiative" },
      { item: "Smallholder group certification", range: "US$240 – US$290 / farmer (MSPO group benchmark)", source: "Journal of Oil Palm Research (2021)" }
    ],
    questionsMinistry: [
      "Who is responsible for investigating and publicly answering an Art. 31 substantiated concern within days?",
      "Are we compiling verified national land-cover data to engage the European Commission on our Art. 29 risk tier?"
    ],
    questionsIndustry: [
      "How quickly can our supply chain trace and isolate a flagged plot if a buyer receives an NGO alert?",
      "Are we using group certification to lower per-farmer verification costs?"
    ],
    whatWeDoNotKnow: "How EU Member State competent authorities will weigh government rebuttals in practice when Art. 31 complaints are filed.",
    nextBridge: "All five technical pillars collapse unless institutions coordinate, running costs are funded, and regional neighbours align."
  },
  {
    id: "T6",
    num: 6,
    name: "Making it work",
    color: "#2F6F73",
    buyerQuestion: "Who pays, who coordinates, who partners?",
    regCodes: "EUDR Art. 30 & Team Europe Initiative (Internal codes: C, E, G)",
    whatBuyerMustProve: "Buyers need systems that still work next year, not one-off donor pilots. That requires inter-ministerial coordination, sustainable domestic financing, SME access to finance, and pragmatic regional pilots.",
    whyGovRole: "Ministries of forestry, agriculture, lands, customs, and finance must act together; SMEs face credit constraints for compliance upgrading; and regional harmonisation stalls without targeted bilateral pilots.",
    govCanDo: {
      policyLaw: "Mandate a cross-ministerial EUDR task force (anchored at Prime Minister/Presidency or Finance/Trade level) with clear agency accountability.",
      publicSystems: "Establish ring-fenced domestic revenue streams (retained stumpage fees, per-tonne export levies) for permanent operating costs.",
      institutions: "Start regional cooperation with bilateral pilots between two neighbours and shared hubs rather than waiting for region-wide treaties.",
      supportFirms: "Deploy tiered matching grants and credit guarantees (targeted at demonstrated finance failures) alongside commercial banks."
    },
    privateDoes: [
      "Co-invest own funds and commercial loans alongside public matching grants.",
      "Co-manage industry levies to fund shared traceability and extension services.",
      "Operate association helpdesks for SME exporters."
    ],
    workingTogether: "Blended public–private funds (matching grants + partial credit guarantees) and industry-levy governance boards.",
    casesWorked: [
      { title: "Ghana Tree Crop Diversification Project", detail: "Tiered matching grants by firm size requiring own equity and a commercial bank loan, backed by a credit guarantee.", source: "Public Support for Export Compliance" },
      { title: "Chile FOGAPE & Tunisia FAMEX", detail: "Long-running credit guarantee (FOGAPE) and export matching-grant (FAMEX) instruments that unlocked bank lending for SMEs.", source: "Public Support for Export Compliance" },
      { title: "Malaysia industry levy", detail: "A modest per-tonne sector levy sustainably funds research, extension, and compliance services.", source: "Public Support for Export Compliance" }
    ],
    casesStruggled: [
      { title: "Amazon regional monitoring (ACTO)", detail: "Shared methods and rooms were built, but few planned researchers were hired and systems diverged once external funding ended.", warning: "Capital expenditure funded by donors with zero domestic opex plan." },
      { title: "ASEAN & ECOWAS regional standards", detail: "Adopted regionally on paper, but stalled on mutual recognition or national implementation due to capacity gaps.", warning: "Waiting for 15-country treaties before fixing a 2-country border." }
    ],
    costs: [
      { item: "National forest monitoring / MRV sub-component (WB)", range: "US$1.54M (Ethiopia Oromia BioCF) – US$2.49M (DRC Maï-Ndombe PAD)", source: "World Bank Project Documents (2015–2025)" },
      { item: "SME matching grants & credit guarantee window", range: "Tiered by firm size (50%–70% grant + bank loan & guarantee)", source: "Ghana Tree Crop Diversification / Chile FOGAPE / Tunisia FAMEX" },
      { item: "Domestic opex financing (self-sustaining model)", range: "50% retained stumpage fees (Ghana) or per-tonne levy (Malaysia)", source: "Chatham House / FAO / Public Support Review" }
    ],
    questionsMinistry: [
      "Does our task force include Finance and Customs alongside Forestry and Agriculture?",
      "If donor funding stopped tomorrow, which parts of our compliance system would still run?"
    ],
    questionsIndustry: [
      "What share of shared service-desk or traceability costs can an industry levy cover?",
      "Are local commercial banks familiar with EUDR upgrading loans?"
    ],
    whatWeDoNotKnow: "Optimal levy rates per tonne that preserve smallholder margins during sharp commodity price swings.",
    nextBridge: "Now turn these six themes into an indicative national action plan or test your strategy in the Republic of Ndorana."
  }
];

export const EIGHT_LESSONS = [
  { id: 1, title: "Compliance protects access; it rarely pays a premium", worked: "Thailand lifted its EU fisheries yellow card through enforcement reforms and restored market access.", struggled: "Trade studies show heavy losses from EU cards; Indonesia's SVLK earned no reliable price premium.", themes: ["T5"] },
  { id: 2, title: "Alerts work when they lead to consequences, and fade when backing lapses", worked: "Brazil's 2000s alerts tied to field inspections and credit restrictions; Peru's community patrols.", struggled: "Deforestation rebounded in Brazil post-2019 and in Guyana after results-based payments ended.", themes: ["T1", "T5", "T6"] },
  { id: 3, title: "Verify, do not just accept declarations", worked: "Peru's independent OSINFOR concession audits exposed violations and built buyer credibility.", struggled: "Brazil's self-declared rural registry (CAR) filled with overlaps when validation stayed at a few percent.", themes: ["T1", "T2", "T3"] },
  { id: 4, title: "Fund the people and running costs, not just the platform", worked: "Uruguay's cattle tracking (20 years) and Ghana's wood tracking funded via retained fees.", struggled: "Amazon regional monitoring rooms (ACTO) diverged and lost staff once donor funding ended.", themes: ["T3", "T4", "T6"] },
  { id: 5, title: "Connect rather than rebuild; start regional work in pairs", worked: "Joining the global ePhyto hub; SACU rolling out customs links one pair of countries at a time.", struggled: "ASEAN timber legality standard adopted in 2020 without mutual recognition years later.", themes: ["T4", "T6"] },
  { id: 6, title: "Small producers need a collective unit, but it does not guarantee inclusion", worked: "Community forestry in Mexico and Guatemala; group certification cutting per-farm audit costs.", struggled: "Many unorganised smallholders were still dropped from export chains.", themes: ["T2", "T6"] },
  { id: 7, title: "Management matters more than the label", worked: "Approved forest management plans in the Congo Basin sharply reduced deforestation.", struggled: "Certification showed little additional deforestation impact where plans already existed.", themes: ["T5"] },
  { id: 8, title: "Shared facilities need secure supply, demand and fiscal discipline", worked: "Japan's Saiki hub-and-spoke sawmills; Korea's co-financed regional complexes.", struggled: "Subsidised Japanese facilities missed targets without log supply; Gabon's Nkok faced high fiscal cost and TraCer suspension.", themes: ["T3", "T6"] }
];

export const MARKET_FAILURES = [
  { id: "MF1", name: "Missing public goods", desc: "Nobody profits from producing an official 2020 forest map or clear legal checklist, so firms do not produce them.", themes: ["T1", "T2", "T5"] },
  { id: "MF2", name: "Coordination failures", desc: "Systems, ministries, and neighbouring countries each wait for the others before investing.", themes: ["T3", "T4", "T6"] },
  { id: "MF3", name: "Information gaps", desc: "Buyers cannot verify producer claims, so they assume risk and drop suppliers.", themes: ["T3", "T5"] },
  { id: "MF4", name: "Finance constraints", desc: "Small firms and cooperatives cannot borrow for mapping, segregation, or upgrading.", themes: ["T6"] },
  { id: "MF5", name: "Scale disadvantages", desc: "Compliance costs per tonne are prohibitive for smallholders and micro-mills.", themes: ["T2", "T3"] },
  { id: "MF6", name: "Reputational spillovers", desc: "One bad actor or unaddressed complaint damages every exporter in the country.", themes: ["T5"] },
  { id: "MF7", name: "Government failures", desc: "Fragmented rules, small-permit loopholes, weak enforcement, and unfunded institutions.", themes: ["T2", "T6"] }
];

export const INTERVENTIONS = [
  {
    id: "INT_T1_BASE", name: "Publish ground-validated 2020 forest baseline", theme: "T1", topic: "Official forest baseline & mapping",
    marketFailure: "MF1", responseType: "Fill a genuine gap", stage: "Build", actors: ["forestry_ag", "lands", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Reconcile national forest definition with global satellite maps and publish open 2020 baseline.",
    privateRole: "Screen sourcing polygons against the national baseline and report anomalies.",
    jointArrangement: "Technical working group between Forestry Ministry, JRC/global mappers, and industry.",
    dependsOn: [], costRange: "€1.0M – €3.5M / yr (system & validation)", relatedCases: "Côte d'Ivoire 2020 land-cover map",
    warningSigns: "Publishing a map without field validation or a dispute-resolution procedure."
  },
  {
    id: "INT_T1_REG", name: "Systematic smallholder & parcel mapping campaign", theme: "T1", topic: "Plot geolocation & tenure mapping",
    marketFailure: "MF5", responseType: "Upgrade and connect a public system", stage: "Build", actors: ["lands", "forestry_ag", "private"], commodities: ["Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Run area-by-area parcel mapping (GeoJSON polygons >4 ha, points <4 ha) with women's rights safeguards.",
    privateRole: "Cooperatives mobilise members and verify boundaries; exporters co-fund field enumerators.",
    jointArrangement: "Public registry holds authoritative IDs while approved buyers access compliance-only polygons.",
    dependsOn: ["INT_T1_BASE"], costRange: "US$5 – US$25 / parcel (Rwanda/Ethiopia/Uganda benchmarks)", relatedCases: "Rwanda, Ethiopia, Uganda systematic registration",
    warningSigns: "Accepting unvalidated self-declarations (Brazil CAR lesson)."
  },
  {
    id: "INT_T2_LAW", name: "Map national law to Art. 2(40) & publish to ITC Repository", theme: "T2", topic: "Legal clarity & repository",
    marketFailure: "MF1", responseType: "Adopt an existing tool", stage: "Build", actors: ["forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Publish clear eight-domain legality checklists and upload official texts to the EC/ITC EUDR Repository.",
    privateRole: "Adopt checklists for supplier onboarding and maintain per-shipment legal files.",
    jointArrangement: "Ministry–association legal clinic validating checklists with EU buyers.",
    dependsOn: [], costRange: "Low cost (technical assistance)", relatedCases: "FAO-EU FLEGT legal-text grants",
    warningSigns: "Leaving small-permit loopholes open while tightening concession rules."
  },
  {
    id: "INT_T2_FORM", name: "Simplified formalisation & domestic legal procurement", theme: "T2", topic: "Formalisation & level playing field",
    marketFailure: "MF7", responseType: "Upgrade and connect a public system", stage: "Upgrade", actors: ["forestry_ag", "finance", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Create a fast, affordable registration route for small operators and require legal timber in public procurement.",
    privateRole: "Producer associations bundle member applications and adopt legal-only sourcing.",
    jointArrangement: "Public procurement demand offsets compliance costs for formalised SMEs.",
    dependsOn: ["INT_T2_LAW"], costRange: "Moderate administrative & TA cost", relatedCases: "Peru public procurement; Mexico community forestry",
    warningSigns: "Tightening export enforcement without legal domestic demand creates a two-tier informal market."
  },
  {
    id: "INT_T3_TRAC", name: "Cross-checked public traceability backbone", theme: "T3", topic: "Traceability & segregation",
    marketFailure: "MF3", responseType: "Upgrade and connect a public system", stage: "Upgrade", actors: ["forestry_ag", "customs_trade", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Cattle"],
    govRole: "Operate public chain-of-custody backbone cross-checking harvest, transport, mill intake, and customs data.",
    privateRole: "Log segregated batches electronically and connect company software via API.",
    jointArrangement: "Retained sector fees/levies fund permanent running costs and field connectivity.",
    dependsOn: ["INT_T1_REG"], costRange: "~US$6M initial build (Uruguay) + ring-fenced opex", relatedCases: "Uruguay cattle tracking; Ghana wood tracking",
    warningSigns: "Offline field posts (SIGIF 2) or unverified mill credits (Brazil paper-credit fraud)."
  },
  {
    id: "INT_T3_HUB", name: "Co-financed shared processing hub", theme: "T3", topic: "Shared compliance & processing facilities",
    marketFailure: "MF5", responseType: "Subsidise uptake of a market solution", stage: "Connect and sustain", actors: ["finance", "forestry_ag", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Co-finance shared drying/milling infrastructure only with strict supply contracts and fiscal discipline.",
    privateRole: "Cooperatives/SMEs contribute equity (~30%), operate the hub, and commit raw supply.",
    jointArrangement: "Hub-and-spoke governance board with ring-fenced user fees.",
    dependsOn: ["INT_T3_TRAC"], costRange: "~KRW 5.0B total (~KRW 3.5B public) over 3 yrs (Korea benchmark)", relatedCases: "Japan Saiki hub-and-spoke; Korea wood complexes",
    warningSigns: "Building subsidised capacity without guaranteed legal raw material or transparent tax rules (Nkok lesson)."
  },
  {
    id: "INT_T4_HUB", name: "Connect national single window to ePhyto / eCITES & DDS", theme: "T4", topic: "Customs & border data exchange",
    marketFailure: "MF2", responseType: "Adopt an existing tool", stage: "Connect and sustain", actors: ["customs_trade", "forestry_ag"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Join global ePhyto/eCITES hubs and link forestry/agriculture permits to national customs single window.",
    privateRole: "Submit complete pre-arrival data packages formatted for EU buyer DDS reference numbers.",
    jointArrangement: "Joint customs–exporter pilot testing CSW-CERTEX compatibility.",
    dependsOn: ["INT_T3_TRAC"], costRange: "Low–moderate (far cheaper than bespoke bilateral links)", relatedCases: "Global ePhyto Hub; Ethiopia coffee lookup",
    warningSigns: "Assuming electronic links fix incomplete upstream trader paperwork."
  },
  {
    id: "INT_T4_BILAT", name: "Bilateral transit & origin-verification corridor", theme: "T4", topic: "Cross-border chain of custody",
    marketFailure: "MF2", responseType: "Connect and sustain", stage: "Connect and sustain", actors: ["customs_trade", "regional"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Sign bilateral data-exchange & origin-verification protocol with immediate neighbouring transit partner.",
    privateRole: "Transporters and port operators use sealed, unbroken transit manifests.",
    jointArrangement: "Pair-wise customs mutual-recognition pilot.",
    dependsOn: ["INT_T4_HUB"], costRange: "Moderate bilateral coordination cost", relatedCases: "SACU pair-by-pair customs connectivity",
    warningSigns: "Waiting for full regional treaties before solving a two-country transit bottleneck."
  },
  {
    id: "INT_T5_MON", name: "Open concessions portal, independent monitoring & Art. 31 protocol", theme: "T5", topic: "Credibility & complaint response",
    marketFailure: "MF6", responseType: "Fill a genuine gap", stage: "Build", actors: ["forestry_ag", "coordination", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Oil Palm"],
    govRole: "Publish concessions/permits openly, give independent monitors a formal role, and set a rapid Art. 31 complaint-investigation protocol.",
    privateRole: "Disclose sourcing maps and co-operate with independent audits.",
    jointArrangement: "Tripartite transparency compact (ministry + industry + civil society).",
    dependsOn: [], costRange: "Low–moderate annual operating cost", relatedCases: "Cameroon independent monitoring; Thailand fisheries yellow card",
    warningSigns: "Having no investigation protocol when the first EU complaint arrives."
  },
  {
    id: "INT_T5_CERT", name: "Group certification & Art. 29 EU benchmarking dialogue", theme: "T5", topic: "Certification & market strategy",
    marketFailure: "MF3", responseType: "Subsidise uptake of a market solution", stage: "Upgrade", actors: ["private", "forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Co-fund group certification for SMEs/cooperatives (using existing schemes) and engage the EU under Art. 30 with verified data.",
    privateRole: "Form group certification entities and maintain approved management plans.",
    jointArrangement: "Co-financed certification grant window paired with buyer off-take commitments.",
    dependsOn: ["INT_T1_BASE"], costRange: "Tiered matching grant", relatedCases: "Gabon 2.4M ha FSC; Congo Basin management plans",
    warningSigns: "Presenting certification as a substitute for plot geolocation or expecting price premiums."
  },
  {
    id: "INT_T6_FIN", name: "Tiered matching grants & credit guarantees (with domestic opex levy)", theme: "T6", topic: "Finance & sustainable running costs",
    marketFailure: "MF4", responseType: "Subsidise uptake of a market solution", stage: "Connect and sustain", actors: ["finance", "private", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Launch tiered matching grants + partial credit guarantees via commercial banks; ring-fence a modest sector fee for system upkeep.",
    privateRole: "Firms contribute own equity + bank loans; industry associations co-govern sector service desks.",
    jointArrangement: "Public–private sector fund with independent fiduciary oversight.",
    dependsOn: [], costRange: "Tiered by firm size (Ghana Tree Crop / Chile FOGAPE / Tunisia FAMEX)", relatedCases: "Ghana Tree Crop Diversification Project; Malaysia levy",
    warningSigns: "Funding one-off IT platforms without staffing and maintenance budgets (ACTO lesson)."
  }
];

export const REG_CROSSWALK = [
  { code: "1", topic: "Deforestation-free (degradation-free for wood)", theme: "T1", articles: "Arts. 2(3–7), 2(13), 3(a)" },
  { code: "2", topic: "Geolocation", theme: "T1", articles: "Arts. 2(28), 9(1)(d)" },
  { code: "3", topic: "Legality (eight domains)", theme: "T2", articles: "Arts. 2(40), 3(b)" },
  { code: "4", topic: "Traceability and segregation", theme: "T3", articles: "Arts. 9, 10(2)(j)" },
  { code: "5", topic: "Risk assessment and mitigation", theme: "T5", articles: "Arts. 10, 11, 13" },
  { code: "6", topic: "Data and due diligence statement", theme: "T4", articles: "Arts. 4, 9, 33" },
  { code: "7", topic: "Country benchmarking", theme: "T5", articles: "Art. 29, Impl. Reg. 2025/1093" },
  { code: "8", topic: "Substantiated concerns (complaints)", theme: "T5", articles: "Art. 31" },
  { code: "A", topic: "Certification (enabler)", theme: "T5", articles: "Guidance C/2026/3896 ch. 10" },
  { code: "B", topic: "Smallholder & community inclusion (enabler)", theme: "T2", articles: "Art. 30" },
  { code: "C", topic: "Finance for upgrading (enabler)", theme: "T6", articles: "Art. 30 / Team Europe" },
  { code: "D", topic: "Shared compliance services & facilities (enabler)", theme: "T3", articles: "Art. 30" },
  { code: "E", topic: "Institutional coordination (enabler)", theme: "T6", articles: "Art. 30" },
  { code: "F", topic: "Market & value-chain strategy (enabler)", theme: "T5", articles: "Arts. 29, 30" },
  { code: "G", topic: "Regional harmonisation (enabler)", theme: "T6", articles: "Art. 30" },
  { code: "H", topic: "Cross-border chain of custody (enabler)", theme: "T4", articles: "Arts. 9, 29" },
  { code: "I", topic: "Regional processing integration (enabler)", theme: "T3", articles: "Art. 30" },
  { code: "J", topic: "Other market-access regimes (CITES, FLEGT, Lacey, UK)", theme: "T4", articles: "Art. 3(b), Recitals" },
  { code: "K", topic: "Formalisation & level playing field (enabler)", theme: "T2", articles: "Art. 2(40)" }
];

export const NDORANA_CONFIG = {
  intro: {
    country: "Republic of Ndorana",
    neighbour: "Haute-Kessa (landlocked)",
    context: "Ndorana is a fictional Central African coastal timber exporter. Roughly half of its processed wood goes to the EU. Its landlocked neighbour, Haute-Kessa, ships logs through Ndorana's port corridor. You have 3 annual rounds with a fixed public budget of 100 units per round (unspent budget does not carry over). Choose wisely—interventions depend on each other, regional deals take a year to pay off, and industry must co-invest.",
    weaknesses: [
      "No official 2020 forest map; outdated concession boundaries",
      "Loopholes in small logging permits",
      "Donor-funded traceability system that is unreliable",
      "Small firms cannot afford certification",
      "About half of domestic timber is traded informally",
      "Logs from Haute-Kessa cannot be verified",
      "No protocol to respond to NGO/buyer complaints"
    ]
  },
  cards: [
    { id: "N_MAP", theme: "T1", title: "Publish 2020 Forest Map & Validate Boundaries", cost: 25, gov: "Validate concession polygons & publish 2020 baseline.", priv: "Mills submit supply-shed polygons.", note: "Unlocks full value of Traceability & EU Benchmarking Dialogue." },
    { id: "N_PERMIT", theme: "T2", title: "Close Small-Permit Loopholes", cost: 15, gov: "Audit and tighten small logging permits.", priv: "Exporters drop unverified salvage logs.", note: "Caution: harms small firms unless paired with Legal Procurement." },
    { id: "N_PROC", theme: "T2", title: "Require Legal Wood in Public Procurement", cost: 15, gov: "Mandate verified legal timber in state construction.", priv: "Small sawmills formalise to bid on public contracts.", note: "Protects small firms when permit rules tighten." },
    { id: "N_TRAC", theme: "T3", title: "Upgrade & Cross-Check Traceability Backbone", cost: 30, gov: "Connect harvest, transport, mill intake & customs.", priv: "Mills log segregated batches digitally.", note: "Stronger when 2020 Map is in place; risks fading in Year 3 without Domestic Opex!" },
    { id: "N_OPEX", theme: "T6", title: "Ring-Fence Stumpage Fee for Running Costs", cost: 15, gov: "Dedicate 10% of forestry fees to staff & connectivity.", priv: "Industry pays electronic clearance fee.", note: "Protects traceability when donor funding ends in Year 3." },
    { id: "N_HUB", theme: "T3", title: "Co-Finance Shared Drying & Finishing Hub", cost: 30, gov: "Co-invest 50% in shared SME processing hub.", priv: "SMEs invest 30% equity & supply contracts.", note: "Needs Traceability (and ideally Neighbour Agreement) to stay supplied." },
    { id: "N_BORDER", theme: "T4", title: "Connect Customs Single Window & eCITES", cost: 20, gov: "Link forestry permits to port customs single window.", priv: "Exporters file pre-arrival DDS data.", note: "Speeds border hand-off once batches are traced." },
    { id: "N_NEIGH", theme: "T4", title: "Sign Bilateral Transit Pact with Haute-Kessa", cost: 20, gov: "Verify origin of Haute-Kessa logs at border.", priv: "Transporters use sealed origin manifests.", note: "1-year delay: pays off starting the round AFTER signing!" },
    { id: "N_COMP", theme: "T5", title: "Independent Monitoring & Complaint Protocol", cost: 15, gov: "Empower monitors & set 14-day Art. 31 response desk.", priv: "Exporters disclose sourcing & co-operate.", note: "Shields credibility during Year 2 NGO complaint." },
    { id: "N_CERT", theme: "T5", title: "Group Certification Matching Grants", cost: 20, gov: "Co-fund 50% of group FSC/PEFC audit costs.", priv: "SMEs form group schemes & pay remaining 50%.", note: "Boosts buyer credibility and small-firm inclusion." },
    { id: "N_EU", theme: "T6", title: "Art. 30 Benchmarking Dialogue with the EU", cost: 15, gov: "Present verified forest data to European Commission.", priv: "Industry associations co-present compliance roadmap.", note: "Carries real weight only if 2020 Forest Map is already built." }
  ],
  events: {
    1: { title: "Year 1 Shock: EU Buyers Demand Plot Polygons", desc: "Major European importers warn they will suspend contracts from mills unable to supply >4 ha plot polygons and 2020 forest screening." },
    2: { title: "Year 2 Shock: NGO Complaint on Small Permits", desc: "An international NGO files a substantiated concern alleging illegal timber from Ndorana's small logging permits entered EU-bound shipments." },
    3: { title: "Year 3 Shock: Donor Traceability Funding Ends", desc: "The 3-year donor grant supporting Ndorana's digital traceability servers and field checkpoints expires today." }
  }
};

export const INTERVENTION_FINANCING = {
  INT_T1_BASE: {
    track: "immediate_12m",
    wbComponent: "Component 1: Forest Baseline & Spatial Infrastructure",
    instrument: "Grant / TA (Team Europe, FAO, GEF) or WB IPF Component 1",
    budgetBand: "US$1.0M – US$3.5M (baseline + NFMS setup)",
    opexRule: "Fund recurring satellite monitoring & staff from domestic forestry budget."
  },
  INT_T1_REG: {
    track: "wb_investment",
    wbComponent: "Component 1: Forest Baseline & Spatial Infrastructure",
    instrument: "World Bank Loan (IPF / PforR) + Cooperative Co-Financing",
    budgetBand: "US$5 – US$25 / parcel (systematic area mapping)",
    opexRule: "Use area-by-area systematic campaigns (30× cheaper than sporadic titling)."
  },
  INT_T2_LAW: {
    track: "immediate_12m",
    wbComponent: "Immediate Domestic / TA Quick Win (0–12m)",
    instrument: "Domestic Legal Staff + Technical Assistance Grant (FAO / ITC)",
    budgetBand: "US$0.1M – US$0.25M (legal mapping & repository upload)",
    opexRule: "Zero debt needed; high immediate leverage with EU buyers."
  },
  INT_T2_FORM: {
    track: "wb_investment",
    wbComponent: "Component 4: Legal Governance & Domestic Demand",
    instrument: "Domestic Procurement Decree + WB PforR Disbursement-Linked Indicator",
    budgetBand: "US$0.5M – US$2.0M (digital registry + outreach)",
    opexRule: "Pair small-permit enforcement with legal public procurement to prevent informal leakage."
  },
  INT_T3_TRAC: {
    track: "wb_investment",
    wbComponent: "Component 2: Interoperable Traceability & Border Systems",
    instrument: "World Bank Loan (IPF) for Capex + Retained Stumpage Fees for Opex",
    budgetBand: "US$4.0M – US$8.0M initial build (Uruguay ~US$6M benchmark)",
    opexRule: "NEVER borrow for permanent opex — ring-fence stumpage or per-m³ fees from Year 1."
  },
  INT_T3_HUB: {
    track: "wb_investment",
    wbComponent: "Component 3: Forestry SME Competitiveness & Shared Facilities",
    instrument: "World Bank Loan / Blended Finance (50% Public + 20% Local + 30% SME Equity)",
    budgetBand: "US$3.0M – US$5.0M per regional hub (Korea KRW 5.0B benchmark)",
    opexRule: "Require binding legal raw-material contracts and transparent tax rules before civil works."
  },
  INT_T4_HUB: {
    track: "wb_investment",
    wbComponent: "Component 2: Interoperable Traceability & Border Systems",
    instrument: "World Bank Trade Facilitation Component + Global ePhyto / eCITES Hubs",
    budgetBand: "US$0.2M – US$1.0M (hub integration & single-window API)",
    opexRule: "Connect to global hubs before building bespoke bilateral links."
  },
  INT_T4_BILAT: {
    track: "immediate_12m",
    wbComponent: "Component 2: Interoperable Traceability & Border Systems",
    instrument: "Bilateral Customs Protocol + Regional TA (SACU pair-wise model)",
    budgetBand: "US$0.2M – US$0.6M (bilateral pilot)",
    opexRule: "Start with one neighbouring transit country; allow 12+ months for operational payoff."
  },
  INT_T5_MON: {
    track: "immediate_12m",
    wbComponent: "Immediate Domestic / TA Quick Win (0–12m)",
    instrument: "Domestic Mandate + Grant Co-Funding (Open Timber Portal / Independent Monitors)",
    budgetBand: "US$0.2M – US$0.8M / year",
    opexRule: "Establish a 14-day Art. 31 complaint-response desk before the first complaint arrives."
  },
  INT_T5_CERT: {
    track: "wb_investment",
    wbComponent: "Component 3: Forestry SME Competitiveness & Shared Facilities",
    instrument: "Matching Grants (WB IPF) + Differential Forest Tax Incentives (Gabon model)",
    budgetBand: "US$2.0/ha setup; US$2.6–4.2/ha/yr maintenance (FSC)",
    opexRule: "Frame around market access & management quality—do not promise price premiums."
  },
  INT_T6_FIN: {
    track: "wb_investment",
    wbComponent: "Component 3: Forestry SME Competitiveness & Shared Facilities",
    instrument: "World Bank Credit Guarantee + Tiered Matching Grants (Ghana / FOGAPE / FAMEX)",
    budgetBand: "US$5.0M – US$25.0M credit line / guarantee facility (country-scaled)",
    opexRule: "Require commercial bank co-lending and firm equity to avoid grant dependency."
  }
};

export const UNIT_COSTS_BENCHMARKS = [
  { layer: "Land & Cadastral Mapping", scope: "Systematic rural parcel mapping (Rwanda / Uganda)", range: "US$5–10 (Rwanda) to US$25/parcel (Uganda CEDP)", drivers: "Area-by-area digital imagery vs. sporadic US$842/parcel", financing: "WB IPF / Land Project", source: "World Bank Policy Research & Uganda CEDP ICR (2024–2025)" },
  { layer: "Smallholder Geolocation", scope: "Plot polygon mapping & farmer profiling (Indonesia)", range: "~€12 (~US$13) / smallholder (US$5.50–13.50/plot)", drivers: "Cooperative aggregation & mobile GPS collection", financing: "Grant / Industry Co-Finance", source: "Lund University (2023) / CSIS–TREEO (2026)" },
  { layer: "Smallholder Onboarding", scope: "Digital farmer ID & input registration (Zambia / Global)", range: "US$22 / farmer (down from US$225–300 paper)", drivers: "Mobile registries vs. standalone paper schemes", financing: "WB / Donor TA", source: "World Bank AgriBook / CGAP" },
  { layer: "Forest Monitoring (NFMS)", scope: "Sub-national / national MRV & satellite tools (Ethiopia, DRC)", range: "US$1.54M (Ethiopia Oromia) – US$2.49M (DRC Maï-Ndombe)", drivers: "Ground validation, alert-to-inspection links; US$100K–200K for plans", financing: "WB BioCF / PAD / FAO TCP", source: "World Bank Project Documents & FAO (2015–2025)" },
  { layer: "National Traceability", scope: "Public chain-of-custody backbone (Uruguay / Ghana)", range: "~US$6M initial build; up to 3× cheaper than fragmented private tools", drivers: "Cross-database audits & field connectivity; Ghana funds opex via 50% retained stumpage fees", financing: "WB Loan (Capex) + Stumpage Fees (Opex)", source: "World Bank / Chatham House / IDH" },
  { layer: "Shared Wood Processing", scope: "Co-financed regional timber drying/finishing complex (Korea)", range: "~KRW 5.0B (~US$3.7M) total (~KRW 3.5B public share, 3 yrs)", drivers: "50% national + 20% local + 30% cooperative equity; requires secure legal log supply", financing: "Blended Public–Cooperative Co-Finance", source: "Shared Wood Processing Facility Models (2026)" },
  { layer: "Forest Certification (FSC)", scope: "Concession pre-certification & annual audit maintenance", range: "US$2.01/ha setup; US$2.64–4.16/ha/yr (~US$3.71/m³)", drivers: "Concession size, existing management plans, group auditing", financing: "Differential Tax / Matching Grants", source: "WWF / SFM / The Borneo Initiative" },
  { layer: "EU Operator DDS Setup", scope: "One-off IT & due diligence setup (per importing firm)", range: "€5,000 (SME) – €90,000 (large firm)", drivers: "Supply-chain depth & polygon verification software", financing: "Private Operator Cost", source: "European Commission SWD(2021) 326" }
];


// Plain-language, legally verified English content for:
// "From Plot to Port: The Role of Governments in Facilitating Access to EU Markets under the EUDR"
// Legal baseline: Regulation (EU) 2023/1115 as amended by Reg. (EU) 2025/2650, Impl. Reg. (EU) 2025/1093,
// Delegated Reg. (EU) 2026/2102, and EC Guidance C(2026) 3896.

export const APP_META = {
  title: "From Plot to Port",
  fullTitle: "From Plot to Port: The Role of Governments in Facilitating Access to EU Markets under the EUDR",
  subtitle: "Find out which African exports are affected by the EU's deforestation rules, what buyers must prove from farm to port, and how governments and businesses can act together.",
  contactOwner: "Andres F. Garcia, Senior Economist, World Bank",
  disclaimer: "Signals from public data highlight where readiness gaps are likely; they never prove that a country has a compliance problem. This tool is not legal advice, does not certify compliance, and its programme outputs are indicative and for discussion only."
};

export const CORE_MESSAGES = [
  "Companies handle the paperwork; governments build the shared foundations.",
  "Following the rules protects your EU market—it rarely brings a higher price.",
  "Steps depend on each other: the order you act in matters.",
  "Check the facts—never rely on self-declarations alone.",
  "Budget for people and running costs, not just software.",
  "Plug into existing systems before building from scratch.",
  "Regional deals take time—start with one neighbouring country.",
  "Treat the private sector as a co-investing partner, not just a recipient."
];

export const GLOSSARY = [
  { term: "Operator", cite: "Art. 2(15), Art. 4 (as amended by Reg. 2025/2650)", def: "The company or person that first brings a covered product onto the EU market (or exports it from the EU). Under the updated rules, only this first operator files the official EU compliance statement." },
  { term: "Trader", cite: "Art. 2(17), Art. 5 (as amended by Reg. 2025/2650)", def: "Any business further down the EU supply chain that resells covered products. Traders do not file compliance statements; only the first business buying directly from the EU operator keeps the incoming reference number for 5 years." },
  { term: "Geolocation", cite: "Art. 2(28)", def: "The exact GPS location of the land where a crop or timber was grown: a single GPS point for plots of 4 hectares or less (and all cattle farms), or a full boundary outline for plots larger than 4 hectares." },
  { term: "Polygon", cite: "Art. 2(28)", def: "A closed digital outline traced on a map around the edges of a farm or forest plot larger than 4 hectares—like drawing the field's fence line with GPS coordinates." },
  { term: "Cut-off date", cite: "Art. 2(13)", def: "31 December 2020. Land must not have been cleared of forest after this date—and for wood, the forest must not have been degraded after this date either." },
  { term: "Due Diligence Statement (DDS)", cite: "Art. 4, Art. 33", def: "The online declaration an EU importer files in the EU's digital portal confirming that deforestation and illegality risks are negligible. It generates a reference number needed to clear EU customs." },
  { term: "Risk tier", cite: "Art. 29, Impl. Reg. (EU) 2025/1093", def: "The EU rating (Low, Standard, or High) assigned to each producing country. It sets minimum annual EU authority check rates—1% of operators (Low), 3% (Standard), or 9% of operators and 9% of volume (High)—and whether simplified checks apply." },
  { term: "Physical segregation", cite: "Art. 9, Art. 10(2)(j)", def: "Keeping verified, EUDR-compliant crops or timber physically separate from unverified supply during transport, storage, and processing. Blending them on paper ('mass balance') is not allowed." },
  { term: "Chain of custody", cite: "Guidance C/2026/3896", def: "The unbroken paper or digital trail linking every exported shipment back to the exact plots of land where the raw material was grown or harvested." },
  { term: "Substantiated concern", cite: "Art. 31", def: "An evidence-backed complaint that any person or organisation can send to EU authorities flagging a suspected breach of the regulation." }
];

export const INTRO_SCREENS = [
  {
    id: 1,
    tag: "Step 1 of 5 · What Is Covered",
    title: "Seven everyday commodities—raw and processed",
    keyIdea: "The EU rules cover cattle, cocoa, coffee, oil palm, rubber, soya, and wood—plus many finished goods made from them.",
    body: "If a shipment enters or leaves the European Union and contains one of these seven commodities—or a listed product made from them, such as cocoa butter, chocolate, sawn wood, plywood, pulp, paper, tyres, or wooden furniture—the rules apply. Recent EU updates removed printed books, leather hides, and some rubber items, while adding instant coffee and certain palm-based ingredients starting 30 December 2027.",
    cite: "Regulation (EU) 2023/1115, Arts. 1–2 & Annex I, as amended by Reg. (EU) 2025/2650 and Del. Reg. (EU) 2026/2102.",
    check: {
      prompt: "A colleague asks: 'Our exporters ship processed cocoa butter and sawn timber instead of raw beans or logs. Does that mean we are exempt?'",
      options: [
        { label: "Yes — only raw farm crops and logs are covered.", correct: false, feedback: "Not quite. Shipments of cocoa butter and sawn timber would be stopped at EU customs because the EU's official product list covers both raw and processed goods." },
        { label: "No — both raw commodities and listed processed products are covered.", correct: true, feedback: "Exactly right. Cocoa butter, chocolate, sawn wood, panels, paper, and wooden furniture are all covered under the EU's official product list." }
      ]
    }
  },
  {
    id: 2,
    tag: "Step 2 of 5 · The Three Rules",
    title: "Three things every shipment must prove",
    keyIdea: "No forest loss after 2020, legal under your country's laws, and backed by an online EU filing.",
    body: "Before a covered product can be sold in Europe, it must pass three tests at the same time: (1) it was produced on land that has not been deforested since 31 December 2020 (and for wood, without degrading natural forests), (2) it followed your country's own laws across eight areas—from land and forest rules to labour, human rights, community consent, and taxes—and (3) the EU buyer filed an electronic Due Diligence Statement.",
    cite: "Regulation (EU) 2023/1115, Arts. 2(13), 2(40), and 3.",
    check: {
      prompt: "An exporter proves its cocoa came from land cleared back in 2015, but lacks the land-use permits required by national law. Can an EU buyer still import it?",
      options: [
        { label: "Yes — proving no deforestation after 2020 is enough.", correct: false, feedback: "No. The shipment fails the second test. Proving no deforestation is not enough on its own—it must also comply with national laws." },
        { label: "No — it must be both deforestation-free AND legal at home.", correct: true, feedback: "Correct. All three conditions apply together—failing any one of them blocks entry to the EU market." }
      ]
    }
  },
  {
    id: 3,
    tag: "Step 3 of 5 · Who Does What",
    title: "Companies file the paperwork; governments build the roads",
    keyIdea: "The legal duty sits with EU importers—governments provide the shared maps, permits, and border links that keep local producers competitive.",
    body: "African governments have no direct legal obligation under the EU law, and ministries cannot file EU customs statements on behalf of private firms. Yet the proof European buyers need—trusted 2020 forest maps, verified farm registries, digital permits, and connected customs desks—are public goods that small farmers and businesses cannot build alone. Smart public investment lowers compliance costs for everyone.",
    cite: "Regulation (EU) 2023/1115, Arts. 3–5 & 30; EC Green Forum, 'Countries and partnerships'.",
    check: {
      prompt: "Should a ministry create a new state agency to file EU Due Diligence Statements on behalf of every exporter?",
      options: [
        { label: "Yes — government should handle the legal EU filing for firms.", correct: false, feedback: "That would create unnecessary cost and legal confusion. Under EU law, only the EU importer (or its authorised representative) can file the statement in the EU portal." },
        { label: "No — companies file; government provides trusted maps, verifiable permits, and shared systems.", correct: true, feedback: "Spot on. Government adds the most value by supplying credible public foundations that make compliance affordable for smallholders and local firms." }
      ]
    }
  },
  {
    id: 4,
    tag: "Step 4 of 5 · Country Risk Ratings",
    title: "Lower risk means fewer EU inspections—not less proof",
    keyIdea: "Even in 'Low Risk' countries, buyers still need exact farm GPS coordinates and proof of national legality.",
    body: "The EU groups producing countries into Low, Standard, or High risk tiers. Today, 25 African countries are rated Low Risk (at least 1% of EU importers checked each year, with simpler buyer checks when no red flags appear) and 29 are Standard Risk (at least 3% checked, requiring full risk assessment and mitigation). What matters is where the crop was grown—not where it was shipped from—and farm GPS locations plus legal proof are required in every tier.",
    cite: "Regulation (EU) 2023/1115, Arts. 13, 16, 29; Commission Implementing Regulation (EU) 2025/1093.",
    check: {
      prompt: "If a country is rated 'Low Risk' by the EU, do its exporters no longer need GPS coordinates for their farms?",
      options: [
        { label: "True — Low Risk exempts exporters from GPS mapping.", correct: false, feedback: "Watch out: shipments without GPS data will be rejected. Low Risk simplifies extra risk checks when there are no red flags, but it never removes the need for farm coordinates or legal proof." },
        { label: "False — farm coordinates and proof of legality are still mandatory.", correct: true, feedback: "Correct. Low Risk lowers EU inspection rates (1% vs. 3%) and streamlines buyer checks, but plot locations and national legality remain mandatory everywhere." }
      ]
    }
  },
  {
    id: 5,
    tag: "Step 5 of 5 · Why Act Now",
    title: "Protect your market—and keep small farmers in the game",
    keyIdea: "Compliance defends existing export revenue rather than earning a bonus price; the biggest risk is smallholders being dropped.",
    body: "Real-world experience shows these rules rarely pay a higher export price—they are the new ticket to stay in the European market (€21.55 billion in African exports in 2025). When gathering proof is slow or expensive, EU buyers often drop thousands of small farmers and switch to large, already-mapped estates. Deadlines arrive on 30 December 2026 for large and medium firms—and for ALL timber products previously under the EU Timber Regulation, regardless of firm size—and 30 June 2027 for micro and small firms on other goods.",
    cite: "Regulation (EU) 2023/1115, Art. 38(2)–(3) as amended by Reg. (EU) 2025/2650; Eurostat Comext DS-045409 (2016–2025).",
    check: {
      prompt: "How should a Ministry of Trade or Economy pitch EUDR readiness to Cabinet and exporters?",
      options: [
        { label: "As a guaranteed way to earn higher prices for African exports in Europe.", correct: false, feedback: "Risky framing. When bonus prices do not appear, producers lose trust in the programme." },
        { label: "As protecting existing EU export revenue and preventing small farmers from being cut out.", correct: true, feedback: "Exactly. The strongest case is defending €21.55B in annual EU exports while keeping smallholders and local firms connected to European buyers." }
      ]
    }
  }
];

export const ACTORS = [
  { id: "all", label: "All actors" },
  { id: "forestry_ag", label: "Forestry & Agriculture" },
  { id: "lands", label: "Lands & Mapping" },
  { id: "customs_trade", label: "Customs & Trade" },
  { id: "finance", label: "Finance & Economy" },
  { id: "coordination", label: "Cabinet / Coordination" },
  { id: "private", label: "Private Sector" },
  { id: "regional", label: "Regional Partners" }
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
    whatBuyerMustProve: "Buyers must prove every plot has been free of deforestation since 31 December 2020 (and free of forest degradation for wood) and submit exact GPS locations: one point for plots of 4 hectares or less (and cattle farms), or a full boundary outline for plots larger than 4 hectares.",
    whyGovRole: "Global satellite maps often disagree with a country's own forest maps—and even with each other. Small farmers cannot afford to map their land or settle map disputes with European buyers on their own.",
    govCanDo: {
      policyLaw: "Publish an official, field-checked 2020 forest map aligned with global data; set clear open map formats (GeoJSON) and protect farmer data privacy.",
      publicSystems: "Run a national forest watch system that links satellite alerts to field checks, and keep verified registries of concessions, permits, and farm plots.",
      institutions: "Set up a simple process across ministries to resolve disagreements when global satellite maps clash with national data.",
      supportFirms: "Fund neighbourhood-by-neighbourhood farm mapping campaigns with clear safeguards for women's land rights."
    },
    privateDoes: [
      "Map supplier farms and keep GPS coordinates up to date.",
      "Screen sourcing plots against the national 2020 map and open screening tools (such as WHISP).",
      "Work through farmer cooperatives to map member plots together."
    ],
    workingTogether: "Joint government–industry mapping drives using one shared national 2020 map, with cooperative agreements that protect farmer privacy while giving buyers verified plot outlines.",
    casesWorked: [
      { title: "Côte d'Ivoire & Ghana 2020 forest–cocoa maps", detail: "Built with field checks across agencies, published openly, and independently validated by the EU Joint Research Centre (JRC).", source: "Thünen Institute / EFI / FAO (2025); EC JRC (2025)" },
      { title: "Rwanda & Ethiopia mass farm mapping", detail: "Mapping whole areas systematically using aerial imagery cost ~US$5–6 per plot and boosted soil conservation investment, especially by women-headed households.", source: "Ali, Deininger & Goldstein (2014, JDE); Deininger et al. (2008, World Dev.)" },
      { title: "Uganda area-by-area land registration", detail: "Switching from one-off individual titles to whole-area mapping slashed rural registration costs from ~US$842 to ~US$25 per plot.", source: "World Bank Uganda CEDP Completion Report" },
      { title: "Peru community forest patrols & Brazil's early alert system", detail: "Paid community patrols guided by satellite alerts cut Year-1 forest loss by 52% across 76 Indigenous communities; Brazil's alerts backed by credit blocks cut deforestation sharply in the 2000s.", source: "Slough, Kopas & Urpelainen (2021, PNAS); Assunção et al. (2015)" }
    ],
    casesStruggled: [
      { title: "Brazil's self-declared rural registry (CAR)", mechanism: "Because farmers drew their own boundaries and only ~3.3% were validated by late 2024, the registry filled with overlapping claims.", warning: "Sign-ups climbing fast while field verification stays near zero." },
      { title: "Guyana & post-2019 Brazil", mechanism: "Deforestation doubled in Guyana in 2016–2017 as soon as conditional Norway payments paused.", warning: "Relying purely on short-term donor grants to pay for forest monitoring." }
    ],
    costs: [
      { item: "National forest monitoring system (annual running cost)", range: "€1.0M – €3.5M / year", source: "World Bank Ghana FIP ICR (2024) & FAO MRV Benchmarks" },
      { item: "Systematic rural plot mapping", range: "US$5 – US$25 / plot", source: "Ali et al. (2014); Deininger et al. (2008); World Bank Uganda CEDP ICR" }
    ],
    quickCheck: {
      prompt: "Cabinet Decision Check: Your Ministry of Agriculture proposes launching a free web portal where farmers self-draw their own plot boundaries—with no field verification budget—to hit 1 million registrations in 6 months. Should you approve it?",
      options: [
        { label: "Approve — hitting 1 million self-declared plots quickly satisfies EU buyers.", correct: false, feedback: "Consequence: Brazil's CAR reached 7.65M self-declared plots, but with only ~3.3% validated, overlapping claims over protected lands left 18–22% of EU-bound soy potentially exposed to illegal clearing (Rajão et al., 2020, Science). EU buyers reject unverified self-declarations." },
        { label: "Require automated overlap blocks and a funded validation plan before launch.", correct: true, feedback: "Correct. Registration without validation creates a false sense of security. Pair whole-area aerial mapping (US$5–25/plot) with overlap checks and field validation." }
      ]
    },
    questionsMinistry: [
      "Do we have an official, field-checked 2020 forest map—and a clear way to resolve disagreements with EU satellite maps?",
      "Are our farm and concession maps actually checked for overlaps, rather than just self-declared?"
    ],
    questionsIndustry: [
      "What share of our EU-bound exports already has GPS outlines (>4 ha) or points (≤4 ha)?",
      "Can cooperatives map their members' plots without creating duplicate records?"
    ],
    whatWeDoNotKnow: "The full multi-year cost of mapping and keeping plot outlines updated for smallholders in mixed agroforestry landscapes.",
    nextBridge: "Once buyers know where a product was grown, their next question is: who produced it—and was it legal?"
  },
  {
    id: "T2",
    num: 2,
    name: "The producer",
    color: "#B96B20",
    buyerQuestion: "Who produced it, and was it legal at home?",
    regCodes: "EUDR Art. 2(40) — eight legal areas (Internal codes: 3, B, K)",
    whatBuyerMustProve: "Buyers must show that production followed the producing country's own laws across eight areas: land-use rights, environmental protection, forest rules, third-party rights, labour rights, human rights, free prior and informed consent (FPIC), and tax, anti-corruption, trade, and customs rules.",
    whyGovRole: "Only the state writes, issues, and verifies legal permits, land rights, and tax receipts. Without clear checklists and affordable registration, small producers get pushed out of export chains into informal local markets.",
    govCanDo: {
      policyLaw: "Match national laws to all eight EU legality areas, close loopholes in small or salvage logging permits, include tree rights inside regular land records, and upload official texts to the EU/ITC EUDR Legislation Repository.",
      publicSystems: "Move harvesting permits, tax receipts, and labour clearances online so buyers can verify them quickly.",
      institutions: "Offer a fast, low-cost registration path for smallholders and artisanal operators.",
      supportFirms: "Require verified legal timber and farm goods in government purchasing so formalised small firms have steady local demand."
    },
    privateDoes: [
      "Keep a complete legality file for every shipment.",
      "Document fair labour practices and community consent (FPIC).",
      "Support producer cooperatives to hold and update members' legal records."
    ],
    workingTogether: "Industry groups help design practical legality checklists while ministries publish the official legal references in the EU/ITC Legislation Repository.",
    casesWorked: [
      { title: "Indonesia's national timber legality system (SVLK)", detail: "Made legality checks mandatory across timber exports (98.7%–99% of concessions by 2019) with formal civil-society oversight (JPIK), unlocking the world's first EU FLEGT licences.", source: "Prasada, Nugroho & Lakner (2022, Forest Policy & Econ.); FAO (2021)" },
      { title: "Mexico & Guatemala community forestry", detail: "Secure collective tenure plus CONAFOR technical support enabled ~992 Mexican community forest enterprises (29 of 30 surveyed profitable in forest management).", source: "USDA Forest Service & CONAFOR (2015); World Bank PROCYMAF ICR (2004)" },
      { title: "FAO–EU legal drafting grants", detail: "Targeted grants helped complete implementing rules for Côte d'Ivoire's 2019 Forest Code and Peru's legal public-purchasing rules.", source: "FAO–EU FLEGT Phase III Evaluation (2021)" }
    ],
    casesStruggled: [
      { title: "Small-permit loopholes (Liberia & Cameroon)", mechanism: "63 Private Use Permits covered 23% of Liberia's land area in two years because implementing rules were missing and checklists did not verify deed authenticity.", warning: "A sudden jump in timber moving under small or salvage permits." },
      { title: "Ghana's separate tree registration", mechanism: "Asking farmers to register trees in a separate paper system saw low uptake; linking tree rights to land registration works much better.", warning: "Extra standalone paper forms that farmers avoid." },
      { title: "Pushing small firms into informal markets", mechanism: "Pure user-pays audit fees in Indonesia excluded many micro wood firms, while tightening export rules without legal domestic demand pushes small operators informal.", warning: "Formal export volumes falling while informal local timber trade keeps booming." }
    ],
    costs: [
      { item: "Matching national laws to the 8 EU legality areas", range: "US$100K – US$250K (technical assistance)", source: "FAO–EU FLEGT Phase III Evaluation (2021)" },
      { item: "Digital farmer registration & ID", range: "US$22 / farmer (down from US$225–300 on paper)", source: "World Bank AgriBook / CGAP (2014–2018)" },
      { item: "Village-level legal & compliance outreach", range: "~€300 (~US$325) / village", source: "Lund University peer-reviewed study (2023)" }
    ],
    quickCheck: {
      prompt: "Cabinet Decision Check: Your Forestry Ministry tightens audits on large industrial concessions, but leaves small 'salvage' and private land-clearing permits lightly checked so rural voters are not inconvenienced. What is the biggest risk?",
      options: [
        { label: "Low risk — EU buyers only audit large industrial timber concessions.", correct: false, feedback: "Consequence: In Liberia, 63 unregulated Private Use Permits rapidly covered 23% of the entire country (~30% of forests) until a presidential moratorium halted them (SIIB, 2012). Unregulated small permits become a laundering channel that taints the entire national timber sector." },
        { label: "High risk — logging volume shifts into unregulated small permits, undermining national export credibility.", correct: true, feedback: "Correct. Close small-permit loopholes at the same time—and protect honest small sawmills by creating a simple formalisation route plus legal public procurement." }
      ]
    },
    questionsMinistry: [
      "Have we uploaded our laws across all eight legal areas to the EU/ITC Legislation Repository?",
      "Are small or salvage permits creating a loophole that undermines export credibility?"
    ],
    questionsIndustry: [
      "Can our suppliers show verifiable land, labour, and tax records for every batch?",
      "Are producer groups legally registered and able to keep basic compliance records?"
    ],
    whatWeDoNotKnow: "How EU authorities will assess customary land rights in practice where formal written land titles do not exist.",
    nextBridge: "Even legal, mapped crops fail EU rules if verified batches get mixed with unverified supply along the way."
  },
  {
    id: "T3",
    num: 3,
    name: "The supply chain",
    color: "#6B3E26",
    buyerQuestion: "Where did it travel, and was it kept separate?",
    regCodes: "EUDR Arts. 9, 10(2)(j) (Internal codes: 4, D, I)",
    whatBuyerMustProve: "Buyers must trace every exported batch back to its plots of origin and prove verified material stayed physically separate from unverified supply. Mixing compliant and unknown batches—even on paper ('mass balance')—is not allowed.",
    whyGovRole: "Small firms cannot each build their own national tracking system or finance shared drying and milling hubs alone. Governments set common tracking rules and cross-check databases to stop fake paperwork.",
    govCanDo: {
      policyLaw: "Set clear tracking data rules for all operators, govern shared processing zones transparently, and verify the origin of raw goods arriving from neighbouring countries.",
      publicSystems: "Run a national tracking backbone linked to customs that automatically cross-checks harvest records, road transport permits, mill intake, and satellite data.",
      institutions: "Set aside domestic forestry or export fees to pay for staff, field internet, and upkeep after donor projects end.",
      supportFirms: "Co-fund shared drying or milling hubs only when legal raw-material supply and sound public finances are guaranteed."
    },
    privateDoes: [
      "Tag and record batches at every handover and keep EU-bound lots physically separate in yards and mills.",
      "Connect company software directly to the national tracking platform.",
      "Co-invest in shared processing hubs and commit verified raw supply."
    ],
    workingTogether: "Public–private co-investment in shared processing hubs (cooperative equity plus public funding) paired with automatic cross-checks between mill logs and state transport permits.",
    casesWorked: [
      { title: "Uruguay's national cattle tracking (SNIG)", detail: "Layered onto the 1973 DICOSE property registry with World Bank support (~US$6M component) and now tracks 10.4M cattle across 50,000 farms using domestic funds.", source: "World Bank ICR1535 (2011); IDB-WP-501 (2014)" },
      { title: "Ghana's wood tracking system (GWTS)", detail: "Embedded inside the Forestry Commission (26.8% of FC income from internal forestry fees) and reached Africa's first FLEGT licences in 2025.", source: "World Bank Ghana Country Forest Note (2023); European Parliament (2026)" },
      { title: "Korea's co-financed regional wood complexes", detail: "Co-financed ~50% national, 20% local, and 30%+ cooperative equity (~KRW 5.0B / US$3.76M over 3 yrs) so member cooperatives run daily operations.", source: "Korea Forest Service Evaluations (2024–2025)" }
    ],
    casesStruggled: [
      { title: "Brazil's fake digital timber credits", mechanism: "When digital tracking did not cross-check real harvest data, fraud simply moved online—mills sold fake digital credits without cutting real legal trees.", warning: "Mills reporting more finished output than verified harvests can explain." },
      { title: "Cameroon SIGIF 2 & Gabon's Nkok zone", mechanism: "Offline checkpoints hurt buyer trust in Cameroon; Gabon's Nkok zone boosted exports, but 10-year tax breaks outweighed sector taxes and TraCer was suspended in 2023.", warning: "Offline field posts, oversized tax breaks, or suspended verification controls." },
      { title: "Empty subsidised mills (Japan & Korea)", mechanism: "Some subsidised plants missed output targets because they could not secure steady raw timber.", warning: "Building factories before locking in legal raw-material supply." }
    ],
    costs: [
      { item: "National tracking backbone", range: "~US$6M initial build (Uruguay) + dedicated domestic running budget", source: "World Bank ICR1535 (2011); World Bank P181430 (2024)" },
      { item: "Shared national platform vs. separate firm systems", range: "Up to 3× cheaper per company on a shared national platform", source: "IDH Sector Analysis (2025–2026)" },
      { item: "Shared regional wood-processing hub", range: "~US$3.76M total (~70% public share) over 3 years (Korea model)", source: "Korea Forest Service (2024–2025)" }
    ],
    quickCheck: {
      prompt: "Cabinet Decision Check: A donor offers a US$5M grant to build a brand-new digital timber tracking platform, but your Finance Ministry allocates zero domestic budget for staff, field internet, or maintenance after Year 3. What happens next?",
      options: [
        { label: "Proceed anyway — once software is built, running costs are negligible.", correct: false, feedback: "Consequence: Field checkpoints go offline (as seen in Cameroon's SIGIF 2 and post-grant regional platforms), eroding European buyer trust and wasting the upfront US$5M build." },
        { label: "Ring-fence a domestic forestry fee or export levy from Year 1 to fund staff and upkeep permanently.", correct: true, feedback: "Correct. Uruguay (SNIG) and Ghana (Forestry Commission fees) sustained tracking because domestic running costs were built into the budget from the start." }
      ]
    },
    questionsMinistry: [
      "Do our harvest, transport, mill, and export databases automatically cross-check each other?",
      "Is there a permanent domestic funding source (like retained fees) to keep the system running?"
    ],
    questionsIndustry: [
      "Can our mills and warehouses keep EU-bound lots physically separate from local-market lots?",
      "Are we plugging into existing sector platforms instead of maintaining isolated spreadsheets?"
    ],
    whatWeDoNotKnow: "Whether Korea's newer co-financed regional wood complexes will remain profitable over the long run.",
    nextBridge: "Even a clean, segregated supply chain stalls if the proof cannot reach EU buyers and customs smoothly."
  },
  {
    id: "T4",
    num: 4,
    name: "The border",
    color: "#1D5B79",
    buyerQuestion: "Can the proof reach the buyer and EU customs?",
    regCodes: "EUDR Arts. 4, 9, 33 & EU CSW-CERTEX (Internal codes: 6, H, J)",
    whatBuyerMustProve: "EU importers upload farm GPS data and file an electronic Due Diligence Statement in the EU portal, then enter that reference number on EU customs forms. Goods transiting through a neighbour need unbroken origin records.",
    whyGovRole: "Customs single windows, digital plant-health and CITES permits, and cross-border transit agreements are core government infrastructure. Plugging into existing global hubs is far cheaper than building custom one-to-one links.",
    govCanDo: {
      policyLaw: "Adopt global data formats (GeoJSON, ePhyto, eCITES) so one exporter file satisfies EU, CITES, and UK/US rules at once.",
      publicSystems: "Connect forestry and agriculture permit systems to the national customs single window and global digital hubs.",
      institutions: "Agree on practical origin-verification corridors with one neighbouring transit country first instead of waiting for region-wide treaties.",
      supportFirms: "Strengthen CITES permit offices and pre-shipment export helpdesks."
    },
    privateDoes: [
      "Send complete, checked GPS and legality packages to EU buyers before ships sail.",
      "Run test uploads with EU buyers before peak export season.",
      "Use sealed manifests and unbroken transit logs for cross-border shipments."
    ],
    workingTogether: "Joint customs–exporter test runs checking that data flows smoothly from company systems through national customs to EU buyer filings.",
    casesWorked: [
      { title: "The Global IPPC ePhyto Hub & GeNS", detail: "One shared UN-hosted switchboard (built for US$1.73M total) connected 127 countries by 2023 and routed 168,169 certificates/month—far cheaper than custom bilateral IT links.", source: "STDF Independent Evaluation STDF/PG/504 (2023)" },
      { title: "Southern African (SACU) customs links", detail: "Connected countries two at a time using a shared Unique Consignment Reference (€1.4M Sida support), enabling live data exchange and AEO mutual recognition.", source: "WTO Trade Policy Review WT/TPR/S/447 (2023); SACU (2025)" },
      { title: "Sri Lanka & Mozambique eCITES@ASYCUDA", detail: "Open-standard eCITES platform (~US$113K setup, US$40K/yr upkeep) cut CITES permit waiting times by 67.5% (from 5 days to 39 hours).", source: "UNCTAD ASYCUDA (2022–2024); CITES/UNCTAD (2020)" }
    ],
    casesStruggled: [
      { title: "Viet Nam VNTLAS imported-timber delays", mechanism: "Policing imported raw timber entering domestic factories kept Viet Nam at only ~40% of VPA–VNTLAS gaps closed after five years.", warning: "Large volumes of transited or re-exported timber without origin agreements." },
      { title: "Digital links without complete records (SACU)", mechanism: "Electronic customs connections did not speed up clearance where underlying trader documents or forestry permits were still offline.", warning: "Expecting software links to fix missing upstream paperwork." }
    ],
    costs: [
      { item: "Connecting to global hubs (ePhyto GeNS / eCITES@ASYCUDA)", range: "US$113K setup + US$40K/yr (eCITES) — far cheaper than custom bilateral links", source: "CITES/UNCTAD (2020); STDF/PG/504 (2023)" },
      { item: "One-off EU buyer compliance IT setup", range: "€5,000 (small firm) – €90,000 (large firm)", source: "European Commission SWD(2021) 326" }
    ],
    quickCheck: {
      prompt: "Cabinet Decision Check: A vendor proposes building a custom US$2.5M bilateral IT bridge just to send electronic plant-health and CITES certificates to two EU ports. What is the smarter public investment?",
      options: [
        { label: "Build the custom US$2.5M bilateral bridge for those two ports.", correct: false, feedback: "Consequence: STDF's 2023 evaluation found countries building custom interfaces often spent more than the entire US$1.73M global ePhyto Hub budget—while locking themselves out of other trading partners." },
        { label: "Connect to the existing global IPPC ePhyto Hub (GeNS) and open-standard eCITES@ASYCUDA.", correct: true, feedback: "Correct. Open global hubs connect directly to EU TRACES and cut eCITES permit wait times by 67.5% at a fraction of the cost (~US$113K setup for eCITES)." }
      ]
    },
    questionsMinistry: [
      "Can our customs single window exchange permit numbers with forestry and agriculture ministries?",
      "Do we have a bilateral origin-check agreement with neighbours whose timber or cocoa passes through our ports?"
    ],
    questionsIndustry: [
      "Have we run a live test file with our European buyers in the EU portal format?",
      "Do our CITES permits and plant-health certificates share the same batch IDs?"
    ],
    whatWeDoNotKnow: "Exact border time savings from SACU's pair-by-pair customs connections have not been formally measured.",
    nextBridge: "Once data flows smoothly to the EU border, the decisive question is whether buyers and EU authorities actually trust it."
  },
  {
    id: "T5",
    num: 5,
    name: "Trust and markets",
    color: "#5E4B7A",
    buyerQuestion: "Will buyers and the EU trust it—and is it worth it?",
    regCodes: "EUDR Arts. 10, 11, 29, 30, 31 (Internal codes: 5, 7, 8, A, F)",
    whatBuyerMustProve: "For Standard- and High-Risk origins, EU buyers must assess risk (Art. 10) and actively reduce it whenever risk is not negligible (Art. 11). Even in Low-Risk origins, buyers must respond to any formal complaint (Art. 31)—and one credible NGO or media alert can freeze an entire supply chain.",
    whyGovRole: "A country's reputation is shared by every exporter: one scandal hurts the whole sector. Only government can publish concession and enforcement records openly, back independent monitors, present verified forest data to the EU on risk ratings, and run a fast complaint-response desk.",
    govCanDo: {
      policyLaw: "Require public disclosure of concessions, permits, and enforcement results; set a formal rapid-response rule for investigating complaints.",
      publicSystems: "Publish open portals (such as the Open Timber Portal) and share verified national forest data for EU risk-tier reviews.",
      institutions: "Give independent forest monitors a formal mandate, track how fast ministries act on their reports, and engage the EU constructively.",
      supportFirms: "Co-fund group certification using recognised schemes (rather than inventing new national labels) and help exporters move into higher-value processed products."
    },
    privateDoes: [
      "Use credible third-party certification (including group schemes for smallholders) to support buyer risk checks—knowing it never replaces GPS data.",
      "Share sourcing maps openly and answer buyer questions quickly.",
      "Co-fund industry-wide promotion and quality upgrading."
    ],
    workingTogether: "Joint transparency agreements uniting government, industry, and civil-society monitors, backed by a rapid-response desk to investigate complaints before they escalate.",
    casesWorked: [
      { title: "Gabon's differential area tax & FSC incentives", detail: "Discounting area tax on certified concessions (300 vs. 1,000 FCFA/ha proposed) helped lift FSC area to ~2.4M ha by Dec 2024 with worker-safety gains.", source: "World Bank Gabon Economic Update (2024); Forest Trends (2024)" },
      { title: "Independent monitoring in Cameroon (SNOIE)", detail: "Certifying civil-society forest monitoring (FODER/SNOIE) to ISO 9001:2015 removed pretexts to dismiss reports and raised ministry follow-up.", source: "Chatham House (2020/2021); WRI (2022)" },
      { title: "Thailand's fisheries 'yellow card' turnaround", detail: "Cabinet-level coordination (CCCIF), vessel tracking, and legal overhaul lifted the EU yellow card in 2019—avoiding an 83% red-card export collapse.", source: "Global Structural Gravity Study (2024); IUU Watch (2018)" }
    ],
    casesStruggled: [
      { title: "Expecting certification to replace law or raise prices", mechanism: "Studies show certification adds little extra forest protection where management plans already exist—and rarely earns a reliable price premium.", warning: "Treating a certificate as a shortcut around GPS mapping or state enforcement." },
      { title: "Guyana's post-payment deforestation rebound", mechanism: "Tree cover loss fell 35% during 2010–2015 under Norway's conditional payments, then doubled in 2016–2017 when payments paused.", warning: "Relying on external payments without lasting domestic enforcement." },
      { title: "Answering formal EU complaints (Art. 31)", mechanism: "No producer government has yet built a proven track record of quickly rebutting a formal EU substantiated concern.", warning: "Waiting for the first complaint to arrive before deciding who investigates it." }
    ],
    subPages: {
      credibility: {
        title: "5A. Credibility, Monitoring & Complaint Response",
        summary: "Publish concession and permit records openly, give independent monitors a formal role, and set up a 14-day investigation protocol for formal EU complaints before the first alert arrives."
      },
      marketStrategy: {
        title: "5B. EU Dialogue & Sector Competitiveness",
        summary: "Engage the European Commission with field-checked forest data on country risk tiers; move timber exports up the value chain from raw logs to compliant sawn wood, veneer, and joinery—focusing on keeping market access rather than chasing bonus prices."
      }
    },
    costs: [
      { item: "FSC forest certification setup", range: "~US$2.01 / hectare (initial assessment)", source: "WWF / SFM Benchmark (2015–2019)" },
      { item: "FSC annual audits & upkeep", range: "US$2.64 – US$4.16 / ha / yr (~US$3.71 / m³)", source: "WWF / The Borneo Initiative" },
      { item: "Smallholder group certification", range: "US$240 – US$290 / farmer (group benchmark)", source: "Senawi et al. / MPOB, Journal of Oil Palm Research (2020–2021)" }
    ],
    quickCheck: {
      prompt: "Cabinet Decision Check: Exporters ask the Ministry to lobby Brussels so that FSC or Rainforest Alliance certificates automatically exempt national shipments from plot GPS mapping. How should you respond?",
      options: [
        { label: "Agree — third-party certification acts as a legal 'green lane' under the EUDR.", correct: false, feedback: "Consequence: Under EC Guidance C(2026) 3896 (ch. 10), third-party certification NEVER replaces plot geolocation, legality records, or the operator's Due Diligence Statement—it only supports risk assessment and mitigation." },
        { label: "Clarify that certification helps prove low risk, but GPS mapping and legal proof remain mandatory.", correct: true, feedback: "Correct. Co-fund group certification to help SMEs pass buyer risk checks, while still building the national 2020 forest map and plot geolocation systems." }
      ]
    },
    questionsMinistry: [
      "Who is in charge of investigating and publicly answering an EU complaint within days?",
      "Are we gathering field-checked forest data to engage the European Commission on our risk rating?"
    ],
    questionsIndustry: [
      "How fast can we trace and isolate a flagged plot if a buyer receives an NGO alert?",
      "Are we using group certification to cut audit costs for small producers?"
    ],
    whatWeDoNotKnow: "How EU Member State authorities will weigh government responses in practice once formal complaints begin.",
    nextBridge: "All five steps above collapse unless ministries work together, running costs are funded, and neighbours align."
  },
  {
    id: "T6",
    num: 6,
    name: "Making it work",
    color: "#2F6F73",
    buyerQuestion: "Who pays, who coordinates, and who partners?",
    regCodes: "EUDR Art. 30 & Team Europe Initiative (Internal codes: C, E, G)",
    whatBuyerMustProve: "Buyers need systems that will still work next year—not one-off donor pilots. That takes coordination across ministries, permanent local funding for running costs, affordable finance for small firms, and practical pilots with neighbours.",
    whyGovRole: "Forestry, agriculture, lands, customs, and finance ministries must pull in the same direction; small firms struggle to get bank loans for compliance upgrades; and big regional treaties stall unless countries start with practical two-country pilots.",
    govCanDo: {
      policyLaw: "Set up a cross-ministry task force (anchored at Cabinet, Prime Minister, or Finance/Trade level) with clear ownership for each agency.",
      publicSystems: "Dedicate local revenue streams (such as retained forestry fees or modest per-tonne export levies) to cover ongoing staff and maintenance costs.",
      institutions: "Start regional cooperation with one neighbouring country and shared global hubs instead of waiting for region-wide agreements.",
      supportFirms: "Offer tiered matching grants and bank credit guarantees so small firms can finance upgrades without becoming grant-dependent."
    },
    privateDoes: [
      "Put in their own capital and bank loans alongside public matching grants.",
      "Co-manage sector levies that fund shared tracking and farmer outreach.",
      "Run industry association helpdesks for small exporters."
    ],
    workingTogether: "Blended public–private funds (matching grants plus partial credit guarantees) and joint government–industry boards managing sector levies.",
    casesWorked: [
      { title: "Malaysia's mandatory MSPO & permanent sector cess", detail: "A statutory MYR 16/tonne palm-oil cess permanently funds MPOB and 1,000–2,000-farmer smallholder clusters, bringing 87.4%–94.4% of planted area into compliance.", source: "World Economic Forum (2026); ISIS Malaysia (2024)" },
      { title: "Chile's FOGAPE partial credit guarantees", detail: "Auctioning guarantees to banks willing to retain 20%–30% risk generated US$0.65 in net new SME credit per guaranteed dollar without default spikes.", source: "Cowan, Drexler & Yañez (2015, J. Banking & Finance); World Bank (2017)" },
      { title: "Tunisia's FAMEX II export matching grants", detail: "50/50 matching grants (up to ~US$71K/firm) boosted SME market diversification and quality certification when firms put in half the capital upfront.", source: "Cadot et al. (2011, World Bank); World Bank IEG (2014)" }
    ],
    casesStruggled: [
      { title: "Amazon regional monitoring rooms (ACTO)", detail: "US$11.85M in Amazon Fund grants built 7 Observation Rooms and 7 Research Rooms, but national staffing lagged and methods diverged once donor funding ended.", warning: "Building donor-funded offices with zero domestic budget to pay staff." },
      { title: "Region-wide paper standards (ASEAN & ECOWAS)", detail: "Countries agreed on standards on paper, but mutual recognition stalled for years due to uneven national capacity.", warning: "Waiting for a 15-country treaty before fixing a two-country border." }
    ],
    costs: [
      { item: "National forest monitoring component (World Bank)", range: "US$1.54M (Ethiopia) – US$2.49M (DRC)", source: "World Bank Project Documents (2015–2025)" },
      { item: "Small-firm matching grants & credit guarantees", range: "50/50 matching grants (up to US$71K) + 65% avg. bank credit guarantee", source: "Cadot et al. (2011); Cowan et al. (2015)" },
      { item: "Permanent domestic running budget", range: "Retained forestry fees (Ghana FC) or MYR 16/tonne cess (Malaysia MPOB)", source: "World Bank Ghana Forest Note (2023); WEF (2026)" }
    ],
    quickCheck: {
      prompt: "Cabinet Decision Check: A regional economic community proposes waiting 4 years to negotiate a 15-country harmonized traceability treaty before fixing border origin checks with your single main transit neighbour. What does the evidence recommend?",
      options: [
        { label: "Wait for the 15-country treaty so every border uses identical software from Day 1.", correct: false, feedback: "Consequence: ASEAN's 2020 timber standard still lacked mutual recognition years later, and ACTO's 8-country monitoring rooms diverged after grants ended (BNDES, 2024). Waiting misses the Dec 2026 EUDR deadline." },
        { label: "Launch a practical bilateral origin-verification pilot with your main transit neighbour first, using open global hubs.", correct: true, feedback: "Correct. SACU succeeded by linking customs two countries at a time (starting with South Africa–Eswatini) before scaling regionally." }
      ]
    },
    questionsMinistry: [
      "Are Finance and Customs sitting at the table alongside Forestry and Agriculture?",
      "If donor funding stopped tomorrow, which parts of our compliance system would still run?"
    ],
    questionsIndustry: [
      "What share of shared helpdesk or tracking costs could a modest sector fee cover?",
      "Do local banks understand how to lend for compliance upgrades?"
    ],
    whatWeDoNotKnow: "The ideal sector fee per tonne that sustains services without squeezing smallholder incomes when crop prices dip.",
    nextBridge: "Now turn these six themes into a practical country action plan—or test your strategy in the Republic of Ndorana."
  }
];

export const EIGHT_LESSONS = [
  { id: 1, title: "Compliance protects your market—it rarely pays a higher price", worked: "Thailand lifted its EU fisheries warning through enforcement reforms and kept its market access.", struggled: "Trade studies show heavy losses from EU bans, while Indonesia's timber legality system earned no reliable price premium.", themes: ["T5"] },
  { id: 2, title: "Satellite alerts only work when action follows—and fade when funding stops", worked: "Brazil's 2000s alerts backed by inspections and credit blocks; Peru's community patrols.", struggled: "Deforestation rebounded in Brazil after 2019 and in Guyana once external payments ended.", themes: ["T1", "T5", "T6"] },
  { id: 3, title: "Check the facts—never rely on self-declarations alone", worked: "Peru's independent forestry audits exposed violations and earned buyer trust.", struggled: "Brazil's self-declared rural registry filled with overlapping claims when field checks stayed minimal.", themes: ["T1", "T2", "T3"] },
  { id: 4, title: "Budget for people and running costs, not just software", worked: "Uruguay's 20-year cattle tracking and Ghana's wood tracking funded through retained fees.", struggled: "Amazon regional monitoring rooms lost staff and drifted apart once donor grants expired.", themes: ["T3", "T4", "T6"] },
  { id: 5, title: "Plug into existing hubs; start regional work two countries at a time", worked: "Joining the Global ePhyto Hub; Southern African customs linking one pair of countries at a time.", struggled: "ASEAN's regional timber standard still lacked mutual recognition years after adoption.", themes: ["T4", "T6"] },
  { id: 6, title: "Organising small farmers helps, but never guarantees they stay in export chains", worked: "Community forestry in Mexico and Guatemala; group certification cutting per-farm audit costs.", struggled: "Many unorganised smallholders were still dropped when compliance costs rose.", themes: ["T2", "T6"] },
  { id: 7, title: "Real forest management matters more than a label", worked: "Approved management plans in the Congo Basin sharply reduced deforestation.", struggled: "Certification added little extra forest protection where solid management plans already existed.", themes: ["T5"] },
  { id: 8, title: "Shared processing hubs need guaranteed supply, steady demand, and clean finances", worked: "Japan's hub-and-spoke sawmills; Korea's co-financed regional wood hubs.", struggled: "Subsidised mills sat underused without steady logs; Gabon's Nkok zone faced heavy tax costs and a suspended control system.", themes: ["T3", "T6"] }
];

export const MARKET_FAILURES = [
  { id: "MF1", name: "Missing public foundations", desc: "No single company profits from building an official 2020 forest map or national legal checklist—so without government, nobody builds them.", themes: ["T1", "T2", "T5"] },
  { id: "MF2", name: "Everyone waiting on everyone else", desc: "Ministries, companies, and neighbouring countries stall because each waits for the others to invest first.", themes: ["T3", "T4", "T6"] },
  { id: "MF3", name: "Buyers cannot verify claims", desc: "When European buyers cannot check whether a supplier's paperwork is real, they play it safe and drop the supplier.", themes: ["T3", "T5"] },
  { id: "MF4", name: "No affordable credit for small firms", desc: "Small businesses and cooperatives cannot get bank loans to pay for GPS mapping, storage separation, or mill upgrades.", themes: ["T6"] },
  { id: "MF5", name: "Too costly for small farms alone", desc: "Compliance costs per tonne are manageable for large estates but crushing for smallholders and micro-mills.", themes: ["T2", "T3"] },
  { id: "MF6", name: "One scandal hurts everyone", desc: "A single bad actor or unanswered complaint damages the reputation of every exporter in the country.", themes: ["T5"] },
  { id: "MF7", name: "Gaps in public rules", desc: "Unclear laws, small-permit loopholes, weak enforcement, and underfunded agencies undermine honest exporters.", themes: ["T2", "T6"] }
];

export const INTERVENTIONS = [
  {
    id: "INT_T1_BASE", name: "Publish a field-checked 2020 forest map", theme: "T1", topic: "Official forest baseline & mapping",
    marketFailure: "MF1", responseType: "Build a missing public good", stage: "Build", actors: ["forestry_ag", "lands", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Align the national forest definition with global satellite data and publish an open, field-checked 2020 baseline.",
    privateRole: "Screen sourcing plots against the national map and flag any discrepancies.",
    jointArrangement: "Technical working group uniting the Forestry Ministry, EU/global mappers, and industry.",
    dependsOn: [], costRange: "€1.0M – €3.5M / yr (system & field checks)", relatedCases: "Côte d'Ivoire 2020 land-cover map",
    warningSigns: "Publishing a map without field checks or a way to resolve map disputes."
  },
  {
    id: "INT_T1_REG", name: "Run area-by-area smallholder farm mapping", theme: "T1", topic: "Plot GPS & land-rights mapping",
    marketFailure: "MF5", responseType: "Upgrade and connect a public system", stage: "Build", actors: ["lands", "forestry_ag", "private"], commodities: ["Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Map entire farming areas systematically (outlines >4 ha, GPS points ≤4 ha) with safeguards for women's land rights.",
    privateRole: "Cooperatives rally farmers and verify edges; exporters co-fund field mapping teams.",
    jointArrangement: "Public registry holds official farm IDs while approved buyers access compliance-only map files.",
    dependsOn: ["INT_T1_BASE"], costRange: "US$5 – US$25 / plot (Rwanda, Ethiopia, Uganda benchmarks)", relatedCases: "Rwanda, Ethiopia, Uganda systematic registration",
    warningSigns: "Accepting unchecked self-declarations (Brazil CAR lesson)."
  },
  {
    id: "INT_T2_LAW", name: "Publish clear 8-area legal checklists to the EU/ITC Repository", theme: "T2", topic: "Legal clarity & online repository",
    marketFailure: "MF1", responseType: "Adopt an existing tool", stage: "Build", actors: ["forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Publish plain checklists covering all eight EU legal areas and upload official national laws to the EU/ITC Repository.",
    privateRole: "Use the checklists when signing up suppliers and keep complete shipment files.",
    jointArrangement: "Ministry–industry legal clinic checking that checklists match what EU buyers ask for.",
    dependsOn: [], costRange: "Low cost (technical assistance)", relatedCases: "FAO-EU FLEGT legal-text grants",
    warningSigns: "Leaving small-permit loopholes open while tightening rules on large concessions."
  },
  {
    id: "INT_T2_FORM", name: "Simplify small-firm registration & buy legal locally", theme: "T2", topic: "Formalisation & domestic demand",
    marketFailure: "MF7", responseType: "Upgrade and connect a public system", stage: "Upgrade", actors: ["forestry_ag", "finance", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Create a quick, affordable registration path for small operators and require verified legal timber in public construction.",
    privateRole: "Associations bundle member applications and commit to legal-only sourcing.",
    jointArrangement: "Steady government purchasing helps offset compliance costs for formalised small businesses.",
    dependsOn: ["INT_T2_LAW"], costRange: "Moderate administrative & technical support cost", relatedCases: "Peru public procurement; Mexico community forestry",
    warningSigns: "Tightening export rules without rewarding legal supply at home creates an informal local market."
  },
  {
    id: "INT_T3_TRAC", name: "Build a cross-checked national tracking backbone", theme: "T3", topic: "Traceability & physical separation",
    marketFailure: "MF3", responseType: "Upgrade and connect a public system", stage: "Upgrade", actors: ["forestry_ag", "customs_trade", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Cattle"],
    govRole: "Run a national tracking system that automatically cross-checks harvest, transport, mill intake, and customs data.",
    privateRole: "Log physically separated batches digitally and link company software to the national backbone.",
    jointArrangement: "Retained forestry or export fees pay permanently for staff, upkeep, and field internet.",
    dependsOn: ["INT_T1_REG"], costRange: "~US$6M initial build (Uruguay) + dedicated running budget", relatedCases: "Uruguay cattle tracking; Ghana wood tracking",
    warningSigns: "Offline field posts (SIGIF 2) or unchecked digital mill credits (Brazil paper-credit fraud)."
  },
  {
    id: "INT_T3_HUB", name: "Co-finance a shared drying & milling hub", theme: "T3", topic: "Shared processing facilities",
    marketFailure: "MF5", responseType: "Co-invest in a shared solution", stage: "Connect and sustain", actors: ["finance", "forestry_ag", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Co-fund shared drying or milling hubs only when legal supply contracts and clean tax rules are locked in.",
    privateRole: "Cooperatives and small firms contribute equity (~30%), operate the hub, and commit raw supply.",
    jointArrangement: "Joint hub board funded by transparent user fees.",
    dependsOn: ["INT_T3_TRAC"], costRange: "~US$3.7M total (~70% public share) over 3 yrs (Korea benchmark)", relatedCases: "Japan Saiki sawmills; Korea wood complexes",
    warningSigns: "Building subsidised factories before securing legal raw supply or transparent tax rules (Nkok lesson)."
  },
  {
    id: "INT_T4_HUB", name: "Connect customs single window to global ePhyto & eCITES hubs", theme: "T4", topic: "Customs & border data exchange",
    marketFailure: "MF2", responseType: "Adopt an existing tool", stage: "Connect and sustain", actors: ["customs_trade", "forestry_ag"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Plug into global ePhyto and eCITES hubs and link forestry/farm permits directly to the national customs single window.",
    privateRole: "Submit complete pre-arrival files formatted for EU buyer Due Diligence Statements.",
    jointArrangement: "Joint customs–exporter test runs checking end-to-end EU border readiness.",
    dependsOn: ["INT_T3_TRAC"], costRange: "Low–moderate (far cheaper than custom bilateral links)", relatedCases: "Global ePhyto Hub; Ethiopia coffee lookup",
    warningSigns: "Expecting electronic links to fix missing upstream paperwork."
  },
  {
    id: "INT_T4_BILAT", name: "Agree on a two-country transit & origin corridor", theme: "T4", topic: "Cross-border tracking",
    marketFailure: "MF2", responseType: "Connect and sustain", stage: "Connect and sustain", actors: ["customs_trade", "regional"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Sign a practical origin-check and data-sharing agreement with one neighbouring transit country first.",
    privateRole: "Transporters and ports use sealed, unbroken origin manifests.",
    jointArrangement: "Pair-by-pair customs trust pilot.",
    dependsOn: ["INT_T4_HUB"], costRange: "Moderate bilateral coordination cost", relatedCases: "SACU pair-by-pair customs connectivity",
    warningSigns: "Waiting for a region-wide treaty before fixing a two-country border bottleneck."
  },
  {
    id: "INT_T5_MON", name: "Publish open permits, back independent monitors & set a complaint desk", theme: "T5", topic: "Trust & rapid complaint response",
    marketFailure: "MF6", responseType: "Build a missing public good", stage: "Build", actors: ["forestry_ag", "coordination", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Oil Palm"],
    govRole: "Publish concession and permit records online, give independent monitors a formal role, and run a 14-day desk to investigate formal EU complaints.",
    privateRole: "Share sourcing maps openly and cooperate with independent checks.",
    jointArrangement: "Joint transparency compact uniting ministry, industry, and civil society.",
    dependsOn: [], costRange: "Low–moderate annual running cost", relatedCases: "Cameroon independent monitoring; Thailand fisheries turnaround",
    warningSigns: "Waiting until the first EU complaint arrives to decide who investigates it."
  },
  {
    id: "INT_T5_CERT", name: "Co-fund group certification & share forest data with the EU", theme: "T5", topic: "Certification & EU risk dialogue",
    marketFailure: "MF3", responseType: "Co-invest in a market tool", stage: "Upgrade", actors: ["private", "forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Co-fund group certification for small firms using existing schemes and present field-checked forest data to the EU for risk-tier reviews.",
    privateRole: "Form group certification pools and maintain approved forest management plans.",
    jointArrangement: "Shared certification grant window linked to buyer off-take commitments.",
    dependsOn: ["INT_T1_BASE"], costRange: "Tiered matching grant", relatedCases: "Gabon 2.4M ha FSC; Congo Basin management plans",
    warningSigns: "Treating certification as a substitute for GPS mapping or promising higher export prices."
  },
  {
    id: "INT_T6_FIN", name: "Launch tiered matching grants, credit guarantees & a sector upkeep fee", theme: "T6", topic: "Affordable finance & lasting budgets",
    marketFailure: "MF4", responseType: "Unlock private lending", stage: "Connect and sustain", actors: ["finance", "private", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Provide tiered matching grants and partial bank credit guarantees for small firms; dedicate a modest sector fee to pay permanent running costs.",
    privateRole: "Firms contribute own capital plus bank loans; industry associations help govern shared service desks.",
    jointArrangement: "Public–private sector fund with independent financial oversight.",
    dependsOn: [], costRange: "Scaled by country (Ghana / Chile FOGAPE / Tunisia FAMEX models)", relatedCases: "Ghana Tree Crop Diversification; Malaysia levy",
    warningSigns: "Funding one-off software with no budget for staff and maintenance (ACTO lesson)."
  }
];

export const REG_CROSSWALK = [
  { code: "1", topic: "Deforestation-free (and degradation-free for wood)", theme: "T1", articles: "Arts. 2(3–7), 2(13), 3(a)" },
  { code: "2", topic: "Plot GPS coordinates", theme: "T1", articles: "Arts. 2(28), 9(1)(d)" },
  { code: "3", topic: "National legality (eight legal areas)", theme: "T2", articles: "Arts. 2(40), 3(b)" },
  { code: "4", topic: "Traceability and physical separation", theme: "T3", articles: "Arts. 9, 10(2)(j)" },
  { code: "5", topic: "Risk assessment and risk reduction", theme: "T5", articles: "Arts. 10, 11, 13" },
  { code: "6", topic: "Electronic filing (Due Diligence Statement)", theme: "T4", articles: "Arts. 4, 9, 33" },
  { code: "7", topic: "Country risk ratings", theme: "T5", articles: "Art. 29, Impl. Reg. 2025/1093" },
  { code: "8", topic: "Formal complaints (substantiated concerns)", theme: "T5", articles: "Art. 31" },
  { code: "A", topic: "Third-party certification (enabler)", theme: "T5", articles: "Guidance C/2026/3896 ch. 10" },
  { code: "B", topic: "Smallholder & community inclusion (enabler)", theme: "T2", articles: "Art. 30" },
  { code: "C", topic: "Finance for upgrading (enabler)", theme: "T6", articles: "Art. 30 / Team Europe" },
  { code: "D", topic: "Shared compliance & processing hubs (enabler)", theme: "T3", articles: "Art. 30" },
  { code: "E", topic: "Cross-ministry coordination (enabler)", theme: "T6", articles: "Art. 30" },
  { code: "F", topic: "Market & competitiveness strategy (enabler)", theme: "T5", articles: "Arts. 29, 30" },
  { code: "G", topic: "Regional cooperation (enabler)", theme: "T6", articles: "Art. 30" },
  { code: "H", topic: "Cross-border tracking (enabler)", theme: "T4", articles: "Arts. 9, 29" },
  { code: "I", topic: "Regional processing integration (enabler)", theme: "T3", articles: "Art. 30" },
  { code: "J", topic: "Other trade rules (CITES, FLEGT, Lacey, UK)", theme: "T4", articles: "Art. 3(b), Recitals" },
  { code: "K", topic: "Formalisation & fair local competition (enabler)", theme: "T2", articles: "Art. 2(40)" }
];

export const NDORANA_CONFIG = {
  intro: {
    country: "Republic of Ndorana",
    neighbour: "Haute-Kessa (landlocked)",
    context: "Put yourself in the Cabinet room of Ndorana—a fictional Central African coastal country where half of all processed wood goes to Europe, and landlocked neighbour Haute-Kessa ships logs through Ndorana's port. You have 3 annual budget rounds (100 units per round; unspent funds do not roll over). Choose carefully: reforms depend on each other, cross-border deals take a year to pay off, and industry must co-invest.",
    weaknesses: [
      "No official 2020 forest map; outdated concession boundaries",
      "Loopholes in small logging permits",
      "Donor-funded tracking system that frequently goes offline",
      "Small firms cannot afford forest certification",
      "About half of domestic timber is traded informally",
      "Logs arriving from Haute-Kessa cannot be verified",
      "No team in place to answer NGO or buyer complaints"
    ]
  },
  cards: [
    { id: "N_MAP", theme: "T1", title: "Publish 2020 Forest Map & Check Boundaries", cost: 25, gov: "Field-check concession outlines and publish the 2020 forest map.", priv: "Mills submit supplier plot outlines.", note: "Unlocks full value of Tracking and EU Risk Dialogue." },
    { id: "N_PERMIT", theme: "T2", title: "Close Small-Permit Loopholes", cost: 15, gov: "Audit and tighten small logging permits.", priv: "Exporters stop buying unverified salvage logs.", note: "Watch out: squeezes small mills unless paired with Legal Public Purchasing." },
    { id: "N_PROC", theme: "T2", title: "Require Legal Wood in Public Projects", cost: 15, gov: "Mandate verified legal wood in state construction.", priv: "Small sawmills formalise to win government contracts.", note: "Protects small firms when permit rules tighten." },
    { id: "N_TRAC", theme: "T3", title: "Upgrade & Cross-Check Tracking System", cost: 30, gov: "Link harvest, transport, mill intake, and customs databases.", priv: "Mills log separated batches digitally.", note: "Works best with the 2020 Map; fades in Year 3 without Domestic Running Funds!" },
    { id: "N_OPEX", theme: "T6", title: "Dedicate Forestry Fees to Running Costs", cost: 15, gov: "Set aside 10% of forestry fees for staff and field internet.", priv: "Industry pays a small digital clearance fee.", note: "Keeps tracking alive when donor funding ends in Year 3." },
    { id: "N_HUB", theme: "T3", title: "Co-Fund Shared Drying & Finishing Hub", cost: 30, gov: "Put in 50% public capital for a shared small-firm hub.", priv: "Small firms invest 30% equity and commit log supply.", note: "Needs Tracking (and ideally the Neighbour Deal) to stay supplied." },
    { id: "N_BORDER", theme: "T4", title: "Link Customs Single Window & eCITES", cost: 20, gov: "Connect forestry permits directly to port customs.", priv: "Exporters send pre-arrival compliance files.", note: "Speeds up EU border hand-offs once batches are tracked." },
    { id: "N_NEIGH", theme: "T4", title: "Sign Transit Pact with Haute-Kessa", cost: 20, gov: "Verify the origin of Haute-Kessa logs at the border.", priv: "Transporters use sealed origin manifests.", note: "1-year lag: pays off starting the round AFTER you sign!" },
    { id: "N_COMP", theme: "T5", title: "Back Independent Monitors & Complaint Desk", cost: 15, gov: "Empower monitors and launch a 14-day complaint-response desk.", priv: "Exporters share sourcing maps and cooperate.", note: "Protects your reputation during the Year 2 NGO complaint." },
    { id: "N_CERT", theme: "T5", title: "Group Certification Matching Grants", cost: 20, gov: "Cover 50% of group FSC/PEFC audit costs.", priv: "Small firms pool together and pay the other 50%.", note: "Builds buyer trust and keeps small firms in EU markets." },
    { id: "N_EU", theme: "T6", title: "Share Verified Forest Data with the EU", cost: 15, gov: "Present field-checked forest data to the European Commission.", priv: "Industry groups co-present the compliance roadmap.", note: "Only carries weight if your 2020 Forest Map is already published." }
  ],
  events: {
    1: { title: "Year 1 Shock: EU Buyers Demand Farm & Forest Outlines", desc: "Major European importers warn they will pause orders from mills that cannot provide GPS outlines (>4 ha) and 2020 forest checks." },
    2: { title: "Year 2 Shock: NGO Files a Formal EU Complaint", desc: "An international NGO submits a formal complaint alleging illegal timber from Ndorana's small logging permits entered EU-bound shipments." },
    3: { title: "Year 3 Shock: Donor Tracking Grant Expires", desc: "The 3-year donor grant paying for Ndorana's digital tracking servers and field checkpoints ends today." }
  }
};

export const INTERVENTION_FINANCING = {
  INT_T1_BASE: {
    track: "immediate_12m",
    wbComponent: "Component 1: Forest Baseline & Spatial Infrastructure",
    instrument: "Grant / Technical Assistance (Team Europe, FAO, GEF) or WB IPF Component 1",
    budgetBand: "US$1.0M – US$3.5M (baseline + monitoring setup)",
    opexRule: "Pay for ongoing satellite monitoring and staff from the domestic forestry budget."
  },
  INT_T1_REG: {
    track: "wb_investment",
    wbComponent: "Component 1: Forest Baseline & Spatial Infrastructure",
    instrument: "World Bank Loan (IPF / PforR) + Cooperative Co-Financing",
    budgetBand: "US$5 – US$25 / plot (whole-area mapping)",
    opexRule: "Map whole areas systematically—up to 30× cheaper than one-off individual titling."
  },
  INT_T2_LAW: {
    track: "immediate_12m",
    wbComponent: "Immediate Domestic / Technical Assistance Quick Win (0–12m)",
    instrument: "Ministry Legal Staff + Technical Assistance Grant (FAO / ITC)",
    budgetBand: "US$0.1M – US$0.25M (legal checklists & online upload)",
    opexRule: "No loan required; gives immediate clarity to European buyers."
  },
  INT_T2_FORM: {
    track: "wb_investment",
    wbComponent: "Component 4: Legal Governance & Domestic Demand",
    instrument: "Domestic Public-Purchasing Rule + World Bank Results-Based Component",
    budgetBand: "US$0.5M – US$2.0M (digital registry + outreach)",
    opexRule: "Pair tighter small-permit checks with legal public purchasing so small firms do not go informal."
  },
  INT_T3_TRAC: {
    track: "wb_investment",
    wbComponent: "Component 2: Connected Tracking & Border Systems",
    instrument: "World Bank Loan (IPF) for Upfront Build + Retained Forestry Fees for Running Costs",
    budgetBand: "US$4.0M – US$8.0M upfront build (Uruguay ~US$6M benchmark)",
    opexRule: "Never borrow for permanent running costs—set aside forestry or per-m³ fees from Year 1."
  },
  INT_T3_HUB: {
    track: "wb_investment",
    wbComponent: "Component 3: Forestry SME Competitiveness & Shared Hubs",
    instrument: "World Bank Loan / Blended Finance (50% National + 20% Local + 30% Firm Equity)",
    budgetBand: "US$3.0M – US$5.0M per regional hub (Korea ~US$3.7M benchmark)",
    opexRule: "Lock in legal raw-material contracts and transparent tax rules before building."
  },
  INT_T4_HUB: {
    track: "wb_investment",
    wbComponent: "Component 2: Connected Tracking & Border Systems",
    instrument: "World Bank Trade Facilitation Component + Global ePhyto / eCITES Hubs",
    budgetBand: "US$0.2M – US$1.0M (hub connection & customs link)",
    opexRule: "Plug into global hubs before building custom one-to-one country links."
  },
  INT_T4_BILAT: {
    track: "immediate_12m",
    wbComponent: "Component 2: Connected Tracking & Border Systems",
    instrument: "Two-Country Customs Agreement + Regional TA (SACU model)",
    budgetBand: "US$0.2M – US$0.6M (bilateral pilot)",
    opexRule: "Start with one neighbouring transit country and allow 12+ months for full payoff."
  },
  INT_T5_MON: {
    track: "immediate_12m",
    wbComponent: "Immediate Domestic / Technical Assistance Quick Win (0–12m)",
    instrument: "Domestic Mandate + Grant Co-Funding (Open Timber Portal / Independent Monitors)",
    budgetBand: "US$0.2M – US$0.8M / year",
    opexRule: "Set up a 14-day complaint-response desk before the first EU alert arrives."
  },
  INT_T5_CERT: {
    track: "wb_investment",
    wbComponent: "Component 3: Forestry SME Competitiveness & Shared Hubs",
    instrument: "Matching Grants (WB IPF) + Lower Forest Taxes for Certified Concessions (Gabon model)",
    budgetBand: "US$2.0/ha setup; US$2.6–4.2/ha/yr upkeep (FSC)",
    opexRule: "Pitch around keeping EU market access and better management—not higher export prices."
  },
  INT_T6_FIN: {
    track: "wb_investment",
    wbComponent: "Component 3: Forestry SME Competitiveness & Shared Hubs",
    instrument: "World Bank Credit Guarantee + Tiered Matching Grants (Ghana / FOGAPE / FAMEX)",
    budgetBand: "US$5.0M – US$25.0M credit line / guarantee (scaled by country)",
    opexRule: "Require commercial bank co-lending and firm equity to prevent grant dependency."
  }
};

export const UNIT_COSTS_BENCHMARKS = [
  { layer: "Land & Farm Mapping", scope: "Whole-area rural plot mapping (Rwanda / Ethiopia / Uganda)", range: "US$5–6 (Rwanda/Ethiopia) to US$25/plot (Uganda)", drivers: "Whole-area aerial imagery vs. US$842/plot one-off titling", financing: "WB Loan / Land Project", source: "Ali, Deininger & Goldstein (2014, JDE); World Bank Uganda CEDP ICR" },
  { layer: "Smallholder GPS Mapping", scope: "Plot outlines & farmer profiling (Indonesia)", range: "~€12 (~US$13) / farmer (US$5.50–13.50/plot)", drivers: "Cooperative grouping & mobile GPS apps", financing: "Grant / Industry Co-Finance", source: "Lund University (2023) / CSIS–TREEO (2026)" },
  { layer: "Farmer Registration", scope: "Digital farmer ID & onboarding (Zambia / Global)", range: "US$22 / farmer (down from US$225–300 on paper)", drivers: "Mobile registries vs. standalone paper forms", financing: "WB / Donor TA", source: "World Bank AgriBook / CGAP (2014–2018)" },
  { layer: "Forest Monitoring", scope: "National / regional forest watch tools (Ethiopia, DRC)", range: "US$1.54M (Ethiopia) – US$2.49M (DRC)", drivers: "Field checks & alert-to-inspection links; US$100K–200K for plans", financing: "WB BioCF / PAD / FAO", source: "World Bank Project Documents & FAO (2015–2025)" },
  { layer: "National Tracking", scope: "Public chain-of-custody backbone (Uruguay / Ghana)", range: "~US$6M upfront build; up to 3× cheaper than separate firm tools", drivers: "Cross-database checks & field internet; Ghana funds upkeep via internal forestry fees", financing: "WB Loan (Build) + Forestry Fees (Upkeep)", source: "World Bank ICR1535 (2011); World Bank Ghana Forest Note (2023); IDH" },
  { layer: "Digital Border Hubs", scope: "Open-standard eCITES@ASYCUDA & IPPC ePhyto Hub", range: "US$113K setup + US$40K/yr (eCITES); US$1.73M global ePhyto build", drivers: "Open cloud hubs vs. costly bespoke bilateral IT bridges", financing: "STDF / WB Trade Facilitation", source: "CITES/UNCTAD (2020); STDF/PG/504 Independent Evaluation (2023)" },
  { layer: "Shared Wood Processing", scope: "Co-funded regional drying & finishing hub (Korea)", range: "~US$3.76M total (~70% public share, 3 yrs)", drivers: "50% national + 20% local + 30%+ cooperative equity; requires steady legal logs", financing: "Blended Public–Cooperative Co-Finance", source: "Korea Forest Service Evaluations (2024–2025)" },
  { layer: "Forest Certification (FSC)", scope: "Concession setup & annual audit upkeep", range: "US$2.01/ha setup; US$2.64–4.16/ha/yr (~US$3.71/m³)", drivers: "Concession size, existing management plans, group audits", financing: "Tax Incentives / Matching Grants", source: "WWF / SFM / The Borneo Initiative" },
  { layer: "EU Importer IT Setup", scope: "One-off compliance software & setup (per importing firm)", range: "€5,000 (small firm) – €90,000 (large firm)", drivers: "Supply-chain complexity & GPS checking tools", financing: "Private Importer Cost", source: "European Commission SWD(2021) 326" }
];

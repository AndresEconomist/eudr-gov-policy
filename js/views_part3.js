import { getContent, getLang } from "./i18n.js";
import { buildSpacedRetrievalICS, downloadTextFile, esc, fetchJSON, fmtEur } from "./utils.js";

const PLAN_STORAGE_KEY = "eudr_plot_to_port_plan_v1";

// ---------------------------------------------------------------------------
// PART 3: WHAT TO DO (7-Step Ministerial & WB Planner | Ndorana Simulation)
// ---------------------------------------------------------------------------
export async function renderPart3(mount, subRoute = "planner", countryParam = "CIV", commParam = null) {
  const lang = getLang();
  const tab = subRoute === "ndorana" ? "ndorana" : "planner";
  const P3 = lang === "fr" ? {
    kicker: "Étape 3 · Plan d’action",
    h1: "Plan d’action national et simulation de Ndorana",
    sub: "Transformez vos preuves en feuille de route concrète — ou testez vos arbitrages budgétaires sans risque avant d’engager des fonds publics.",
    goalHead: "Votre objectif",
    goalBody: "Produire un plan en 3 volets (gains rapides · composantes de projet potentielles · pacte privé) prêt pour discussion interministérielle.",
    c1Title: "Option 1 · Planificateur en 7 étapes",
    c1Desc: "Partez de votre pays pour générer une note Word (.doc) et Markdown téléchargeable.",
    c2Title: "Option 2 · Simulation de Ndorana",
    c2Desc: "Jeu budgétaire ministériel en 3 exercices avec chocs réalistes (cartes GPS, plainte ONG, fin de don).",
    t1: "1. Planificateur national (7 étapes)", t2: "2. Simulation République de Ndorana"
  } : lang === "es" ? {
    kicker: "Paso 3 · Plan de acción",
    h1: "Plan de acción nacional y simulación de Ndorana",
    sub: "Convierta su evidencia en una hoja de ruta concreta o pruebe sus decisiones presupuestarias sin riesgo antes de comprometer fondos públicos.",
    goalHead: "Su objetivo",
    goalBody: "Generar un plan en 3 vías (logros rápidos · componentes de proyecto potenciales · pacto privado) listo para revisión ministerial.",
    c1Title: "Opción 1 · Planificador en 7 pasos",
    c1Desc: "Parta de su país para exportar un informe Word (.doc) y Markdown descargable.",
    c2Title: "Opción 2 · Simulación de Ndorana",
    c2Desc: "Ejercicio presupuestario de 3 rondas con choques realistas (mapas GPS, denuncia ONG, fin de donación).",
    t1: "1. Planificador nacional (7 pasos)", t2: "2. Simulación República de Ndorana"
  } : {
    kicker: "Step 3 · Action Plan",
    h1: "Action Plan: Build Your Brief or Test Trade-Offs",
    sub: "Turn your country’s evidence into a concrete roadmap—or rehearse budget trade-offs safely before committing public funds.",
    goalHead: "Your goal",
    goalBody: "Produce a 3-track readiness plan (0–12m quick wins · potential project components · private-sector compact) ready for ministerial review.",
    c1Title: "Option 1 · 7-Step Plan Builder",
    c1Desc: "Start from your country’s data to generate a downloadable Word (.doc) & Markdown brief.",
    c2Title: "Option 2 · Ndorana Simulation",
    c2Desc: "3-round Cabinet budget game testing real shocks (GPS demands, NGO complaint, donor exit).",
    t1: "1. 7-Step Plan Builder", t2: "2. Republic of Ndorana Simulation"
  };

  mount.innerHTML = `
    <div class="container page-wrap">
      <div class="page-header">
        <span class="kicker">${esc(P3.kicker)}</span>
        <h1>${esc(P3.h1)}</h1>
        <p>${esc(P3.sub)}</p>
      </div>

      <div class="section-guide-bar single-col">
        <div><strong>${esc(P3.goalHead)}</strong>${esc(P3.goalBody)}</div>
      </div>

      <div class="p3-path-cards">
        <div class="p3-path-card">
          <strong>${esc(P3.c1Title)}</strong>
          <span>${esc(P3.c1Desc)}</span>
        </div>
        <div class="p3-path-card">
          <strong>${esc(P3.c2Title)}</strong>
          <span>${esc(P3.c2Desc)}</span>
        </div>
      </div>

      <div class="sub-tabs" role="tablist">
        <button class="tab-btn ${tab === "planner" ? "active" : ""}" data-p3="planner">${esc(P3.t1)}</button>
        <button class="tab-btn ${tab === "ndorana" ? "active" : ""}" data-p3="ndorana">${esc(P3.t2)}</button>
      </div>

      <div id="part3-body">Loading...</div>
    </div>
  `;

  mount.querySelectorAll("[data-p3]").forEach((b) => {
    b.addEventListener("click", () => {
      const t = b.getAttribute("data-p3");
      window.location.hash = t === "ndorana" ? "#what-to-do/ndorana" : "#what-to-do/planner";
    });
  });

  const body = mount.querySelector("#part3-body");
  if (tab === "planner") {
    await renderPlanner(body, countryParam, commParam);
  } else {
    renderNdorana(body);
  }
}

// ===========================================================================
// 7-STEP TRACEABLE MINISTERIAL & WORLD BANK PLANNING TOOL
// ===========================================================================
async function renderPlanner(body, initialIso, initialComm = null) {
  const lang = getLang();
  const { INTERVENTION_FINANCING, INTERVENTIONS, MARKET_FAILURES, THEMES } = getContent(lang);
  const overview = await fetchJSON("data/africa_overview.json");
  const sortedCountries = [...overview.countries].sort((a, b) => a.name.localeCompare(b.name));

  let state = {
    step: 1,
    iso3: sortedCountries.some((c) => c.iso3 === initialIso) ? initialIso : "CIV",
    commodity: initialComm || "All",
    readinessByTheme: { T1: "Missing", T2: "Partial", T3: "Missing", T4: "Partial", T5: "Missing", T6: "Partial" },
    selectedFailures: ["MF1", "MF3", "MF5"],
    rolesByFailure: { MF1: "gov", MF3: "joint", MF5: "joint" },
    timeframe: "Balanced (0–12m quick wins + 1–4y project components)",
    budgetConstraint: "Balanced: Domestic Fees + External / Project Financing",
    weights: { gap: 3, stakes: 3, publicRole: 3, feasibility: 3, urgency: 3 },
    selectedInterventions: ["INT_T1_BASE", "INT_T2_LAW", "INT_T1_REG", "INT_T3_TRAC", "INT_T5_MON", "INT_T6_FIN"],
    horizons: {}
  };

  try {
    const saved = JSON.parse(localStorage.getItem(PLAN_STORAGE_KEY) || "null");
    if (saved) state = { ...state, ...saved };
  } catch (_) {}

  // Honour explicit URL route params when coming directly from a country/commodity dashboard
  if (initialIso && sortedCountries.some((c) => c.iso3 === initialIso)) state.iso3 = initialIso;
  if (initialComm) state.commodity = initialComm;

  function saveState() {
    try { localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function scoreIntervention(it) {
    const w = state.weights;
    const fin = INTERVENTION_FINANCING[it.id] || {};
    const thStatus = state.readinessByTheme[it.theme] || "Partial";
    const gapBoost = thStatus === "Missing" ? 5 : thStatus === "Partial" ? 4 : thStatus === "Unknown" ? 3 : 1;
    const matchesMF = state.selectedFailures.includes(it.marketFailure) ? 5 : 2;
    const isQuickWin = fin.track === "immediate_12m" ? 5 : 3;
    const isPublic = it.responseType === "Fill a genuine gap" || it.responseType === "Upgrade and connect a public system" ? 5 : 3;
    return Math.round(((matchesMF + gapBoost) / 2) * w.gap + 4 * w.stakes + isPublic * w.publicRole + isQuickWin * w.feasibility + isQuickWin * w.urgency);
  }

  function getComplementarityWarnings() {
    const sel = new Set(state.selectedInterventions);
    const warns = [];
    for (const id of sel) {
      const it = INTERVENTIONS.find((x) => x.id === id);
      if (!it) continue;
      for (const dep of it.dependsOn) {
        if (!sel.has(dep)) {
          const depObj = INTERVENTIONS.find((x) => x.id === dep);
          warns.push(`"${it.name}" depends on "${depObj ? depObj.name : dep}" — consider adding it first.`);
        }
      }
    }
    return warns;
  }

  async function draw() {
    saveState();
    const countryData = await fetchJSON(`data/countries/${state.iso3}.json`);
    const ov = countryData.overview;

    const steps = [
      "1. Profile", "2. Signals", "3. Market Failures", "4. Roles",
      "5. Constraints", "6. Interventions", "7. Sequence & Brief"
    ];

    let stepHtml = "";

    if (state.step === 1) {
      stepHtml = `
        <h2 style="margin:0 0 12px;">Step 1: Select Country &amp; Commodity Focus</h2>
        <p class="prose">Choose the country and primary commodity context for your indicative EUDR readiness plan.</p>
        <div class="control-bar" style="margin-top:16px;">
          <div class="control-group">
            <label for="pl-country">Country:</label>
            <select id="pl-country">
              ${sortedCountries.map((c) => `<option value="${esc(c.iso3)}" ${c.iso3 === state.iso3 ? "selected" : ""}>${esc(c.name)} (${fmtEur(c.eudr_10yr_eur)})</option>`).join("")}
            </select>
          </div>
          <div class="control-group">
            <label for="pl-comm">Commodity Focus:</label>
            <select id="pl-comm">
              ${["All", "Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"].map((c) => `<option value="${c}" ${c === state.commodity ? "selected" : ""}>${c}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">10-Yr EUDR Exposure</div><div class="kpi-val">${fmtEur(ov.eudr_10yr_eur)}</div><div class="kpi-sub">${ov.eudr_10yr_share_pct}% of EU exports</div></div>
          <div class="kpi-card"><div class="kpi-label">2025 Exports at Risk</div><div class="kpi-val">${fmtEur(ov.eudr_2025_eur)}</div><div class="kpi-sub">Primary: ${esc(ov.top_commodity || "—")}</div></div>
          <div class="kpi-card"><div class="kpi-label">EU Risk Tier</div><div class="kpi-val" style="font-size:1.25rem; text-transform:capitalize;">${esc(ov.eu_risk_tier)}</div><div class="kpi-sub">Impl. Reg. (EU) 2025/1093</div></div>
          <div class="kpi-card"><div class="kpi-label">Peer Percentile</div><div class="kpi-val">${ov.overall_peer_pct}th</div><div class="kpi-sub">Among African exporters</div></div>
        </div>
      `;
    } else if (state.step === 2) {
      const cards = [
        { th: "T1", label: "Direct + Country Input", sig: ov.top_commodity_peer_pct >= 65 ? "High export scale in primary commodity" : "Moderate export scale", q: "Do we have a ground-validated 2020 forest baseline and validated plot/concession registry?" },
        { th: "T2", label: "Needs Country Input", sig: "Art. 2(40) 8 legal domains & permit controls", q: "Are national laws uploaded to the EC/ITC Repository and small-permit loopholes closed?" },
        { th: "T3", label: "Indirect + Country Input", sig: `${countryData.stages[0]?.stage || "Primary"} leads exports`, q: "Does a cross-checked public traceability system operate with physical segregation?" },
        { th: "T4", label: "Indirect + Country Input", sig: `Top EU gateway: ${ov.top_eu_destination || "—"}`, q: "Does customs single window exchange DDS / eCITES / ePhyto data with forestry/ag?" },
        { th: "T5", label: "Direct (EU Tier) + Input", sig: `EU Tier: ${ov.eu_risk_tier.toUpperCase()} Risk`, q: "Are concessions public, monitors empowered, and a 14-day Art. 31 complaint desk active?" },
        { th: "T6", label: "Needs Country Input", sig: "Inter-ministerial coordination & opex", q: "Is a Forestry–Economy task force active with domestic fee/levy funding for running costs?" }
      ];
      stepHtml = `
        <h2 style="margin:0 0 10px;">Step 2: Country Readiness Self-Check Across the Six Themes</h2>
        <p class="prose">Public trade data cannot observe whether your registries, permits, or traceability systems work in practice. Rate each theme below—your self-check directly updates intervention priorities in Step 6.</p>
        <div class="grid-3" style="margin-top:16px;">
          ${cards.map((c) => {
            const th = THEMES.find((t) => t.id === c.th);
            const cur = state.readinessByTheme[c.th] || "Partial";
            return `
              <div class="card" style="border-top:4px solid ${th.color}; padding:16px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; gap:6px; margin-bottom:6px;">
                    <strong style="color:${th.color}; font-size:0.84rem;">Theme ${th.num}: ${esc(th.name)}</strong>
                    <span class="badge badge-muted" style="font-size:0.7rem;">${esc(c.label)}</span>
                  </div>
                  <div style="font-weight:700; font-size:0.9rem; margin-bottom:6px;">${esc(c.sig)}</div>
                  <p style="margin:0 0 12px; font-size:0.82rem; color:var(--ink-muted);">${esc(c.q)}</p>
                </div>
                <div>
                  <label style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); display:block; margin-bottom:4px;">Current domestic status:</label>
                  <select class="readiness-sel" data-th="${c.th}" style="width:100%; min-height:38px; font-size:0.85rem;">
                    ${["Missing", "Partial", "In place", "Unknown"].map((opt) => `<option ${opt === cur ? "selected" : ""}>${opt}</option>`).join("")}
                  </select>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else if (state.step === 3) {
      stepHtml = `
        <h2 style="margin:0 0 12px;">Step 3: Identify the Core Market Failures</h2>
        <p class="prose">Select the problems your country faces. Each maps directly to themes and intervention options.</p>
        <div class="grid-2" style="margin-top:16px;">
          ${MARKET_FAILURES.map((mf) => {
            const checked = state.selectedFailures.includes(mf.id);
            return `
              <label class="card" style="display:flex; gap:12px; align-items:flex-start; cursor:pointer; padding:16px; border-color:${checked ? "var(--accent)" : "var(--border)"};">
                <input type="checkbox" class="mf-chk" value="${mf.id}" ${checked ? "checked" : ""} style="width:20px; height:20px; margin-top:3px;" />
                <div>
                  <strong>${esc(mf.name)}</strong> <span class="badge badge-teal" style="margin-left:6px;">Themes ${mf.themes.join(", ")}</span>
                  <p style="margin:4px 0 0; font-size:0.88rem; color:var(--ink-muted);">${esc(mf.desc)}</p>
                </div>
              </label>
            `;
          }).join("")}
        </div>
      `;
    } else if (state.step === 4) {
      const chosenMFs = MARKET_FAILURES.filter((m) => state.selectedFailures.includes(m.id));
      stepHtml = `
        <h2 style="margin:0 0 12px;">Step 4: Decide Who Is Best Placed to Act</h2>
        <p class="prose">Remember Core Message #1: firms comply, governments enable. Assign whether each problem requires public action, private leadership, or a joint arrangement.</p>
        <div style="display:flex; flex-direction:column; gap:12px; margin-top:16px;">
          ${chosenMFs.map((mf) => {
            const val = state.rolesByFailure[mf.id] || "joint";
            return `
              <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding:16px;">
                <div style="max-width:52ch;">
                  <strong>${esc(mf.name)}</strong>
                  <div style="font-size:0.86rem; color:var(--ink-muted);">${esc(mf.desc)}</div>
                </div>
                <select class="role-sel" data-mf="${mf.id}">
                  <option value="gov" ${val === "gov" ? "selected" : ""}>Government (Public good / regulation)</option>
                  <option value="joint" ${val === "joint" ? "selected" : ""}>Joint Public–Private Arrangement</option>
                  <option value="private" ${val === "private" ? "selected" : ""}>Private Sector / Market Solution</option>
                </select>
              </div>
            `;
          }).join("")}
        </div>
        <div class="callout" style="margin-top:16px;">
          <strong>Connect before you build:</strong> Where global hubs (e.g., ePhyto) or existing certification schemes already operate, connecting is faster and cheaper than building new national systems.
        </div>
      `;
    } else if (state.step === 5) {
      stepHtml = `
        <h2 style="margin:0 0 10px;">Step 5: Financing Strategy &amp; Priority Weights</h2>
        <p class="prose">Match each type of activity to the right financing instrument so the Ministry of Economy protects fiscal sustainability.</p>
        <div class="callout callout-warn" style="margin:12px 0 16px;">
          <strong>Golden Fiscal Rule for Ministers of Economy:</strong> Use concessional external or project financing for capital systems, systematic mapping campaigns, credit guarantees, and co-financed shared facilities—<strong>never borrow to fund permanent recurring operating costs</strong>. Ring-fence retained stumpage fees or a modest per-tonne levy from Year 1 for staff and maintenance.
        </div>
        <div class="grid-2">
          <div class="card">
            <h3 style="margin:0 0 12px; font-size:1.05rem;">Financing Posture &amp; Instrument Mix</h3>
            <div style="margin-bottom:14px;">
              <label style="display:block; font-weight:600; margin-bottom:6px;">Borrowing &amp; Financing Approach</label>
              <select id="pl-budget" style="width:100%;">
                ${[
                  "Tight (Domestic Budget + Grants/TA only — no new debt)",
                  "Balanced: Domestic Fees + External / Project Financing",
                  "Full Competitiveness Package: Concessional Loan + SME Credit Guarantee"
                ].map((b) => `<option ${b === state.budgetConstraint ? "selected" : ""}>${b}</option>`).join("")}
              </select>
            </div>
            <div>
              <label style="display:block; font-weight:600; margin-bottom:6px;">Timeframe Emphasis</label>
              <select id="pl-time" style="width:100%;">
                ${["Immediate 0–12m quick wins first", "Balanced (0–12m quick wins + 1–4y project components)", "Long-term structural competitiveness"].map((t) => `<option ${t === state.timeframe ? "selected" : ""}>${t}</option>`).join("")}
              </select>
            </div>
            <div style="margin-top:14px; font-size:0.82rem; color:var(--ink-muted); background:var(--bg-subtle); padding:10px 12px; border-radius:8px;">
              <strong>Instrument Guide:</strong> Legal mapping &amp; portals → <em>Domestic / Grant TA</em> · Systematic mapping, traceability build, single window, credit guarantees → <em>Concessional Project Financing</em> · Running costs → <em>Retained stumpage fees / sector levy</em>.
            </div>
          </div>
          <div class="card">
            <h3 style="margin:0 0 12px; font-size:1.05rem;">Priority Weights (1 = Low, 5 = High)</h3>
            ${[
              ["gap", "Size of readiness gap (from Step 2)"],
              ["stakes", "Exports at stake (€ / share)"],
              ["publicRole", "Strength of public-good rationale"],
              ["feasibility", "Implementation feasibility"],
              ["urgency", "Urgency (Dec 2026 / Jun 2027 deadlines)"]
            ].map(([k, lbl]) => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:8px;">
                <label for="w-${k}" style="font-size:0.88rem;">${lbl}</label>
                <input type="range" id="w-${k}" min="1" max="5" value="${state.weights[k]}" class="weight-rng" data-wk="${k}" />
                <strong style="width:18px; text-align:right;">${state.weights[k]}</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (state.step === 6) {
      const ranked = [...INTERVENTIONS]
        .filter((it) => state.commodity === "All" || it.commodities.includes(state.commodity))
        .map((it) => ({ ...it, score: scoreIntervention(it) }))
        .sort((a, b) => b.score - a.score);
      const warns = getComplementarityWarnings();

      stepHtml = `
        <h2 style="margin:0 0 10px;">Step 6: Select &amp; Trace Proposed Interventions</h2>
        <p class="prose">Every recommendation traces back to your selected market failures and priority weights. Check complementarities before finalising.</p>
        ${warns.length ? `
          <div class="callout callout-warn" style="margin:12px 0;">
            <strong>Complementarity Alert:</strong>
            <ul style="margin:6px 0 0; padding-left:18px;">${warns.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
          </div>
        ` : `<div class="callout" style="margin:12px 0;"><strong>Complementarity check passed:</strong> Your selected interventions form a coherent sequence.</div>`}

        <div style="display:flex; flex-direction:column; gap:12px; margin-top:14px;">
          ${ranked.map((it) => {
            const th = THEMES.find((t) => t.id === it.theme);
            const mf = MARKET_FAILURES.find((m) => m.id === it.marketFailure);
            const checked = state.selectedInterventions.includes(it.id);
            return `
              <div class="card" style="border-left:5px solid ${th.color}; padding:16px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
                  <label style="display:flex; gap:10px; align-items:flex-start; cursor:pointer; flex:1;">
                    <input type="checkbox" class="int-chk" value="${it.id}" ${checked ? "checked" : ""} style="width:20px; height:20px; margin-top:3px;" />
                    <div>
                      <strong style="font-size:1.02rem;">${esc(it.name)}</strong>
                      <div style="font-size:0.82rem; color:var(--ink-muted); margin-top:2px;">
                        Theme ${th.num} (${esc(th.name)}) · Addresses: <strong>${esc(mf.name)}</strong> · Cost: ${esc(it.costRange)}
                      </div>
                    </div>
                  </label>
                  <span class="badge badge-teal">Priority score: ${it.score}</span>
                </div>
                <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border); font-size:0.86rem; display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                  <div><strong>Government:</strong> ${esc(it.govRole)}</div>
                  <div><strong>Private sector:</strong> ${esc(it.privateRole)}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      // Step 7: 3-Track Ministerial Proposal & World Bank Project Concept Note
      const chosen = INTERVENTIONS.filter((it) => state.selectedInterventions.includes(it.id));
      const warns = getComplementarityWarnings();
      const immediateList = chosen.filter((it) => (INTERVENTION_FINANCING[it.id]?.track || "wb_investment") === "immediate_12m");
      const wbList = chosen.filter((it) => (INTERVENTION_FINANCING[it.id]?.track || "wb_investment") !== "immediate_12m");

      const commObj = state.commodity !== "All" && countryData.by_commodity ? countryData.by_commodity[state.commodity] : null;
      const focusTitle = commObj ? `${ov.name} (${state.commodity} Sector)` : ov.name;
      const exp10 = commObj ? fmtEur(commObj.total_10yr_eur) : fmtEur(ov.eudr_10yr_eur);
      const exp25 = commObj ? fmtEur(commObj.total_2025_eur) : fmtEur(ov.eudr_2025_eur);

      stepHtml = `
        <div class="callout callout-warn" style="margin-bottom:16px;">
          <strong>Indicative National Readiness Plan &amp; Project Concept — For Discussion Only:</strong>
          Structured for joint review by the Ministers of Forestry/Agriculture and Economy/Finance. Cost ranges are documented international benchmarks, not formal project estimates.
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <h2 style="margin:0;">Step 7: Ministerial Proposal — ${esc(focusTitle)}</h2>
            <div style="font-size:0.85rem; color:var(--ink-muted); margin-top:2px;">
              Exports at risk: <strong>${exp10}</strong> (2016–2025) · <strong>${exp25}</strong> (2025) · EU Tier: <strong>${esc(ov.eu_risk_tier.toUpperCase())} Risk</strong> · Posture: ${esc(state.budgetConstraint)}
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;" class="no-print">
            <button class="btn btn-primary btn-sm" id="dl-word">Export Word Concept (.doc)</button>
            <button class="btn btn-secondary btn-sm" id="dl-md">Markdown (.md)</button>
            <button class="btn btn-secondary btn-sm" id="dl-ics">Recall (.ics)</button>
            <button class="btn btn-secondary btn-sm" id="print-plan">Print / PDF</button>
          </div>
        </div>

        ${warns.length ? `<div class="callout callout-warn" style="margin-bottom:16px;"><strong>Sequencing / Complementarity Alert:</strong> ${warns.map((w) => esc(w)).join(" ")}</div>` : ""}

        <div class="card" style="border-top:4px solid var(--ok-pine); margin-bottom:16px;">
          <h3 style="margin:0 0 6px; color:var(--ok-pine); font-size:1.08rem;">Track A — Start Right Away (0–12 Months · Domestic / Low-Cost / TA Quick Wins)</h3>
          <p style="margin:0 0 12px; font-size:0.84rem; color:var(--ink-muted);">Actions the Ministries can launch immediately without waiting for external loan effectiveness.</p>
          ${immediateList.length ? `
            <table class="data-table">
              <thead><tr><th>Action</th><th>Lead Government Deliverable</th><th>Financing &amp; Indicative Range</th></tr></thead>
              <tbody>
                ${immediateList.map((it) => {
                  const fin = INTERVENTION_FINANCING[it.id] || {};
                  return `<tr>
                    <td><strong>${esc(it.name)}</strong></td>
                    <td style="font-size:0.85rem;">${esc(it.govRole)}</td>
                    <td style="font-size:0.83rem;"><strong>${esc(fin.budgetBand || it.costRange)}</strong><br><span style="color:var(--ink-muted);">${esc(fin.instrument || "")}</span></td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          ` : `<p style="color:var(--ink-muted); font-size:0.88rem;">No immediate quick-win actions selected yet—return to Step 6 to add low-cost 0–12m actions (e.g., Art. 2(40) legal upload, 2020 baseline, or Art. 31 desk).</p>`}
        </div>

        <div class="card" style="border-top:4px solid var(--accent); margin-bottom:16px;">
          <h3 style="margin:0 0 6px; color:var(--accent); font-size:1.08rem;">Track B — Potential Project Components (1–4 Years)</h3>
          <p style="margin:0 0 12px; font-size:0.84rem; color:var(--ink-muted);">Capital systems, mapping campaigns, and competitiveness facilities structured as potential project components, paired with running-cost safeguards.</p>
          ${wbList.length ? `
            <table class="data-table">
              <thead><tr><th>Potential Project Component &amp; Action</th><th>Recommended Financing Instrument &amp; Range</th><th>Fiscal &amp; Running-Cost Safeguard</th></tr></thead>
              <tbody>
                ${wbList.map((it) => {
                  const fin = INTERVENTION_FINANCING[it.id] || {};
                  return `<tr>
                    <td><span class="badge badge-teal" style="margin-bottom:4px;">${esc(fin.wbComponent || "Project Component")}</span><br><strong>${esc(it.name)}</strong></td>
                    <td style="font-size:0.83rem;"><strong>${esc(fin.budgetBand || it.costRange)}</strong><br><span style="color:var(--ink-muted);">${esc(fin.instrument || "")}</span></td>
                    <td style="font-size:0.83rem; color:var(--warn-terra);">${esc(fin.opexRule || it.warningSigns)}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          ` : `<p style="color:var(--ink-muted); font-size:0.88rem;">No capital/external investment components selected.</p>`}
        </div>

        <div class="card" style="border-top:4px solid #6B3E26;">
          <h3 style="margin:0 0 6px; color:#6B3E26; font-size:1.08rem;">Track C — Expected Private-Sector Co-Investment &amp; Compact</h3>
          <p style="margin:0 0 10px; font-size:0.84rem; color:var(--ink-muted);">Conditions industry associations, mills, cooperatives, and exporters should commit to alongside public support.</p>
          <ul style="margin:0; padding-left:18px; font-size:0.88rem; display:flex; flex-direction:column; gap:6px;">
            ${chosen.map((it) => `<li><strong>${esc(it.name)}:</strong> ${esc(it.privateRole)}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="sub-tabs no-print" style="margin-bottom:18px;">
        ${steps.map((lbl, idx) => `
          <button class="tab-btn ${state.step === idx + 1 ? "active" : ""}" data-step="${idx + 1}" style="min-height:38px; padding:0 12px; font-size:0.84rem;">${lbl}</button>
        `).join("")}
      </div>
      <div class="card">
        ${stepHtml}
        <div style="display:flex; justify-content:space-between; margin-top:24px; padding-top:16px; border-top:1px solid var(--border);" class="no-print">
          <button class="btn btn-secondary" id="pl-prev" ${state.step === 1 ? "disabled" : ""}>← Previous step</button>
          ${state.step < 7
            ? `<button class="btn btn-primary" id="pl-next">Next step →</button>`
            : `<a href="#what-to-do/ndorana" class="btn btn-primary">Test strategy in Ndorana Simulation →</a>`
          }
        </div>
      </div>
    `;

    // Wire events
    body.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { state.step = Number(b.getAttribute("data-step")); draw(); }));
    const prev = body.querySelector("#pl-prev");
    if (prev) prev.addEventListener("click", () => { if (state.step > 1) { state.step--; draw(); } });
    const next = body.querySelector("#pl-next");
    if (next) next.addEventListener("click", () => { if (state.step < 7) { state.step++; draw(); } });

    const cSel = body.querySelector("#pl-country");
    if (cSel) cSel.addEventListener("change", (e) => { state.iso3 = e.target.value; draw(); });
    const cmSel = body.querySelector("#pl-comm");
    if (cmSel) cmSel.addEventListener("change", (e) => { state.commodity = e.target.value; draw(); });

    body.querySelectorAll(".readiness-sel").forEach((s) => {
      s.addEventListener("change", () => { state.readinessByTheme[s.getAttribute("data-th")] = s.value; saveState(); });
    });

    body.querySelectorAll(".mf-chk").forEach((ch) => {
      ch.addEventListener("change", () => {
        const v = ch.value;
        state.selectedFailures = ch.checked
          ? [...new Set([...state.selectedFailures, v])]
          : state.selectedFailures.filter((x) => x !== v);
        saveState();
      });
    });

    body.querySelectorAll(".role-sel").forEach((s) => {
      s.addEventListener("change", () => { state.rolesByFailure[s.getAttribute("data-mf")] = s.value; saveState(); });
    });

    const bSel = body.querySelector("#pl-budget");
    if (bSel) bSel.addEventListener("change", (e) => { state.budgetConstraint = e.target.value; saveState(); });
    const tSel = body.querySelector("#pl-time");
    if (tSel) tSel.addEventListener("change", (e) => { state.timeframe = e.target.value; saveState(); });

    body.querySelectorAll(".weight-rng").forEach((rng) => {
      rng.addEventListener("input", () => {
        state.weights[rng.getAttribute("data-wk")] = Number(rng.value);
        rng.nextElementSibling.textContent = rng.value;
        saveState();
      });
    });

    body.querySelectorAll(".int-chk").forEach((ch) => {
      ch.addEventListener("change", () => {
        const v = ch.value;
        state.selectedInterventions = ch.checked
          ? [...new Set([...state.selectedInterventions, v])]
          : state.selectedInterventions.filter((x) => x !== v);
        draw();
      });
    });

    body.querySelectorAll(".hz-sel").forEach((s) => {
      s.addEventListener("change", () => { state.horizons[s.getAttribute("data-int")] = s.value; saveState(); });
    });

    const prBtn = body.querySelector("#print-plan");
    if (prBtn) prBtn.addEventListener("click", () => window.print());

    const icsBtn = body.querySelector("#dl-ics");
    if (icsBtn) icsBtn.addEventListener("click", () => {
      downloadTextFile(`EUDR_Recall_Prompts_${ov.iso3}.ics`, buildSpacedRetrievalICS(ov.name), "text/calendar;charset=utf-8");
    });

    const wordBtn = body.querySelector("#dl-word");
    if (wordBtn) wordBtn.addEventListener("click", () => {
      const chosen = INTERVENTIONS.filter((it) => state.selectedInterventions.includes(it.id));
      const imm = chosen.filter((it) => (INTERVENTION_FINANCING[it.id]?.track || "wb_investment") === "immediate_12m");
      const wb = chosen.filter((it) => (INTERVENTION_FINANCING[it.id]?.track || "wb_investment") !== "immediate_12m");
      const htmlDoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
        body{font-family:Calibri,Arial,sans-serif;color:#1C252C;line-height:1.45;}
        h1{color:#0E5A68;font-size:18pt;border-bottom:2px solid #0E5A68;padding-bottom:6px;}
        h2{color:#0E5A68;font-size:13pt;margin-top:18px;}
        table{width:100%;border-collapse:collapse;margin:10px 0;font-size:10pt;}
        th,td{border:1px solid #CBD5E1;padding:6px 8px;text-align:left;vertical-align:top;}
        th{background:#EDF4F5;}
        .note{background:#FDF1EC;border-left:4px solid #B84A27;padding:8px 12px;font-size:9.5pt;}
      </style></head><body>
        <h1>Indicative National Readiness Plan &amp; Project Concept — ${esc(ov.name)} (${esc(state.commodity)})</h1>
        <p class="note"><strong>Indicative — For Discussion Only.</strong> Prepared using From Plot to Port (Eurostat Comext DS-045409, 2016–2025; Impl. Reg. (EU) 2025/1093).</p>
        <p><strong>10-Year EUDR Exposure (EU-27):</strong> ${fmtEur(ov.eudr_10yr_eur)} (${ov.eudr_10yr_share_pct}% of EU exports) | <strong>2025:</strong> ${fmtEur(ov.eudr_2025_eur)} | <strong>EU Tier:</strong> ${esc(ov.eu_risk_tier.toUpperCase())} Risk</p>
        <h2>Track A — Start Right Away (0–12 Months: Domestic / TA Quick Wins)</h2>
        <table><tr><th>Action</th><th>Government Deliverable</th><th>Financing &amp; Range</th></tr>
          ${imm.map((it) => `<tr><td><b>${esc(it.name)}</b></td><td>${esc(it.govRole)}</td><td>${esc(INTERVENTION_FINANCING[it.id]?.budgetBand || it.costRange)} (${esc(INTERVENTION_FINANCING[it.id]?.instrument || "")})</td></tr>`).join("")}
        </table>
        <h2>Track B — Potential Project Components (1–4 Years)</h2>
        <table><tr><th>Component &amp; Action</th><th>Financing &amp; Range</th><th>Fiscal / Opex Safeguard</th></tr>
          ${wb.map((it) => `<tr><td><b>${esc(INTERVENTION_FINANCING[it.id]?.wbComponent || "")}</b>: ${esc(it.name)}</td><td>${esc(INTERVENTION_FINANCING[it.id]?.budgetBand || it.costRange)} (${esc(INTERVENTION_FINANCING[it.id]?.instrument || "")})</td><td>${esc(INTERVENTION_FINANCING[it.id]?.opexRule || "")}</td></tr>`).join("")}
        </table>
        <h2>Track C — Expected Private-Sector Commitments</h2>
        <ul>${chosen.map((it) => `<li><b>${esc(it.name)}:</b> ${esc(it.privateRole)}</li>`).join("")}</ul>
      </body></html>`;
      downloadTextFile(`EUDR_Ministerial_Concept_${ov.iso3}.doc`, htmlDoc, "application/msword;charset=utf-8");
    });

    const mdBtn = body.querySelector("#dl-md");
    if (mdBtn) mdBtn.addEventListener("click", () => {
      const chosen = INTERVENTIONS.filter((it) => state.selectedInterventions.includes(it.id));
      const imm = chosen.filter((it) => (INTERVENTION_FINANCING[it.id]?.track || "wb_investment") === "immediate_12m");
      const wb = chosen.filter((it) => (INTERVENTION_FINANCING[it.id]?.track || "wb_investment") !== "immediate_12m");
      const lines = [
        `# Indicative National Readiness Plan & Project Concept — ${ov.name} (${state.commodity})`,
        `> **For Discussion Only.** 10-Year EUDR Exports: ${fmtEur(ov.eudr_10yr_eur)} (${ov.eudr_10yr_share_pct}% of EU exports) | EU Tier: ${ov.eu_risk_tier.toUpperCase()} Risk`,
        "",
        "## Track A — Start Right Away (0–12 Months)",
        ...imm.map((it) => `- **${it.name}** (${INTERVENTION_FINANCING[it.id]?.budgetBand || it.costRange}): ${it.govRole}`),
        "",
        "## Track B — Potential Project Components (1–4 Years)",
        ...wb.map((it) => `- **${INTERVENTION_FINANCING[it.id]?.wbComponent} — ${it.name}** (${INTERVENTION_FINANCING[it.id]?.budgetBand || it.costRange}; ${INTERVENTION_FINANCING[it.id]?.instrument}): ${it.govRole} *Safeguard:* ${INTERVENTION_FINANCING[it.id]?.opexRule}`),
        "",
        "## Track C — Private-Sector Commitments",
        ...chosen.map((it) => `- **${it.name}:** ${it.privateRole}`)
      ];
      downloadTextFile(`EUDR_Ministerial_Concept_${ov.iso3}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
    });
  }

  await draw();
}

// ===========================================================================
// REPUBLIC OF NDORANA STRATEGY SIMULATION (3 Rounds, 100 Budget/Round)
// ===========================================================================
function renderNdorana(body) {
  const lang = getLang();
  const { NDORANA_CONFIG, THEMES } = getContent(lang);
  let sim = {
    round: 1,
    finished: false,
    budgetPerRound: 100,
    enacted: [],       // all card IDs enacted so far
    roundPicks: [],    // card IDs picked in current round
    neighSignedRound: null,
    metrics: { verified: 28, smallFirms: 32, credibility: 30, running: 40 },
    history: []
  };

  function resetSim() {
    sim = {
      round: 1, finished: false, budgetPerRound: 100,
      enacted: [], roundPicks: [], neighSignedRound: null,
      metrics: { verified: 28, smallFirms: 32, credibility: 30, running: 40 },
      history: []
    };
    draw();
  }

  function applyRound() {
    const picks = new Set(sim.roundPicks);
    const all = new Set([...sim.enacted, ...sim.roundPicks]);
    if (picks.has("N_NEIGH") && sim.neighSignedRound === null) {
      sim.neighSignedRound = sim.round;
    }
    const notes = [];
    let { verified, smallFirms, credibility, running } = sim.metrics;

    if (picks.has("N_MAP")) { verified += 16; credibility += 14; notes.push("2020 Forest Map published: buyers gain an official baseline."); }
    if (picks.has("N_PERMIT")) {
      credibility += 10;
      if (all.has("N_PROC")) {
        smallFirms += 8;
        notes.push("Small-permit loopholes closed AND legal public procurement kept small sawmills in business.");
      } else {
        smallFirms -= 14;
        notes.push("Consequence: Closing small permits without legal domestic procurement pushed small operators into informal markets.");
      }
    }
    if (picks.has("N_PROC") && !picks.has("N_PERMIT")) { smallFirms += 10; }
    if (picks.has("N_TRAC")) {
      const mapBonus = all.has("N_MAP") ? 20 : 8;
      verified += mapBonus;
      running += 10;
      notes.push(all.has("N_MAP")
        ? "Traceability paired with validated 2020 polygons boosted EU-verifiable exports sharply."
        : "Traceability added modest gains—without a validated 2020 map, buyers still question plot origins.");
    }
    if (picks.has("N_OPEX")) { running += 28; notes.push("Ring-fenced stumpage fees secured permanent staff & field connectivity."); }
    if (picks.has("N_HUB")) {
      if (all.has("N_TRAC")) {
        smallFirms += 16; verified += 10;
        notes.push("Shared drying/finishing hub lifted SME export readiness using traced legal supply.");
      } else {
        smallFirms += 4;
        notes.push("Consequence: Shared hub under-utilised because raw log supply lacks traceability.");
      }
    }
    if (picks.has("N_BORDER")) { verified += 12; credibility += 8; notes.push("Customs single window & eCITES speeded DDS data hand-off."); }
    if (picks.has("N_NEIGH")) { notes.push("Bilateral transit pact signed with Haute-Kessa (takes 1 year to become operational)."); }
    if (sim.neighSignedRound !== null && sim.round > sim.neighSignedRound) {
      verified += 14; credibility += 10;
      notes.push("Haute-Kessa transit verification is now live—neighbouring logs no longer block port shipments.");
    }
    if (picks.has("N_COMP")) { credibility += 18; notes.push("Independent monitoring & 14-day complaint protocol strengthened buyer trust."); }
    if (picks.has("N_CERT")) { smallFirms += 14; credibility += 10; notes.push("Group certification grants lowered per-firm audit barriers."); }
    if (picks.has("N_EU")) {
      if (all.has("N_MAP")) { credibility += 14; notes.push("EU benchmarking dialogue carried weight backed by verified 2020 forest data."); }
      else { credibility += 3; notes.push("EU officials welcomed dialogue, but asked to see a ground-validated 2020 forest map first."); }
    }

    // Scripted Annual Shocks
    const ev = NDORANA_CONFIG.events[sim.round];
    if (sim.round === 1 && !all.has("N_MAP")) {
      verified -= 10; credibility -= 8;
      notes.push(`Shock impact (${ev.title}): Two EU buyers suspended purchases pending plot polygons.`);
    }
    if (sim.round === 2 && !all.has("N_COMP")) {
      credibility -= 16;
      notes.push(`Shock impact (${ev.title}): Without a complaint protocol, buyers paused orders from three mills.`);
    }
    if (sim.round === 3 && !all.has("N_OPEX")) {
      running -= 28; verified -= 14;
      notes.push(`Shock impact (${ev.title}): Field checkpoints went offline when donor funding ended.`);
    }

    const clamp = (x) => Math.max(5, Math.min(100, Math.round(x)));
    sim.metrics = {
      verified: clamp(verified), smallFirms: clamp(smallFirms),
      credibility: clamp(credibility), running: clamp(running)
    };
    sim.enacted = [...all];
    sim.history.push({ round: sim.round, event: ev.title, notes });
    sim.roundPicks = [];
    if (sim.round >= 3) {
      sim.finished = true;
    } else {
      sim.round++;
    }
    draw();
  }

  function draw() {
    const spent = sim.roundPicks.reduce((s, id) => {
      const c = NDORANA_CONFIG.cards.find((x) => x.id === id);
      return s + (c ? c.cost : 0);
    }, 0);
    const rem = sim.budgetPerRound - spent;

    const gaugesHtml = `
      <div class="gauge-grid">
        ${[
          ["EU-Verifiable Exports", sim.metrics.verified],
          ["Small Firms Included", sim.metrics.smallFirms],
          ["Buyer & EU Credibility", sim.metrics.credibility],
          ["Systems Still Running", sim.metrics.running]
        ].map(([lbl, v]) => `
          <div class="gauge-card">
            <div class="kpi-label">${lbl}</div>
            <div style="font-size:1.35rem; font-weight:700;">${v}%</div>
            <div class="gauge-bar"><div class="gauge-fill" style="width:${v}%; background:${v >= 65 ? "var(--ok-pine)" : v >= 40 ? "var(--accent)" : "var(--warn-terra)"};"></div></div>
          </div>
        `).join("")}
      </div>
    `;

    if (sim.finished) {
      const avg = Math.round((sim.metrics.verified + sim.metrics.smallFirms + sim.metrics.credibility + sim.metrics.running) / 4);
      body.innerHTML = `
        <div class="card" style="margin-bottom:20px;">
          <span class="badge badge-teal">Simulation Complete · 3-Year Debrief</span>
          <h2 style="margin:8px 0 10px;">Republic of Ndorana — Outcome Summary (Overall Readiness: ${avg}%)</h2>
          <p class="prose">Effects in this simulation are illustrative, not predictions. Compare your choices against the real-world evidence below:</p>
          ${gaugesHtml}
          <div class="grid-2" style="margin-top:16px;">
            <div class="card" style="background:var(--bg-canvas);">
              <h3 style="margin:0 0 8px; font-size:1rem;">Round-by-Round Consequences</h3>
              ${sim.history.map((h) => `
                <div style="margin-bottom:10px; font-size:0.88rem;">
                  <strong>Round ${h.round} (${esc(h.event)}):</strong>
                  <ul style="margin:4px 0 0; padding-left:18px;">${h.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
                </div>
              `).join("")}
            </div>
            <div class="card" style="background:var(--bg-canvas);">
              <h3 style="margin:0 0 8px; font-size:1rem;">Links to Real Cases &amp; Reflection</h3>
              <ul style="margin:0; padding-left:18px; font-size:0.88rem; display:flex; flex-direction:column; gap:6px;">
                <li><strong>Running costs:</strong> Ghana funded wood tracking via retained stumpage fees; Amazon ACTO rooms faded when donor funds ended.</li>
                <li><strong>Shared hubs:</strong> Subsidised Japanese facilities missed targets without secure log supply; Gabon's Nkok faced fiscal &amp; control issues.</li>
                <li><strong>Permit loopholes:</strong> Closing small permits without legal domestic procurement pushes SMEs into informal markets.</li>
              </ul>
              <p style="margin:12px 0 0; font-size:0.88rem;"><strong>Reflection:</strong> Which intervention in your real country depends most on another ministry acting first?</p>
            </div>
          </div>
          <div style="margin-top:18px; display:flex; gap:12px;">
            <button class="btn btn-primary" id="sim-replay">Replay with a different strategy</button>
            <a href="#what-to-do/planner" class="btn btn-secondary">Back to Country Readiness Planner</a>
          </div>
        </div>
      `;
      body.querySelector("#sim-replay").addEventListener("click", resetSim);
      return;
    }

    const ev = NDORANA_CONFIG.events[sim.round];
    body.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <span class="badge badge-teal">Round ${sim.round} of 3</span>
            <h2 style="margin:6px 0 4px; font-size:1.35rem;">${esc(NDORANA_CONFIG.intro.country)} — ${esc(ev.title)}</h2>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.82rem; color:var(--ink-muted);">Round Budget Remaining</div>
            <div style="font-size:1.5rem; font-weight:700; color:${rem < 15 ? "var(--warn-terra)" : "var(--accent)"};">${rem} / ${sim.budgetPerRound} units</div>
          </div>
        </div>
        <p style="margin:8px 0 0; font-size:0.93rem; color:var(--ink-muted);">${sim.round === 1 ? esc(NDORANA_CONFIG.intro.context) : esc(ev.desc)}</p>
      </div>

      ${gaugesHtml}

      ${sim.history.length ? `
        <div class="callout" style="margin-bottom:18px;">
          <strong>Last round consequences:</strong> ${sim.history[sim.history.length - 1].notes.map((n) => esc(n)).join(" · ")}
        </div>
      ` : ""}

      <div class="grid-3" style="gap:14px; margin-bottom:20px;">
        ${NDORANA_CONFIG.cards.map((c) => {
          const already = sim.enacted.includes(c.id);
          const picked = sim.roundPicks.includes(c.id);
          const th = THEMES.find((t) => t.id === c.theme);
          const affordable = picked || c.cost <= rem;
          return `
            <div class="card" style="padding:14px 16px; border-top:4px solid ${th.color}; opacity:${already ? "0.62" : "1"}; background:${picked ? "var(--accent-soft)" : "var(--bg-surface)"};">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span style="font-size:0.75rem; font-weight:700; color:${th.color};">Theme ${th.num}</span>
                <span class="badge badge-muted">${c.cost} units</span>
              </div>
              <strong style="font-size:0.95rem; display:block; margin-bottom:6px;">${esc(c.title)}</strong>
              <div style="font-size:0.81rem; color:var(--ink-muted); margin-bottom:8px;">
                <div><strong>Gov:</strong> ${esc(c.gov)}</div>
                <div><strong>Private:</strong> ${esc(c.priv)}</div>
              </div>
              <div style="font-size:0.77rem; color:var(--accent); margin-bottom:10px;">${esc(c.note)}</div>
              ${already
                ? `<span class="badge badge-low">Already enacted</span>`
                : `<button class="btn ${picked ? "btn-primary" : "btn-secondary"} btn-sm sim-pick" data-cid="${c.id}" ${!affordable ? "disabled" : ""} style="width:100%;">
                     ${picked ? "Selected ✓ (click to remove)" : affordable ? "Select option" : "Over budget"}
                   </button>`
              }
            </div>
          `;
        }).join("")}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <button class="btn btn-secondary" id="sim-reset">Restart Simulation</button>
        <button class="btn btn-primary" id="sim-commit">${sim.round < 3 ? `Commit Round ${sim.round} &amp; Advance →` : "Finish Round 3 &amp; View Debrief →"}</button>
      </div>
    `;

    body.querySelectorAll(".sim-pick").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-cid");
        sim.roundPicks = sim.roundPicks.includes(id)
          ? sim.roundPicks.filter((x) => x !== id)
          : [...sim.roundPicks, id];
        draw();
      });
    });
    body.querySelector("#sim-reset").addEventListener("click", resetSim);
    body.querySelector("#sim-commit").addEventListener("click", applyRound);
  }

  draw();
}

import { getContent, getLang, t } from "./i18n.js";
import { esc, fetchJSON, renderCaseDossierCard } from "./utils.js";

// ---------------------------------------------------------------------------
// THE EIGHT LESSONS
// ---------------------------------------------------------------------------
export function renderLessons(mount) {
  const lang = getLang();
  const { CORE_MESSAGES, EIGHT_LESSONS } = getContent(lang);
  const H = lang === "fr" ? {
    kicker: "Enseignements clés", title: "Les huit leçons : ce qui a fonctionné et ce qui a peiné",
    sub: "Chaque leçon associe un succès documenté à un cas en difficulté afin d’identifier les mécanismes et signaux d’alerte.",
    badge: "Leçon", thLbl: "Thèmes :", wLbl: "Ce qui a fonctionné :", sLbl: "Ce qui a peiné :", coreH: "Huit messages clés à retenir"
  } : lang === "es" ? {
    kicker: "Enseñanzas clave", title: "Las ocho lecciones: qué funcionó y qué tuvo dificultades",
    sub: "Cada lección empareja un caso exitoso con otro que enfrentó dificultades para mostrar mecanismos y señales de alerta.",
    badge: "Lección", thLbl: "Temas:", wLbl: "Qué funcionó:", sLbl: "Qué tuvo dificultades:", coreH: "Ocho mensajes clave para recordar"
  } : {
    kicker: "Core Takeaways", title: "The Eight Lessons: What Worked & What Struggled",
    sub: "Every lesson pairs a documented success with a case that struggled—focusing on the mechanism so country teams know what warning signs to watch.",
    badge: "Lesson", thLbl: "Themes:", wLbl: "What worked:", sLbl: "What struggled:", coreH: "Eight Core Messages to Remember"
  };

  mount.innerHTML = `
    <div class="container page-wrap">
      <div class="page-header">
        <span class="kicker">${esc(H.kicker)}</span>
        <h1>${esc(H.title)}</h1>
        <p>${esc(H.sub)}</p>
      </div>

      <div class="section-guide-bar single-col">
        <div>
          <strong>${lang === "fr" ? "Quand utiliser cette page" : lang === "es" ? "Cuándo usar esta página" : "When to use this page"}</strong>
          ${lang === "fr" ? "Parcourez ces 8 leçons en 2 minutes avant une réunion interministérielle pour vérifier la solidité d’une proposition et repérer les signaux d’alerte." : lang === "es" ? "Revise estas 8 lecciones en 2 minutos antes de una reunión ministerial para poner a prueba cualquier propuesta y detectar señales de alerta." : "Scan these 8 lessons in 2 minutes before a Cabinet meeting to stress-test any proposal and spot common warning signs."}
        </div>
      </div>

      <div class="grid-2">
        ${EIGHT_LESSONS.map((l) => `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="badge badge-teal">${esc(H.badge)} ${l.id}</span>
              <span style="font-size:0.78rem; color:var(--ink-muted);">${esc(H.thLbl)} ${l.themes.map((tid) => `<a href="#plot-to-port/${tid}" style="font-weight:600;">${tid}</a>`).join(", ")}</span>
            </div>
            <h2 style="margin:0 0 12px; font-size:1.12rem;">${esc(l.title)}</h2>
            <div style="border-left:4px solid var(--ok-pine); background:var(--ok-soft); padding:10px 12px; border-radius:0 8px 8px 0; margin-bottom:10px; font-size:0.89rem;">
              <strong style="color:var(--ok-pine);">${esc(H.wLbl)}</strong> ${esc(l.worked)}
            </div>
            <div style="border-left:4px solid var(--warn-terra); background:var(--warn-soft); padding:10px 12px; border-radius:0 8px 8px 0; font-size:0.89rem;">
              <strong style="color:var(--warn-terra);">${esc(H.sLbl)}</strong> ${esc(l.struggled)}
            </div>
          </div>
        `).join("")}
      </div>

      <div class="card" style="margin-top:24px;">
        <h3 style="margin:0 0 10px;">${esc(H.coreH)}</h3>
        <ol style="margin:0; padding-left:20px; display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:8px 24px; font-size:0.92rem;">
          ${CORE_MESSAGES.map((m) => `<li>${esc(m)}</li>`).join("")}
        </ol>
      </div>

      <div class="next-step-footer">
        <div class="next-step-footer-text">
          <strong>${lang === "fr" ? "Poursuivre votre parcours :" : lang === "es" ? "Continúe su recorrido:" : "Continue your workflow:"}</strong>
          ${lang === "fr" ? "Appliquez ces leçons aux données de votre pays ou bâtissez votre plan d’action." : lang === "es" ? "Aplique estas lecciones a los datos de su país o construya su plan de acción." : "Apply these lessons to your country’s data or start drafting your Action Plan."}
        </div>
        <div class="next-step-footer-actions">
          <a href="#why-it-matters/dashboard" class="btn btn-secondary btn-sm">${esc(t("ctaExplore", lang))}</a>
          <a href="#plot-to-port" class="btn btn-secondary btn-sm">${esc(t("navPlot", lang))} →</a>
          <a href="#what-to-do" class="btn btn-primary btn-sm">${esc(t("navDo", lang))} →</a>
        </div>
      </div>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// CASES, COSTS & OFFICIAL EUDR SOURCES (from docs/EUDR_Reference_Sheet.md)
// ---------------------------------------------------------------------------
export async function renderCasesAndSources(mount) {
  const lang = getLang();
  const { CASE_DOSSIERS, THEMES, UNIT_COSTS_BENCHMARKS } = getContent(lang);
  const links = await fetchJSON("data/official_links.json");
  let query = "";
  let themeFilter = "All";
  let outcomeFilter = "All";
  let levelFilter = "All";

  const C = lang === "fr" ? {
    kicker: "Preuves et textes officiels", title: "Sources officielles du RDUE, dossiers pays et coûts",
    sub: "Liens directs vers les textes juridiques de l’UE, les orientations de la Commission et 24 dossiers pays documentés à partir des études primaires.",
    s1: "1. Instruments juridiques officiels et portails de l’UE", s2: "2. Repères de coûts unitaires et financements", s3: "3. Bibliothèque de dossiers pays",
    portalsH: "Portails officiels de la Commission européenne et du CCI", searchLbl: "Rechercher :", thLbl: "Thème :", allTh: "Les 6 thèmes",
    outLbl: "Résultat :", allOut: "Tous", workedOut: "Ce qui a fonctionné", cautOut: "Prudence / Mixte",
    lvlLbl: "Niveau de preuve :", allLvl: "Tous",
    evLegend: "<strong>Échelle de preuve :</strong> <b>Level A</b> = évaluations d’impact / RCT / économétrie · <b>Level B</b> = rapports ICR Banque mondiale / FAO / OMC / UE · <b>Level C</b> = rapports officiels d’agences · <b>Level D</b> = analyses ONG / filières"
  } : lang === "es" ? {
    kicker: "Evidencia y derecho primario", title: "Fuentes oficiales del EUDR, expedientes de países y costes",
    sub: "Enlaces directos a los textos legales vinculantes de la UE, orientaciones de la Comisión y 24 expedientes de países respaldados por fuentes primarias.",
    s1: "1. Instrumentos jurídicos oficiales y portales de la UE", s2: "2. Referencias de costes unitarios y financiación", s3: "3. Biblioteca de expedientes de países",
    portalsH: "Portales oficiales de la Comisión Europea y del ITC", searchLbl: "Buscar:", thLbl: "Tema:", allTh: "Los 6 temas",
    outLbl: "Resultado:", allOut: "Todos", workedOut: "Qué funcionó", cautOut: "Cautela / Mixto",
    lvlLbl: "Nivel de evidencia:", allLvl: "Todos",
    evLegend: "<strong>Escala de evidencia:</strong> <b>Level A</b> = evaluaciones de impacto / ECA / econometría · <b>Level B</b> = informes ICR Banco Mundial / FAO / OMC / UE · <b>Level C</b> = informes oficiales de agencias · <b>Level D</b> = análisis ONG / sector"
  } : {
    kicker: "Evidence & Primary Law", title: "Official EUDR Sources, Country Case Dossiers & Documented Costs",
    sub: "Direct links to binding EU legal texts, Commission guidance, and 24 in-depth country case dossiers backed by primary studies, World Bank ICRs, and official evaluations.",
    s1: "1. Official EU Legal Instruments & Portals", s2: "2. Documented Unit Costs & Financing Benchmarks", s3: "3. Searchable Country Case Dossiers",
    portalsH: "Official Commission & ITC Implementation Portals", searchLbl: "Search:", thLbl: "Theme:", allTh: "All 6 themes",
    outLbl: "Outcome:", allOut: "All outcomes", workedOut: "What worked", cautOut: "Cautionary / Mixed",
    lvlLbl: "Evidence tier:", allLvl: "All levels",
    evLegend: "<strong>Evidence Scale:</strong> <b>Level A</b> = impact evaluations, RCTs &amp; peer-reviewed econometrics · <b>Level B</b> = World Bank ICRs, FAO/WTO/EU evaluations · <b>Level C</b> = official government/agency reports · <b>Level D</b> = civil-society / industry assessments"
  };

  const dossiers = CASE_DOSSIERS || [];

  function draw() {
    const filtered = dossiers.filter((c) => {
      const thOk = themeFilter === "All" || c.theme === themeFilter;
      const outOk = outcomeFilter === "All" || c.outcome === outcomeFilter;
      const lvlOk = levelFilter === "All" || c.evidenceLevel === levelFilter;
      const qOk = !query || `${c.country} ${c.title} ${c.takeaway} ${c.challenge} ${c.results} ${c.warning}`.toLowerCase().includes(query.toLowerCase());
      return thOk && outOk && lvlOk && qOk;
    });

    mount.innerHTML = `
      <div class="container page-wrap">
        <div class="page-header">
          <span class="kicker">${esc(C.kicker)}</span>
          <h1>${esc(C.title)}</h1>
          <p>${esc(C.sub)}</p>
        </div>

        <div class="card" style="margin-bottom:24px;">
          <h2 style="margin:0 0 8px; font-size:1.25rem;">${esc(C.s1)}</h2>
          <p style="margin:0 0 14px; font-size:0.88rem; color:var(--ink-muted);">
            ${esc(links.accessed_date)}
          </p>
          <div class="grid-2" style="gap:12px; margin-bottom:18px;">
            ${links.instruments.map((ins) => `
              <a href="${esc(ins.url)}" target="_blank" rel="noopener noreferrer" style="border:1px solid var(--border); border-radius:10px; padding:14px 16px; text-decoration:none; color:var(--ink); background:var(--bg-canvas); display:block;">
                <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
                  <strong style="color:var(--accent); font-size:0.95rem;">${esc(ins.title)} ↗</strong>
                  <span class="badge ${ins.weight === "Binding" ? "badge-teal" : "badge-muted"}">${esc(ins.weight)}</span>
                </div>
                <div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:6px;">${esc(ins.date)}</div>
                <p style="margin:0; font-size:0.86rem; color:var(--ink-muted);">${esc(ins.summary)}</p>
              </a>
            `).join("")}
          </div>

          <h3 style="margin:0 0 10px; font-size:1.05rem;">${esc(C.portalsH)}</h3>
          <div class="grid-3" style="gap:10px;">
            ${links.portals.map((p) => `
              <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" style="border:1px solid var(--border); border-radius:8px; padding:12px; text-decoration:none; color:var(--ink); background:var(--bg-surface);">
                <strong style="color:var(--accent); font-size:0.89rem; display:block; margin-bottom:4px;">${esc(p.title)} ↗</strong>
                <span style="font-size:0.8rem; color:var(--ink-muted);">${esc(p.use)}</span>
              </a>
            `).join("")}
          </div>
        </div>

        <div class="card" style="margin-bottom:24px;">
          <h2 style="margin:0 0 8px; font-size:1.25rem;">${esc(C.s2)}</h2>
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr><th>Layer</th><th>Scope</th><th>Range</th><th>Financing</th><th>Source</th></tr>
              </thead>
              <tbody>
                ${UNIT_COSTS_BENCHMARKS.map((u) => `
                  <tr>
                    <td><strong>${esc(u.layer)}</strong></td>
                    <td style="font-size:0.84rem;">${esc(u.scope)}<br><span style="color:var(--ink-muted); font-size:0.78rem;">${esc(u.drivers)}</span></td>
                    <td><strong>${esc(u.range)}</strong></td>
                    <td><span class="badge badge-teal">${esc(u.financing)}</span></td>
                    <td style="font-size:0.8rem; color:var(--ink-muted);">${esc(u.source)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <h2 style="margin:0 0 12px; font-size:1.25rem;">${esc(C.s3)} (${filtered.length} / ${dossiers.length})</h2>
        <div class="evidence-legend">${C.evLegend}</div>
        <div class="control-bar">
          <div class="control-group" style="flex:1; min-width:200px;">
            <label for="case-search">${esc(C.searchLbl)}</label>
            <input type="search" id="case-search" value="${esc(query)}" placeholder="Uruguay, Gabon, Ghana, Rwanda, ePhyto..." style="width:100%;" />
          </div>
          <div class="control-group">
            <label for="case-theme">${esc(C.thLbl)}</label>
            <select id="case-theme">
              <option value="All">${esc(C.allTh)}</option>
              ${THEMES.map((t) => `<option value="${t.id}" ${themeFilter === t.id ? "selected" : ""}>${t.num}. ${esc(t.name)}</option>`).join("")}
            </select>
          </div>
          <div class="control-group">
            <label for="case-outcome">${esc(C.outLbl)}</label>
            <select id="case-outcome">
              <option value="All" ${outcomeFilter === "All" ? "selected" : ""}>${esc(C.allOut)}</option>
              <option value="worked" ${outcomeFilter === "worked" ? "selected" : ""}>${esc(C.workedOut)}</option>
              <option value="cautionary" ${outcomeFilter === "cautionary" ? "selected" : ""}>${esc(C.cautOut)}</option>
            </select>
          </div>
          <div class="control-group">
            <label for="case-level">${esc(C.lvlLbl)}</label>
            <select id="case-level">
              <option value="All" ${levelFilter === "All" ? "selected" : ""}>${esc(C.allLvl)}</option>
              <option value="Level A" ${levelFilter === "Level A" ? "selected" : ""}>Level A</option>
              <option value="Level B" ${levelFilter === "Level B" ? "selected" : ""}>Level B</option>
              <option value="Level C" ${levelFilter === "Level C" ? "selected" : ""}>Level C</option>
              <option value="Level D" ${levelFilter === "Level D" ? "selected" : ""}>Level D</option>
            </select>
          </div>
        </div>

        <div class="dossier-grid">
          ${filtered.map((c) => renderCaseDossierCard(c, lang, false)).join("")}
        </div>

        <div class="next-step-footer">
          <div class="next-step-footer-text">
            <strong>${lang === "fr" ? "Poursuivre votre parcours :" : lang === "es" ? "Continúe su recorrido:" : "Continue your workflow:"}</strong>
            ${lang === "fr" ? "Utilisez ces preuves et repères de coûts pour préparer votre plan national." : lang === "es" ? "Use esta evidencia y referencias de costes para preparar su plan nacional." : "Use these legal links, costs, and dossiers to strengthen your country’s Action Plan."}
          </div>
          <div class="next-step-footer-actions">
            <a href="#plot-to-port" class="btn btn-secondary btn-sm">${esc(t("navPlot", lang))} →</a>
            <a href="#what-to-do" class="btn btn-primary btn-sm">${esc(t("navDo", lang))} →</a>
          </div>
        </div>
      </div>
    `;

    mount.querySelector("#case-search").addEventListener("input", (e) => { query = e.target.value; draw(); });
    mount.querySelector("#case-theme").addEventListener("change", (e) => { themeFilter = e.target.value; draw(); });
    mount.querySelector("#case-outcome").addEventListener("change", (e) => { outcomeFilter = e.target.value; draw(); });
    mount.querySelector("#case-level").addEventListener("change", (e) => { levelFilter = e.target.value; draw(); });
  }

  draw();
}

// ---------------------------------------------------------------------------
// ABOUT THE DATA & SPECIALIST REGULATION CROSSWALK
// ---------------------------------------------------------------------------
export function renderAboutData(mount) {
  const lang = getLang();
  const { REG_CROSSWALK } = getContent(lang);
  mount.innerHTML = `
    <div class="container page-wrap">
      <div class="page-header">
        <span class="kicker">Methodology &amp; Crosswalk</span>
        <h1>About the Trade Data &amp; Regulation Mapping</h1>
        <p>How the 2016–2025 Eurostat Comext mirror dataset was compiled, key caveats, and how the six themes map to EUDR Articles.</p>
      </div>

      <div class="grid-2" style="margin-bottom:24px;">
        <div class="card">
          <h2 style="margin:0 0 10px; font-size:1.15rem;">Eurostat Comext Mirror Data (DS-045409)</h2>
          <ul style="margin:0; padding-left:18px; font-size:0.92rem; display:flex; flex-direction:column; gap:8px;">
            <li><strong>Source &amp; coverage:</strong> Official EU-27 customs import declarations (CIF, EUR &amp; net mass in kg) from all 54 sovereign African countries across 2016–2025.</li>
            <li><strong>QA reconciliation:</strong> Sum of the 27 individual Member States matches Eurostat's <code>EU27_2020</code> aggregate with <strong>0.000%</strong> discrepancy across all years and HS levels.</li>
            <li><strong>HS6 precision &amp; 2026 Annex I:</strong> Uses consolidated HS6 subheadings (incorporating Reg. 2025/2650 &amp; Del. Reg. 2026/2102) so non-EUDR crops (e.g., sesame, shea, olive oil) do not inflate exposure.</li>
            <li><strong>Mirror-data limits:</strong> Rotterdam/Antwerp port-of-entry attribution reflects first customs clearance; export-side gaps and domestic production ratios require national exporter data.</li>
          </ul>
        </div>
        <div class="card">
          <h2 style="margin:0 0 10px; font-size:1.15rem;">Key EUDR Timeline Dates</h2>
          <ul style="margin:0; padding-left:18px; font-size:0.92rem; display:flex; flex-direction:column; gap:7px;">
            <li><strong>31 Dec 2020:</strong> Deforestation &amp; degradation cut-off date (Art. 2(13)).</li>
            <li><strong>22 May 2025:</strong> First country benchmarking list adopted (Impl. Reg. 2025/1093).</li>
            <li><strong>26 Dec 2025:</strong> Simplification amendment in force (Reg. 2025/2650).</li>
            <li><strong>20 Jul 2026 &amp; 17 Sep 2026:</strong> Updated Guidance (C/2026/3896) &amp; Annex I amendment (Del. Reg. 2026/2102).</li>
            <li><strong>11 Dec 2026:</strong> EC/ITC Legislation &amp; Certifications Repositories opened.</li>
            <li><strong>30 Dec 2026:</strong> Application for large/medium operators (and former EUTR wood SMEs).</li>
            <li><strong>30 Jun 2027:</strong> Application for other micro/small operators.</li>
            <li><strong>30 Dec 2027:</strong> Application for newly added Annex I products (e.g., soluble coffee, palm oleochemicals).</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 10px; font-size:1.15rem;">Specialist Mapping: Themes to EUDR Requirements &amp; Enablers</h2>
        <p style="margin:0 0 14px; font-size:0.88rem; color:var(--ink-muted);">Internal reference crosswalk linking the six user-facing themes to the 8 regulatory areas (1–8) and 11 enablers (A–K).</p>
        <table class="data-table">
          <thead><tr><th>Code</th><th>Topic</th><th>Theme</th><th>EUDR Basis</th></tr></thead>
          <tbody>
            ${REG_CROSSWALK.map((r) => `
              <tr>
                <td><strong>${esc(r.code)}</strong></td>
                <td>${esc(r.topic)}</td>
                <td><a href="#plot-to-port/${r.theme}" style="font-weight:600;">${esc(r.theme)}</a></td>
                <td style="font-size:0.85rem; color:var(--ink-muted);">${esc(r.articles)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// MEET THE TEAM & FULL LEGAL DISCLAIMER PAGE (#team)
// ---------------------------------------------------------------------------
const TEAM_MEMBERS = [
  {
    name: "Andres F. Garcia",
    photo: "assets/team/andres.jpg",
    role: "Senior Economist · World Bank Finance, Competitiveness & Innovation GP (Paris)",
    bio: "Specializes in private sector development, job creation, green industrial growth, and sustainable value chains across Central and West Africa—advising Congo Basin governments on national EUDR responses and leading job-creation initiatives in Ghana. Over 15 years at the World Bank across Africa, Asia, Latin America, and fragile contexts, with 20+ publications on agriculture, innovation, digitalization, and SEZs; PhD in Agricultural Economics (Purdue University)."
  },
  {
    name: "Iryna Sikora",
    photo: "assets/team/iryna.jpg",
    role: "Senior Economist · World Bank Trade, Competitiveness & Business GP (Washington, D.C.)",
    bio: "Specializes in international trade, climate change, and regulatory economics—leading work on Non-Tariff Measures, Quality Infrastructure, and Trade Facilitation for EU regulations such as CBAM and EUDR. Former senior policy roles at Ricardo Energy & Environment, KPMG España, Chile’s Ministry of Energy, and Frontier Economics; PhD in Quantitative Economics (University of Alicante)."
  },
  {
    name: "Klas Sander",
    photo: "assets/team/klas.jpg",
    role: "Senior Environmental Economist · World Bank (Washington, D.C.)",
    bio: "Focuses on forestry, natural resource economics, climate change, and sustainable bioeconomy finance across Africa, Asia, Latin America, and the Pacific. Holds a PhD and MSc in Forestry and Rural Development (University of Göttingen, visiting research at UC Berkeley) and an MSc in Agricultural and Natural Resources Economics (Imperial College London)."
  },
  {
    name: "Olman Serrano",
    photo: "assets/team/olman.jpg",
    role: "Director of Wood Industries · CRS Carbon Revenue Services (Rome)",
    bio: "International tropical forestry and wood industries specialist; former President of ATIBT (2019–2022) and 25-year FAO veteran (Senior Forestry Officer on wood processing & trade, and FAO Representative in Equatorial Guinea and Mozambique). BSc in Woodworking Engineering (Technische Hochschule Rosenheim, Germany)."
  }
];

export function renderTeam(mount) {
  const lang = getLang();
  mount.innerHTML = `
    <div class="container page-wrap">
      <div class="page-header">
        <span class="kicker">${esc(t("teamEyebrow", lang))}</span>
        <div style="display:flex; align-items:center; gap:10px; margin-top:4px;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0E5A68" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
          </svg>
          <h1 style="margin:0;">${esc(t("teamTitle", lang))}</h1>
        </div>
        <p style="margin-top:8px;">${esc(t("teamSub", lang))}</p>
      </div>

      <section class="team-funding-banner">
        ${t("teamBanner", lang)}
      </section>

      <div class="team-grid">
        ${TEAM_MEMBERS.map((m) => `
          <article class="card team-card">
            <div class="team-photo-circle">
              <img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" />
            </div>
            <div class="team-info">
              <h3>${esc(m.name)}</h3>
              <div class="team-role">${esc(m.role)}</div>
              <p class="team-bio">${esc(m.bio)}</p>
            </div>
          </article>
        `).join("")}
      </div>

      <section class="card" style="margin-top:20px;">
        <h2 style="margin:0 0 8px; font-size:1.05rem;">${esc(t("teamFeedbackTitle", lang))}</h2>
        <p style="margin:0; font-size:0.93rem;">
          ${esc(t("teamFeedbackBody", lang))}
          <a href="mailto:andres@worldbankgroup.org" style="font-weight:600;">andres@worldbankgroup.org</a>.
        </p>
      </section>

      <section class="card" style="margin-top:20px;">
        <h2 style="margin:0 0 10px; font-size:1.05rem;">${esc(t("modalTitle", lang))}</h2>
        <div style="font-size:0.9rem; color:var(--ink-muted); display:flex; flex-direction:column; gap:10px;">
          <p style="margin:0;">${esc(t("modalP1", lang))}</p>
          <p style="margin:0;">${esc(t("modalP2", lang))}</p>
          <p style="margin:0;">${esc(t("modalP3", lang))}</p>
          <p style="margin:0;">${esc(t("modalP4", lang))}</p>
          <div class="footer-updated" style="margin-top:4px;">${esc(t("footerUpdated", lang))}</div>
        </div>
      </section>

      <div style="margin-top:22px;">
        <a href="#home" class="btn btn-primary">${esc(t("backToHomeBtn", lang))}</a>
      </div>
    </div>
  `;
}

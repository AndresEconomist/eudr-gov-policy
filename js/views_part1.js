import { commLabel, getContent, getLang, t } from "./i18n.js";
import { MINI_COMMODITY_ICONS } from "./hero_icons.js";
import { COMMODITY_COLORS, esc, fetchJSON, fmtEur, fmtTonnes } from "./utils.js";

// ---------------------------------------------------------------------------
// HOME / SPLASH VIEW (Z-Pattern Split Hero + Interactive Africa Map + 3-Col Pathways)
// ---------------------------------------------------------------------------
export async function renderHome(mount) {
  const lang = getLang();
  mount.innerHTML = `
    <section class="hero-section">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="hero-kicker-pill"><span class="hero-kicker-dot" aria-hidden="true"></span>${esc(t("heroKicker", lang))}</span>
          <h1 class="hero-title">${esc(t("heroTitle", lang))}</h1>
          <p class="hero-sub">${esc(t("heroSub", lang))}</p>
          <div class="hero-cta-row">
            <a href="#why-it-matters/dashboard" class="btn btn-primary">${esc(t("ctaExplore", lang))}</a>
            <a href="#why-it-matters" class="btn btn-secondary">${esc(t("heroSecondary", lang))}</a>
          </div>
          <div class="hero-stats" aria-label="Key trade figures">
            <div class="hero-stat">
              <div class="hero-stat-val">€102.05B</div>
              <div class="hero-stat-lbl">${esc(t("statImports", lang))}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">€21.55B</div>
              <div class="hero-stat-lbl">${esc(t("statPeak", lang))}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">54 · 7</div>
              <div class="hero-stat-lbl">${esc(t("statScope", lang))}</div>
            </div>
          </div>
        </div>
        <div class="hero-media" id="hero-map-box">
          <div style="display:grid; place-items:center; height:100%; color:var(--ink-muted); font-size:0.9rem;">Loading…</div>
        </div>
      </div>
    </section>

    <section class="home-context-band" aria-labelledby="context-heading">
      <div class="container home-context-inner">
        <div class="home-context-lead">
          <span class="kicker" style="margin-bottom:6px;">${esc(t("ctxKicker", lang))}</span>
          <h2 id="context-heading">${esc(t("ctxTitle", lang))}</h2>
          <p>${esc(t("ctxBody", lang))}</p>
        </div>
        <div class="home-context-chips">
          <div class="home-context-chip">
            <strong>${esc(t("ctx1Title", lang))}</strong>
            <span>${esc(t("ctx1Desc", lang))}</span>
          </div>
          <div class="home-context-chip">
            <strong>${esc(t("ctx2Title", lang))}</strong>
            <span>${esc(t("ctx2Desc", lang))}</span>
          </div>
          <div class="home-context-chip">
            <strong>${esc(t("ctx3Title", lang))}</strong>
            <span>${esc(t("ctx3Desc", lang))}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="pathways-section" aria-labelledby="pathways-heading">
      <div class="container">
        <div class="pathways-header">
          <h2 id="pathways-heading" class="section-label" style="margin:0;">${esc(t("pathwaysHeading", lang))}</h2>
          <span class="pathways-session-guide">${t("sessionGuide", lang)}</span>
        </div>
        <div class="grid-3">
          <a href="#why-it-matters" class="card pathway-card pathway-1">
            <div>
              <div class="pathway-top-row">
                <span class="pathway-num">01</span>
                <span class="pathway-meta">${esc(t("p1Meta", lang))}</span>
              </div>
              <h3>${esc(t("p1Title", lang))}</h3>
              <p>${esc(t("p1Desc", lang))}</p>
              <div class="pathway-outcome">${t("p1Outcome", lang)}</div>
            </div>
            <span class="pathway-link">${esc(t("p1Link", lang))}</span>
          </a>

          <a href="#plot-to-port" class="card pathway-card pathway-2">
            <div>
              <div class="pathway-top-row">
                <span class="pathway-num">02</span>
                <span class="pathway-meta">${esc(t("p2Meta", lang))}</span>
              </div>
              <h3>${esc(t("p2Title", lang))}</h3>
              <p>${esc(t("p2Desc", lang))}</p>
              <div class="pathway-outcome">${t("p2Outcome", lang)}</div>
            </div>
            <span class="pathway-link">${esc(t("p2Link", lang))}</span>
          </a>

          <a href="#what-to-do" class="card pathway-card pathway-3">
            <div>
              <div class="pathway-top-row">
                <span class="pathway-num">03</span>
                <span class="pathway-meta">${esc(t("p3Meta", lang))}</span>
              </div>
              <h3>${esc(t("p3Title", lang))}</h3>
              <p>${esc(t("p3Desc", lang))}</p>
              <div class="pathway-outcome">${t("p3Outcome", lang)}</div>
            </div>
            <span class="pathway-link">${esc(t("p3Link", lang))}</span>
          </a>
        </div>

        <div class="ref-desk-strip" aria-label="Quick reference pages">
          <a href="#lessons" class="ref-desk-card">
            <div>
              <div class="ref-desk-kicker">${esc(t("refKicker", lang))}</div>
              <strong>${esc(t("ref1Title", lang))}</strong>
              <span class="ref-desk-desc">${esc(t("ref1Desc", lang))}</span>
            </div>
            <span class="ref-desk-arrow">${esc(t("ref1Link", lang))}</span>
          </a>
          <a href="#cases" class="ref-desk-card">
            <div>
              <div class="ref-desk-kicker">${esc(t("refKicker", lang))}</div>
              <strong>${esc(t("ref2Title", lang))}</strong>
              <span class="ref-desk-desc">${esc(t("ref2Desc", lang))}</span>
            </div>
            <span class="ref-desk-arrow">${esc(t("ref2Link", lang))}</span>
          </a>
        </div>

        <div class="callout takeaway-banner">
          <div class="takeaway-text">${t("takeaway", lang)}</div>
          <a href="#cases" class="takeaway-link">${esc(t("takeawayLink", lang))}</a>
        </div>
      </div>
    </section>
  `;

  // Hydrate interactive Africa Hero Map:
  // Left legend = 10-year EU imports from Africa by commodity with proportional share bars + click filter
  // Right map = editorial choropleth Africa SVG (teal exposure ramp by default, commodity ramp when filtered, dashed Western Sahara)
  // Tooltip = locked while pointer moves into it so user can click "Open dashboard ->"
  const mapBox = mount.querySelector("#hero-map-box");
  const [overview, mapData] = await Promise.all([
    fetchJSON("data/africa_overview.json"),
    fetchJSON("data/africa_eu_map.json"),
  ]);
  const byIso = new Map(overview.countries.map((c) => [c.iso3, c]));

  // Sum 10-year Africa -> EU-27 imports by commodity directly from overview.africa_annual
  const commTotals = { Cocoa: 0, Coffee: 0, Wood: 0, Rubber: 0, "Oil Palm": 0, Soya: 0, Cattle: 0 };
  for (const yr of overview.africa_annual) {
    for (const [cm, val] of Object.entries(yr.commodities || {})) {
      commTotals[cm] = (commTotals[cm] || 0) + val;
    }
  }
  const commSorted = Object.entries(commTotals).sort((a, b) => b[1] - a[1]);
  const maxBarVal = commSorted[0] ? commSorted[0][1] : 1;

  // 5-tier botanical teal ramp for % of covered-commodity exports sold to EU (WITS 2022-25)
  function dependenceShareFill(pct) {
    if (pct === null || pct === undefined) return "#ECEAE4";
    if (pct < 10) return "#E6ECEB";
    if (pct < 25) return "#CBE0DE";
    if (pct < 45) return "#8FBEBC";
    if (pct < 60) return "#3F8792";
    return "#0E5A68";
  }

  // 5-tier botanical teal ramp for total 10-year EUDR export value (€)
  function defaultExposureFill(val) {
    if (!val || val < 1e6) return "#E6ECEB";
    if (val < 5e7) return "#CBE0DE";
    if (val < 5e8) return "#8FBEBC";
    if (val < 3e9) return "#3F8792";
    return "#0E5A68";
  }

  let mapMode = "value"; // "value" (10-yr €) default | "share" (% of covered-commodity exports sold to EU, WITS 2022-25)
  let selectedComm = null; // Optional clickable commodity filter on Homepage legend

  function drawHeroMap() {
    const activeTotal = selectedComm ? commTotals[selectedComm] : overview.meta.total_10yr_eur;
    const maxCommVal = selectedComm
      ? Math.max(...overview.countries.map((c) => (c.commodities_10yr || {})[selectedComm] || 0), 1)
      : 1;

    const scaleSwatches = selectedComm
      ? [0.22, 0.4, 0.6, 0.8, 1].map((op) => `<span style="background:${COMMODITY_COLORS[selectedComm]}; opacity:${op};"></span>`).join("")
      : ["#E6ECEB", "#CBE0DE", "#8FBEBC", "#3F8792", "#0E5A68"].map((hex) => `<span style="background:${hex};"></span>`).join("");

    const scaleTitle = selectedComm
      ? esc(commLabel(selectedComm, lang))
      : esc(t(mapMode === "share" ? "scaleLabelShare" : "scaleLabelAll", lang));
    const scaleLowLbl = selectedComm || mapMode === "value" ? esc(t("scaleLow", lang)) : "0%";
    const scaleHighLbl = selectedComm || mapMode === "value" ? esc(t("scaleHigh", lang)) : "60%+";

    mapBox.innerHTML = `
      <div class="hero-legend-panel">
        <div class="hero-legend-head">
          <div class="hero-legend-title">${selectedComm ? `${esc(commLabel(selectedComm, lang))}` : esc(t("legendTitle", lang))}</div>
          <div class="hero-legend-period">2016–2025 · EU-27</div>
          <div class="hero-legend-total">${fmtEur(activeTotal)}</div>
          <div class="hero-legend-hint">${esc(selectedComm ? t("legendHintActive", lang) : t("legendHint", lang))}</div>
          ${selectedComm ? `<button type="button" class="hero-legend-reset" id="hero-legend-reset">× ${esc(t("legendReset", lang))}</button>` : ""}
        </div>
        <div class="hero-legend-list">
          ${commSorted.map(([cm, val]) => {
            const pctWidth = Math.max(3, (100 * val) / maxBarVal).toFixed(1);
            const color = COMMODITY_COLORS[cm] || "#0E5A68";
            return `
              <button type="button" class="hero-legend-item ${selectedComm === cm ? "is-active" : ""}" data-hcomm="${esc(cm)}">
                <div class="hero-legend-row-top">
                  <span class="hero-legend-left">${MINI_COMMODITY_ICONS[cm] || ""}<span>${esc(commLabel(cm, lang))}</span></span>
                  <span class="hero-legend-val">${fmtEur(val)}</span>
                </div>
                <div class="hero-legend-bar-track" aria-hidden="true">
                  <span class="hero-legend-bar-fill" style="width:${pctWidth}%; background:${color};"></span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>
      <div class="hero-svg-stage" id="hero-svg-stage">
        <div class="hero-map-toggle" role="group" aria-label="Map shading metric">
          <button type="button" class="hero-map-toggle-btn ${!selectedComm && mapMode === "value" ? "active" : ""}" data-hmode="value">${esc(t("mapModeValue", lang))}</button>
          <button type="button" class="hero-map-toggle-btn ${!selectedComm && mapMode === "share" ? "active" : ""}" data-hmode="share">${esc(t("mapModeShare", lang))}</button>
        </div>
        <svg viewBox="-4 -6 568 588" preserveAspectRatio="xMidYMid meet" role="img"
             aria-label="Interactive map of Africa shaded by 10-year EUDR export value to the EU-27. Hover any country to inspect its 10-year EUDR export composition to the EU-27.">
          <g>
            ${Object.entries(mapData.paths).map(([iso, d]) => {
              if (iso === "ESH") return `<path d="${d}" class="hero-esh-region" data-iso="ESH" />`;
              const c = byIso.get(iso);
              let styleAttr = "";
              if (selectedComm) {
                const cv = (c && c.commodities_10yr && c.commodities_10yr[selectedComm]) || 0;
                if (cv > 1e6) {
                  const ratio = Math.min(1, Math.pow(cv / maxCommVal, 0.42));
                  const op = (0.28 + 0.72 * ratio).toFixed(2);
                  styleAttr = `style="fill:${COMMODITY_COLORS[selectedComm]}; fill-opacity:${op};"`;
                } else {
                  styleAttr = `style="fill:#E6ECEB;"`;
                }
              } else if (mapMode === "share") {
                const sh = c ? c.wits_eudr_eu_share_pct : null;
                styleAttr = `style="fill:${dependenceShareFill(sh)};"`;
              } else {
                const tot = (c && c.eudr_10yr_eur) || 0;
                styleAttr = `style="fill:${defaultExposureFill(tot)};"`;
              }
              return `<path d="${d}" class="hero-af-country" ${styleAttr} data-iso="${iso}" />`;
            }).join("")}
          </g>
        </svg>
        <div class="hero-map-scale" aria-hidden="true">
          <span class="hero-map-scale-label">${scaleTitle}</span>
          <span class="hero-map-scale-ramp">
            <span>${scaleLowLbl}</span>
            <span class="hero-map-scale-swatches">${scaleSwatches}</span>
            <span>${scaleHighLbl}</span>
          </span>
        </div>
        <div class="hero-map-tip" id="hero-map-tip"></div>
      </div>
    `;

    mapBox.querySelectorAll("[data-hmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mapMode = btn.getAttribute("data-hmode");
        selectedComm = null;
        drawHeroMap();
      });
    });

    const resetBtn = mapBox.querySelector("#hero-legend-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        selectedComm = null;
        drawHeroMap();
      });
    }

    mapBox.querySelectorAll("[data-hcomm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cm = btn.getAttribute("data-hcomm");
        selectedComm = selectedComm === cm ? null : cm;
        drawHeroMap();
      });
    });

    const stage = mapBox.querySelector("#hero-svg-stage");
    const tip = mapBox.querySelector("#hero-map-tip");
    let activeIso = null;
    let pointerInTip = false;
    let hideTimer = null;

    function showTooltipFor(iso, clientX, clientY) {
      const c = byIso.get(iso);
      if (!c) return;
      if (activeIso === iso && tip.style.display === "block") return;

      activeIso = iso;
      stage.querySelectorAll(".hero-af-country").forEach((p) => {
        p.classList.toggle("is-hovered", p.getAttribute("data-iso") === iso);
      });

      const rect = stage.getBoundingClientRect();
      const tot = c.eudr_10yr_eur || 0;
      const entries = Object.entries(c.commodities_10yr || {})
        .filter(([, v]) => v > 0)
        .sort((a, b) => b[1] - a[1]);

      const barHtml = tot > 0
        ? `<div class="hero-tip-bar">${entries.map(([cm, v]) => `<span style="width:${(100 * v / tot).toFixed(1)}%; background:${COMMODITY_COLORS[cm] || "#0E5A68"};"></span>`).join("")}</div>`
        : "";

      const rowsHtml = entries.length
        ? entries.slice(0, 5).map(([cm, v]) => {
            const pct = tot > 0 ? ((100 * v) / tot).toFixed(1) : "0.0";
            const hi = selectedComm === cm ? "font-weight:700; color:#7DD3FC;" : "";
            return `
              <div class="hero-tip-row" style="${hi}">
                <span><i class="hero-tip-dot" style="background:${COMMODITY_COLORS[cm] || "#0E5A68"};"></i>${esc(commLabel(cm, lang))}</span>
                <span><strong>${fmtEur(v)}</strong> (${pct}%)</span>
              </div>
            `;
          }).join("")
        : `<div style="color:#CBD5E1; margin-top:4px;">—</div>`;

      const targetHref = selectedComm
        ? `#why-it-matters/dashboard/${iso}/${encodeURIComponent(selectedComm)}`
        : `#why-it-matters/dashboard/${iso}`;

      const hasWits = c.wits_eudr_eu_share_pct !== null && c.wits_eudr_eu_share_pct !== undefined;
      const witsShareStr = hasWits ? `${Number(c.wits_eudr_eu_share_pct).toFixed(1)}%` : "—";
      const headerMetric = mapMode === "share" ? witsShareStr : fmtEur(tot);
      const subLine = hasWits
        ? `${witsShareStr} ${esc(t("ofEuExports", lang))} (2022–25)${mapMode === "share" ? ` · ${fmtEur(tot)} (2016–25)` : ""}`
        : `${fmtEur(tot)} (2016–2025)`;

      tip.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
          <strong style="font-size:0.9rem;">${esc(c.name)}</strong>
          <span style="color:#7DD3FC; font-weight:700;">${headerMetric}</span>
        </div>
        <div style="font-size:0.71rem; color:#CBD5E1;">${subLine}</div>
        ${barHtml}
        ${rowsHtml}
        <a class="hero-tip-link" href="${targetHref}">${esc(t("openDash", lang))} ${esc(c.name)}${selectedComm ? ` (${esc(commLabel(selectedComm, lang))})` : ""} ${esc(t("dashboardWord", lang))}</a>
      `;

      tip.style.display = "block";
      const tipW = 235;
      const tipH = tip.offsetHeight || 165;
      const relX = clientX - rect.left;
      const relY = clientY - rect.top;
      const left = Math.min(rect.width - tipW - 6, Math.max(6, relX + 8));
      const top = Math.min(rect.height - tipH - 6, Math.max(6, relY - 12));
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
    }

    function scheduleHide() {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!pointerInTip) {
          tip.style.display = "none";
          activeIso = null;
          stage.querySelectorAll(".hero-af-country").forEach((p) => p.classList.remove("is-hovered"));
        }
      }, 180);
    }

    tip.addEventListener("mouseenter", () => { pointerInTip = true; clearTimeout(hideTimer); });
    tip.addEventListener("mouseleave", () => { pointerInTip = false; scheduleHide(); });

    stage.querySelectorAll(".hero-af-country").forEach((el) => {
      const iso = el.getAttribute("data-iso");
      el.addEventListener("mouseenter", (e) => {
        if (pointerInTip) return;
        clearTimeout(hideTimer);
        showTooltipFor(iso, e.clientX, e.clientY);
      });
      el.addEventListener("mouseleave", () => { scheduleHide(); });
      el.addEventListener("click", () => {
        window.location.hash = selectedComm
          ? `#why-it-matters/dashboard/${iso}/${encodeURIComponent(selectedComm)}`
          : `#why-it-matters/dashboard/${iso}`;
      });
    });
  }
  drawHeroMap();
}

// ---------------------------------------------------------------------------
// PART 1: WHY IT MATTERS (Briefing/Glossary | Country Dashboard | Africa Map)
// ---------------------------------------------------------------------------
export async function renderPart1(mount, subRoute = "briefing", selectedIso = "CIV", selectedComm = "All") {
  const lang = getLang();
  const tab = ["briefing", "dashboard", "africa"].includes(subRoute) ? subRoute : "briefing";
  const p1Title = lang === "fr" ? "Ce que le RDUE implique pour les exportations africaines" : lang === "es" ? "Qué implica el EUDR para las exportaciones africanas" : "What the EUDR Means for African Exports";
  const p1Sub = lang === "fr" ? "Comprenez les règles clés en moins de 10 minutes ou consultez directement le profil 2016–2025 de votre pays." : lang === "es" ? "Comprenda las reglas clave en menos de 10 minutos o consulte directamente el perfil 2016–2025 de su país." : "Understand the regulation's core rules in under 10 minutes, or jump straight to your country's 2016–2025 EU-27 exposure profile.";
  const t1 = lang === "fr" ? "1. Introduction et glossaire (~8 min)" : lang === "es" ? "1. Introducción y glosario (~8 min)" : "1. Briefing &amp; Glossary (~8 min)";
  const t2 = lang === "fr" ? "2. Tableau d’exposition par pays" : lang === "es" ? "2. Panel de exposición por país" : "2. Country Exposure Dashboard";
  const t3 = lang === "fr" ? "3. Carte globale de l’Afrique" : lang === "es" ? "3. Mapa general de África" : "3. Africa Overview Map";

  const p1GoalHead = lang === "fr" ? "Votre objectif" : lang === "es" ? "Su objetivo" : "Your goal";
  const p1GoalBody = lang === "fr" ? "Comprendre les 3 règles du RDUE et chiffrer l’exposition de vos exportations vers l’UE (2016–2025)." : lang === "es" ? "Comprender las 3 reglas del EUDR y medir la exposición de sus exportaciones a la UE (2016–2025)." : "Understand the 3 core EUDR rules and pull your country’s 2016–2025 EU export exposure.";
  const p1NavHead = lang === "fr" ? "Quel onglet choisir ?" : lang === "es" ? "¿Qué pestaña elegir?" : "Which tab should you pick?";
  const p1NavBody = lang === "fr" ? "Nouveau sur le sujet ? Commencez par <strong>l’onglet 1</strong> (~8 min). Besoin de chiffres pour une note ? Allez directement à <strong>l’onglet 2</strong>." : lang === "es" ? "¿Nuevo en el tema? Empiece por la <strong>pestaña 1</strong> (~8 min). ¿Necesita datos para una nota? Vaya directo a la <strong>pestaña 2</strong>." : "New to the EUDR? Start with <strong>Tab 1</strong> (~8 min). Need numbers for a memo? Jump straight to <strong>Tab 2</strong>.";

  mount.innerHTML = `
    <div class="container page-wrap">
      <div class="page-header">
        <span class="kicker">1 · ${esc(t("navWhy", lang))}</span>
        <h1>${p1Title}</h1>
        <p>${p1Sub}</p>
      </div>

      <div class="section-guide-bar">
        <div><strong>${p1GoalHead}</strong>${p1GoalBody}</div>
        <div><strong>${p1NavHead}</strong>${p1NavBody}</div>
      </div>

      <div class="sub-tabs" role="tablist" aria-label="Part 1 sections">
        <button class="tab-btn ${tab === "briefing" ? "active" : ""}" data-tab="briefing">${t1}</button>
        <button class="tab-btn ${tab === "dashboard" ? "active" : ""}" data-tab="dashboard">${t2}</button>
        <button class="tab-btn ${tab === "africa" ? "active" : ""}" data-tab="africa">${t3}</button>
      </div>

      <div id="part1-body">Loading...</div>
    </div>
  `;

  mount.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-tab");
      window.location.hash = next === "briefing" ? "#why-it-matters" : `#why-it-matters/${next}`;
    });
  });

  const body = mount.querySelector("#part1-body");
  if (tab === "briefing") {
    await renderBriefingTab(body);
  } else if (tab === "dashboard") {
    await renderDashboardTab(body, selectedIso, selectedComm || "All");
  } else {
    await renderAfricaOverviewTab(body);
  }
}

async function renderBriefingTab(body) {
  const lang = getLang();
  const { GLOSSARY, INTRO_SCREENS } = getContent(lang);
  const links = await fetchJSON("data/official_links.json");
  let screenIdx = 0;

  const glTitle = lang === "fr" ? "Glossaire préparatoire : 10 termes clés (facultatif)" : lang === "es" ? "Glosario previo: 10 términos clave (opcional)" : "Pre-Training Glossary: 10 Terms You Will Meet (Optional — click to expand)";
  const skipLbl = lang === "fr" ? "Passer au tableau pays →" : lang === "es" ? "Ir al panel de país →" : "Skip straight to Country Dashboard →";
  const prevLbl = lang === "fr" ? "← Précédent" : lang === "es" ? "← Anterior" : "← Previous";
  const nextLbl = lang === "fr" ? "Écran suivant →" : lang === "es" ? "Siguiente pantalla →" : "Next screen →";
  const endLbl = lang === "fr" ? "Explorer les données de votre pays →" : lang === "es" ? "Explorar los datos de su país →" : "Explore your country's data →";
  const chkTitle = lang === "fr" ? "Vérification rapide" : lang === "es" ? "Comprobación rápida" : "Quick Decision Check";
  const basisLbl = lang === "fr" ? "Base juridique :" : lang === "es" ? "Base jurídica:" : "Legal basis:";

  function draw() {
    const s = INTRO_SCREENS[screenIdx];
    body.innerHTML = `
      <details class="theme-sec" style="margin-bottom:20px;">
        <summary>
          <span>${glTitle}</span>
          <span class="badge badge-teal">${GLOSSARY.length}</span>
        </summary>
        <div class="sec-body">
          <div class="grid-2" style="gap:12px;">
            ${GLOSSARY.map((g) => `
              <div style="border:1px solid var(--border); border-radius:8px; padding:12px 14px; background:var(--bg-canvas);">
                <div style="display:flex; justify-content:space-between; gap:8px; align-items:baseline;">
                  <strong>${esc(g.term)}</strong>
                  <span style="font-size:0.75rem; color:var(--ink-muted);">${esc(g.cite)}</span>
                </div>
                <p style="margin:6px 0 0; font-size:0.9rem; color:var(--ink-muted);">${esc(g.def)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </details>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span class="badge badge-teal">${esc(s.tag)}</span>
          <a href="#why-it-matters/dashboard" class="btn btn-ghost btn-sm">${skipLbl}</a>
        </div>
        <h2 style="margin:6px 0 10px; font-size:1.45rem;">${esc(s.title)}</h2>
        <p style="font-weight:600; font-size:1.05rem; color:var(--accent); margin:0 0 12px;">${esc(s.keyIdea)}</p>
        <p class="prose" style="margin:0 0 12px;">${esc(s.body)}</p>
        <p style="font-size:0.82rem; color:var(--ink-muted); margin:0 0 20px;"><strong>${basisLbl}</strong> ${esc(s.cite)}</p>

        <div style="background:var(--bg-subtle); border-radius:10px; padding:16px 18px; margin-bottom:20px;">
          <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:var(--ink-muted); margin-bottom:6px;">${chkTitle}</div>
          <p style="margin:0 0 12px; font-weight:600;">${esc(s.check.prompt)}</p>
          <div style="display:flex; flex-direction:column; gap:8px;" id="check-opts">
            ${s.check.options.map((o, idx) => `
              <button class="btn btn-secondary" style="justify-content:flex-start; text-align:left; height:auto; padding:10px 14px;" data-opt="${idx}">
                ${esc(o.label)}
              </button>
            `).join("")}
          </div>
          <div id="check-feedback" style="margin-top:12px;"></div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <button class="btn btn-secondary" id="prev-scr" ${screenIdx === 0 ? "disabled" : ""}>${prevLbl}</button>
          <div style="display:flex; gap:6px;">
            ${INTRO_SCREENS.map((_, i) => `
              <button class="tab-btn ${i === screenIdx ? "active" : ""}" style="min-height:36px; min-width:36px; padding:0 10px;" data-jump="${i}">${i + 1}</button>
            `).join("")}
          </div>
          ${screenIdx < INTRO_SCREENS.length - 1
            ? `<button class="btn btn-primary" id="next-scr">${nextLbl}</button>`
            : `<a href="#why-it-matters/dashboard" class="btn btn-primary">${endLbl}</a>`
          }
        </div>
      </div>

      <div class="card" style="margin-top:20px;">
        <h3 style="margin:0 0 8px; font-size:1.05rem;">Official Legal Texts &amp; European Commission Portals</h3>
        <p style="margin:0 0 12px; font-size:0.9rem; color:var(--ink-muted);">All provisions above cite primary official instruments (accessed ${esc(links.accessed_date)}):</p>
        <div class="grid-2" style="gap:10px;">
          ${links.instruments.slice(0, 4).map((ins) => `
            <a href="${esc(ins.url)}" target="_blank" rel="noopener noreferrer" style="padding:10px 12px; border:1px solid var(--border); border-radius:8px; text-decoration:none; color:var(--ink); background:var(--bg-canvas);">
              <strong style="color:var(--accent); font-size:0.92rem;">${esc(ins.title)} ↗</strong>
              <div style="font-size:0.8rem; color:var(--ink-muted); margin-top:2px;">${esc(ins.date)} · ${esc(ins.weight)}</div>
            </a>
          `).join("")}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-opt]").forEach((b) => {
      b.addEventListener("click", () => {
        const opt = s.check.options[Number(b.getAttribute("data-opt"))];
        const fb = body.querySelector("#check-feedback");
        fb.innerHTML = `<div class="callout ${opt.correct ? "" : "callout-warn"}" style="margin:0;">${esc(opt.feedback)}</div>`;
      });
    });
    const prev = body.querySelector("#prev-scr");
    if (prev) prev.addEventListener("click", () => { if (screenIdx > 0) { screenIdx--; draw(); } });
    const next = body.querySelector("#next-scr");
    if (next) next.addEventListener("click", () => { if (screenIdx < INTRO_SCREENS.length - 1) { screenIdx++; draw(); } });
    body.querySelectorAll("[data-jump]").forEach((b) => {
      b.addEventListener("click", () => { screenIdx = Number(b.getAttribute("data-jump")); draw(); });
    });
  }
  draw();
}

async function renderDashboardTab(body, initialIso, initialComm = "All") {
  const lang = getLang();
  const { THEMES } = getContent(lang);
  const overview = await fetchJSON("data/africa_overview.json");
  const sortedCountries = [...overview.countries].sort((a, b) => a.name.localeCompare(b.name));
  let currentIso = sortedCountries.some((c) => c.iso3 === initialIso) ? initialIso : "CIV";
  let currentComm = initialComm || "All";
  let chartMetric = "eur"; // "eur" or "tonnes"

  async function loadAndDrawCountry(iso3, comm = currentComm) {
    currentIso = iso3;
    const data = await fetchJSON(`data/countries/${iso3}.json`);
    const ov = data.overview;
    const availComms = Object.keys(data.by_commodity || {});
    currentComm = comm !== "All" && availComms.includes(comm) ? comm : "All";

    const isFiltered = currentComm !== "All";
    const cObj = isFiltered ? data.by_commodity[currentComm] : null;
    const isWoodView = currentComm === "Wood" || (!isFiltered && ov.top_commodity === "Wood");

    const tierBadge = ov.eu_risk_tier === "low"
      ? `<span class="badge badge-low">EU Tier: Low Risk (Impl. Reg. 2025/1093 · 1% checks)</span>`
      : `<span class="badge badge-standard">EU Tier: Standard Risk (Impl. Reg. 2025/1093 · 3% checks)</span>`;

    // Active series, stages, and destinations (All vs. Isolated Commodity)
    const yrs = isFiltered
      ? cObj.annual.map((a) => ({ year: a.year, eudr_eur: a.eur, eudr_tonnes: a.tonnes }))
      : data.annual;
    const stages = isFiltered ? cObj.stages : data.stages;
    const destinations = isFiltered ? cObj.destinations : data.destinations;

    const getVal = (y) => (chartMetric === "tonnes" ? y.eudr_tonnes : y.eudr_eur);
    const fmtVal = (v) => (chartMetric === "tonnes" ? fmtTonnes(v) : fmtEur(v));
    const maxV = Math.max(...yrs.map(getVal), 1);
    const W = 560, H = 210, padL = 54, padR = 14, padT = 20, padB = 28;
    const chartW = W - padL - padR, chartH = H - padT - padB;
    const barW = chartW / yrs.length * 0.64;
    const stepX = chartW / yrs.length;
    const barAccent = isFiltered ? (COMMODITY_COLORS[currentComm] || "#0E5A68") : "#0E5A68";

    const svgBars = yrs.map((y, idx) => {
      const val = getVal(y);
      const h = (val / maxV) * chartH;
      const x = padL + idx * stepX + (stepX - barW) / 2;
      const yy = padT + chartH - h;
      const fill = y.year >= 2024 ? barAccent : (isFiltered ? barAccent : "#5A939E");
      const op = y.year >= 2024 ? "1" : "0.68";
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${fill}" fill-opacity="${op}">
            <title>${y.year}: ${fmtEur(y.eudr_eur)} (${fmtTonnes(y.eudr_tonnes)})</title>
          </rect>
          <text x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#4A5966">${y.year}</text>
        </g>
      `;
    }).join("");

    const cutX = padL + 4.5 * stepX;
    const topStageMax = Math.max(...stages.map((s) => s.value_eur), 1);
    const topDestMax = Math.max(...destinations.map((d) => d.value_eur), 1);
    const total10Tonnes = yrs.reduce((s, y) => s + (y.eudr_tonnes || 0), 0);

    const kpi1Val = isFiltered ? fmtEur(cObj.total_10yr_eur) : fmtEur(ov.eudr_10yr_eur);
    const kpi1Sub = isFiltered
      ? `${cObj.peer_pct}th percentile among African ${currentComm} exporters`
      : `${ov.overall_peer_pct}th percentile among African peers`;
    const kpi2Val = isFiltered ? fmtEur(cObj.total_2025_eur) : fmtEur(ov.eudr_2025_eur);
    const kpi2Sub = isFiltered
      ? `10-yr physical volume: ${fmtTonnes(cObj.total_10yr_tonnes)}`
      : `${ov.eudr_2025_share_pct}% of 2025 EU exports (${fmtTonnes(total10Tonnes)} 10-yr)`;
    const hasWitsKpi = ov.wits_eudr_eu_share_pct !== null && ov.wits_eudr_eu_share_pct !== undefined;
    const kpi3Label = isFiltered
      ? `${currentComm} Value-Added Share`
      : (hasWitsKpi ? "EU Share of Covered-Commodity Exports" : "EU-Export Dependency (10-Yr)");
    const kpi3Val = isFiltered
      ? `${cObj.processed_share_pct}%`
      : (hasWitsKpi ? `${ov.wits_eudr_eu_share_pct}%` : `${ov.eudr_10yr_share_pct}%`);
    const kpi3Sub = isFiltered
      ? "Share of processed products vs. raw material (competitiveness)"
      : (hasWitsKpi
        ? `2022–25 WITS · ${ov.wits_eudr_eu_share_of_world_total_pct}% of all exports (every product)`
        : `Share of total EU-27 exports (${fmtEur(ov.total_eu27_10yr_eur)})`);
    const kpi4Label = isFiltered ? `Top ${currentComm} Stage & Gateway` : "Primary Commodity & Gateway";
    const kpi4Val = isFiltered ? (destinations[0]?.country || "—") : (ov.top_commodity || "None");
    const kpi4Sub = isFiltered
      ? `${stages[0]?.stage || "—"} (${destinations[0]?.share_pct || 0}% via ${destinations[0]?.country || "—"})`
      : `Top EU entry: ${ov.top_eu_destination || "—"}`;

    const planHref = `#what-to-do/planner/${esc(currentIso)}${isFiltered ? `/${encodeURIComponent(currentComm)}` : ""}`;

    body.innerHTML = `
      <div class="control-bar">
        <div class="control-group">
          <label for="country-select">African Country:</label>
          <select id="country-select">
            ${sortedCountries.map((c) => `<option value="${esc(c.iso3)}" ${c.iso3 === currentIso ? "selected" : ""}>${esc(c.name)} (${fmtEur(c.eudr_10yr_eur)})</option>`).join("")}
          </select>
        </div>
        <div class="control-group">
          <label for="dash-comm-select">Commodity Focus:</label>
          <select id="dash-comm-select">
            <option value="All" ${currentComm === "All" ? "selected" : ""}>All EUDR Commodities (${fmtEur(ov.eudr_10yr_eur)})</option>
            ${availComms.map((cm) => `<option value="${esc(cm)}" ${currentComm === cm ? "selected" : ""}>${esc(cm)} (${fmtEur(data.by_commodity[cm].total_10yr_eur)})</option>`).join("")}
          </select>
        </div>
        <button class="btn btn-secondary btn-sm" id="worked-example-btn">Forestry Example: Cameroon (Wood)</button>
        <a href="${planHref}" class="btn btn-primary btn-sm" style="margin-left:auto;">Build Ministerial Plan for ${esc(ov.name)} →</a>
      </div>

      ${isWoodView ? `
        <div class="callout" style="margin-bottom:18px; border-left-color:#2D6A4F; background:#EAF4EF;">
          <strong>What's Different for Wood &amp; Forestry under EUDR:</strong>
          (1) <strong>Forest degradation (Art. 2(7))</strong> applies uniquely to wood (converting primary/naturally regenerating forest into plantations is prohibited after 31 Dec 2020);
          (2) <strong>No June 2027 grace period</strong> for micro/small wood operators previously covered by the EU Timber Regulation — enforcement begins <strong>30 December 2026</strong>;
          (3) <strong>FLEGT licences</strong> satisfy Art. 3(b) legality only, NOT geolocation or deforestation-free proof.
        </div>
      ` : ""}

      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
        <div>
          <h2 style="margin:0; font-size:1.5rem;">
            ${esc(ov.name)} ${isFiltered ? `· <span style="color:${barAccent};">${esc(currentComm)} Sector</span>` : ""}
            <span style="font-weight:400; color:var(--ink-muted); font-size:1rem;">(${esc(ov.region)})</span>
          </h2>
        </div>
        ${tierBadge}
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">10-Year ${isFiltered ? esc(currentComm) : "EUDR"} Exports (2016–2025)</div>
          <div class="kpi-val">${kpi1Val}</div>
          <div class="kpi-sub">${esc(kpi1Sub)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">2025 ${isFiltered ? esc(currentComm) : "EUDR"} Exports at Risk</div>
          <div class="kpi-val">${kpi2Val}</div>
          <div class="kpi-sub">${esc(kpi2Sub)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${esc(kpi3Label)}</div>
          <div class="kpi-val">${kpi3Val}</div>
          <div class="kpi-sub">${esc(kpi3Sub)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${esc(kpi4Label)}</div>
          <div class="kpi-val" style="font-size:1.25rem;">${esc(kpi4Val)}</div>
          <div class="kpi-sub">${esc(kpi4Sub)}</div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:24px;">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
            <h3 style="margin:0; font-size:1.05rem;">How It Is Changing (2016–2025)</h3>
            <div style="display:flex; gap:4px;">
              <button class="tab-btn ${chartMetric === "eur" ? "active" : ""}" id="m-eur" style="min-height:30px; padding:0 10px; font-size:0.78rem;">Value (€)</button>
              <button class="tab-btn ${chartMetric === "tonnes" ? "active" : ""}" id="m-ton" style="min-height:30px; padding:0 10px; font-size:0.78rem;">Volume (t)</button>
            </div>
          </div>
          <p style="margin:0 0 10px; font-size:0.84rem; color:var(--ink-muted);">EU-27 mirror imports (${chartMetric === "eur" ? "CIF, EUR" : "Net Mass, metric tonnes"}). Dashed line marks 31 Dec 2020 cut-off.</p>
          <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto;" role="img" aria-label="2016 to 2025 annual EUDR export chart">
            <line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="#B8C4CE" stroke-width="1"/>
            <line x1="${cutX.toFixed(1)}" y1="${padT}" x2="${cutX.toFixed(1)}" y2="${padT + chartH}" stroke="#B84A27" stroke-dasharray="4 3" stroke-width="1.3"/>
            <text x="${(cutX + 4).toFixed(1)}" y="${padT + 11}" font-size="9.5" font-weight="bold" fill="#B84A27">Dec 2020 Cut-off</text>
            <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="9.5" fill="#4A5966">${fmtVal(maxV)}</text>
            <text x="${padL - 6}" y="${padT + chartH}" text-anchor="end" font-size="9.5" fill="#4A5966">0</text>
            ${svgBars}
          </svg>
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px; font-size:1.05rem;">What It Sells (Processing &amp; Value-Added Mix, 2016–2025)</h3>
          <p style="margin:0 0 14px; font-size:0.84rem; color:var(--ink-muted);">Derived from HS6 Annex I subheadings; separates raw vs. higher-value processed exports.</p>
          ${stages.length ? stages.slice(0, 7).map((st) => `
            <div class="bar-row">
              <div style="font-size:0.82rem; line-height:1.25;"><strong>${esc(st.stage)}</strong><br><span style="color:var(--ink-muted); font-size:0.76rem;">${esc(st.commodity)} · ${fmtTonnes(st.tonnes)}</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.max(3, 100 * st.value_eur / topStageMax)}%; background:${COMMODITY_COLORS[st.commodity] || "#0E5A68"};"></div></div>
              <div style="text-align:right; font-weight:600; font-size:0.84rem;">${fmtEur(st.value_eur)}</div>
            </div>
          `).join("") : `<p style="color:var(--ink-muted);">No in-scope EUDR exports recorded to the EU-27 during 2016–2025.</p>`}
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:24px;">
        <div class="card">
          <h3 style="margin:0 0 6px; font-size:1.05rem;">Where It Goes (${isFiltered ? esc(currentComm) : "All EUDR"} EU-27 Gateways)</h3>
          <p style="margin:0 0 14px; font-size:0.84rem; color:var(--ink-muted);">First EU Member State of customs clearance (note Rotterdam/Antwerp port-of-entry hub effect).</p>
          ${destinations.length ? destinations.slice(0, 7).map((d) => `
            <div class="bar-row">
              <div style="font-weight:600; font-size:0.86rem;">${esc(d.country)}</div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.max(3, 100 * d.value_eur / topDestMax)}%; background:${barAccent};"></div></div>
              <div style="text-align:right; font-size:0.84rem;"><strong>${fmtEur(d.value_eur)}</strong> (${d.share_pct}%)</div>
            </div>
          `).join("") : `<p style="color:var(--ink-muted);">No EU-27 destinations recorded.</p>`}
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px; font-size:1.05rem;">What the Data Suggests (Signals &amp; Themes)</h3>
          <p style="margin:0 0 12px; font-size:0.84rem; color:var(--ink-muted);">Signals point to readiness themes—not verdicts. ${esc(data.mirror_data_note)}</p>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${data.signals.map((sig) => {
              const th = THEMES.find((t) => t.id === sig.theme) || THEMES[0];
              return `
                <div style="border-left:4px solid ${th.color}; background:var(--bg-canvas); padding:10px 14px; border-radius:0 8px 8px 0;">
                  <div style="font-size:0.76rem; font-weight:700; color:${th.color}; text-transform:uppercase;">Theme ${th.num}: ${esc(th.name)}</div>
                  <strong style="font-size:0.93rem;">${esc(sig.title)}</strong>
                  <p style="margin:4px 0 6px; font-size:0.85rem; color:var(--ink-muted);">${esc(sig.detail)}</p>
                  <a href="#plot-to-port/${th.id}" style="font-size:0.83rem; font-weight:600;">Open Theme ${th.num} guide →</a>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>

      <p style="font-size:0.8rem; color:var(--ink-muted);">
        <strong>Sources:</strong> Eurostat Comext (DS-045409), EU-27 bilateral mirror imports (CIF, EUR), 2016–2025; UN Comtrade via World Bank WITS (HS 2022 mirror imports, 2022–2025) for the EU’s share of each country’s exports in EUDR-covered commodities. Scope: Consolidated EUDR Annex I HS6. Removed 2025/2026 codes (${fmtEur(data.scope_context.removed_2025_2026_10yr_eur)}) and Dec 2027 additions (${fmtEur(data.scope_context.added_2026_eff_2027_10yr_eur)}) tracked separately.
      </p>

      <div class="next-step-footer">
        <div class="next-step-footer-text">
          <strong>Next step:</strong> Follow your top commodity across the 6 compliance stages—or jump straight to building your country’s Action Plan.
        </div>
        <div class="next-step-footer-actions">
          <a href="#plot-to-port" class="btn btn-primary btn-sm">Open 6-Stage Playbook →</a>
          <a href="#what-to-do/planner/${currentIso}" class="btn btn-secondary btn-sm">Build Action Plan for ${esc(ov.name)} →</a>
        </div>
      </div>
    `;

    body.querySelector("#country-select").addEventListener("change", (e) => {
      loadAndDrawCountry(e.target.value, currentComm);
    });
    body.querySelector("#dash-comm-select").addEventListener("change", (e) => {
      loadAndDrawCountry(currentIso, e.target.value);
    });
    body.querySelector("#m-eur").addEventListener("click", () => { chartMetric = "eur"; loadAndDrawCountry(currentIso, currentComm); });
    body.querySelector("#m-ton").addEventListener("click", () => { chartMetric = "tonnes"; loadAndDrawCountry(currentIso, currentComm); });
    body.querySelector("#worked-example-btn").addEventListener("click", () => {
      loadAndDrawCountry("CMR", "Wood");
    });
  }

  await loadAndDrawCountry(currentIso, currentComm);
}

async function renderAfricaOverviewTab(body) {
  const [overview, mapData] = await Promise.all([
    fetchJSON("data/africa_overview.json"),
    fetchJSON("data/africa_eu_map.json")
  ]);

  let metric = "value"; // "value" or "share"
  const byIso = new Map(overview.countries.map((c) => [c.iso3, c]));

  function colorFor(c) {
    if (!c || c.eudr_10yr_eur <= 0) return "#E9ECEF";
    if (metric === "value") {
      const m = c.eudr_10yr_eur / 1e6;
      if (m >= 10000) return "#093047";
      if (m >= 3000) return "#135D73";
      if (m >= 1000) return "#2A878C";
      if (m >= 250) return "#5CB5AC";
      if (m >= 50) return "#A8DAD2";
      return "#E6F4F1";
    } else {
      const s = c.wits_eudr_eu_share_pct;
      if (s === null || s === undefined) return "#ECEAE4";
      if (s >= 60) return "#6A1624";
      if (s >= 45) return "#A43426";
      if (s >= 30) return "#CF6432";
      if (s >= 15) return "#E89A52";
      if (s >= 5) return "#F4CE93";
      return "#FBF2E3";
    }
  }

  function draw() {
    const top12 = [...overview.countries]
      .filter((c) => metric === "value" || (c.wits_eudr_eu_share_pct !== null && c.wits_eudr_eu_share_pct !== undefined && c.eudr_10yr_eur >= 1e7))
      .sort((a, b) => metric === "value" ? b.eudr_10yr_eur - a.eudr_10yr_eur : (b.wits_eudr_eu_share_pct || 0) - (a.wits_eudr_eu_share_pct || 0))
      .slice(0, 12);

    body.innerHTML = `
      <div class="control-bar">
        <div class="control-group">
          <label>Map Lens:</label>
          <button class="tab-btn ${metric === "value" ? "active" : ""}" id="lens-val">Absolute EUDR Exposure (€)</button>
          <button class="tab-btn ${metric === "share" ? "active" : ""}" id="lens-sh">EU Share of Covered Exports (%)</button>
        </div>
        <span style="font-size:0.85rem; color:var(--ink-muted); margin-left:auto;">Click any country to open its detailed dashboard</span>
      </div>

      <div class="grid-2" style="align-items:start;">
        <div class="map-box">
          <svg viewBox="${mapData.viewBox}" style="width:100%; height:auto;" role="img" aria-label="Interactive choropleth map of African EUDR exposure">
            ${Object.entries(mapData.paths).map(([iso, d]) => {
              const c = byIso.get(iso);
              const fill = iso === "ESH" ? "#ECEAE4" : colorFor(c);
              return `<path d="${d}" fill="${fill}" class="${iso === "ESH" ? "esh-region" : "af-country"}" data-iso="${iso}" />`;
            }).join("")}
          </svg>
          <div class="map-tooltip" id="map-tip"></div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 8px; font-size:1.1rem;">
            ${metric === "value" ? "Top 12 African Exporters by 10-Year EUDR Value" : "Top 12 African Exporters by EU Share of Covered Exports (2022–25)"}
          </h3>
          <p style="margin:0 0 12px; font-size:0.84rem; color:var(--ink-muted);">
            Total Africa to EU-27 (2016–2025): <strong>${fmtEur(overview.meta.total_10yr_eur)}</strong> (${fmtEur(overview.meta.total_2025_eur)} in 2025).
          </p>
          <table class="data-table">
            <thead>
              <tr><th>Country</th><th>10-Yr EUDR</th><th>Sold to EU</th><th>EU Risk Tier</th></tr>
            </thead>
            <tbody>
              ${top12.map((c) => `
                <tr>
                  <td><a href="#why-it-matters/dashboard/${c.iso3}" style="font-weight:600;">${esc(c.name)}</a></td>
                  <td>${fmtEur(c.eudr_10yr_eur)}</td>
                  <td>${c.wits_eudr_eu_share_pct !== null && c.wits_eudr_eu_share_pct !== undefined ? `${c.wits_eudr_eu_share_pct}%` : "—"}</td>
                  <td><span class="badge ${c.eu_risk_tier === "low" ? "badge-low" : "badge-standard"}">${esc(c.eu_risk_tier)}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="next-step-footer">
        <div class="next-step-footer-text">
          <strong>Next step:</strong> Ready to see what must be proven at each stage—and which public options cost less?
        </div>
        <div class="next-step-footer-actions">
          <a href="#plot-to-port" class="btn btn-primary btn-sm">Open 6-Stage Playbook →</a>
          <a href="#what-to-do" class="btn btn-secondary btn-sm">Build Action Plan →</a>
        </div>
      </div>
    `;

    body.querySelector("#lens-val").addEventListener("click", () => { metric = "value"; draw(); });
    body.querySelector("#lens-sh").addEventListener("click", () => { metric = "share"; draw(); });

    const tip = body.querySelector("#map-tip");
    const box = body.querySelector(".map-box");
    body.querySelectorAll(".af-country").forEach((el) => {
      const iso = el.getAttribute("data-iso");
      const c = byIso.get(iso);
      el.addEventListener("mousemove", (e) => {
        if (!c) return;
        const rect = box.getBoundingClientRect();
        tip.style.display = "block";
        tip.style.left = `${Math.min(rect.width - 210, Math.max(8, e.clientX - rect.left + 12))}px`;
        tip.style.top = `${Math.max(8, e.clientY - rect.top - 10)}px`;
        tip.innerHTML = `
          <strong>${esc(c.name)}</strong><br>
          10-yr EUDR to EU: ${fmtEur(c.eudr_10yr_eur)}<br>
          Share of covered exports sold to EU (2022–25): ${c.wits_eudr_eu_share_pct !== null && c.wits_eudr_eu_share_pct !== undefined ? `${c.wits_eudr_eu_share_pct}%` : "—"}<br>
          Top: ${esc(c.top_commodity || "—")} · Tier: ${esc(c.eu_risk_tier)}
        `;
      });
      el.addEventListener("mouseleave", () => { tip.style.display = "none"; });
      el.addEventListener("click", () => {
        window.location.hash = `#why-it-matters/dashboard/${iso}`;
      });
    });
  }
  draw();
}

import { commLabel, getContent, getLang } from "./i18n.js";
import { esc, renderCaseDossierCard } from "./utils.js";

const PLAN_STORAGE_KEY = "eudr_plot_to_port_plan_v1";

function getProposalIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(PLAN_STORAGE_KEY) || "null");
    return new Set(saved?.selectedInterventions || ["INT_T1_BASE", "INT_T1_REG", "INT_T3_TRAC", "INT_T5_MON"]);
  } catch (_) {
    return new Set(["INT_T1_BASE", "INT_T1_REG", "INT_T3_TRAC", "INT_T5_MON"]);
  }
}

function toggleProposalId(id) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(PLAN_STORAGE_KEY) || "{}"); } catch (_) {}
  const cur = new Set(saved.selectedInterventions || ["INT_T1_BASE", "INT_T1_REG", "INT_T3_TRAC", "INT_T5_MON"]);
  if (cur.has(id)) cur.delete(id);
  else cur.add(id);
  saved.selectedInterventions = [...cur];
  try { localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(saved)); } catch (_) {}
}

function needsCountryReview(title) {
  return /cameroon|gabon|ghana/i.test(title);
}

export function renderPart2(mount, themeParam = "T1") {
  const lang = getLang();
  const { ACTORS, CASE_DOSSIERS, COMMODITIES, EIGHT_LESSONS, INTERVENTION_FINANCING, INTERVENTIONS, THEMES } = getContent(lang);
  let activeThemeId = THEMES.some((t) => t.id === themeParam) ? themeParam : "T1";
  let actorFilter = "all";
  let commFilter = "All";
  let answeredChecks = {};

  const L = lang === "fr" ? {
    kicker: "Étape 2 · Guide en 6 étapes",
    h1: "Guide en 6 étapes : ce qu’il faut prouver et qui agit",
    sub: "Suivez une cargaison du champ à la douane — avec 24 dossiers pays vérifiés, coûts réels et mesures prêtes pour votre plan d’action.",
    goalHead: "Votre objectif",
    goalBody: "Repérer les goulets d’étranglement de votre pays à chaque étape et choisir des actions publiques éprouvées.",
    howHead: "Comment utiliser cette page",
    howBody: "1) Cliquez sur une étape ci-dessous · 2) Filtrez par ministère · 3) Ouvrez un dossier pays pour les coûts et sources · 4) Cliquez sur <strong>« + Ajouter à ma proposition »</strong> pour remplir votre Plan d’action.",
    thWord: "Étape", actorLbl: "Filtrer par ministère :", commLbl: "Matière première :",
    propBtn: "Projet de plan", buyerQ: "La question de l’acheteur",
    mustProve: "Ce que l’acheteur doit prouver :", whyGov: "Pourquoi l’État a un rôle :",
    govDo: "Ce que l’État peut faire", privDo: "Ce que fait le secteur privé et action conjointe",
    joint: "Agir ensemble :", paired: "Expériences comparées : ce qui a fonctionné vs pourquoi c’est plus difficile qu’il n’y paraît",
    worked: "Ce qui a fonctionné (conditions, source et année)", struggled: "Pourquoi c’est plus difficile (mécanisme et signal d’alerte)",
    costsQ: "Fourchettes de coûts documentées, questions et zones d’ombre",
    costsH: "Fourchettes de coûts documentées", qMin: "Questions pour votre ministère", qInd: "Questions pour la filière",
    unknown: "Ce que nous ne savons pas :", menuH: "Menu d’interventions",
    addProp: "+ Ajouter à ma proposition", addedProp: "Ajouté à la proposition ✓",
    nextStep: "Étape suivante :", nextTh: "Continuer vers le thème", goP3: "Aller à la Partie 3 : Planificateur et simulation →"
  } : lang === "es" ? {
    kicker: "Paso 2 · Guía en 6 pasos",
    h1: "Guía en 6 pasos: qué debe probarse y quién actúa",
    sub: "Siga un envío del campo a la aduana, con 24 expedientes de países verificados, costes reales y medidas listas para su plan.",
    goalHead: "Su objetivo",
    goalBody: "Detectar los cuellos de botella de su país en cada etapa y elegir acciones públicas probadas.",
    howHead: "Cómo usar esta página",
    howBody: "1) Pulse cualquier etapa · 2) Filtre por ministerio · 3) Abra un expediente para ver costes y fuentes · 4) Pulse <strong>«+ Añadir a mi propuesta»</strong> para llevar la medida a su Plan de acción.",
    thWord: "Paso", actorLbl: "Filtrar por ministerio:", commLbl: "Materia prima:",
    propBtn: "Borrador de plan", buyerQ: "La pregunta del comprador",
    mustProve: "Qué debe probar el comprador:", whyGov: "Por qué interviene el Gobierno:",
    govDo: "Qué puede hacer el Gobierno", privDo: "Qué hace el sector privado y acción conjunta",
    joint: "Trabajar juntos:", paired: "Casos comparados: qué funcionó frente a por qué es más difícil de lo que parece",
    worked: "Qué funcionó (condiciones, fuente y año)", struggled: "Por qué es más difícil (mecanismo y señal de alerta)",
    costsQ: "Rangos de costes documentados, preguntas y brechas de evidencia",
    costsH: "Rangos de costes documentados", qMin: "Preguntas para su ministerio", qInd: "Preguntas para la industria",
    unknown: "Qué no sabemos:", menuH: "Menú de intervenciones",
    addProp: "+ Añadir a mi propuesta", addedProp: "Añadido a la propuesta ✓",
    nextStep: "Siguiente paso:", nextTh: "Continuar al tema", goP3: "Ir a la Parte 3: Planificador y simulación →"
  } : {
    kicker: "Step 2 · 6-Stage Playbook",
    h1: "6-Stage Playbook: What Must Be Proven & Who Acts",
    sub: "Follow an export shipment from 2020 forest maps to EU customs—with 24 primary-source country dossiers, real unit costs, and an action menu.",
    goalHead: "Your goal",
    goalBody: "Spot your country’s bottlenecks across the export chain and shortlist proven public actions.",
    howHead: "How to use this page",
    howBody: "1) Click any stage below · 2) Filter by your ministry role · 3) Open any country dossier for costs &amp; sources · 4) Click <strong>“+ Add to My Proposal”</strong> to send actions into your Action Plan.",
    thWord: "Stage", actorLbl: "Filter by ministry (\"What is my part?\"):", commLbl: "Commodity:",
    propBtn: "Draft Plan", buyerQ: "The Buyer's Question",
    mustProve: "What the buyer must prove:", whyGov: "Why government has a role:",
    govDo: "What Government Can Do", privDo: "What the Private Sector Does & Joint Action",
    joint: "Working together:", paired: "What Others Have Done vs. Why It Is Harder Than It Looks (Paired Evidence)",
    worked: "What worked (with conditions, source & year)", struggled: "Why it is harder than it looks (mechanism & warning sign)",
    costsQ: "Documented Cost Ranges, Diagnostic Questions & Evidence Gaps",
    costsH: "Documented Cost Ranges", qMin: "Questions to ask in your ministry", qInd: "Questions to ask industry",
    unknown: "What we do not know:", menuH: "Intervention Menu",
    addProp: "+ Add to My Proposal", addedProp: "Added to Ministerial Proposal ✓",
    nextStep: "Next step:", nextTh: "Continue to Theme", goP3: "Go to Part 3: Planning Tool & Simulation →"
  };

  function draw() {
    const th = THEMES.find((t) => t.id === activeThemeId) || THEMES[0];
    const nextTh = THEMES.find((t) => t.num === th.num + 1);

    const matchingInts = INTERVENTIONS.filter((item) => {
      if (item.theme !== th.id) return false;
      const actorOk = actorFilter === "all" || item.actors.includes(actorFilter);
      const commOk = commFilter === "All" || item.commodities.includes(commFilter);
      return actorOk && commOk;
    });

    const relatedLessons = EIGHT_LESSONS.filter((l) => l.themes.includes(th.id));
    const proposalIds = getProposalIds();
    const activeActorLabel = (ACTORS.find((a) => a.id === actorFilter) || ACTORS[0]).label;
    const themeDossiers = (CASE_DOSSIERS || []).filter((c) => c.theme === th.id);
    const journeyLabel = lang === "fr" ? "Chaîne de valeur : de la parcelle au port" : lang === "es" ? "Cadena de valor: de la parcela al puerto" : "From Plot to Port: Six-Step Evidence Chain";
    const journeySub = lang === "fr" ? "Cliquez sur une étape pour inspecter les preuves et dossiers pays." : lang === "es" ? "Pulse cualquier paso para ver pruebas y expedientes de países." : "Click any step to jump to what buyers must prove and how peer countries solved it.";
    const checkHead = lang === "fr" ? "Mise en situation ministérielle" : lang === "es" ? "Decisión ministerial rápida" : "Apply It: Quick Cabinet Decision Check";
    const dossiersTitle = lang === "fr" ? "Dossiers pays détaillés et sources primaires (cliquez pour développer)" : lang === "es" ? "Expedientes detallados de países y fuentes primarias (pulse para desplegar)" : "In-Depth Country Case Dossiers & Primary Sources (click any card to expand)";

    const journeySvg = `
      <div class="journey-svg-card">
        <div class="journey-svg-head">
          <span class="journey-svg-title">${esc(journeyLabel)}</span>
          <span class="journey-svg-sub">${esc(journeySub)}</span>
        </div>
        <div class="journey-svg-wrap">
          <svg viewBox="0 0 960 92" role="img" aria-label="${esc(journeyLabel)}">
            ${THEMES.map((t, idx) => {
              const x = 8 + idx * 158;
              const isAct = t.id === th.id;
              const fill = isAct ? t.color : "#FAF9F6";
              const stroke = t.color;
              const txtCol = isAct ? "#FFFFFF" : "#1C252C";
              const subCol = isAct ? "rgba(255,255,255,0.88)" : "#4A5966";
              const arrow = idx < THEMES.length - 1
                ? `<line x1="${x + 144}" y1="44" x2="${x + 156}" y2="44" stroke="#94A3B8" stroke-width="2" /><polygon points="${x + 158},44 ${x + 152},40 ${x + 152},48" fill="#94A3B8" />`
                : "";
              const shortName = t.name.length > 18 ? t.name.slice(0, 17) + "…" : t.name;
              return `
                <g class="journey-node" data-theme="${t.id}">
                  <rect x="${x}" y="12" width="142" height="64" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${isAct ? 2.5 : 1.5}" />
                  <text x="${x + 12}" y="33" font-size="11" font-weight="700" fill="${subCol}">${esc(L.thWord.toUpperCase())} ${t.num}</text>
                  <text x="${x + 12}" y="55" font-size="13" font-weight="700" fill="${txtCol}">${esc(shortName)}</text>
                </g>
                ${arrow}
              `;
            }).join("")}
          </svg>
        </div>
      </div>
    `;

    mount.innerHTML = `
      <div class="container page-wrap">
        <div class="page-header">
          <span class="kicker">${esc(L.kicker)}</span>
          <h1>${esc(L.h1)}</h1>
          <p>${esc(L.sub)}</p>
        </div>

        <div class="section-guide-bar">
          <div><strong>${esc(L.goalHead)}</strong>${esc(L.goalBody)}</div>
          <div><strong>${esc(L.howHead)}</strong>${L.howBody}</div>
        </div>

        ${journeySvg}

        <div class="control-bar">
          <div class="control-group">
            <label for="actor-filter">${esc(L.actorLbl)}</label>
            <select id="actor-filter">
              ${ACTORS.map((a) => `<option value="${esc(a.id)}" ${a.id === actorFilter ? "selected" : ""}>${esc(a.label)}</option>`).join("")}
            </select>
          </div>
          <div class="control-group">
            <label for="comm-filter">${esc(L.commLbl)}</label>
            <select id="comm-filter">
              ${COMMODITIES.map((c) => `<option value="${esc(c)}" ${c === commFilter ? "selected" : ""}>${esc(commLabel(c, lang))}</option>`).join("")}
            </select>
          </div>
          <span style="font-size:0.84rem; color:var(--ink-muted); margin-left:auto;">${esc(th.regCodes)}</span>
          <a href="#what-to-do/planner" class="btn btn-primary btn-sm">${esc(L.propBtn)} (${proposalIds.size}) →</a>
        </div>

        ${actorFilter !== "all" ? `
          <div class="callout" style="margin-bottom:18px;">
            <strong>Ministry Lens Active — ${esc(activeActorLabel)}:</strong> Highlighting interventions and actions where <strong>${esc(activeActorLabel)}</strong> holds a lead or co-financing role.
          </div>
        ` : ""}

        <div class="card" style="border-top:5px solid ${th.color}; margin-bottom:20px;">
          <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:${th.color}; margin-bottom:4px;">
            ${esc(L.thWord)} ${th.num}: ${esc(th.name)} — ${esc(L.buyerQ)}
          </div>
          <h2 style="margin:0 0 12px; font-size:1.5rem;">« ${esc(th.buyerQuestion)} »</h2>
          <p class="prose" style="margin:0 0 12px;"><strong>${esc(L.mustProve)}</strong> ${esc(th.whatBuyerMustProve)}</p>
          <p class="prose" style="margin:0; color:var(--ink-muted);"><strong>${esc(L.whyGov)}</strong> ${esc(th.whyGovRole)}</p>
        </div>

        ${th.subPages ? `
          <div class="grid-2" style="margin-bottom:20px;">
            <div class="card" style="border-left:4px solid ${th.color}; background:var(--bg-canvas);">
              <h3 style="margin:0 0 6px; font-size:1.05rem; color:${th.color};">${esc(th.subPages.credibility.title)}</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">${esc(th.subPages.credibility.summary)}</p>
            </div>
            <div class="card" style="border-left:4px solid var(--accent); background:var(--bg-canvas);">
              <h3 style="margin:0 0 6px; font-size:1.05rem; color:var(--accent);">${esc(th.subPages.marketStrategy.title)}</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">${esc(th.subPages.marketStrategy.summary)}</p>
            </div>
          </div>
        ` : ""}

        <div class="grid-2" style="margin-bottom:20px;">
          <div class="card">
            <h3 style="margin:0 0 10px; font-size:1.08rem; color:${th.color};">${esc(L.govDo)}</h3>
            <ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:8px; font-size:0.93rem;">
              <li>${esc(th.govCanDo.policyLaw)}</li>
              <li>${esc(th.govCanDo.publicSystems)}</li>
              <li>${esc(th.govCanDo.institutions)}</li>
              <li>${esc(th.govCanDo.supportFirms)}</li>
            </ul>
          </div>
          <div class="card">
            <h3 style="margin:0 0 10px; font-size:1.08rem;">${esc(L.privDo)}</h3>
            <ul style="margin:0 0 14px; padding-left:18px; display:flex; flex-direction:column; gap:6px; font-size:0.93rem;">
              ${th.privateDoes.map((p) => `<li>${esc(p)}</li>`).join("")}
            </ul>
            <div style="background:var(--bg-subtle); padding:12px 14px; border-radius:8px; font-size:0.9rem;">
              <strong>${esc(L.joint)}</strong> ${esc(th.workingTogether)}
            </div>
          </div>
        </div>

        <details class="theme-sec" open>
          <summary>
            <span>${esc(dossiersTitle)}</span>
            <span class="badge badge-teal">${themeDossiers.length}</span>
          </summary>
          <div class="sec-body">
            <div class="dossier-grid">
              ${themeDossiers.map((c) => renderCaseDossierCard(c, lang, false)).join("")}
            </div>
          </div>
        </details>

        ${th.quickCheck ? `
          <div class="card" style="margin-bottom:18px; border-left:5px solid ${th.color};">
            <div style="font-size:0.78rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:${th.color}; margin-bottom:6px;">
              ${esc(checkHead)}
            </div>
            <p style="margin:0 0 12px; font-weight:600; font-size:0.96rem;">${esc(th.quickCheck.prompt)}</p>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${th.quickCheck.options.map((opt, idx) => {
                const picked = answeredChecks[th.id] === idx;
                const cls = answeredChecks[th.id] === undefined ? "" : (opt.correct ? "correct" : (picked ? "wrong" : ""));
                return `
                  <button type="button" class="check-opt ${cls}" data-tcheck="${idx}">
                    ${esc(opt.label)}
                  </button>
                `;
              }).join("")}
            </div>
            ${answeredChecks[th.id] !== undefined ? `
              <div class="callout ${th.quickCheck.options[answeredChecks[th.id]].correct ? "" : "callout-warn"}" style="margin-top:12px;">
                ${esc(th.quickCheck.options[answeredChecks[th.id]].feedback)}
              </div>
            ` : ""}
          </div>
        ` : ""}

        <details class="theme-sec">
          <summary>
            <span>${esc(L.costsQ)}</span>
            <span class="badge badge-muted">COSTS</span>
          </summary>
          <div class="sec-body">
            <h4 style="margin:0 0 8px;">${esc(L.costsH)}</h4>
            <ul style="margin:0 0 14px; padding-left:18px; font-size:0.92rem;">
              ${th.costs.map((co) => `<li><strong>${esc(co.item)}:</strong> ${esc(co.range)} <span style="color:var(--ink-muted);">(${esc(co.source)})</span></li>`).join("")}
            </ul>
            <div class="grid-2">
              <div>
                <h4 style="margin:0 0 6px;">${esc(L.qMin)}</h4>
                <ul style="margin:0; padding-left:18px; font-size:0.9rem;">${th.questionsMinistry.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
              </div>
              <div>
                <h4 style="margin:0 0 6px;">${esc(L.qInd)}</h4>
                <ul style="margin:0; padding-left:18px; font-size:0.9rem;">${th.questionsIndustry.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
              </div>
            </div>
            <p style="margin:14px 0 0; font-size:0.88rem; color:var(--ink-muted);"><strong>${esc(L.unknown)}</strong> ${esc(th.whatWeDoNotKnow)}</p>
          </div>
        </details>

        <details class="theme-sec" open>
          <summary>
            <span>${esc(L.menuH)} — ${esc(L.thWord)} ${th.num}</span>
            <span class="badge badge-teal">${matchingInts.length}</span>
          </summary>
          <div class="sec-body">
            ${matchingInts.length ? `
              <div class="grid-2">
                ${matchingInts.map((it) => {
                  const fin = INTERVENTION_FINANCING[it.id] || {};
                  const inProp = proposalIds.has(it.id);
                  const trackLbl = fin.track === "immediate_12m"
                    ? (lang === "fr" ? "Démarrer tout de suite (0–12 m)" : lang === "es" ? "Empezar de inmediato (0–12 m)" : "Start Right Away (0–12m)")
                    : (lang === "fr" ? "Composante de projet potentielle" : lang === "es" ? "Componente de proyecto potencial" : "Potential Project Component");
                  return `
                  <div style="border:1px solid ${inProp ? "var(--accent)" : "var(--border)"}; border-radius:10px; padding:14px 16px; background:${inProp ? "var(--accent-soft)" : "var(--bg-canvas)"};">
                    <div style="display:flex; justify-content:space-between; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
                      <span class="badge ${fin.track === "immediate_12m" ? "badge-low" : "badge-teal"}">${esc(trackLbl)}</span>
                      <span class="badge badge-muted">${esc(it.responseType)}</span>
                    </div>
                    <h4 style="margin:0 0 8px; font-size:1rem;">${esc(it.name)}</h4>
                    <p style="margin:0 0 5px; font-size:0.86rem;"><strong>Government:</strong> ${esc(it.govRole)}</p>
                    <p style="margin:0 0 5px; font-size:0.86rem;"><strong>Private sector:</strong> ${esc(it.privateRole)}</p>
                    <p style="margin:0 0 5px; font-size:0.84rem; color:var(--ink-muted);"><strong>Financing fit:</strong> ${esc(fin.instrument || it.responseType)} · <strong>Range:</strong> ${esc(fin.budgetBand || it.costRange)}</p>
                    <p style="margin:0 0 10px; font-size:0.81rem; color:var(--warn-terra);"><strong>Watch out:</strong> ${esc(it.warningSigns)}</p>
                    <button type="button" class="btn ${inProp ? "btn-primary" : "btn-secondary"} btn-sm prop-toggle" data-pid="${it.id}">
                      ${inProp ? esc(L.addedProp) : esc(L.addProp)}
                    </button>
                  </div>
                `;
                }).join("")}
              </div>
            ` : `<p style="color:var(--ink-muted);">No interventions match this exact actor + commodity filter in Theme ${th.num}. Reset filters to "All" to view the full menu.</p>`}
          </div>
        </details>

        ${relatedLessons.length ? `
          <div class="callout" style="margin-top:18px;">
            <strong>Key Lesson Reminder:</strong> ${relatedLessons.map((l) => `#${l.id} ${esc(l.title)}`).join(" · ")}
            <a href="#lessons" style="margin-left:8px; font-weight:600;">View all 8 lessons →</a>
          </div>
        ` : ""}

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:24px; padding-top:18px; border-top:1px solid var(--border);">
          <div class="prose" style="font-size:0.93rem; color:var(--ink-muted);">
            <strong>${esc(L.nextStep)}</strong> ${esc(th.nextBridge)}
          </div>
          ${nextTh
            ? `<button class="btn btn-primary" id="next-theme-btn">${esc(L.nextTh)} ${nextTh.num}: ${esc(nextTh.name)} →</button>`
            : `<a href="#what-to-do" class="btn btn-primary">${esc(L.goP3)}</a>`
          }
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeThemeId = btn.getAttribute("data-theme");
        window.location.hash = `#plot-to-port/${activeThemeId}`;
      });
    });
    mount.querySelector("#actor-filter").addEventListener("change", (e) => { actorFilter = e.target.value; draw(); });
    mount.querySelector("#comm-filter").addEventListener("change", (e) => { commFilter = e.target.value; draw(); });
    mount.querySelectorAll(".prop-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleProposalId(btn.getAttribute("data-pid"));
        draw();
      });
    });
    mount.querySelectorAll("[data-tcheck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        answeredChecks[th.id] = Number(btn.getAttribute("data-tcheck"));
        draw();
      });
    });
    const nb = mount.querySelector("#next-theme-btn");
    if (nb) nb.addEventListener("click", () => { window.location.hash = `#plot-to-port/${nextTh.id}`; });
  }

  draw();
}

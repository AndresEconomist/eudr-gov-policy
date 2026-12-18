import { getLang, setLang, t } from "./i18n.js";
import { renderHome, renderPart1 } from "./views_part1.js";
import { renderPart2 } from "./views_part2.js";
import { renderPart3 } from "./views_part3.js";
import { renderAboutData, renderCasesAndSources, renderLessons, renderTeam } from "./views_support.js";

const mainMount = document.getElementById("main-content");
const orientationMount = document.getElementById("orientation-mount");
const navLinks = document.querySelectorAll(".nav-link");
const mobileBtn = document.getElementById("mobile-menu-btn");
const mainNav = document.getElementById("main-nav");

mobileBtn.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  mobileBtn.setAttribute("aria-expanded", String(open));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
  });
});

function updateStaticChrome() {
  const lang = getLang();
  document.documentElement.lang = lang;

  // Brand & Header Nav
  const bt = document.querySelector(".brand-title");
  const bs = document.querySelector(".brand-sub");
  if (bt) bt.textContent = t("brandTitle", lang);
  if (bs) bs.textContent = t("brandSub", lang);

  const navMap = {
    "why-it-matters": t("navWhy", lang),
    "plot-to-port": t("navPlot", lang),
    "what-to-do": t("navDo", lang),
    "lessons": t("navLessons", lang),
    "cases": t("navCases", lang)
  };
  navLinks.forEach((el) => {
    const r = el.getAttribute("data-route");
    if (navMap[r]) el.textContent = navMap[r];
  });

  const cta = document.getElementById("nav-cta-explore");
  if (cta) cta.textContent = t("ctaExplore", lang);

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-lang") === lang);
  });

  // Footer & Legal Disclaimer Modal
  const fc = document.querySelector(".footer-credit strong");
  if (fc) fc.textContent = t("footerCredit", lang);
  document.querySelectorAll(".footer-updated").forEach((el) => { el.textContent = t("footerUpdated", lang); });
  const fa = document.querySelector('a[href="#about-data"]');
  if (fa) fa.textContent = t("footerAbout", lang);
  const ft = document.getElementById("btn-open-team");
  if (ft) ft.textContent = t("footerTeam", lang);
  const fdSpan = document.querySelector(".footer-disclaimer span");
  if (fdSpan) fdSpan.textContent = t("footerDiscShort", lang);
  const fdBtn = document.getElementById("btn-open-disclaimer");
  if (fdBtn) fdBtn.textContent = t("footerDiscBtn", lang);

  const mt = document.getElementById("disclaimer-modal-title");
  if (mt) mt.textContent = t("modalTitle", lang);
  const mb = document.querySelector(".disclaimer-modal-body");
  if (mb) {
    mb.innerHTML = `<p>${t("modalP1", lang)}</p><p>${t("modalP2", lang)}</p><p>${t("modalP3", lang)}</p><p>${t("modalP4", lang)}</p>`;
  }
  const ack = document.getElementById("btn-ack-disclaimer");
  if (ack) ack.textContent = t("modalClose", lang);
}

function updateOrientation(route) {
  if (route === "home") {
    orientationMount.innerHTML = "";
    return;
  }
  const lang = getLang();
  const activePart =
    route === "why-it-matters" ? 1 :
    route === "plot-to-port" ? 2 :
    route === "what-to-do" ? 3 : 0;

  orientationMount.innerHTML = `
    <div class="orientation-bar">
      <div class="orientation-inner">
        <div class="spine-steps" aria-label="Narrative progress">
          <a href="#why-it-matters" class="spine-pill ${activePart === 1 ? "current" : ""}">1. ${t("navWhy", lang)}</a>
          <span aria-hidden="true">→</span>
          <a href="#plot-to-port" class="spine-pill ${activePart === 2 ? "current" : ""}">2. ${t("navPlot", lang)}</a>
          <span aria-hidden="true">→</span>
          <a href="#what-to-do" class="spine-pill ${activePart === 3 ? "current" : ""}">3. ${t("navDo", lang)}</a>
        </div>
        <div>
          <a href="#home" style="font-size:0.83rem; font-weight:600; text-decoration:none;">${t("backHome", lang)}</a>
        </div>
      </div>
    </div>
  `;
}

async function router() {
  updateStaticChrome();

  const rawHash = (window.location.hash || "#home").slice(1);
  const parts = rawHash.split("/").filter(Boolean);
  const route = parts[0] || "home";
  const arg1 = parts[1];
  const arg2 = parts[2];
  const arg3 = parts[3] ? decodeURIComponent(parts[3]) : undefined;

  navLinks.forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-route") === route);
    el.blur();
  });

  updateOrientation(route);
  window.scrollTo({ top: 0, behavior: "instant" });

  try {
    if (route === "home") {
      await renderHome(mainMount);
    } else if (route === "why-it-matters") {
      await renderPart1(mainMount, arg1, arg2, arg3);
    } else if (route === "plot-to-port") {
      renderPart2(mainMount, arg1);
    } else if (route === "what-to-do") {
      await renderPart3(mainMount, arg1, arg2, arg3);
    } else if (route === "lessons") {
      renderLessons(mainMount);
    } else if (route === "cases") {
      await renderCasesAndSources(mainMount);
    } else if (route === "about-data") {
      renderAboutData(mainMount);
    } else if (route === "team") {
      renderTeam(mainMount);
    } else {
      await renderHome(mainMount);
    }
  } catch (err) {
    mainMount.innerHTML = `
      <div class="container page-wrap">
        <div class="callout callout-warn">
          <strong>Unable to load view:</strong> ${err.message}
        </div>
      </div>
    `;
  }
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.getAttribute("data-lang"));
      router();
    });
  });

  // Legal Disclaimer Modal controls
  const modal = document.getElementById("disclaimer-modal");
  const openBtn = document.getElementById("btn-open-disclaimer");
  const closeBtn = document.getElementById("btn-close-disclaimer");
  const ackBtn = document.getElementById("btn-ack-disclaimer");
  const closeModal = () => { if (modal) modal.hidden = true; };
  if (openBtn && modal) openBtn.addEventListener("click", () => { modal.hidden = false; });
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (ackBtn) ackBtn.addEventListener("click", closeModal);
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  router();
});

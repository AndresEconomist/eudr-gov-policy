import * as EN from "./content_en.js";
import * as FR from "./content_fr.js";
import * as ES from "./content_es.js";

const LANG_KEY = "plot_to_port_lang_v1";
const VALID = new Set(["en", "fr", "es"]);

export function getLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v && VALID.has(v)) return v;
  } catch (_) {}
  return "en";
}

export function setLang(lang) {
  if (!VALID.has(lang)) return;
  try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
  document.documentElement.lang = lang;
  const meta = getContent(lang).APP_META;
  document.title = meta.fullTitle;
}

export function getContent(lang = getLang()) {
  if (lang === "fr") {
    return {
      APP_META: FR.APP_META_FR,
      CORE_MESSAGES: FR.CORE_MESSAGES_FR,
      GLOSSARY: FR.GLOSSARY_FR,
      INTRO_SCREENS: FR.INTRO_SCREENS_FR,
      ACTORS: FR.ACTORS_FR,
      COMMODITIES: FR.COMMODITIES_FR,
      THEMES: FR.THEMES_FR,
      EIGHT_LESSONS: FR.EIGHT_LESSONS_FR,
      MARKET_FAILURES: FR.MARKET_FAILURES_FR,
      INTERVENTIONS: FR.INTERVENTIONS_FR,
      INTERVENTION_FINANCING: FR.INTERVENTION_FINANCING_FR,
      UNIT_COSTS_BENCHMARKS: FR.UNIT_COSTS_BENCHMARKS_FR,
      REG_CROSSWALK: FR.REG_CROSSWALK_FR,
      NDORANA_CONFIG: FR.NDORANA_CONFIG_FR
    };
  }
  if (lang === "es") {
    return {
      APP_META: ES.APP_META_ES,
      CORE_MESSAGES: ES.CORE_MESSAGES_ES,
      GLOSSARY: ES.GLOSSARY_ES,
      INTRO_SCREENS: ES.INTRO_SCREENS_ES,
      ACTORS: ES.ACTORS_ES,
      COMMODITIES: ES.COMMODITIES_ES,
      THEMES: ES.THEMES_ES,
      EIGHT_LESSONS: ES.EIGHT_LESSONS_ES,
      MARKET_FAILURES: ES.MARKET_FAILURES_ES,
      INTERVENTIONS: ES.INTERVENTIONS_ES,
      INTERVENTION_FINANCING: ES.INTERVENTION_FINANCING_ES,
      UNIT_COSTS_BENCHMARKS: ES.UNIT_COSTS_BENCHMARKS_ES,
      REG_CROSSWALK: ES.REG_CROSSWALK_ES,
      NDORANA_CONFIG: ES.NDORANA_CONFIG_ES
    };
  }
  return EN;
}

const COMM_NAMES = {
  en: { All: "All", Cocoa: "Cocoa", Coffee: "Coffee", Wood: "Wood", Rubber: "Rubber", "Oil Palm": "Oil Palm", Soya: "Soya", Cattle: "Cattle" },
  fr: { All: "Toutes", Cocoa: "Cacao", Coffee: "Café", Wood: "Bois", Rubber: "Caoutchouc", "Oil Palm": "Huile de palme", Soya: "Soja", Cattle: "Bovins" },
  es: { All: "Todas", Cocoa: "Cacao", Coffee: "Café", Wood: "Madera", Rubber: "Caucho", "Oil Palm": "Aceite de palma", Soya: "Soja", Cattle: "Ganado bovino" }
};

export function commLabel(comm, lang = getLang()) {
  return (COMM_NAMES[lang] && COMM_NAMES[lang][comm]) || comm;
}

export const UI = {
  en: {
    brandTitle: "From Plot to Port",
    brandSub: "Governments & EUDR Market Access",
    navWhy: "Why it matters",
    navPlot: "From plot to port",
    navDo: "What to do",
    navLessons: "Lessons",
    navCases: "Cases & sources",
    ctaExplore: "Explore your country",
    backHome: "← Home",
    heroKicker: "Africa–EU Trade & Policy Decision Aid",
    heroTitle: "From Plot to Port: Facilitating Access to EU Markets under the EUDR",
    heroSub: "See what the EU Deforestation Regulation puts at stake for your country’s exports, what must be proven from farm to customs, and how governments and industry can act together.",
    heroSecondary: "Start 8-minute briefing →",
    pathwaysHeading: "Choose your starting point",
    sessionGuide: "Typical session: <strong>8 min</strong> briefing · <strong>20 min</strong> country &amp; World Bank concept · <strong>30 min</strong> Ndorana simulation",
    p1Meta: "Part 1 · ~8 min + Live Data",
    p1Desc: "Walk through the 5-screen EUDR briefing and explore 10 years of EU-27 mirror exports by country and commodity (including Wood competitiveness).",
    p1Link: "Explore exposure & basics →",
    p2Meta: "Part 2 · Six Theme Guides (~15 min)",
    p2Desc: "Inspect what buyers must prove at each stage—from 2020 forest maps to customs—with real unit costs, peer cases, and warning signs.",
    p2Link: "Open the six themes →",
    p3Meta: "Part 3 · ~20–30 min · Exportable Plan",
    p3Desc: "Draft a 3-track ministerial & World Bank project concept (immediate actions vs. external finance) or test strategies in Ndorana.",
    p3Link: "Build concept or play Ndorana →",
    takeaway: "<strong>Core takeaway:</strong> Firms comply with the EUDR; governments make compliance cheaper, more credible, and more inclusive—protecting EU market access (€21.55B in African exports in 2025) and keeping smallholders in supply chains.",
    takeawayLink: "Official EUR-Lex & EC Green Forum links →",
    legendTitle: "EU-27 Imports from Africa",
    legendHint: "Hover any country to inspect its mix, or click a commodity to filter.",
    legendHintActive: "Showing exporters of this commodity. Hover any country or reset.",
    legendReset: "Show all commodities",
    scaleLow: "Lower",
    scaleHigh: "Higher",
    scaleLabelAll: "10-yr EU-27 EUDR exposure",
    statImports: "10-yr EU-27 imports",
    statPeak: "2025 annual peak",
    statScope: "Countries · commodities",
    openDash: "Open",
    dashboardWord: "dashboard →",
    footerCredit: "Prepared by a team from the World Bank Group · Financed by the Umbrella Facility for Trade Trust Fund",
    footerUpdated: "Last updated: December 2026",
    footerAbout: "About the Data",
    footerTeam: "Meet the Team →",
    footerDiscShort: "Prototype & Disclaimer (Work in Progress): This website is an experimental prototype developed for informational and educational purposes only and must not be used for decision-making.",
    footerDiscBtn: "Read Full Legal Disclaimer →",
    modalTitle: "Prototype Status & Full Legal Disclaimer",
    modalClose: "Close",
    modalP1: "This website is an experimental prototype and work in progress developed for informational and educational purposes only. It is provided “as is” without warranty of any kind, express or implied, including as to accuracy, completeness, currency, or fitness for a particular purpose.",
    modalP2: "Nothing on this website constitutes legal, regulatory, customs, or compliance advice, and this prototype must not be relied upon for commercial, sourcing, export, customs clearance, or EU Deforestation Regulation (EUDR) compliance decisions. Enterprises and operators remain solely responsible for verifying all applicable EU and national legal requirements with qualified legal counsel and competent authorities.",
    modalP3: "The findings, interpretations, and tools presented herein—including country summaries, trade data profiles, readiness diagnostics, and third-party references—are those of the project team and do not necessarily reflect the views of the World Bank Group, its Executive Directors, or the governments they represent. The World Bank Group does not guarantee the accuracy of external data or endorse third-party websites.",
    modalP4: "Neither the World Bank Group nor the Umbrella Facility for Trade Trust Fund donors assume any liability for any errors, omissions, losses, penalties, or customs delays arising directly or indirectly from the use of this prototype.",
    teamEyebrow: "World Bank Group • Umbrella Facility for Trade Trust Fund",
    teamTitle: "Project Team & Acknowledgements",
    teamSub: "This practical decision aid and learning navigator was prepared by a team from the World Bank Group and financed by the Umbrella Facility for Trade Trust Fund.",
    teamBanner: "<strong>Financing &amp; Institutional Credit:</strong> Prepared by a team from the World Bank Group and financed by the Umbrella Facility for Trade Trust Fund to support African producer-country governments and value-chain stakeholders in preparing for EUDR implementation.",
    teamFeedbackTitle: "Feedback & Suggestions",
    teamFeedbackBody: "If you have any feedback to improve the site, please send an email to Andres at",
    backToHomeBtn: "← Back to Home"
  },
  fr: {
    brandTitle: "De la parcelle au port",
    brandSub: "Pouvoirs publics et accès au marché UE (RDUE)",
    navWhy: "Pourquoi c’est important",
    navPlot: "De la parcelle au port",
    navDo: "Passer à l’action",
    navLessons: "Leçons",
    navCases: "Cas et sources",
    ctaExplore: "Explorer votre pays",
    backHome: "← Accueil",
    heroKicker: "Outil d’aide à la décision · Commerce Afrique–UE",
    heroTitle: "De la parcelle au port : faciliter l’accès aux marchés de l’UE sous le RDUE",
    heroSub: "Mesurez ce que le règlement européen contre la déforestation met en jeu pour les exportations de votre pays, ce qui doit être prouvé de la parcelle au port et comment pouvoirs publics et filières peuvent agir ensemble.",
    heroSecondary: "Lancer l’introduction (8 min) →",
    pathwaysHeading: "Choisissez votre point d’entrée",
    sessionGuide: "Parcours type : <strong>8 min</strong> d’introduction · <strong>20 min</strong> fiche pays et note Banque mondiale · <strong>30 min</strong> simulation Ndorana",
    p1Meta: "Partie 1 · ~8 min + Données",
    p1Desc: "Parcourez la présentation en 5 écrans et explorez 10 ans d’importations miroirs de l’UE-27 par pays et matière première (dont la filière bois).",
    p1Link: "Explorer l’exposition et les bases →",
    p2Meta: "Partie 2 · Six thèmes (~15 min)",
    p2Desc: "Examinez ce que l’acheteur doit prouver à chaque étape — des cartes forestières 2020 aux douanes — avec coûts documentés, cas et signaux d’alerte.",
    p2Link: "Ouvrir les six thèmes →",
    p3Meta: "Partie 3 · ~20–30 min · Plan exportable",
    p3Desc: "Élaborez un concept de programme ministériel et Banque mondiale en 3 volets (actions immédiates vs investissements) ou testez Ndorana.",
    p3Link: "Bâtir le plan ou jouer à Ndorana →",
    takeaway: "<strong>Message clé :</strong> les entreprises se conforment au RDUE ; les pouvoirs publics rendent la conformité moins coûteuse, plus crédible et plus inclusive — protégeant l’accès au marché de l’UE (21,55 Md€ d’exportations africaines en 2025).",
    takeawayLink: "Liens officiels EUR-Lex et Forum vert →",
    legendTitle: "Importations UE-27 depuis l’Afrique",
    legendHint: "Survolez un pays pour voir son profil ou cliquez sur une matière première.",
    legendHintActive: "Exportateurs de cette filière. Survolez un pays ou réinitialisez.",
    legendReset: "Toutes les matières",
    scaleLow: "Faible",
    scaleHigh: "Élevée",
    scaleLabelAll: "Exposition RDUE sur 10 ans",
    statImports: "Importations UE (10 ans)",
    statPeak: "Pic annuel 2025",
    statScope: "Pays · matières",
    openDash: "Ouvrir le tableau",
    dashboardWord: "→",
    footerCredit: "Préparé par une équipe du Groupe de la Banque mondiale · Financé par le fonds fiduciaire Umbrella Facility for Trade",
    footerUpdated: "Dernière mise à jour : décembre 2026",
    footerAbout: "À propos des données",
    footerTeam: "Rencontrer l’équipe →",
    footerDiscShort: "Prototype et avertissement (travail en cours) : ce site est un prototype expérimental conçu à des fins purement informatives et éducatives et ne doit pas servir à la prise de décision.",
    footerDiscBtn: "Lire l’avertissement juridique complet →",
    modalTitle: "Statut de prototype et avertissement juridique complet",
    modalClose: "Fermer",
    modalP1: "Ce site web est un prototype expérimental et un travail en cours élaboré à des fins exclusivement informatives et éducatives. Il est fourni « en l’état », sans garantie d’aucune sorte, expresse ou implicite, quant à l’exactitude, l’exhaustivité, l’actualité ou l’adéquation à un usage particulier.",
    modalP2: "Aucun élément de ce site ne constitue un conseil juridique, réglementaire, douanier ou de conformité, et ce prototype ne doit pas être utilisé pour des décisions commerciales, d’approvisionnement, d’exportation, de dédouanement ou de conformité au règlement européen contre la déforestation (RDUE). Les entreprises et opérateurs demeurent seuls responsables de la vérification des exigences légales applicables auprès de conseils qualifiés et des autorités compétentes.",
    modalP3: "Les constats, interprétations et outils présentés ici — y compris les profils pays, données commerciales, diagnostics et références tierces — relèvent de l’équipe projet et ne reflètent pas nécessairement les vues du Groupe de la Banque mondiale, de ses Administrateurs ou des gouvernements qu’ils représentent. Le Groupe de la Banque mondiale ne garantit pas l’exactitude des données externes et n’avalise aucun site tiers.",
    modalP4: "Ni le Groupe de la Banque mondiale ni les bailleurs du fonds fiduciaire Umbrella Facility for Trade n’assument de responsabilité pour toute erreur, omission, perte, sanction ou retard douanier découlant directement ou indirectement de l’utilisation de ce prototype.",
    teamEyebrow: "Groupe de la Banque mondiale • Fonds fiduciaire Umbrella Facility for Trade",
    teamTitle: "Équipe projet et remerciements",
    teamSub: "Cet outil pratique d’aide à la décision et d’apprentissage a été préparé par une équipe du Groupe de la Banque mondiale et financé par le fonds fiduciaire Umbrella Facility for Trade.",
    teamBanner: "<strong>Financement et crédit institutionnel :</strong> préparé par une équipe du Groupe de la Banque mondiale et financé par le fonds fiduciaire Umbrella Facility for Trade afin d’appuyer les gouvernements des pays producteurs africains et les acteurs des filières dans la préparation au RDUE.",
    teamFeedbackTitle: "Retours et suggestions",
    teamFeedbackBody: "Si vous souhaitez partager des suggestions pour améliorer ce site, écrivez à Andres à l’adresse",
    backToHomeBtn: "← Retour à l’accueil"
  },
  es: {
    brandTitle: "De la parcela al puerto",
    brandSub: "Gobiernos y acceso al mercado UE (EUDR)",
    navWhy: "Por qué importa",
    navPlot: "De la parcela al puerto",
    navDo: "Qué hacer",
    navLessons: "Lecciones",
    navCases: "Casos y fuentes",
    ctaExplore: "Explorar su país",
    backHome: "← Inicio",
    heroKicker: "Herramienta de decisión · Comercio África–UE",
    heroTitle: "De la parcela al puerto: facilitar el acceso a los mercados de la UE bajo el EUDR",
    heroSub: "Conozca qué pone en juego el Reglamento europeo sobre la deforestación para las exportaciones de su país, qué debe demostrarse de la parcela al puerto y cómo pueden actuar juntos Gobiernos y empresas.",
    heroSecondary: "Iniciar guía rápida (8 min) →",
    pathwaysHeading: "Elija su punto de partida",
    sessionGuide: "Sesión habitual: <strong>8 min</strong> de introducción · <strong>20 min</strong> ficha país y nota Banco Mundial · <strong>30 min</strong> simulación Ndorana",
    p1Meta: "Parte 1 · ~8 min + Datos en vivo",
    p1Desc: "Recorra la introducción en 5 pantallas y explore 10 años de importaciones espejo de la UE-27 por país y materia prima (incluida la madera).",
    p1Link: "Explorar exposición y fundamentos →",
    p2Meta: "Parte 2 · Seis temas (~15 min)",
    p2Desc: "Examine qué debe probar el comprador en cada etapa —desde mapas forestales 2020 hasta aduanas— con costes documentados, casos y señales de alerta.",
    p2Link: "Abrir los seis temas →",
    p3Meta: "Parte 3 · ~20–30 min · Plan exportable",
    p3Desc: "Elabore una propuesta ministerial y del Banco Mundial en 3 vías (acciones inmediatas frente a financiación externa) o pruebe Ndorana.",
    p3Link: "Crear propuesta o jugar a Ndorana →",
    takeaway: "<strong>Idea clave:</strong> las empresas cumplen el EUDR; los Gobiernos abaratan el cumplimiento y lo hacen más creíble e inclusivo, protegiendo el acceso al mercado de la UE (21 550 M€ en exportaciones africanas en 2025).",
    takeawayLink: "Enlaces oficiales EUR-Lex y Foro Verde →",
    legendTitle: "Importaciones UE-27 desde África",
    legendHint: "Pase el cursor por un país para ver su mezcla o pulse una materia prima.",
    legendHintActive: "Exportadores de esta materia prima. Pase el cursor o restablezca.",
    legendReset: "Ver todas las materias",
    scaleLow: "Menor",
    scaleHigh: "Mayor",
    scaleLabelAll: "Exposición EUDR en 10 años",
    statImports: "Importaciones UE (10 años)",
    statPeak: "Máximo anual 2025",
    statScope: "Países · materias",
    openDash: "Abrir panel de",
    dashboardWord: "→",
    footerCredit: "Elaborado por un equipo del Grupo Banco Mundial · Financiado por el fondo fiduciario Umbrella Facility for Trade",
    footerUpdated: "Última actualización: diciembre de 2026",
    footerAbout: "Acerca de los datos",
    footerTeam: "Conocer al equipo →",
    footerDiscShort: "Prototipo y aviso legal (en desarrollo): este sitio web es un prototipo experimental con fines exclusivamente informativos y educativos y no debe utilizarse para la toma de decisiones.",
    footerDiscBtn: "Leer el aviso legal completo →",
    modalTitle: "Estado de prototipo y aviso legal completo",
    modalClose: "Cerrar",
    modalP1: "Este sitio web es un prototipo experimental en desarrollo elaborado exclusivamente con fines informativos y educativos. Se ofrece «tal cual», sin garantía de ningún tipo, expresa o implícita, sobre su exactitud, integridad, actualidad o idoneidad para un fin determinado.",
    modalP2: "Nada en este sitio constituye asesoramiento jurídico, regulatorio, aduanero o de cumplimiento, y este prototipo no debe utilizarse para decisiones comerciales, de abastecimiento, exportación, despacho aduanero o cumplimiento del Reglamento de la UE sobre la deforestación (EUDR). Las empresas y operadores siguen siendo los únicos responsables de verificar todos los requisitos legales aplicables ante asesores cualificados y autoridades competentes.",
    modalP3: "Los hallazgos, interpretaciones y herramientas aquí presentados —incluidos resúmenes de países, perfiles comerciales, diagnósticos y referencias de terceros— corresponden al equipo del proyecto y no reflejan necesariamente la opinión del Grupo Banco Mundial, de sus Directores Ejecutivos ni de los Gobiernos que representan. El Grupo Banco Mundial no garantiza la exactitud de datos externos ni respalda sitios web de terceros.",
    modalP4: "Ni el Grupo Banco Mundial ni los donantes del fondo fiduciario Umbrella Facility for Trade asumen responsabilidad alguna por errores, omisiones, pérdidas, sanciones o demoras aduaneras derivadas directa o indirectamente del uso de este prototipo.",
    teamEyebrow: "Grupo Banco Mundial • Fondo fiduciario Umbrella Facility for Trade",
    teamTitle: "Equipo del proyecto y agradecimientos",
    teamSub: "Esta guía práctica de decisión y aprendizaje fue preparada por un equipo del Grupo Banco Mundial y financiada por el fondo fiduciario Umbrella Facility for Trade.",
    teamBanner: "<strong>Financiación y crédito institucional:</strong> elaborado por un equipo del Grupo Banco Mundial y financiado por el fondo fiduciario Umbrella Facility for Trade para apoyar a los Gobiernos de países productores africanos y a los actores de las cadenas de valor en su preparación para el EUDR.",
    teamFeedbackTitle: "Comentarios y sugerencias",
    teamFeedbackBody: "Si desea enviar sugerencias para mejorar el sitio, escriba a Andres a",
    backToHomeBtn: "← Volver al inicio"
  }
};

export function t(key, lang = getLang()) {
  return (UI[lang] && UI[lang][key]) || UI.en[key] || key;
}

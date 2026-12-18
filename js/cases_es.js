// 24 Expedientes de países verificados (Español — España)
// Sintetizados exclusivamente a partir de estudios primarios, informes ICR del Banco Mundial, evaluaciones FAO/UE y auditorías oficiales citadas en docs/*.docx.

export const CASE_DOSSIERS_ES = [
  // TEMA 1: LA TIERRA
  {
    id: "T1_CIV_GHA", theme: "T1", country: "Costa de Marfil y Ghana",
    title: "Cartografía nacional de bosques y cacao 2020",
    sectorYears: "Cacao y bosques · 2014–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Someter un mapa nacional de 2020 abierto y validado en campo a la verificación independiente del JRC de la UE resuelve disputas satelitales antes de los controles aduaneros.",
    challenge: "Costa de Marfil y Ghana producen hasta el 61 % del cacao mundial, pero la expansión cacaotera y la minería aurífera artesanal aceleraron la pérdida forestal. Los mapas globales genéricos confundían cacao bajo sombra con bosque natural.",
    govDid: "El BNETD de Costa de Marfil publicó un mapa nacional de 2020 separando cacao y bosque y lo sometió a validación independiente del Centro Común de Investigación (JRC) de la UE. En Ghana, la Forestry Commission y COCOBOD se alinearon con EFI y FAO.",
    privateDid: "Exportadores y redes de extensión ajustaron sus comprobaciones a los mapas nacionales con respaldo técnico del JRC, EFI, FAO, GIZ y Reino Unido.",
    results: "El JRC validó de forma independiente el mapa de 2020 de Costa de Marfil (Copernicus4GEOGLAM). En 13 distritos FIP de Ghana, la cobertura forestal verificada creció +1,2 % (689 116 ha a 697 585 ha) evitando 3,5 MtCO2e.",
    financing: "El coste aislado de los mapas de 2020 no figura desglosado; apoyo de GIZ, Reino Unido (DESNZ) y Equipo Europa. El programa FIP de Ghana desembolsó 41,89 MUSD en donaciones SCF.",
    warning: "La nubosidad persistente en la zona húmeda de África occidental generó errores satelitales hasta las auditorías de campo; la rotación de equipos también afectó la continuidad.",
    sources: [
      { label: "Banco Mundial (2024), ICR Proyecto Ghana FIP", url: "https://documents1.worldbank.org/curated/en/099122324124519549/pdf/BOSIB1fea7bdc401b1a55d1591d91f5b0a9.pdf" },
      { label: "Thünen Institute / EFI / FAO (2025), Evaluación comparativa de mapas de cacao y bosques Ghana–Costa de Marfil", url: "https://literatur.thuenen.de/digbib_extern/dn071126.pdf" },
      { label: "Comisión Europea JRC (2025), Evaluación de seguimiento cacao–bosque (JRC142321)", url: "https://zerodeforestationhub.eu/wp-content/uploads/2025/11/JRC142321_01.pdf" }
    ]
  },
  {
    id: "T1_RWA_LTR", theme: "T1", country: "Ruanda",
    title: "Regularización nacional de tierras (LTR) y registro digital (LAIS)",
    sectorYears: "Tierras rurales y urbanas · 2008–2021", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "El mapeo participativo por zonas con imagen aérea registró ~10–11,4 millones de parcelas por menos de 6 USD/parcela, pero las tasas rurales planas empujaron luego las compraventas a la informalidad.",
    challenge: "La alta densidad demográfica y disputas de lindes dejaban a los agricultores sin seguridad jurídica, frenando la conservación del suelo y el crédito.",
    govDid: "Ruanda unificó primero sus leyes de tierras y herencias, demarcó todo el país con fotografía aérea y plazos de objeción pública (2009–2013), y emitió arrendamientos de 99 años en el registro digital LAIS apoyado por ~400 gestores locales.",
    privateDid: "Las comunidades validaron lindes sobre el terreno y la banca amplió las hipotecas urbanas (2 600 MUSD) gracias a los títulos digitales.",
    results: "11,4 millones de ~11,5 millones de parcelas demarcadas en menos de 3 años según el Banco Mundial (10,04 millones / 97 % según el BAfD), con fuertes aumentos en inversión de conservación de suelos, especialmente en hogares liderados por mujeres.",
    financing: "Alrededor de 40 MUSD de socios internacionales (UK DFID); coste unitario de ~5–6 USD/parcela (<5 USD en Ali et al.). El mantenimiento del LAIS depende de presupuestos públicos y tasas.",
    warning: "Las tasas fijas rurales resultaron regresivas y sacaron del registro muchas ventas agrícolas; las reglas iniciales también perjudicaron a mujeres en uniones no registradas hasta ser corregidas.",
    sources: [
      { label: "Ali, Deininger & Goldstein (2014), Journal of Development Economics, 110, 262–275", url: "https://openknowledge.worldbank.org/entities/publication/ff4d4172-79c6-5e32-8941-2c8724e4b30f" },
      { label: "Ali, Deininger, Mahofa & Nyakulama (2021), Land Use Policy, 110, 104317", url: "https://ideas.repec.org/a/eee/lauspo/v110y2021ics026483772031214x.html" }
    ]
  },
  {
    id: "T1_PER_PATROL", theme: "T1", country: "Perú",
    title: "Alertas satelitales para patrullas comunitarias (Loreto) y auditorías OSINFOR",
    sectorYears: "Bosques y territorios indígenas · 2008–2025", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Entregar alertas satelitales a monitores comunitarios formados y remunerados redujo un 52 % la pérdida forestal en el Año 1, y vincular la supervisión al presupuesto de Hacienda sostuvo las auditorías.",
    challenge: "Perú perdió ~2,4 millones de hectáreas amazónicas (2001–2019) y el blanqueo de madera ilegal amenazaba sus compromisos comerciales con EE. UU. y la UE.",
    govDid: "Perú reforzó su organismo supervisor independiente OSINFOR, desplegó la plataforma nacional GeoBosques y amplió partidas permanentes del Ministerio de Economía y Finanzas (programa PP0130, +17 M soles).",
    privateDid: "Monitores indígenas capacitados y remunerados patrullaron 76 comunidades de Loreto con alertas mensuales, sustituyendo rondas voluntarias inestables.",
    results: "Un ensayo controlado aleatorizado (76 comunidades, media de 6 493 ha) midió -8,4 ha de pérdida arbórea por comunidad en el Año 1 (-52 % frente al grupo control).",
    financing: "La asistencia técnica de USAID/USFS ayudó a desbloquear incrementos presupuestarios nacionales recurrentes (PP0130, incluidos 17 M soles adicionales) para personal y sistemas de OSINFOR.",
    warning: "El efecto de las patrullas disminuyó en el Año 2 al reducirse los incentivos externos; las elevadas multas (~50 000 USD) también pueden golpear a comunidades explotadas por intermediarios.",
    sources: [
      { label: "Slough, Kopas & Urpelainen (2021), PNAS, 118(29), e2015171118", url: "https://www.pnas.org/doi/10.1073/pnas.2015171118" },
      { label: "FAO (2021), Evaluación del programa FAO–UE FLEGT Fase III — Estudio de Perú", url: "https://openknowledge.fao.org/server/api/core/bitstreams/0b0d78f2-2caa-40e2-a672-08e2b427fda8/content" }
    ]
  },
  {
    id: "T1_BRA_CAR", theme: "T1", country: "Brasil",
    title: "Registro Ambiental Rural (CAR / SICAR): la brecha de validación",
    sectorYears: "Soja, carne bovina y madera · 2008–2025", outcome: "cautionary", evidenceLevel: "Level A",
    takeaway: "Vincular el crédito rural elevó el registro a 7,65 millones de fincas, pero con solo ~3,3 % validadas a finales de 2024 las autodeclaraciones ni frenaron la tala ilegal ni convencieron a compradores de la UE.",
    challenge: "Entre 2002 y 2009, ~69 % de la deforestación amazónica ocurrió en propiedades sin lindes públicos registrados, impidiendo vincular pérdidas forestales con titulares concretos.",
    govDid: "Brasil exigió cargar polígonos autodeclarados en la plataforma federal SICAR, condicionó el crédito rural subsidiado al registro y ofreció una bonificación del 1 % en tipos de interés por registros validados.",
    privateDid: "Grandes propietarios contrataron topógrafos; mesas de ayuda estatales (como FaleCAR) resolvieron incidencias mientras los compradores empezaban a cribar proveedores con CAR.",
    results: "7,65 millones de fincas registradas en noviembre de 2024, pero solo ~3,3 % con validación completada. La econometría espacial halló que el 18–22 % de la soja y al menos el 17 % de la carne enviadas a la UE (hasta 46 % en Mato Grosso/Pará con proveedores indirectos) seguían potencialmente ligadas a tala ilegal.",
    financing: "Las agencias públicas subvencionaron el registro de pequeños productores (hasta 4 módulos fiscales); presupuestos federales y estatales sostienen SICAR y personal de validación.",
    warning: "Sin bloqueos automáticos, actores oportunistas inscribieron polígonos solapados sobre áreas protegidas y los sucesivos cambios de ministerio retrasaron la verificación.",
    sources: [
      { label: "Azevedo et al. (2017), PNAS, 114(29), 7653–7658", url: "https://www.pnas.org/doi/10.1073/pnas.1604768114" },
      { label: "Rajão et al. (2020), Science, 369(6501), 246–248", url: "http://www.lagesa.org/wp-content/uploads/documents/Rajao_20_Rotten%20apples_w_SM.pdf" },
      { label: "Lopes et al. / CPI PUC-Rio (2024), Balance del Código Forestal de Brasil", url: "https://www.climatepolicyinitiative.org/publication/where-does-brazil-stand-with-the-implementation-of-the-forest-code-2024-edition/" }
    ]
  },

  // TEMA 2: EL PRODUCTOR
  {
    id: "T2_IDN_SVLK", theme: "T2", country: "Indonesia",
    title: "Sistema obligatorio de legalidad maderera (SVLK) y licencias FLEGT",
    sectorYears: "Madera, contrachapado y muebles · 2007–2026", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Hacer obligatoria la verificación legal en todas las exportaciones e integrar observadores independientes permitió emitir las primeras licencias FLEGT del mundo, pero las tarifas de auditoría pagadas por la empresa excluyeron a pymes.",
    challenge: "La tala ilegal exponía las exportaciones indonesias de contrachapado, muebles y papel a prohibiciones bajo el EUTR y leyes de EE. UU. y Australia.",
    govDid: "Indonesia creó un estándar nacional multiactor (SVLK) obligatorio para toda exportación maderera, con códigos de barras en trozas, auditores privados acreditados y vigilancia formal de la sociedad civil (JPIK).",
    privateDid: "Concesiones y fábricas pagan auditorías privadas a organismos acreditados y mantienen documentación de trazabilidad.",
    results: "98,7 %–99 % de la superficie de concesiones certificada bajo SVLK en 2019 y primeras licencias FLEGT reconocidas por la UE en noviembre de 2016. Ganancia modesta en valor de contrachapado, con fuerte exclusión de microempresas.",
    financing: "19 proyectos FAO FLEGT-III (1,81 MUSD) más apoyo británico MFP; las empresas asumen los costes recurrentes de auditoría privada.",
    warning: "Cargar todo el coste de auditoría a las empresas excluyó a muchos pequeños talleres, y la sociedad civil documentó auditorías desiguales centradas solo en la existencia formal del papel.",
    sources: [
      { label: "Prasada, Nugroho & Lakner (2022), Forest Policy and Economics, 144", url: "https://ideas.repec.org/a/eee/forpol/v144y2022ics1389934122001617.html" },
      { label: "Maryudi et al. (2021), Forest Policy and Economics", url: "https://www.sciencedirect.com/journal/forest-policy-and-economics" }
    ]
  },
  {
    id: "T2_MEX_CFE", theme: "T2", country: "México",
    title: "Empresas forestales comunitarias (CFE) y PROCYMAF",
    sectorYears: "Madera natural y silvicultura comunitaria · 1997–2026", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "La propiedad forestal colectiva constitucional, unida a asistencia técnica pública orientada por la demanda, permitió consolidar cerca de 1 000 empresas comunitarias, la mayoría rentables.",
    challenge: "Alrededor del 70 % de los 55–65 M ha de bosques de México son propiedad colectiva de ejidos y comunidades indígenas, que carecían de planes de manejo y aserraderos frente a 819 591 ha/año de deforestación (1994–2000).",
    govDid: "México promulgó la Ley de Desarrollo Forestal Sustentable (2002), creó la Comisión Nacional Forestal descentralizada (CONAFOR, >100 MUSD/año desde 2007) y financió asistencia comunitaria con PROCYMAF.",
    privateDid: "Cerca de 992 empresas forestales comunitarias gestionan el aprovechamiento y, en los casos integrados, operan aserraderos propios para vender madera aserrada legal.",
    results: "En 30 empresas auditadas (media 12 269 ha), 29 de 30 fueron rentables en gestión forestal, 22 de 30 en aprovechamiento y 18 de 23 en aserrado (222 certificados FSC en el país).",
    financing: "Préstamos del Banco Mundial PROCYMAF I–II y Servicios Ambientales (incluidos 80,66 MUSD BIRF y 7,68 MUSD FMAM) junto a presupuestos federales estables de CONAFOR (>100 MUSD/año).",
    warning: "14 de 30 empresas aprovecharon por encima del crecimiento anual en 2011 (53 % sostenibles y rentables a la vez) y sus altos costes unitarios las exponen a madera importada más barata.",
    sources: [
      { label: "USDA Forest Service & CONAFOR (2015), Community Forestry Enterprises in Mexico", url: "https://research.fs.usda.gov/download/treesearch/48871.pdf" },
      { label: "Blackman, Goff & Rivera Planter (2018), JEEM, 89, 306–333", url: "https://ideas.repec.org/a/eee/jeeman/v89y2018icp306-333.html" },
      { label: "Banco Mundial (2004), ICR Proyecto PROCYMAF I (Informe n.º 29582)", url: "https://documents1.worldbank.org/curated/en/763291468761379023/pdf/29582.pdf" }
    ]
  },
  {
    id: "T2_ETH_SLLC", theme: "T2", country: "Etiopía",
    title: "Certificación de tierras de 1.º y 2.º nivel (FLLC / SLLC) y NRLAIS",
    sectorYears: "Agricultura familiar y tierras rurales · 1998–2025", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Emitir primero certificados locales de uso a bajo coste y añadir después mapeo GPS (~5,10 USD/parcela) y un registro abierto aseguró más de 20 millones de parcelas sin privatizar la tierra.",
    challenge: "Las redistribuciones periódicas generaban inseguridad jurídica y disputas de lindes (asociadas por autoridades locales al 80 % de los delitos rurales), frenando la plantación de árboles.",
    govDid: "Comités locales participativos emitieron certificados de uso (FLLC), completados luego con mapeo aéreo (SLLC con LIFT y REILA) y el sistema digital de código abierto NRLAIS.",
    privateDid: "Los comités aldeanos mediaron lindes; hogares con poca mano de obra alquilaron tierras de forma segura y accedieron a microcréditos ligados al SLLC.",
    results: "Unos 20 millones de parcelas registradas en 6 millones de hogares en cinco años (FLLC), más millones de parcelas mapeadas en SLLC con aumentos documentados de inversión y alquiler.",
    financing: "FLLC financiado localmente a muy bajo coste; SLLC alrededor de ~5,10 USD/parcela con apoyo de UK DFID/FCDO (LIFT) y Finlandia (REILA I: 12,8 M€).",
    warning: "Muchas parcelas levantadas tardaron en recibir certificados impresos, y donde no se delimitaron antes los terrenos comunales se registraron invasiones.",
    sources: [
      { label: "Deininger, Ali, Holden & Zevenbergen (2008), World Development, 36(10), 1786–1812", url: "https://ideas.repec.org/a/eee/wdevel/v36y2008i10p1786-1812.html" },
      { label: "Deininger, Ali & Alemu (2008/2011), Documento de trabajo Banco Mundial 4764", url: "https://openknowledge.worldbank.org/entities/publication/6b29a2df-57d4-5b6d-85a8-59e3078986c4" },
      { label: "DFID (2019), Securing Land Rights at Scale", url: "https://www.researchgate.net/publication/333658289_Securing_land_rights_at_scale_Lessons_and_guiding_principles_from_DFID_land_tenure_regularisation_and_land_sector_support_programmes" }
    ]
  },
  {
    id: "T2_LBR_PUP", theme: "T2", country: "Liberia",
    title: "Brecha de los permisos de uso privado (PUP) y moratoria presidencial",
    sectorYears: "Silvicultura comercial · 2006–2021", outcome: "cautionary", evidenceLevel: "Level C",
    takeaway: "Endurecer las concesiones ordinarias dejando los permisos privados sin reglamento permitió que 63 permisos cubrieran el 23 % del país en dos años antes de una moratoria presidencial.",
    challenge: "La Ley Forestal de 2006 exigía licitación para concesiones públicas, pero su artículo 5.6 permitió Permisos de Uso Privado (PUP) sin normativa de desarrollo.",
    govDid: "Tras incumplirse una primera moratoria de la agencia forestal (FDA), la presidenta Ellen Johnson Sirleaf creó una comisión independiente (SIIB, agosto 2012), dictó la Orden Ejecutiva n.º 44 paralizando los PUP y luego aprobó el Reglamento 102-21.",
    privateDid: "Un grupo maderero impulsó la expansión de PUP mientras el contratista privado de trazabilidad fue señalado por el SIIB; la sociedad civil destapó los abusos.",
    results: "La investigación oficial del SIIB detectó 63 PUP sobre 2 532 501 hectáreas —23 % del país (~30 % de sus bosques)—, incluidos 1,46 M ha en cuatro meses en torno a las elecciones de 2011. La moratoria frenó el blanqueo hacia la UE.",
    financing: "El proyecto forestal posterior del Banco Mundial (P154114) contó con 36,7 MUSD aprobados (14,1 MUSD / 38,4 % desembolsados en abril de 2020 tras tres años de retraso).",
    warning: "Los primeros indicadores del AVA solo comprobaban si existía escritura y firma, sin verificar la autenticidad del título ni las normas ambientales.",
    sources: [
      { label: "Comisión independiente SIIB (2012), Informe sobre Private Use Permits", url: "https://loggingoff.info/wp-content/uploads/2015/09/517-1.pdf" },
      { label: "Yiah / Chatham House (2012), Private Use Permits in Liberia", url: "https://www.chathamhouse.org/sites/default/files/public/Research/Energy,%20Environment%20and%20Development/1212yiah.pdf" }
    ]
  },

  // TEMA 3: LA CADENA DE SUMINISTRO
  {
    id: "T3_URY_SNIG", theme: "T3", country: "Uruguay",
    title: "Trazabilidad ganadera nacional (SNIG) y sistema de mataderos (SEIIC)",
    sectorYears: "Carne bovina y ganadería · 2001–2025", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Montar el rastreo electrónico individual sobre un registro de fincas preexistente —y financiarlo como bien público universal— rastreó 10,4 M de reses durante 20 años sin expulsar a pequeños ganaderos.",
    challenge: "Un brote de fiebre aftosa en 2001 causó ~730 MUSD en pérdidas y cerró a Uruguay (que exporta ~80 % de su carne) los mercados exigentes de Europa y EE. UU.",
    govDid: "El Ministerio de Ganadería (MGAP) superpuso el crotal electrónico (SNIG) al registro obligatorio de propiedades DICOSE de 1973, pasando de un piloto (2001) a cobertura universal (2011) conectada a mataderos electrónicos (SEIIC).",
    privateDid: "Los ganaderos colocan crotales y declaran movimientos; los frigoríficos operan SEIIC; el instituto público-privado INAC gestiona auditorías y marca país.",
    results: "Rastrea ~10,4 millones de bovinos y 13 millones de ovinos en ~50 000 explotaciones (94 % del suelo agrario), colocando ~2,5 millones de crotales al año. La cuota de la UE en valor exportado subió del 19 % (2005) al 30,6 % (2011), aunque el BID advierte del efecto de los precios globales.",
    financing: "Despliegue inicial con préstamos del Banco Mundial (IBRD-70700 / 74210, 23,2 MUSD desembolsados en total; ~6 MUSD para el componente SNIG); funcionamiento cubierto con presupuesto nacional (MGAP/INAC).",
    warning: "Los productores no obtuvieron primas de precio automáticas solo por identificar el ganado, y replicar el modelo resulta más complejo en países extensos con tenencia informal.",
    sources: [
      { label: "Banco Mundial (2011), ICR1535 Proyecto fiebre aftosa Uruguay", url: "https://documents1.worldbank.org/curated/en/900811468314987616/pdf/ICR15350P074540e0only0900BOX361515B.pdf" },
      { label: "Banco Interamericano de Desarrollo (2014), IDB-WP-501 Trazabilidad cárnica Uruguay", url: "https://www.econstor.eu/bitstream/10419/115478/1/IDB-WP-501.pdf" },
      { label: "Banco Mundial (2024), Plataformas públicas digitales de trazabilidad agroalimentaria (P181430)", url: "https://documents1.worldbank.org/curated/en/099010124154533452/pdf/P1814301bcfa750919f361620f57a835ac.pdf" }
    ]
  },
  {
    id: "T3_GHA_GWTS", theme: "T3", country: "Ghana",
    title: "Sistema de trazabilidad de la madera (GWTS) y tasas forestales retenidas",
    sectorYears: "Madera y productos derivados · 2009–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Integrar la trazabilidad digital dentro de la Forestry Commission —financiada en parte con tasas propias— permitió emitir las primeras licencias FLEGT de África en 2025, aunque llevó 16 años.",
    challenge: "La tala ilegal, el aserrado informal con motosierra y la fuga fiscal erosionaban el sector formal mientras la UE —principal comprador de madera transformada de Ghana— endurecía requisitos.",
    govDid: "Ghana mantuvo la prohibición de exportar trozas, impulsó compras públicas legales e integró el sistema digital GWTS dentro de la Forestry Commission para cruzar permisos, fábricas y exportaciones.",
    privateDid: "525 empresas madereras registradas declaran sus flujos en GWTS; la sociedad civil participó activamente en la gobernanza del AVA.",
    results: "Primeras licencias FLEGT de África en 2025, 525 empresas registradas en el T1 2026 y ~27,9 M€ de exportaciones de madera a la UE en 2025 (~30 % del total maderero).",
    financing: "El coste TI aislado no figura desglosado, pero la Nota Forestal del Banco Mundial (2023) documenta ingresos de la FC de 503,5 M GH¢ (~86,5 MUSD en 2020), con un 26,8 % de tasas propias que reducen la dependencia de donantes.",
    warning: "Un plazo de 15–16 años es demasiado lento para el calendario EUDR, y la trazabilidad maderera no detuvo la deforestación por minería ilegal de oro (galamsey).",
    sources: [
      { label: "Parlamento Europeo (2026), Estudio sobre AVA FLEGT e implicaciones del EUDR (EXPO_STU(2026)783627)", url: "https://www.europarl.europa.eu/RegData/etudes/STUD/2026/783627/EXPO_STU(2026)783627_EN.pdf" },
      { label: "Banco Mundial (2023), Nota Forestal de Ghana (P175989)", url: "https://documents1.worldbank.org/curated/en/099121002072329755/pdf/P1759890df863f00209c030ceea9c881108.pdf" },
      { label: "Forestry Commission of Ghana (2026), Declaración Foro UE–Ghana", url: "https://fc.gov.gh/flegt-is-rebuilding-trust-in-timber-gyimah-presents-roadmap-for-sustainability-at-eu-ghana-forum-at-cib-nantes/" }
    ]
  },
  {
    id: "T3_KOR_HUB", theme: "T3", country: "República de Corea",
    title: "Polos regionales de madera cofinanciados por cooperativas",
    sectorYears: "Transformación maderera pyme · 2018–2025", outcome: "worked", evidenceLevel: "Level C",
    takeaway: "Exigir al menos un 30 % de capital cooperativo junto al 50 % nacional y 20 % local (~3,76 MUSD por centro) mantuvo costes realistas y filtró operadores comprometidos.",
    challenge: "Los pequeños aserraderos regionales no podían financiar secaderos ni maquinaria moderna para transformar madera local en productos estructurales de mayor valor.",
    govDid: "Desde 2018, el Korea Forest Service (KFS) cofinancia complejos regionales mediante subvenciones de capital sin gestionar las plantas a diario, vinculándolos a la demanda pública de construcción en madera.",
    privateDid: "Cooperativas locales (como Hwasun) aportan entre el 30 % y el 41,7 % del capital, instalan la maquinaria y operan la producción diaria.",
    results: "Tres complejos completados (Jecheon, Chuncheon en 2023 y Hwasun en abril de 2025 con 6 600 m²); la autosuficiencia nacional de madera subió del 15,1 % (2022) al 17,4 % (2023).",
    financing: "Modelo base de 5 000 M KRW (~3,76 MUSD) en 3 años: 50 % nacional, 20 % local y 30 % cooperativas (Hwasun alcanzó 6 000 M KRW / ~4,62 MUSD con capital cooperativo adicional).",
    warning: "Los complejos siguen expuestos a ciclos bajos de la construcción interna y su rentabilidad a largo plazo aún carece de auditoría independiente.",
    sources: [
      { label: "Korea Forest Service (2024–2025), Autoevaluaciones de complejos madereros y estadísticas nacionales", url: "https://english.forest.go.kr/" }
    ]
  },
  {
    id: "T3_GAB_NKOK", theme: "T3", country: "Gabón",
    title: "Zona Económica Especial de Nkok y suspensión de TraCer",
    sectorYears: "Enclave de transformación maderera · 2010–2025", outcome: "cautionary", evidenceLevel: "Level B",
    takeaway: "Prohibir exportar trozas y crear un enclave industrial disparó la madera transformada, pero las exenciones fiscales de 10 años superaron la recaudación del sector y TraCer fue suspendido en 2023.",
    challenge: "Antes de 2010, Gabón exportaba sobre todo trozas en bruto y solo contaba con 82 plantas de transformación.",
    govDid: "Gabón prohibió exportar trozas (2010) y desarrolló Nkok en APP con GSEZ/Arise IIP: suelo equipado, ventanilla única aduanera y amplias exenciones fiscales (10 años iniciales, reducidas a 5 renovables en 2021).",
    privateDid: "Inversores mayoritariamente extranjeros levantaron fábricas de chapa y contrachapado; GSEZ y FRM Gabon lanzaron TraCer Nkok (2018) junto a la ONG Brainforest.",
    results: "Las exportaciones transformadas crecieron con fuerza, pero las auditorías fiscales constataron exenciones superiores al impuesto de sociedades del sector y TraCer fue suspendido en 2023 por irregularidades.",
    financing: "Infraestructura APP apoyada en elevados gastos fiscales (IS, IVA y aranceles); los microaserraderos nacionales carecían de capital para entrar en la zona.",
    warning: "Los enclaves con exenciones excesivas y controles limitados a la propia zona generan alto coste fiscal y crisis de credibilidad si se suspende la verificación.",
    sources: [
      { label: "Banco Mundial (2024), Gabon Economic Update — Políticas fiscales forestales", url: "https://documents1.worldbank.org/curated/en/099092524143030496/pdf/P181230-20e78193-cbb4-473b-b7c6-2a6fccdafa23.pdf" },
      { label: "Banco Mundial (2026), Informe de política fiscal de Gabón (P507530)", url: "https://documents1.worldbank.org/curated/en/099091526150531930/pdf/P507530-4126042d-6852-42fc-811f-acd68520ecea.pdf" },
      { label: "OCDE (2022), Dinámicas del desarrollo en África — Cadena maderera en África Central", url: "https://www.oecd.org/en/publications/2022/05/africa-s-development-dynamics-2022_8e128a8d/full-report/component-10.html" }
    ]
  },

  // TEMA 4: LA FRONTERA
  {
    id: "T4_IPPC_EPHYTO", theme: "T4", country: "Global (incl. Uganda, Ghana, Kenia, Marruecos, Senegal)",
    title: "Hub global IPPC ePhyto y aplicación gratuita GeNS",
    sectorYears: "Exportaciones vegetales y agrícolas · 2011–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Conectarse a una central digital compartida (construida por 1,73 MUSD en total) ahorró millones a países en desarrollo frente a enlaces bilaterales a medida.",
    challenge: "Los certificados fitosanitarios en papel provocaban retrasos de mensajería, errores, pérdidas y falsificaciones, mientras que crear puentes bilaterales país por país era prohibitivo.",
    govDid: "A través de la CIPF (IPPC), los Gobiernos armonizaron un formato digital único y crearon dos bienes públicos alojados por la ONU (UNICC): el Hub ePhyto y la aplicación gratuita en la nube GeNS.",
    privateDid: "Los exportadores solicitan certificados en línea ante su agencia fitosanitaria, eliminando envíos físicos y conectando directamente con TRACES en la UE.",
    results: "127 países conectados en julio de 2023 (75–80 en intercambio activo) y 49 países adoptando GeNS; el tráfico mensual saltó de 7 983 certificados (dic. 2019) a 168 169 (jul. 2023).",
    financing: "Construcción global de 1,728 MUSD (donación STDF de 1,12 MUSD + 608 kUSD en especie); operación anual global de ~500 kUSD (2022) a ~900 kUSD (2025). Quienes construyeron interfaces propias gastaron a menudo más que todo el presupuesto global.",
    warning: "Aplazar un mecanismo vinculante de financiación posdonante creó vulnerabilidad operativa, y la conectividad local inestable aún limita oficinas nacionales.",
    sources: [
      { label: "STDF (2023), Evaluación independiente del proyecto IPPC ePhyto (STDF/PG/504)", url: "https://www.standardsfacility.org/sites/default/files/STDF_PG_504_Evaluation.pdf" },
      { label: "STDF (2025), Certificación electrónica SPS: lecciones e impactos", url: "https://www.standardsfacility.org/sites/default/files/2025-04/STDF_SPS_eCertification_Web_E.pdf" },
      { label: "Global Alliance for Trade Facilitation (2023), Acelerar la e-certificación", url: "https://www.tradefacilitation.org/wp-content/uploads/2024/01/2023-accelerating-ecertification-adoption.pdf" }
    ]
  },
  {
    id: "T4_SACU_CONN", theme: "T4", country: "África austral (SACU — 5 países)",
    title: "Conectividad aduanera por parejas y Operadores Económicos Autorizados",
    sectorYears: "Aduanas transfronterizas · 2014–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Conectar aduanas de dos en dos con una referencia única de envío funcionó, aunque dejar fuera a agencias forestales y agrícolas mantuvo desconectados los permisos técnicos.",
    challenge: "Pese a compartir unión aduanera, los cinco miembros de la SACU operaban sistemas informáticos incompatibles, obligando a duplicar registros en frontera.",
    govDid: "Con la OMA, la SACU adoptó una Referencia Única de Envío (UCR, 2015), firmó un marco legal de intercambio automático (Anexo E y dic. 2022), activó enlaces bilaterales (empezando por Sudáfrica–Esuatini) y firmó reconocimiento mutuo OEA (mayo 2023).",
    privateDid: "Los operadores fiables acreditados lograron pasos más rápidos, aunque solo 176 empresas tenían estatus OEA en los cinco países a mediados de 2023.",
    results: "Intercambio aduanero bilateral en vivo sobre la plataforma de SARS (99,76 % de disponibilidad) y acuerdo regional OEA vigente.",
    financing: "Suecia (Sida) financió el proyecto con 1,4 M€ para los cinco Estados; tras la entrega de 2018, las autoridades aduaneras asumieron el mantenimiento en presupuestos nacionales.",
    warning: "Las conexiones puramente aduaneras dejan fuera a los ministerios de Bosques y Agricultura, y el enlace digital nunca corrige documentación ausente en origen.",
    sources: [
      { label: "OMC (2023), Examen de Políticas Comerciales de la SACU (WT/TPR/S/447)", url: "https://www.wto.org/english/tratop_e/tpr_e/s447-01_e.pdf" },
      { label: "SACU (2025), Informe anual integrado 2023/24", url: "https://www.sacu.int/uploads/documents/2024%20SACU%20Integrated%20Annual%20Report-150725-125052.pdf" },
      { label: "Eswatini Revenue Service (2018), Informe anual 2017/18", url: "https://ers.org.sz/publication-files/1713940123087-ERS_Annual_Report_2017_18.pdf" }
    ]
  },
  {
    id: "T4_LKA_ECITES", theme: "T4", country: "Sri Lanka (referencia africana: Mozambique)",
    title: "Permisos CITES electrónicos (eCITES@ASYCUDA)",
    sectorYears: "Permisos CITES de madera y flora · 2018–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Un módulo eCITES estándar abierto (~113 kUSD de implantación, 40 kUSD/año de soporte) redujo los tiempos de permiso un 67,5 % —de 5 días a 39 horas— y encaja directo con ASYCUDA.",
    challenge: "Los permisos CITES en papel tardaban de 5 a 20 días, acumulaban errores y falsificaciones e impedían controlar cupos en tiempo real.",
    govDid: "Sri Lanka desplegó primero (2020) la plataforma abierta eCITES@ASYCUDA creada por UNCTAD y CITES (adoptada luego en África por Mozambique), automatizando solicitudes, tasas y verificación aduanera.",
    privateDid: "Exportadores y agentes de aduanas tramitan solicitudes en línea, reduciendo detenciones en puerto.",
    results: "Datos de UNCTAD ASYCUDA muestran que el tiempo medio cayó un 67,5 %, de 120 horas (5 días) en 2020 a 39 horas en 2022 (43 horas en 2023).",
    financing: "Coste estándar publicado por UNCTAD/CITES (2020): 113 000 USD de despliegue inicial y 40 000 USD/año de soporte, conservando el país la propiedad total del código fuente.",
    warning: "El permiso digital frena el fraude en papel pero no verifica físicamente la especie maderera ni su sostenibilidad biológica, que siguen exigiendo control científico.",
    sources: [
      { label: "UNCTAD ASYCUDA (2022–2024), Informes de implantación eCITES@ASYCUDA", url: "https://asycuda.org/" },
      { label: "CITES / UNCTAD (2020), Costes estandarizados eCITES BaseSolution", url: "https://cites.org/" }
    ]
  },
  {
    id: "T4_VNM_VNTLAS", theme: "T4", country: "Viet Nam",
    title: "Sistema de legalidad VNTLAS y cuello de botella de la madera importada",
    sectorYears: "Transformación y reexportación maderera · 2018–2026", outcome: "cautionary", evidenceLevel: "Level B",
    takeaway: "Incluso un exportador maderero de 16 300 MUSD solo cerró el ~40 % de sus brechas AVA–VNTLAS en cinco años, mostrando lo difícil que es controlar madera bruta importada en tránsito.",
    challenge: "Quinto exportador mundial de productos madereros (16 300 MUSD en 2024), Viet Nam procesa enormes volúmenes de madera bruta importada junto a plantaciones locales, complicando la prueba de origen.",
    govDid: "Tras su AVA FLEGT (2018), Viet Nam aprobó los Decretos 102/2020 y 120/2024 para clasificar el riesgo empresarial, unificar declaraciones de importación y publicar listas de países y especies.",
    privateDid: "Importadores, fabricantes y exportadores de muebles presentan declaraciones consolidadas y aplican diligencia debida.",
    results: "En 2025 los decretos estaban vigentes pero solo ~40 % de las brechas AVA–VNTLAS estaban cerradas y no existía aún licencia FLEGT al acercarse el EUDR.",
    financing: "Alemania (BMZ/GIZ) comprometió hasta 4,3 M€ (2021–2025) de asistencia técnica; el gasto público interno vietnamita no figura desglosado.",
    warning: "Los países que transforman o transitan madera de países vecinos afrontan bloqueos de años si no negocian pronto acuerdos bilaterales de verificación de origen.",
    sources: [
      { label: "USDA FAS (2024), Decreto vietnamita 120/2024 sobre VNTLAS (GAIN VM2024-0036)", url: "https://apps.fas.usda.gov/" },
      { label: "OMC (2025/2026), Examen de Políticas Comerciales de la UE (WT/TPR/S/492)", url: "https://www.wto.org/english/news_e/news_docs/S492.pdf" },
      { label: "FAO, Viet Nam Timber Legality Assurance System (VNTLAS)", url: "https://www.fao.org/in-action/legal-sustainable-wood-assurance-programme/publication/2/en" }
    ]
  },

  // TEMA 5: CONFIANZA Y MERCADOS
  {
    id: "T5_GAB_FSC", theme: "T5", country: "Gabón",
    title: "Impuesto forestal diferenciado y objetivo de certificación FSC",
    sectorYears: "Silvicultura industrial · 2018–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Gravar más a las concesiones sin certificar (1 000 FCFA/ha propuestos) y bonificar a las certificadas (300 FCFA/ha) elevó el área FSC a ~2,4 M ha incluso tras aplazarse el mandato de 2022.",
    challenge: "Con 23,56 M ha de bosque (91,4 % del país, 15,68 M ha productivas en 120 concesiones), Gabón buscaba acreditar sostenibilidad ante Europa manteniendo la recaudación.",
    govDid: "Gabón fijó un objetivo FSC (aplazado de 2022 a 2025), aplicó un impuesto por superficie «bonus-malus», reconoció FSC y PAFC/PEFC, y vinculó los permisos de venta de trozas al pago fiscal.",
    privateDid: "Los concesionarios industriales (incluidos socios de UFIGA) ampliaron la superficie certificada y alinearon PAFC con el EUDR (sept. 2025).",
    results: "Unos 2,4 millones de hectáreas certificadas FSC en diciembre de 2024 con mejoras laborales documentadas, aunque siguen siendo minoría sobre los 15,68 M ha productivos.",
    financing: "Diseño fiscal «bonus-malus»: los descuentos a concesiones certificadas se compensan con recargos a las no certificadas.",
    warning: "Fijar un plazo universal (2022) sin decretos de desarrollo obligó a prorrogarlo; las transiciones políticas (2023–2024) también alteraron planes operativos.",
    sources: [
      { label: "Banco Mundial (2024), Gabon Economic Update — Políticas fiscales forestales", url: "https://documents1.worldbank.org/curated/en/099092524143030496/pdf/P181230-20e78193-cbb4-473b-b7c6-2a6fccdafa23.pdf" },
      { label: "Banco Mundial (2026), Informe de política fiscal de Gabón (P507530)", url: "https://documents1.worldbank.org/curated/en/099091526150531930/pdf/P507530-4126042d-6852-42fc-811f-acd68520ecea.pdf" },
      { label: "Forest Trends (2024), IDAT Risk Dashboard Gabón", url: "https://www.forest-trends.org/idat_countries/gabon/" }
    ]
  },
  {
    id: "T5_CMR_SNOIE", theme: "T5", country: "Camerún (comparadores Cuenca del Congo)",
    title: "Observación forestal independiente normalizada (SNOIE)",
    sectorYears: "Madera y bosques · 2001–2021", outcome: "worked", evidenceLevel: "Level D",
    takeaway: "Certificar el monitoreo independiente de la sociedad civil bajo ISO 9001:2015 eliminó pretextos para desestimar informes de campo y elevó la respuesta del ministerio.",
    challenge: "Camerún perdió más de 2 millones de hectáreas de cobertura arbórea (2001–2023) mientras el 55 % de sus exportaciones forestales iban a mercados regulados preocupados por la transparencia.",
    govDid: "Camerún fue pionero en observadores mandatados (2007–2013, ~14 % de concesiones/año) y luego atendió informes normalizados remitidos al MINFOF.",
    privateDid: "La ONG nacional FODER creó SNOIE (2015), obtuvo la certificación ISO 9001:2015 (2018) con comité ético independiente y cargó hallazgos en el Open Timber Portal del WRI.",
    results: "En la Cuenca del Congo, 11 organizaciones publicaron 482 informes (346 en Camerún); el análisis de Chatham House registró un claro aumento de actuaciones del MINFOF tras la certificación ISO.",
    financing: "Dependiente de donantes (FCDO/UE); en la vecina RDC cada misión desde Kinsasa costaba ~20 000 USD, impulsando una red provincial (RENOI) para abaratar desplazamientos.",
    warning: "Los observadores dependen de datos públicos irregulares (listas de permisos sin actualizar durante años) y afrontan intimidaciones y financiación frágil.",
    sources: [
      { label: "Chatham House (2020/2021), Forest Sector Accountability in Cameroon and Ghana", url: "https://www.chathamhouse.org/2020/10/forest-sector-accountability-cameroon-and-ghana" },
      { label: "World Resources Institute (2022), Independent Forest Monitoring in the Congo Basin", url: "https://publications.wri.org/forest-monitoring-congo-basin" },
      { label: "Forest Trends (2024), Panel de riesgo de legalidad Camerún", url: "https://www.forest-trends.org/wp-content/uploads/2022/01/Dashboard-Cameroon_Aug-2024-1-1.pdf" }
    ]
  },
  {
    id: "T5_THA_IUU", theme: "T5", country: "Tailandia",
    title: "Levantamiento de la «tarjeta amarilla» pesquera INDNR de la UE",
    sectorYears: "Pesca marina y productos del mar · 2015–2019", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Una tarjeta amarilla de la UE reduce un 23 % de media las exportaciones bilaterales (y una roja un 83 %); coordinación al más alto nivel, rastreo de buques y diálogo por hitos levantaron la sanción en 4 años.",
    challenge: "La pesca ilegal y abusos laborales en un sector de 3 560 MUSD (650 000+ trabajadores) provocaron una tarjeta amarilla de la UE en abril de 2015 con riesgo de veto total.",
    govDid: "En semanas, Tailandia creó un centro interministerial (CCCIF) bajo el Primer Ministro (pesca, armada, aduanas y trabajo), reformó su ley de 1947, impuso rastreo VMS 24/7 y abrió centros de inspección portuaria PIPO.",
    privateDid: "Grandes procesadores endurecieron sus controles de cadena de suministro para conservar contratos europeos mientras ONG (EJF, HRW) vigilaban derechos laborales.",
    results: "La UE levantó la tarjeta amarilla en enero de 2019, evitando la tarjeta roja (asociada a una caída del 83 % de exportaciones en el modelo gravitacional sobre 27 países; -23 % de media en tarjetas amarillas).",
    financing: "UNDP BIOFIN documentó una partida inicial de 1 000 M THB (~30 MUSD); los costes recurrentes de centros PIPO y VMS pasaron al presupuesto nacional permanente.",
    warning: "Las flotas artesanales sufrieron fuertes costes de ajuste y presiones posteriores a 2023 para relajar normas demuestran que la durabilidad política exige vigilancia continua.",
    sources: [
      { label: "Estudio gravitacional global (2024), Economic Impacts of the EU Carding System on Global Fish Trade", url: "https://www.researchgate.net/publication/381870954_Economic_impacts_of_the_European_Union_carding_system_on_global_fish_trade" },
      { label: "IUU Watch (2018), The Impact of the EU IUU Regulation on Seafood Trade", url: "https://www.iuuwatch.eu/wp-content/uploads/2018/02/TDA_report_IUUwatch_LQ.pdf" }
    ]
  },
  {
    id: "T5_GUY_MRVS", theme: "T5", country: "Guyana",
    title: "Sistema nacional MRVS y repunte de la deforestación tras pausar pagos",
    sectorYears: "Bosques y carbono soberano · 2009–2026", outcome: "cautionary", evidenceLevel: "Level A",
    takeaway: "El monitoreo satelital auditado junto a pagos por resultados redujo un 35 % la pérdida forestal (2010–2015), pero la deforestación se duplicó en 2016–2017 al detenerse los pagos.",
    challenge: "Con ~88 % de cobertura forestal (18–18,9 M ha) y presión minera creciente, Guyana necesitaba cuentas verificadas para el acuerdo REDD+ de 250 MUSD con Noruega.",
    govDid: "La Guyana Forestry Commission creó un MRVS satelital anual completo diferenciando causas (minería, madera, agricultura) con auditorías externas, pasando luego a créditos ART-TREES (2022).",
    privateDid: "Verificadores independientes auditaron las cuentas anuales; Hess Corporation firmó a finales de 2022 un contrato por 37,5 M de créditos (15–25 USD/crédito mínimo).",
    results: "El estudio de control sintético (Roopsind et al., 2019, PNAS) estimó una reducción del 35 % en pérdida arbórea en 2010–2015 (12,8 MtCO2 evitadas), desbloqueando ventas comerciales de carbono.",
    financing: "Noruega comprometió hasta 250 MUSD en la Fase I (>151 MUSD desembolsados); transición posterior hacia presupuesto nacional e ingresos de carbono.",
    warning: "La permanencia resultó frágil: la pérdida forestal se duplicó en 2016–2017 tras pausar los pagos condicionales, mostrando que vigilar sin control nacional duradero no basta.",
    sources: [
      { label: "Roopsind, Sohngen & Brandt (2019), PNAS, 116(49), 24492–24499", url: "https://www.pnas.org/doi/10.1073/pnas.1904027116" },
      { label: "Guyana Forestry Commission / GRIF (2014), Informe final de fortalecimiento institucional", url: "https://www.guyanareddfund.org/wp-content/uploads/2023/09/IS-Project-Report-Final-GFC-Component-2014.pdf" }
    ]
  },

  // TEMA 6: HACERLO FUNCIONAR
  {
    id: "T6_MYS_MSPO", theme: "T6", country: "Malasia",
    title: "MSPO obligatorio, tasa sectorial permanente y grupos de pequeños agricultores",
    sectorYears: "Aceite de palma y pequeños productores · 2015–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Una tasa legal de 16 MYR/tonelada blindó a la junta de palma frente a disputas presupuestarias anuales y financió agrupaciones de 1 000–2 000 agricultores que certificaron >87 % del área.",
    challenge: "El endurecimiento europeo amenazaba a ~260 353 pequeños productores independientes (0,99 M ha) incapaces de costear auditorías ni mapeo GPS por separado.",
    govDid: "Malasia hizo obligatorio MSPO (2020), lanzó MSPO 2.0 alineado con la fecha límite 2020 y el portal GeoPalm, y agrupó a agricultores en clústeres SPOC (1 000–2 000 productores) con cobertura pública total de auditorías y formación.",
    privateDid: "Plantaciones y extractoras abonan la tasa legal de 16 MYR/tonelada y realizan auditorías acreditadas bajo MPOCC.",
    results: "Cubrió entre el 87,4 % (WEF 2026) y el 94,4 % (MPOB 2021) del área plantada —más del doble del ~40 % del ISPO indonesio— y obtuvo reconocimiento europeo del marco MSPO (manteniendo Malasia Riesgo estándar EUDR).",
    financing: "Operaciones y apoyo a pequeños agricultores financiados permanentemente mediante la tasa de 16 MYR/tonelada (~64 MUSD/año) más regalías tecnológicas.",
    warning: "Organizaciones civiles cuestionaron la independencia de un sello estatal-empresarial frente a RSPO, y la asistencia técnica sigue justa (~1 técnico por cada 1 500 productores).",
    sources: [
      { label: "Foro Económico Mundial (2026), Institutional Lessons from the Malaysian Palm Oil Board", url: "https://reports.weforum.org/docs/WEF_Institutional_Lessons_from_the_Malaysian_Palm_Oil_Board_for_Strengthening_Indonesias_Palm_Oil_Governance_2026.pdf" },
      { label: "ISIS Malaysia (2024), Policy Brief 2 — Malaysia Data Readiness for EUDR", url: "https://www.isis.org.my/wp-content/uploads/2024/11/Policy-brief-2-Malaysia-data-readiness-for-EUDR_layout2.pdf" },
      { label: "Senawi et al. / MPOB (2020), Journal of Oil Palm Research", url: "https://jopr.mpob.gov.my/" }
    ]
  },
  {
    id: "T6_CHL_FOGAPE", theme: "T6", country: "Chile",
    title: "Fondo de Garantía para Pequeños Empresarios (FOGAPE)",
    sectorYears: "Financiación pyme y agroindustria · 2000–presente", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Subastar garantías entre bancos dispuestos a aceptar menor cobertura mantuvo un 20–30 % del riesgo en los prestamistas y generó 0,65 USD de crédito pyme realmente nuevo por cada dólar garantizado.",
    challenge: "Las pymes chilenas generaban más del 50 % del empleo pero sufrían racionamiento crediticio por falta de colateral, impidiendo inversiones en estándares de exportación.",
    govDid: "En vez de prestar directamente, Chile capitalizó un fondo de garantía parcial (FOGAPE, gestionado por BancoEstado) subastando cupos a bancos con menor porcentaje de cobertura (media del 65 %) y excluyendo a los de alta morosidad.",
    privateDid: "Entre 28 y 32 bancos comerciales evaluaron clientes, concedieron créditos y asumieron la recuperación en caso de impago.",
    results: "El análisis econométrico (Cowan, Drexler & Yañez, 2015) halló 0,65 USD de crédito neto adicional por dólar garantizado (0,35 USD de sustitución) sin disparar la morosidad.",
    financing: "Capitalizado hasta 130 MUSD en 2009; siniestros y gastos operativos se cubren con una comisión del 1 % al 2 % sobre los préstamos garantizados.",
    warning: "5 o 6 grandes bancos absorbieron el 90 % de las garantías, y una garantía genérica no asegura cumplimiento ambiental o EUDR sin criterios de elegibilidad específicos.",
    sources: [
      { label: "Cowan, Drexler & Yañez (2015), Journal of Banking & Finance, 59, 98–110", url: "https://ideas.repec.org/a/eee/jbfina/v59y2015icp98-110.html" },
      { label: "Banco Mundial (2017), Are Public Credit Guarantees Worth the Hype?", url: "https://documents1.worldbank.org/curated/en/431261511201811430/pdf/Are-public-credit-guarantees-worth-the-hype.pdf" }
    ]
  },
  {
    id: "T6_TUN_FAMEX", theme: "T6", country: "Túnez",
    title: "Subvenciones de cofinanciación exportadora (FAMEX II)",
    sectorYears: "Pymes exportadoras y alimentación · 2004–2012", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Reembolsar el 50 % de planes exportadores aprobados (hasta ~71 kUSD/empresa) impulsó certificaciones y nuevos mercados gracias a exigir el otro 50 % de capital propio.",
    challenge: "Las pymes tunecinas dudaban en adelantar gastos en certificaciones de calidad y prospección para entrar en mercados europeos.",
    govDid: "El Ministerio de Comercio y el Banco Mundial gestionaron FAMEX II reembolsando el 50 % de planes aprobados (tope 100 000 TND / ~71 000 USD) dirigidos a nuevos exportadores (31 %), nuevos mercados (49 %) o nuevos productos (20 %).",
    privateDid: "Las pymes aportaron el otro 50 % por adelantado, contrataron asesoría técnica/certificación y ejecutaron sus planes plurianuales.",
    results: "Las evaluaciones de impacto (Cadot et al., 2011) mostraron fuerte crecimiento exportador y diversificación a corto plazo frente a controles emparejados, moderándose al terminar la ayuda.",
    financing: "Cofinanciado por el Gobierno de Túnez y el Banco Mundial (EDP II) bajo reembolso estricto 50/50.",
    warning: "Exige gestión independiente para evitar subsidiar inversiones que ya se habrían hecho, y los avances se frenan si falta crédito comercial posterior.",
    sources: [
      { label: "Cadot, Fernandes, Gourdon & Mattoo (2011), Evidence from Tunisia's FAMEX II, Banco Mundial", url: "https://openknowledge.worldbank.org/" },
      { label: "Banco Mundial IEG (2014), Evaluation of Targeted Support to SMEs", url: "https://openknowledge.worldbank.org/server/api/core/bitstreams/fde31bad-5fd9-562d-a409-4713f4932b56/content" }
    ]
  },
  {
    id: "T6_ACTO_AMZ", theme: "T6", country: "Cuenca amazónica (8 países OTCA)",
    title: "Salas regionales de monitoreo forestal (OTCA / Fondo Amazonía)",
    sectorYears: "Vigilancia forestal regional · 2013–2018", outcome: "cautionary", evidenceLevel: "Level B",
    takeaway: "11,85 MUSD en donaciones regionales construyeron 7 salas de observación y 7 de investigación, pero pocos países contrataron a los técnicos previstos y los métodos divergieron al acabar la ayuda.",
    challenge: "Mientras Brasil operaba PRODES/DETER (INPE), los otros siete países amazónicos carecían de capacidad nacional comparable.",
    govDid: "La OTCA se asoció con BNDES (Fondo Amazonía) e INPE para crear unidades nacionales, equipar 7 salas de observación y 7 de investigación y capacitar técnicos.",
    privateDid: "Ministerios e INPE lideraron la ejecución; redes independientes (Amazon Conservation / RAISG) auditaron luego la compatibilidad real entre países.",
    results: "Se entregaron las 14 salas (~7,5 M km² sobre el papel), pero la contratación especializada quedó rezagada y las auditorías detectaron nuevas divergencias metodológicas tras el cierre.",
    financing: "Donación no reembolsable del Fondo Amazonía de 23,69 M BRL (~11,85 MUSD sobre 27,67 M BRL totales) para equipos y formación, sin presupuesto nacional vinculante para sueldos.",
    warning: "Financiar edificios y equipos con donaciones regionales sin asegurar salarios nacionales condena el sistema al deterioro tras el proyecto.",
    sources: [
      { label: "Fondo Amazonía / BNDES (2024), Resumen de evaluación final Proyecto 4319576", url: "https://www.amazonfund.gov.br/en/projeto/Monitoring-Forest-Coverage-in-the-Regional-Amazon/" },
      { label: "Fondo Amazonía / CEPAL (2019), Informe de evaluación intermedia (2008–2018)", url: "https://www.fundoamazonia.gov.br/en/" },
      { label: "André & Ramos-Tallada (2025), Documento de trabajo Banque de France n.º 998", url: "https://www.banque-france.fr/system/files/2025-07/WP998.pdf" }
    ]
  }
];

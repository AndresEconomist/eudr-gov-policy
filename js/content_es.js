// Contenido en español revisado y conforme a la terminología oficial EUR-Lex / CITES / FAO:
// «De la parcela al puerto: el papel de los Gobiernos para facilitar el acceso a los mercados de la UE bajo el EUDR»
// Terminología verificada: EUDR, EUTR, DDD (DDS), AVA, CLPI (FPIC), código SA, madera en rollo / trozas,
// madera aserrada, chapa de madera / contrachapado, cadena de custodia (CdC), segregación física,
// riesgo despreciable, preocupación fundada (art. 31), introducción en el mercado, financiación.

export const APP_META_ES = {
  title: "De la parcela al puerto",
  fullTitle: "De la parcela al puerto: el papel de los Gobiernos para facilitar el acceso a los mercados de la UE bajo el EUDR",
  subtitle: "Descubra qué pone en juego el Reglamento europeo sobre la deforestación para las exportaciones de su país, qué debe demostrarse de la parcela al puerto y cómo pueden actuar juntos Gobiernos e industria.",
  contactOwner: "Andres F. Garcia, Economista Senior, Banco Mundial",
  disclaimer: "Las señales de los datos públicos indican dónde son probables las brechas; nunca demuestran que un país tenga un problema. Esta herramienta no constituye asesoramiento jurídico, no certifica el cumplimiento y sus propuestas de programa son meramente indicativas."
};

export const CORE_MESSAGES_ES = [
  "Las empresas cumplen; los Gobiernos abaratan el cumplimiento y lo hacen más creíble.",
  "El cumplimiento protege el acceso al mercado; rara vez genera una prima de precio.",
  "Las intervenciones dependen unas de otras: la secuencia y la combinación importan.",
  "Verificar, no limitarse a aceptar declaraciones.",
  "Financiar a las personas y los costes operativos, no solo la plataforma.",
  "Conectarse a lo que ya existe antes de construir algo nuevo.",
  "La cooperación regional es valiosa pero lenta: conviene empezar por pilotos bilaterales.",
  "El sector privado es un socio, no un mero beneficiario."
];

export const GLOSSARY_ES = [
  { term: "Operador", cite: "Art. 2(15), art. 4 (modificado por el Regl. 2025/2650)", def: "Persona física o jurídica que introduce por primera vez un producto pertinente en el mercado de la UE o lo exporta desde la UE. Con arreglo al Reglamento (UE) 2025/2650, solo el primer operador presenta una declaración de diligencia debida (DDD / DDS)." },
  { term: "Comerciante", cite: "Art. 2(17), art. 5", def: "Toda persona de la cadena de suministro distinta del operador que comercializa productos pertinentes en el mercado de la UE. Los comerciantes posteriores recopilan y conservan los números de referencia anteriores." },
  { term: "Geolocalización", cite: "Art. 2(28)", def: "Coordenadas geográficas de las parcelas de producción: un punto (latitud y longitud) para parcelas de menos de 4 ha (y para todos los establecimientos bovinos), o un polígono para parcelas de más de 4 ha." },
  { term: "Polígono", cite: "Art. 2(28)", def: "Figura cerrada de coordenadas de latitud y longitud que delimita el perímetro de una parcela de producción superior a 4 ha." },
  { term: "Fecha límite", cite: "Art. 2(13)", def: "31 de diciembre de 2020. La tierra no debe haber sufrido deforestación (ni, en el caso de la madera, degradación forestal) después de esa fecha." },
  { term: "Declaración de diligencia debida (DDD / DDS)", cite: "Art. 4, art. 33", def: "Declaración electrónica presentada por el operador de la UE en el Sistema de Información del EUDR, que confirma un riesgo despreciable de deforestación e ilegalidad y genera un número de referencia aduanero." },
  { term: "Nivel de riesgo", cite: "Art. 29, Regl. de Ejecución (UE) 2025/1093", def: "Clasificación asignada al país de producción (riesgo bajo, estándar o alto). Determina el porcentaje mínimo de controles de las autoridades de la UE (1 %, 3 % o 9 %) y el acceso a la diligencia debida simplificada." },
  { term: "Segregación física", cite: "Art. 9, art. 10(2)(j)", def: "Separación física estricta entre las materias primas conformes al EUDR y aquellas de origen desconocido o no conforme durante el transporte, almacenamiento y transformación (el balance de masas está prohibido)." },
  { term: "Cadena de custodia (CdC)", cite: "Orientaciones C/2026/3896", def: "Registro documental continuo que vincula cada lote exportado con las parcelas exactas donde se cultivó o aprovechó la materia prima." },
  { term: "Preocupación fundada", cite: "Art. 31", def: "Notificación respaldada por pruebas presentada por cualquier persona física o jurídica ante las autoridades competentes de la UE sobre un posible incumplimiento." }
];

export const INTRO_SCREENS_ES = [
  {
    id: 1,
    tag: "Pantalla 1 de 5 · Ámbito de aplicación",
    title: "Siete materias primas y sus productos derivados",
    keyIdea: "El EUDR cubre ganado bovino, cacao, café, palma aceitera, caucho, soja y madera, además de productos derivados específicos.",
    body: "En virtud del Reglamento (UE) 2023/1115 (arts. 1–2, anexo I), los productos que se introduzcan en el mercado de la UE, se comercialicen en él o se exporten desde él deben cumplir la norma. El anexo I fue actualizado por el Reglamento (UE) 2025/2650 (exclusión del capítulo 49 sobre productos impresos) y el Reglamento Delegado (UE) 2026/2102 (exclusión de cueros y pieles bovinas y ciertos artículos de caucho; inclusión del café soluble y derivados oleoquímicos a partir del 30 de diciembre de 2027).",
    cite: "Reglamento (UE) 2023/1115, arts. 1–2 y anexo I, modificado por los Reglamentos (UE) 2025/2650 y (UE) 2026/2102.",
    check: {
      prompt: "Un ministerio pregunta: «Dado que nuestros exportadores envían manteca de cacao y madera aserrada en lugar de habas o madera en rollo, ¿están exentos?»",
      options: [
        { label: "Sí: solo están cubiertas las materias primas agrícolas sin transformar.", correct: false, feedback: "Consecuencia: los envíos de manteca de cacao (código SA 1804) y madera aserrada (código SA 4407) quedarían bloqueados en las aduanas de la UE. El anexo I incluye expresamente estos productos transformados." },
        { label: "No: el anexo I abarca tanto materias primas como productos derivados enumerados.", correct: true, feedback: "Correcto. Pasta, manteca y cacao en polvo, chocolate, madera aserrada, chapa de madera, pasta de papel, papel y muebles de madera figuran en el anexo I." }
      ]
    }
  },
  {
    id: 2,
    tag: "Pantalla 2 de 5 · Tres condiciones",
    title: "Tres condiciones acumulativas, una sola declaración",
    keyIdea: "Todo envío cubierto debe estar libre de deforestación, haber sido producido legalmente y contar con una declaración de diligencia debida (DDD / DDS).",
    body: "El artículo 3 exige tres requisitos simultáneos: (1) estar libre de deforestación tras el 31 de diciembre de 2020 (y, en madera, libre de degradación forestal); (2) cumplir la legislación pertinente del país de producción en ocho ámbitos jurídicos (art. 2(40)); y (3) estar amparado por una DDD electrónica (o declaración simplificada para micro y pequeños operadores primarios en países de riesgo bajo).",
    cite: "Reglamento (UE) 2023/1115, arts. 2(13), 2(40) y 3.",
    check: {
      prompt: "Un exportador demuestra que su cacao procede de tierras desmontadas en 2015, pero carece de los permisos de uso del suelo exigidos por la ley nacional. ¿Puede un comprador europeo introducirlo en el mercado?",
      options: [
        { label: "Sí: basta con estar libre de deforestación después de 2020.", correct: false, feedback: "Consecuencia: el envío incumple el artículo 3, letra b). Es obligatorio acreditar tanto la ausencia de deforestación como la legalidad nacional (art. 2(40))." },
        { label: "No: deben acreditarse ambas condiciones de forma conjunta.", correct: true, feedback: "Correcto. Las tres condiciones del artículo 3 son acumulativas." }
      ]
    }
  },
  {
    id: 3,
    tag: "Pantalla 3 de 5 · Reparto de funciones",
    title: "Las empresas cumplen; el Gobierno facilita",
    keyIdea: "La obligación jurídica recae sobre los operadores de la UE; los Gobiernos aportan bienes públicos para mantener la competitividad.",
    body: "Los Gobiernos de los países productores no tienen obligaciones jurídicas directas bajo el EUDR. Sin embargo, las pruebas que exigen los compradores europeos (mapa forestal base 2020, registros parcelarios, permisos verificables, pasarelas aduaneras) son en gran medida bienes públicos. El Estado abarata el cumplimiento y lo hace más creíble e inclusivo, en alianza con el sector privado.",
    cite: "Reglamento (UE) 2023/1115, arts. 3–5 y 30; Foro Verde de la Comisión Europea.",
    check: {
      prompt: "¿Debe un ministerio crear una agencia estatal para presentar las DDD europeas en nombre de todos los exportadores nacionales?",
      options: [
        { label: "Sí: el Estado debe asumir la presentación regulatoria de los operadores.", correct: false, feedback: "Consecuencia: carga fiscal innecesaria y confusión jurídica. Solo el operador de la UE (o su representante autorizado) puede presentar una DDD en el Sistema de Información del EUDR." },
        { label: "No: las empresas presentan y cumplen; el Estado aporta mapas públicos, permisos verificables e infraestructuras compartidas.", correct: true, feedback: "Correcto. La ventaja comparativa pública radica en proveer bienes públicos y reducir los costes para pymes y pequeños productores." }
      ]
    }
  },
  {
    id: 4,
    tag: "Pantalla 4 de 5 · Evaluación comparativa",
    title: "El nivel de riesgo cambia la intensidad del control, no las pruebas",
    keyIdea: "Incluso en países de riesgo bajo, los compradores siguen necesitando la geolocalización y la prueba de legalidad.",
    body: "Según el Reglamento de Ejecución (UE) 2025/1093, 25 países africanos figuran como de riesgo bajo (controles anuales al 1 % de los operadores; diligencia debida simplificada del art. 13) y 29 como de riesgo estándar (controles al 3 %; evaluación y reducción plenas del riesgo). El país de producción —y no el de tránsito— define la categoría, y la geolocalización sigue siendo obligatoria siempre.",
    cite: "Reglamento (UE) 2023/1115, arts. 13, 16 y 29; Reglamento de Ejecución (UE) 2025/1093.",
    check: {
      prompt: "Si un país está clasificado como de riesgo bajo, ¿quedan exentos sus exportadores de aportar las coordenadas GPS de las parcelas?",
      options: [
        { label: "Sí: el riesgo bajo exime de la geolocalización.", correct: false, feedback: "Consecuencia: los envíos serían rechazados en puerto. El artículo 13 suprime la evaluación y mitigación de riesgos, pero mantiene la recopilación de información del artículo 9 (geolocalización y legalidad)." },
        { label: "No: la geolocalización y los registros de legalidad siguen siendo obligatorios.", correct: true, feedback: "Correcto. El riesgo bajo aligera las comprobaciones del comprador y las inspecciones (1 % frente a 3 %), pero no elimina los datos parcelarios." }
      ]
    }
  },
  {
    id: 5,
    tag: "Pantalla 5 de 5 · Qué está en juego",
    title: "Acceso al mercado, no primas de precio",
    keyIdea: "El cumplimiento protege los ingresos de exportación actuales; el mayor riesgo social es la exclusión de los pequeños productores.",
    body: "La evidencia indica que el cumplimiento del EUDR protege el acceso al mercado europeo, pero rara vez genera primas de precio estables. Cuando los costes por tonelada son altos o faltan polígonos, los compradores tienden a sustituir cadenas fragmentadas de pequeños agricultores por grandes fincas ya cartografiadas. La acción pública decide la inclusión de los pequeños productores.",
    cite: "Nota de traspaso § 2 y § 5.1; Eurostat Comext DS-045409 (2016–2025); fechas: 30 dic. 2026 y 30 jun. 2027.",
    check: {
      prompt: "¿Cómo debe presentar un Ministerio de Comercio la preparación para el EUDR ante el Consejo de Ministros y el sector privado?",
      options: [
        { label: "Como una vía garantizada para cobrar precios más altos en Europa.", correct: false, feedback: "Consecuencia: genera expectativas irreales entre los productores cuando las primas no aparecen." },
        { label: "Como una defensa del acceso actual al mercado de la UE y una medida para evitar la exclusión de los pequeños productores.", correct: true, feedback: "Correcto. El argumento económico consiste en proteger las exportaciones en riesgo (21 550 M€ en África en 2025) y mantener conectados a los pequeños productores." }
      ]
    }
  }
];

export const ACTORS_ES = [
  { id: "all", label: "Todos los actores" },
  { id: "forestry_ag", label: "Silvicultura y Agricultura" },
  { id: "lands", label: "Tierras y Catastro" },
  { id: "customs_trade", label: "Aduanas y Comercio" },
  { id: "finance", label: "Hacienda y Economía" },
  { id: "coordination", label: "Unidad de coordinación" },
  { id: "private", label: "Sector privado" },
  { id: "regional", label: "Organismos regionales" }
];

export const COMMODITIES_ES = ["All", "Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"];

export const THEMES_ES = [
  {
    id: "T1",
    num: 1,
    name: "La tierra",
    color: "#2D6A4F",
    buyerQuestion: "¿Dónde se produjo y era bosque esa tierra en 2020?",
    regCodes: "EUDR arts. 2(3–7), 2(13), 2(28), 9 (códigos internos: 1, 2)",
    whatBuyerMustProve: "El comprador debe demostrar que cada parcela no sufrió deforestación después del 31 de diciembre de 2020 (ni degradación forestal en el caso de la madera) y aportar sus coordenadas: un punto para parcelas menores de 4 ha (y ganado bovino) y un polígono para parcelas mayores de 4 ha.",
    whyGovRole: "Los mapas satelitales globales suelen discrepar con las definiciones forestales nacionales y entre sí. Los pequeños productores no pueden costear solos un registro catastral sistemático ni la conciliación con el mapa base.",
    govCanDo: {
      policyLaw: "Publicar un mapa forestal base oficial de 2020 validado en campo y conciliado con los mapas globales; fijar estándares geoespaciales abiertos (GeoJSON) y proteger los datos.",
      publicSystems: "Operar un sistema nacional de monitoreo forestal que vincule alertas satelitales con inspecciones en campo; mantener registros validados de concesiones, permisos y parcelas.",
      institutions: "Establecer un procedimiento claro para resolver discrepancias cartográficas entre ministerios nacionales y herramientas europeas.",
      supportFirms: "Financiar campañas sistemáticas de cartografía por zonas para pequeños productores, con salvaguardias para los derechos de tenencia de las mujeres."
    },
    privateDoes: [
      "Cartografiar los polígonos de sus zonas de aprovisionamiento y mantenerlos actualizados.",
      "Verificar las parcelas frente al mapa nacional de referencia y herramientas abiertas (p. ej., WHISP).",
      "Organizar cooperativas para cartografiar colectivamente las parcelas de sus socios."
    ],
    workingTogether: "Campañas conjuntas Estado–industria basadas en el mapa nacional de referencia y acuerdos de intercambio de datos que protejan la privacidad del agricultor y entreguen polígonos verificables.",
    casesWorked: [
      { title: "Mapa nacional de cobertura del suelo 2020 de Côte d’Ivoire", detail: "Elaborado con validación en campo de varias instituciones, publicado en abierto y comparado con los mapas del Centro Común de Investigación (JRC) de la UE.", source: "Nota de traspaso § 6.4, 2026" },
      { title: "Registro de tierras en Ruanda y Etiopía", detail: "El registro sistemático mediante imágenes costó entre 5 y 6 USD por parcela (una fuente cita 10 USD) y elevó la inversión en la tierra, también entre hogares encabezados por mujeres.", source: "Banco Mundial / Análisis comparativo, 2024" },
      { title: "Registro sistemático por zonas en Uganda", detail: "Pasar de la titulación caso por caso al registro sistemático por zonas redujo el coste rural de ~842 USD a ~25 USD por parcela.", source: "Informe de cierre del Banco Mundial" },
      { title: "Monitoreo comunitario en Perú y plan PPCDAm en Brasil", detail: "Las patrullas comunitarias con alertas satelitales redujeron a la mitad la pérdida forestal en el primer año; en Brasil, las alertas vinculadas a inspecciones y restricciones de crédito frenaron la deforestación en los años 2000.", source: "Revisión de impacto del monitoreo forestal, 2024" }
    ],
    casesStruggled: [
      { title: "Registro ambiental rural autodeclarado de Brasil (CAR)", mechanism: "Límites autodeclarados con mínima validación (apenas un pequeño porcentaje) se llenaron de solapamientos y se usaron como reclamos informales de título.", warning: "Aumento acelerado de inscripciones mientras la validación en campo permanece estancada." },
      { title: "Guyana y Brasil tras 2019", mechanism: "La deforestación repuntó cuando cesaron los pagos por resultados o se debilitó la fiscalización en campo.", warning: "Monitoreo financiado exclusivamente con subvenciones externas temporales." }
    ],
    costs: [
      { item: "Sistema nacional de monitoreo forestal (operación anual)", range: "1,0 M€ – 3,5 M€ / año", source: "Revisión de impacto del monitoreo forestal" },
      { item: "Registro sistemático de parcelas rurales", range: "5 – 25 USD / parcela", source: "Informes Banco Mundial Ruanda / Etiopía / Uganda" }
    ],
    questionsMinistry: [
      "¿Disponemos de un mapa forestal base 2020 oficial conciliado con el mapa del JRC de la UE y de un procedimiento para resolver discrepancias?",
      "¿Están validados los registros de concesiones y parcelas frente a solapamientos en lugar de ser meramente autodeclarados?"
    ],
    questionsIndustry: [
      "¿Qué porcentaje de nuestro suministro hacia la UE cuenta ya con polígonos GeoJSON (> 4 ha) o puntos GPS (< 4 ha)?",
      "¿Están capacitadas las cooperativas para cartografiar sin generar registros duplicados?"
    ],
    whatWeDoNotKnow: "El coste exacto por pequeño productor al combinar cartografía inicial y actualización plurianual de polígonos en zonas agroforestales fragmentadas.",
    nextBridge: "Una vez ubicado el origen de la parcela, el comprador pregunta quién produjo la mercancía y si cumplió la legislación nacional."
  },
  {
    id: "T2",
    num: 2,
    name: "El productor",
    color: "#B96B20",
    buyerQuestion: "¿Quién lo produjo y fue legal?",
    regCodes: "EUDR art. 2(40) — ocho ámbitos jurídicos (códigos internos: 3, B, K)",
    whatBuyerMustProve: "El comprador debe acreditar el cumplimiento de la legislación del país de producción en ocho ámbitos: derechos de uso del suelo, protección ambiental, normativa forestal, derechos de terceros, derechos laborales, derechos humanos, consentimiento libre, previo e informado (CLPI / FPIC) y normas fiscales, anticorrupción, comerciales y aduaneras.",
    whyGovRole: "Solo el Estado define, expide y autentica permisos, títulos de tenencia y comprobantes fiscales. Sin listas de verificación claras ni formalización asequible, los pequeños operadores quedan relegados al mercado informal.",
    govCanDo: {
      policyLaw: "Mapear la legislación nacional frente a los ocho ámbitos del art. 2(40), cerrar vacíos en permisos menores, integrar los derechos sobre los árboles en el registro de tierras y cargar las leyes en el Repositorio Legislativo CE/ITC (abierto el 11 dic. 2026).",
      publicSystems: "Digitalizar permisos de aprovechamiento, recibos fiscales y registros laborales para su verificación en línea.",
      institutions: "Crear una vía sencilla y económica de formalización para pequeños productores y operadores artesanales.",
      supportFirms: "Exigir productos legales verificados en la contratación pública para sostener la demanda interna."
    },
    privateDoes: [
      "Conservar expedientes completos de legalidad por cada envío.",
      "Documentar el cumplimiento laboral y el consentimiento comunitario (CLPI).",
      "Organizar cooperativas que custodien y actualicen los registros de sus socios."
    ],
    workingTogether: "Las asociaciones sectoriales codiseñan guías simplificadas de formalización mientras los ministerios publican la normativa oficial en el Repositorio Legislativo del EUDR.",
    casesWorked: [
      { title: "Sistema indonesio de verificación de legalidad de la madera (SVLK)", detail: "Verificación obligatoria en casi todas las concesiones, con un papel formal para observadores independientes; permitió emitir licencias FLEGT.", source: "Revisión de reformas globales de legalidad" },
      { title: "Silvicultura comunitaria en México y Guatemala", detail: "Comunidades con tenencia colectiva segura gestionan bosques bajo planes aprobados con respaldo técnico público.", source: "Informe de cierre Banco Mundial (México)" },
      { title: "Subvenciones FAO-UE FLEGT", detail: "Pequeñas subvenciones apoyaron la redacción de reglamentos para el Código Forestal 2019 de Côte d’Ivoire y la contratación pública de madera legal en Perú.", source: "Revisión de reformas globales de legalidad" }
    ],
    casesStruggled: [
      { title: "Vacíos en permisos menores (Liberia y Camerún)", mechanism: "Permisos de uso privado y títulos menores se utilizaron para talar grandes superficies al margen del régimen ordinario de concesiones.", warning: "Crecimiento rápido de volúmenes movidos mediante permisos menores o de salvamento." },
      { title: "Registro separado de árboles en Ghana", mechanism: "Un registro independiente y burocrático tuvo baja adopción; integrar los derechos sobre los árboles en el catastro de tierras funciona mejor.", warning: "Registros en papel aislados que los agricultores evitan." },
      { title: "Mercado dual informal", mechanism: "Endurecer las reglas de exportación sin demanda interna de madera legal empuja a los pequeños operadores hacia el mercado local informal.", warning: "Caída de volúmenes formales mientras los precios informales internos se mantienen." }
    ],
    costs: [
      { item: "Mapeo jurídico nacional frente al art. 2(40)", range: "100 000 – 250 000 USD (asistencia técnica)", source: "Referencias FAO-UE FLEGT / ONU-REDD" },
      { item: "Registro digital de pequeños productores", range: "22 USD / agricultor (frente a 225–300 USD en papel)", source: "Banco Mundial AgriBook / CGAP (2014–2018)" },
      { item: "Divulgación jurídica y capacitación comunitaria", range: "~300 € (~325 USD) / aldea", source: "Estudio Universidad de Lund (2023)" }
    ],
    questionsMinistry: [
      "¿Hemos publicado nuestras leyes de los ocho ámbitos del art. 2(40) en el Repositorio Legislativo CE/ITC?",
      "¿Generan los permisos menores o de salvamento una vía de evasión?"
    ],
    questionsIndustry: [
      "¿Pueden nuestros proveedores aportar documentación verificable de tierras, trabajo y tributos para cada lote?",
      "¿Cuentan las organizaciones de productores con personería jurídica y capacidad de registro?"
    ],
    whatWeDoNotKnow: "Cómo evaluarán las autoridades competentes de la UE la documentación de tenencia consuetudinaria cuando no existan títulos formales.",
    nextBridge: "Una producción legal y cartografiada sigue fallando el EUDR si los lotes conformes se mezclan con suministro de origen desconocido."
  },
  {
    id: "T3",
    num: 3,
    name: "La cadena de suministro",
    color: "#6B3E26",
    buyerQuestion: "¿Por dónde pasó y se mantuvo separado?",
    regCodes: "EUDR arts. 9, 10(2)(j) (códigos internos: 4, D, I)",
    whatBuyerMustProve: "El comprador debe trazar cada lote exportado hasta sus parcelas de origen y probar la segregación física estricta respecto a material desconocido o no conforme (el balance de masas está prohibido).",
    whyGovRole: "Las pymes fragmentadas no pueden construir por sí solas una red nacional interoperable ni financiar plantas compartidas de secado o aserrado. El Estado fija los estándares de trazabilidad y cruza bases de datos para frenar el fraude de créditos en papel.",
    govCanDo: {
      policyLaw: "Establecer estándares de cadena de custodia (CdC) conectados con aduanas y reglas claras de gobernanza para instalaciones compartidas; verificar el origen de materias primas importadas de países vecinos.",
      publicSystems: "Operar una plataforma pública de trazabilidad que cruce inventarios forestales, guías de transporte, entradas a aserradero, aduanas y registros satelitales.",
      institutions: "Asignar tasas o cánones internos (regalías retenidas, gravámenes sectoriales) para financiar personal, conectividad en campo y mantenimiento.",
      supportFirms: "Cofinanciar centros compartidos de transformación solo cuando el suministro legal de trozas y la disciplina fiscal estén asegurados."
    },
    privateDoes: [
      "Etiquetar y registrar los lotes en cada eslabón; mantener la segregación física en patios y aserraderos.",
      "Conectar el software empresarial con la plataforma pública.",
      "Coinvertir capital propio en centros compartidos y comprometer suministro legal."
    ],
    workingTogether: "Cofinanciación público-privada de centros de transformación compartidos (capital cooperativo + inversión pública) junto con cruces automáticos entre registros de aserraderos y guías de transporte.",
    casesWorked: [
      { title: "Trazabilidad nacional bovina en Uruguay", detail: "Iniciada con un préstamo del Banco Mundial (~6 M USD), rastrea todo el ganado desde hace ~20 años como bien público financiado internamente.", source: "Revisión de trazabilidad / Banco Mundial" },
      { title: "Sistema de trazabilidad de la madera en Ghana (GWTS)", detail: "Gastos operativos financiados mediante el 50 % de los cánones forestales retenidos, reduciendo la dependencia de donantes.", source: "Chatham House / FAO" },
      { title: "Modelo radial de Japón (Saiki) y complejos madereros de Corea", detail: "Pequeños aserraderos realizan el corte primario y una planta compartida seca y acaba la madera; Corea cofinancia (~50 % Estado, 20 % local, 30 % cooperativa; ~5,0 mil M KRW totales, 3,5 mil M públicos).", source: "Modelos de transformación compartida, 2026" }
    ],
    casesStruggled: [
      { title: "Fraude de créditos digitales de madera en Brasil", mechanism: "Sin cruce automático entre bases de datos, el fraude se trasladó a la venta de créditos ficticios por aserraderos que no habían aprovechado nada.", warning: "Volúmenes de salida en planta superiores a las cosechas verificadas." },
      { title: "SIGIF 2 en Camerún y zona de Nkok en Gabón (TraCer)", mechanism: "Puestos de control sin conexión restaron confianza (SIGIF 2); en Nkok las exenciones fiscales superaron el impuesto del sector y TraCer fue suspendido en 2023 por irregularidades.", warning: "Puestos manuales desconectados, exenciones opacas o controles suspendidos." },
      { title: "Plantas subvencionadas desabastecidas (Japón / Corea)", mechanism: "Instalaciones subvencionadas incumplieron metas por no asegurar suministro continuo de trozas.", warning: "Construir maquinaria antes de asegurar contratos de madera legal." }
    ],
    costs: [
      { item: "Sistema nacional de trazabilidad (inversión inicial)", range: "~6 M USD (referencia Uruguay) + gastos operativos internos", source: "Banco Mundial / IDH (3× más barato en plataforma compartida)" },
      { item: "Complejo regional compartido de madera", range: "~5,0 mil M KRW (~3,7 M USD) en 3 años (~3,5 mil M públicos)", source: "Modelos de transformación compartida, 2026" }
    ],
    questionsMinistry: [
      "¿Se cruzan automáticamente nuestras bases de aprovechamiento, transporte, aserrado y aduanas?",
      "¿Existe una partida presupuestaria interna estable para el personal y la conectividad en campo?"
    ],
    questionsIndustry: [
      "¿Pueden nuestros aserraderos y almacenes separar físicamente los lotes conformes al EUDR de los destinos locales?",
      "¿Estamos integrados en la plataforma sectorial en lugar de depender de hojas de cálculo aisladas?"
    ],
    whatWeDoNotKnow: "Aún no se han publicado datos de utilización y rentabilidad a largo plazo de los complejos madereros cofinanciados en Corea.",
    nextBridge: "Incluso una cadena trazable y segregada fracasa si los datos no llegan limpiamente al comprador y a las aduanas de la UE."
  },
  {
    id: "T4",
    num: 4,
    name: "La frontera",
    color: "#1D5B79",
    buyerQuestion: "¿Pueden llegar los datos al comprador y a las aduanas de la UE?",
    regCodes: "EUDR arts. 4, 9, 33 y ventanilla CSW-CERTEX (códigos internos: 6, H, J)",
    whatBuyerMustProve: "El operador europeo presenta su DDD (DDS) con geolocalización en el Sistema de Información (TRACES) e incluye el número de referencia en la declaración aduanera verificada mediante CSW-CERTEX. Las mercancías que transitan por países vecinos requieren un registro continuo.",
    whyGovRole: "Las ventanillas únicas aduaneras, los permisos electrónicos fitosanitarios/CITES y los protocolos de tránsito son infraestructura soberana. Conectarse a centros globales cuesta mucho menos que construir enlaces bilaterales propios.",
    govCanDo: {
      policyLaw: "Adoptar estándares internacionales (GeoJSON, ePhyto, eCITES) para que un único expediente sirva ante EUDR, CITES, FLEGT y normas de EE. UU. o Reino Unido.",
      publicSystems: "Conectar los registros forestales y agrícolas con las ventanillas únicas aduaneras y centros globales.",
      institutions: "Negociar acuerdos bilaterales de intercambio de datos y verificación de origen con los países vecinos de tránsito sin esperar a tratados regionales completos.",
      supportFirms: "Fortalecer a las autoridades científicas CITES (dictámenes de extracción no perjudicial — DENP) y mesas de predespacho."
    },
    privateDoes: [
      "Enviar paquetes completos de geolocalización y legalidad antes del embarque.",
      "Probar el intercambio de datos DDD (DDS) con los compradores europeos antes de la campaña punta.",
      "Garantizar precintos intactos y trazabilidad documental continua en el transporte transfronterizo."
    ],
    workingTogether: "Pilotos conjuntos aduanas–exportadores para probar la transmisión de extremo a extremo desde los sistemas empresariales hasta la DDD del comprador europeo.",
    casesWorked: [
      { title: "Centro global ePhyto", detail: "Plataforma mundial para certificados fitosanitarios electrónicos usada por múltiples agencias: mucho más económica que crear enlaces bilaterales uno a uno.", source: "Legalidad forestal y sistemas aduaneros, 2026" },
      { title: "Conectividad aduanera en la SACU", detail: "Desplegada por pares de países antes de su integración regional, facilitando el reconocimiento mutuo de operadores fiables.", source: "Legalidad forestal y sistemas aduaneros, 2026" },
      { title: "Portal de trazabilidad del café en Etiopía", detail: "Permite a los compradores internacionales consultar lotes y descargar directamente los polígonos de las parcelas.", source: "Casos de cumplimiento en países exportadores" }
    ],
    casesStruggled: [
      { title: "Retrasos de licencias FLEGT en Viet Nam", mechanism: "Verificar el origen legal de la madera en rollo importada para transformación retrasó durante años la emisión de licencias.", warning: "Elevada proporción de materia prima reexportada o en tránsito sin acuerdos de origen." },
      { title: "Conexión electrónica sin expedientes completos (SACU)", mechanism: "Los enlaces aduaneros digitales no aceleraron el despacho cuando la documentación previa de los operadores seguía incompleta.", warning: "Suponer que la integración informática resuelve documentos faltantes en origen." }
    ],
    costs: [
      { item: "Conexión a centros globales (ePhyto / eCITES)", range: "100 000 – 500 000 USD de integración", source: "Legalidad forestal y sistemas aduaneros (2026)" },
      { item: "Configuración informática DDD (DDS) por empresa", range: "5 000 € (pyme) – 90 000 € (gran empresa)", source: "Comisión Europea SWD(2021) 326" }
    ],
    questionsMinistry: [
      "¿Intercambia nuestra ventanilla única aduanera referencias electrónicas con las autoridades forestales y agrícolas?",
      "¿Tenemos un protocolo bilateral de verificación de origen con los vecinos cuya madera o cacao transita por nuestros puertos?"
    ],
    questionsIndustry: [
      "¿Hemos realizado una prueba en vivo con nuestros compradores de la UE en el formato del Sistema de Información del EUDR?",
      "¿Comparten los permisos CITES y certificados fitosanitarios el mismo identificador de lote?"
    ],
    whatWeDoNotKnow: "No se han medido formalmente las reducciones exactas de tiempo de despacho derivadas de la conectividad bilateral en la SACU.",
    nextBridge: "Cuando los datos fluyen hacia la frontera europea, la cuestión decisiva pasa a ser si compradores y autoridades confían en el sistema."
  },
  {
    id: "T5",
    num: 5,
    name: "Confianza y mercados",
    color: "#5E4B7A",
    buyerQuestion: "¿Creerán en ello los compradores y la UE, y merece la pena?",
    regCodes: "EUDR arts. 10, 29, 30, 31 (códigos internos: 5, 7, 8, A, F)",
    whatBuyerMustProve: "Los compradores deben evaluar y mitigar riesgos (salvo riesgo bajo) y responder a cualquier preocupación fundada (art. 31). Una sola denuncia creíble puede paralizar toda una cadena de suministro.",
    whyGovRole: "La credibilidad es un bien público nacional: un escándalo perjudica a todos los exportadores del país. Solo el Estado puede publicar concesiones y sanciones, dar un papel formal a observadores independientes, dialogar con la UE sobre el nivel de riesgo (art. 29) y operar un protocolo rápido ante denuncias.",
    subPages: {
      credibility: {
        title: "5A. Credibilidad, monitoreo independiente y respuesta a denuncias",
        summary: "Publicar en abierto los registros de concesiones y permisos, otorgar mandato formal a observadores independientes y activar un protocolo de investigación de 14 días ante preocupaciones fundadas (art. 31) antes de que llegue la primera denuncia."
      },
      marketStrategy: {
        title: "5B. Relación comercial y competitividad sectorial",
        summary: "Dialogar con la Comisión Europea (art. 30) aportando datos forestales validados para el nivel de riesgo (art. 29); impulsar la transición desde madera en rollo hacia madera aserrada, chapa de madera y carpintería conformes de mayor valor añadido."
      }
    },
    govCanDo: {
      policyLaw: "Exigir la publicación de concesiones, permisos y sanciones; instituir un protocolo oficial de respuesta a preocupaciones fundadas (art. 31).",
      publicSystems: "Publicar portales de datos abiertos (p. ej., Open Timber Portal) y aportar datos nacionales verificados para la revisión de niveles de riesgo.",
      institutions: "Otorgar mandato formal a observadores independientes y medir la tasa de respuesta ministerial; liderar el diálogo estructurado con la UE (art. 30).",
      supportFirms: "Cofinanciar la certificación grupal (sin crear nuevos sellos nacionales) y apoyar la inteligencia comercial y la diversificación."
    },
    privateDoes: [
      "Adoptar certificaciones independientes reconocidas (incluidos esquemas grupales) como apoyo a la evaluación de riesgos.",
      "Divulgar mapas de abastecimiento y responder con agilidad a las consultas de diligencia debida.",
      "Cofinanciar la promoción sectorial y la mejora de la calidad."
    ],
    workingTogether: "Pactos tripartitos de transparencia (Gobierno + industria + sociedad civil) combinados con mesas de investigación rápida ante alertas del art. 31.",
    casesWorked: [
      { title: "Incentivos FSC en Gabón y planes de ordenación en la cuenca del Congo", detail: "Los planes de ordenación forestal aprobados reducen notablemente la deforestación; Gabón alcanzó ~2,4 millones de ha certificadas FSC (dic. 2024) con incentivos fiscales y mejoras sociales.", source: "Revisión de certificación / Nota § 9, 2024" },
      { title: "Monitoreo independiente en Camerún", detail: "Formalizar el monitoreo independiente elevó sustancialmente la tasa de respuesta del ministerio ante informes de infracciones.", source: "Revisión de reformas globales de legalidad" },
      { title: "Reforma pesquera «tarjeta amarilla» en Tailandia", detail: "El mejor precedente ante una advertencia comercial europea: reformas legales, rastreo de buques y sanciones lograron levantar la tarjeta amarilla y mantener el acceso al mercado.", source: "Casos de cumplimiento en países exportadores" }
    ],
    casesStruggled: [
      { title: "La certificación como garantía aislada o fuente de prima", mechanism: "Los estudios muestran escaso impacto adicional contra la deforestación donde ya existen planes de ordenación, y ninguna prima de precio fiable.", warning: "Usar un certificado como sustituto de la geolocalización o del control estatal." },
      { title: "Fin del AVA FLEGT de Camerún (2025)", mechanism: "Al desplazarse las exportaciones de madera hacia Asia, la palanca europea se redujo y el AVA concluyó en 2025.", warning: "Fatiga reformadora cuando cae la cuota del mercado europeo sin alineación de otros compradores." },
      { title: "Refutar preocupaciones fundadas (art. 31)", mechanism: "Todavía no existe ningún caso documentado de un Gobierno productor que haya refutado con éxito una denuncia formal en la UE.", warning: "No contar con un protocolo de investigación antes de que llegue la primera denuncia." }
    ],
    costs: [
      { item: "Pre-certificación FSC (ordenación forestal)", range: "~2,01 USD / ha (evaluación inicial)", source: "WWF / Referencia GDF (2015–2019)" },
      { item: "Mantenimiento anual FSC", range: "2,64 – 4,16 USD / ha / año (~3,71 USD / m³ aprovechado)", source: "WWF / The Borneo Initiative" },
      { item: "Certificación grupal de pequeños productores", range: "240 – 290 USD / productor (referencia MSPO)", source: "Journal of Oil Palm Research (2021)" }
    ],
    questionsMinistry: [
      "¿Quién tiene mandato para investigar y responder públicamente en pocos días ante una preocupación fundada (art. 31)?",
      "¿Estamos reuniendo datos forestales verificados para dialogar con la Comisión Europea sobre nuestro nivel de riesgo (art. 29)?"
    ],
    questionsIndustry: [
      "¿Con qué rapidez podemos aislar una parcela señalada si un comprador recibe una alerta?",
      "¿Utilizamos certificación grupal para reducir los costes de auditoría por productor?"
    ],
    whatWeDoNotKnow: "Cómo ponderarán en la práctica las autoridades competentes de los Estados miembros las respuestas gubernamentales ante denuncias del art. 31.",
    nextBridge: "Los cinco pilares técnicos se derrumban si falta coordinación interministerial, financiación interna sostenible y cooperación regional pragmática."
  },
  {
    id: "T6",
    num: 6,
    name: "Hacerlo funcionar",
    color: "#2F6F73",
    buyerQuestion: "¿Quién paga, quién coordina, quién se asocia?",
    regCodes: "EUDR art. 30 e Iniciativa Equipo Europa (códigos internos: C, E, G)",
    whatBuyerMustProve: "Los compradores necesitan sistemas que sigan operando el año próximo, no proyectos piloto pasajeros. Eso requiere coordinación interministerial, financiación interna permanente, acceso al crédito para pymes y pilotos regionales concretos.",
    whyGovRole: "Silvicultura, Agricultura, Tierras, Aduanas y Hacienda deben actuar al unísono; las pymes afrontan restricciones de crédito; y la armonización regional se estanca sin pilotos bilaterales.",
    govCanDo: {
      policyLaw: "Designar un grupo de trabajo interministerial EUDR (anclado en Presidencia, Economía o Comercio) con responsabilidades claras.",
      publicSystems: "Asignar ingresos internos permanentes (cánones forestales retenidos, gravamen por tonelada) a los costes operativos.",
      institutions: "Iniciar la cooperación regional mediante pilotos bilaterales entre dos países vecinos e infraestructuras compartidas.",
      supportFirms: "Desplegar subvenciones de contrapartida escalonadas y garantías de crédito a través de la banca comercial."
    },
    privateDoes: [
      "Coinvertir recursos propios y préstamos bancarios junto con subvenciones públicas.",
      "Cogestionar tasas sectoriales destinadas a servicios compartidos.",
      "Operar ventanillas de apoyo gremial para pymes exportadoras."
    ],
    workingTogether: "Financiación combinada (subvenciones de contrapartida + garantías parciales de crédito) y juntas paritarias de gestión de tasas sectoriales.",
    casesWorked: [
      { title: "Proyecto de Diversificación de Cultivos Arbóreos en Ghana", detail: "Subvenciones de contrapartida escalonadas por tamaño de empresa que exigen fondos propios y crédito bancario respaldado por garantía.", source: "Apoyo público al cumplimiento exportador" },
      { title: "FOGAPE (Chile) y FAMEX (Túnez)", detail: "Instrumentos duraderos de garantía de crédito (FOGAPE) y subvenciones de contrapartida exportadora (FAMEX) para pymes.", source: "Apoyo público al cumplimiento exportador" },
      { title: "Tasa sectorial en Malasia", detail: "Un modesto gravamen por tonelada financia de forma sostenible investigación, extensión y servicios de cumplimiento.", source: "Apoyo público al cumplimiento exportador" }
    ],
    casesStruggled: [
      { title: "Monitoreo regional amazónico (OTCA / ACTO)", detail: "Se crearon salas regionales de monitoreo, pero apenas se contrató a los investigadores previstos y los sistemas divergieron al terminar la financiación externa.", warning: "Financiar inversión inicial con donaciones sin presupuesto nacional de operación." },
      { title: "Normas regionales ASEAN y CEDEAO", detail: "Adoptadas en papel, pero sin reconocimiento mutuo ni aplicación nacional por falta de capacidad.", warning: "Esperar a un tratado de 15 países antes de resolver un paso fronterizo entre dos vecinos." }
    ],
    costs: [
      { item: "Subcomponente de monitoreo forestal / MRV (Banco Mundial)", range: "1,54 M USD (Etiopía Oromia) – 2,49 M USD (RDC Maï-Ndombe)", source: "Documentos de proyecto Banco Mundial (2015–2025)" },
      { item: "Subvenciones de contrapartida y garantías para pymes", range: "Escalonadas por tamaño (50–70 % subvención + crédito bancario)", source: "Ghana / Chile FOGAPE / Túnez FAMEX" },
      { item: "Financiación interna operativa (modelo autónomo)", range: "50 % cánones retenidos (Ghana) o tasa por tonelada (Malasia)", source: "Chatham House / FAO" }
    ],
    questionsMinistry: [
      "¿Integra nuestra mesa de coordinación a Hacienda y Aduanas junto con Silvicultura y Agricultura?",
      "Si la ayuda externa terminara mañana, ¿qué partes de nuestro sistema seguirían funcionando?"
    ],
    questionsIndustry: [
      "¿Qué proporción de los servicios compartidos puede cubrir una tasa sectorial?",
      "¿Conocen los bancos comerciales locales las necesidades de inversión ligadas al EUDR?"
    ],
    whatWeDoNotKnow: "Las tasas óptimas por tonelada que protejan los márgenes del pequeño productor ante fuertes caídas de precios.",
    nextBridge: "Convierta ahora estos seis temas en una propuesta ministerial indicativa o ponga a prueba su estrategia en la República de Ndorana."
  }
];

export const EIGHT_LESSONS_ES = [
  { id: 1, title: "El cumplimiento protege el acceso; rara vez paga una prima", worked: "Tailandia levantó su tarjeta amarilla pesquera de la UE mediante reformas de control y recuperó el acceso al mercado.", struggled: "El SVLK indonesio no generó una prima de precio fiable; las tarjetas de la UE ocasionan graves pérdidas.", themes: ["T5"] },
  { id: 2, title: "Las alertas funcionan si conllevan consecuencias y decaen si falta respaldo", worked: "Alertas de Brasil en los años 2000 ligadas a inspecciones y crédito; patrullas comunitarias en Perú.", struggled: "Repunte de la deforestación en Brasil tras 2019 y en Guyana al cesar los pagos por resultados.", themes: ["T1", "T5", "T6"] },
  { id: 3, title: "Verificar, no limitarse a aceptar declaraciones", worked: "Las auditorías independientes de OSINFOR en Perú revelaron infracciones y dieron credibilidad ante compradores.", struggled: "El registro rural autodeclarado de Brasil (CAR) acumuló solapamientos por falta de validación.", themes: ["T1", "T2", "T3"] },
  { id: 4, title: "Financiar a las personas y los costes operativos, no solo la plataforma", worked: "Trazabilidad bovina en Uruguay (20 años) y de madera en Ghana financiadas con tasas retenidas.", struggled: "Las salas regionales amazónicas (ACTO) perdieron personal al terminar las subvenciones.", themes: ["T3", "T4", "T6"] },
  { id: 5, title: "Conectarse antes que reconstruir; empezar por pares de países", worked: "Adhesión al centro global ePhyto; conectividad aduanera en la SACU por pares de países.", struggled: "Estándar regional ASEAN adoptado en 2020 sin reconocimiento mutuo años después.", themes: ["T4", "T6"] },
  { id: 6, title: "Los pequeños productores necesitan una unidad colectiva, pero no basta por sí sola", worked: "Silvicultura comunitaria en México y Guatemala; certificación grupal reduciendo costes.", struggled: "Muchos pequeños productores no organizados siguen quedando fuera de las cadenas de exportación.", themes: ["T2", "T6"] },
  { id: 7, title: "La ordenación importa más que la etiqueta", worked: "Los planes de ordenación forestal aprobados en la cuenca del Congo redujeron notablemente la deforestación.", struggled: "La certificación mostró escaso efecto adicional contra la deforestación donde ya existían planes.", themes: ["T5"] },
  { id: 8, title: "Las plantas compartidas exigen suministro asegurado y disciplina fiscal", worked: "Modelo radial de Saiki en Japón; complejos cofinanciados en Corea.", struggled: "Plantas japonesas desabastecidas; zona de Nkok en Gabón lastrada por coste fiscal y suspensión de TraCer.", themes: ["T3", "T6"] }
];

export const MARKET_FAILURES_ES = [
  { id: "MF1", name: "Falta de bienes públicos", desc: "Ninguna empresa obtiene ingresos por elaborar un mapa forestal base 2020 oficial o una guía jurídica nacional.", themes: ["T1", "T2", "T5"] },
  { id: "MF2", name: "Fallos de coordinación", desc: "Ministerios, sistemas y países vecinos esperan unos por otros antes de invertir.", themes: ["T3", "T4", "T6"] },
  { id: "MF3", name: "Brechas de información", desc: "Los compradores no pueden verificar declaraciones y descartan proveedores por precaución.", themes: ["T3", "T5"] },
  { id: "MF4", name: "Restricciones de financiación", desc: "Las pymes y cooperativas no logran crédito para cartografía o segregación física.", themes: ["T6"] },
  { id: "MF5", name: "Desventajas de escala", desc: "El coste unitario de cumplimiento es prohibitivo para pequeños productores y microaserraderos.", themes: ["T2", "T3"] },
  { id: "MF6", name: "Externalidades de reputación", desc: "Un mal actor o una denuncia sin respuesta perjudica a todos los exportadores del país.", themes: ["T5"] },
  { id: "MF7", name: "Fallos regulatorios públicos", desc: "Normas fragmentadas, vacíos en permisos menores, fiscalización débil y entes sin presupuesto.", themes: ["T2", "T6"] }
];

export const INTERVENTIONS_ES = [
  {
    id: "INT_T1_BASE", name: "Publicar mapa forestal base 2020 validado en campo", theme: "T1", topic: "Línea base forestal y cartografía",
    marketFailure: "MF1", responseType: "Cubrir una brecha pública", stage: "Construir", actors: ["forestry_ag", "lands", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Conciliar la definición forestal nacional con los mapas satelitales globales y publicar la línea base 2020 en abierto.",
    privateRole: "Verificar los polígonos de suministro frente al mapa nacional y notificar anomalías.",
    jointArrangement: "Grupo técnico entre Ministerio de Silvicultura, JRC/cartógrafos e industria.",
    dependsOn: [], costRange: "1,0 M€ – 3,5 M€ / año (sistema y validación)", relatedCases: "Mapa nacional 2020 de Côte d’Ivoire",
    warningSigns: "Publicar un mapa sin validación en campo ni procedimiento de resolución de disputas."
  },
  {
    id: "INT_T1_REG", name: "Campaña sistemática de cartografía de pequeños productores", theme: "T1", topic: "Geolocalización parcelaria y tenencia",
    marketFailure: "MF5", responseType: "Modernizar y conectar un sistema público", stage: "Construir", actors: ["lands", "forestry_ag", "private"], commodities: ["Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Ejecutar cartografía sistemática por zonas (polígonos GeoJSON > 4 ha, puntos < 4 ha) con salvaguardias de derechos de las mujeres.",
    privateRole: "Las cooperativas movilizan socios y validan linderos; los exportadores cofinancian brigadas.",
    jointArrangement: "El registro público custodia identificadores oficiales; los compradores acceden solo a polígonos de cumplimiento.",
    dependsOn: ["INT_T1_BASE"], costRange: "5 – 25 USD / parcela (Ruanda / Uganda)", relatedCases: "Registro sistemático en Ruanda, Etiopía y Uganda",
    warningSigns: "Aceptar autodeclaraciones sin verificar (lección del CAR brasileño)."
  },
  {
    id: "INT_T2_LAW", name: "Mapear legislación nacional (art. 2(40)) y cargar en Repositorio ITC", theme: "T2", topic: "Claridad jurídica y repositorio",
    marketFailure: "MF1", responseType: "Adoptar una herramienta existente", stage: "Construir", actors: ["forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Publicar listas claras de los ocho ámbitos y cargar textos oficiales en el Repositorio EUDR CE/ITC.",
    privateRole: "Adoptar las listas al homologar proveedores y conservar expedientes por envío.",
    jointArrangement: "Mesa jurídica ministerio–asociaciones validando listas con compradores europeos.",
    dependsOn: [], costRange: "100 000 – 250 000 USD (asistencia técnica)", relatedCases: "Subvenciones FAO-UE FLEGT",
    warningSigns: "Dejar abiertos vacíos en permisos menores mientras se endurecen las concesiones."
  },
  {
    id: "INT_T2_FORM", name: "Formalización simplificada y compra pública de madera legal", theme: "T2", topic: "Formalización y competencia leal",
    marketFailure: "MF7", responseType: "Modernizar y conectar un sistema público", stage: "Modernizar", actors: ["forestry_ag", "finance", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Crear un registro sencillo y económico para pequeños operadores y exigir madera legal en obras públicas.",
    privateRole: "Las asociaciones agrupan solicitudes de socios y adoptan suministro exclusivamente legal.",
    jointArrangement: "La demanda pública compensa los costes de formalización de las pymes.",
    dependsOn: ["INT_T2_LAW"], costRange: "0,5 – 2,0 M USD (registro digital y difusión)", relatedCases: "Compra pública en Perú; silvicultura comunitaria en México",
    warningSigns: "Endurecer la exportación sin demanda interna legal crea un mercado paralelo informal."
  },
  {
    id: "INT_T3_TRAC", name: "Plataforma pública de trazabilidad con cruce automático", theme: "T3", topic: "Trazabilidad y segregación física",
    marketFailure: "MF3", responseType: "Modernizar y conectar un sistema público", stage: "Modernizar", actors: ["forestry_ag", "customs_trade", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Cattle"],
    govRole: "Operar plataforma pública de cadena de custodia que cruce cosecha, transporte, aserradero y aduanas.",
    privateRole: "Registrar lotes segregados digitalmente y conectar el software empresarial mediante API.",
    jointArrangement: "Cánones sectoriales retenidos financian de forma permanente al personal y la conectividad.",
    dependsOn: ["INT_T1_REG"], costRange: "4 – 8 M USD (inversión inicial; ~6 M USD Uruguay)", relatedCases: "Trazabilidad Uruguay; GWTS Ghana",
    warningSigns: "Puestos sin conexión (SIGIF 2) o fraude de créditos en aserraderos (Brasil)."
  },
  {
    id: "INT_T3_HUB", name: "Centro compartido de transformación cofinanciado", theme: "T3", topic: "Infraestructura compartida de cumplimiento",
    marketFailure: "MF5", responseType: "Subvencionar solución de mercado", stage: "Conectar y sostener", actors: ["finance", "forestry_ag", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Cofinanciar plantas compartidas de secado y acabado solo con contratos de suministro legal y disciplina fiscal.",
    privateRole: "Pymes y cooperativas aportan ~30 % de capital propio, gestionan la planta y garantizan trozas.",
    jointArrangement: "Junta de gobernanza mixta con tarifas de uso afectadas.",
    dependsOn: ["INT_T3_TRAC"], costRange: "3 – 5 M USD / complejo (Corea 5,0 mil M KRW)", relatedCases: "Saiki en Japón; complejos de Corea",
    warningSigns: "Construir plantas subvencionadas sin suministro legal asegurado ni reglas fiscales claras (lección de Nkok)."
  },
  {
    id: "INT_T4_HUB", name: "Conectar ventanilla única a ePhyto / eCITES y DDD (DDS)", theme: "T4", topic: "Intercambio aduanero de datos",
    marketFailure: "MF2", responseType: "Adoptar una herramienta existente", stage: "Conectar y sostener", actors: ["customs_trade", "forestry_ag"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Integrarse a los centros globales ePhyto/eCITES y enlazar permisos forestales/agrícolas con la ventanilla única aduanera.",
    privateRole: "Presentar expedientes previos completos compatibles con números de referencia DDD (DDS).",
    jointArrangement: "Piloto aduanas–exportadores para validar compatibilidad con CSW-CERTEX.",
    dependsOn: ["INT_T3_TRAC"], costRange: "0,2 – 1,0 M USD (integración y API)", relatedCases: "Centro global ePhyto; portal café Etiopía",
    warningSigns: "Suponer que el enlace informático corrige expedientes incompletos en origen."
  },
  {
    id: "INT_T4_BILAT", name: "Corredor bilateral de tránsito y verificación de origen", theme: "T4", topic: "Cadena de custodia transfronteriza",
    marketFailure: "MF2", responseType: "Conectar y sostener", stage: "Conectar y sostener", actors: ["customs_trade", "regional"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Firmar protocolo bilateral de intercambio de datos y verificación de origen con el vecino inmediato de tránsito.",
    privateRole: "Transportistas y operadores portuarios emplean manifiestos precintados continuos.",
    jointArrangement: "Piloto bilateral de reconocimiento mutuo aduanero.",
    dependsOn: ["INT_T4_HUB"], costRange: "0,2 – 0,6 M USD (piloto bilateral)", relatedCases: "Conectividad aduanera por pares SACU",
    warningSigns: "Esperar a un tratado regional completo antes de resolver un cuello de botella entre dos países."
  },
  {
    id: "INT_T5_MON", name: "Portal abierto de concesiones, monitoreo y protocolo art. 31", theme: "T5", topic: "Credibilidad y respuesta a denuncias",
    marketFailure: "MF6", responseType: "Cubrir una brecha pública", stage: "Construir", actors: ["forestry_ag", "coordination", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Oil Palm"],
    govRole: "Publicar concesiones y permisos, dar mandato a observadores independientes y activar protocolo de investigación en 14 días (art. 31).",
    privateRole: "Divulgar mapas de abastecimiento y cooperar con auditorías independientes.",
    jointArrangement: "Pacto tripartito de transparencia (ministerio + industria + sociedad civil).",
    dependsOn: [], costRange: "0,2 – 0,8 M USD / año", relatedCases: "Monitoreo independiente Camerún; Tailandia",
    warningSigns: "No contar con un protocolo de investigación antes de que llegue la primera denuncia en la UE."
  },
  {
    id: "INT_T5_CERT", name: "Certificación grupal y diálogo de clasificación con la UE (art. 29/30)", theme: "T5", topic: "Certificación y estrategia comercial",
    marketFailure: "MF3", responseType: "Subvencionar solución de mercado", stage: "Modernizar", actors: ["private", "forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Cofinanciar certificación grupal para pymes/cooperativas y dialogar con la UE (art. 30) con datos verificados.",
    privateRole: "Formar grupos certificados y mantener planes de ordenación aprobados.",
    jointArrangement: "Ventanilla de subvenciones de contrapartida vinculada a compromisos de compra.",
    dependsOn: ["INT_T1_BASE"], costRange: "2,0 USD/ha inicial; 2,6–4,2 USD/ha/año (FSC)", relatedCases: "2,4 M ha FSC en Gabón; cuenca del Congo",
    warningSigns: "Presentar la certificación como sustituto de la geolocalización o prometer primas de precio."
  },
  {
    id: "INT_T6_FIN", name: "Subvenciones de contrapartida y garantías de crédito (con tasa operativa)", theme: "T6", topic: "Financiación y costes operativos",
    marketFailure: "MF4", responseType: "Subvencionar solución de mercado", stage: "Conectar y sostener", actors: ["finance", "private", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Lanzar subvenciones escalonadas y garantías parciales vía banca comercial; afectar una tasa sectorial al mantenimiento.",
    privateRole: "Las empresas aportan capital propio y crédito bancario; las asociaciones cogestionan mesas de apoyo.",
    jointArrangement: "Fondo sectorial público-privado con gobernanza fiduciaria independiente.",
    dependsOn: [], costRange: "5 – 25 M USD (línea de crédito / garantía según tamaño)", relatedCases: "Ghana Tree Crop; Chile FOGAPE; Túnez FAMEX",
    warningSigns: "Financiar plataformas informáticas puntuales sin presupuesto de personal ni mantenimiento (lección ACTO)."
  }
];

export const INTERVENTION_FINANCING_ES = {
  INT_T1_BASE: { track: "immediate_12m", wbComponent: "Componente 1: Línea base forestal e infraestructura espacial", instrument: "Donación / AT (Equipo Europa, FAO, FMAM) o Componente 1 IPF Banco Mundial", budgetBand: "1,0 – 3,5 M USD (línea base y monitoreo)", opexRule: "Financiar el monitoreo satelital recurrente con presupuesto forestal nacional." },
  INT_T1_REG: { track: "wb_investment", wbComponent: "Componente 1: Línea base forestal e infraestructura espacial", instrument: "Préstamo Banco Mundial (IPF / PforR) + cofinanciación cooperativa", budgetBand: "5 – 25 USD / parcela (cartografía sistemática)", opexRule: "Usar campañas sistemáticas por zonas (30× más baratas que la titulación esporádica)." },
  INT_T2_LAW: { track: "immediate_12m", wbComponent: "Acción rápida inmediata (0–12 meses · Recursos internos / AT)", instrument: "Equipo jurídico nacional + Donación AT (FAO / ITC)", budgetBand: "0,10 – 0,25 M USD (mapeo legal y carga al repositorio)", opexRule: "Cero deuda necesaria; alto impacto inmediato frente a compradores." },
  INT_T2_FORM: { track: "wb_investment", wbComponent: "Componente 4: Gobernanza legal y demanda interna", instrument: "Decreto de compra pública legal + indicador vinculado a desembolsos (PforR)", budgetBand: "0,5 – 2,0 M USD (registro digital y difusión)", opexRule: "Combinar cierre de vacíos en permisos menores con compra pública legal." },
  INT_T3_TRAC: { track: "wb_investment", wbComponent: "Componente 2: Trazabilidad interoperable y sistemas fronterizos", instrument: "Préstamo Banco Mundial (IPF) para inversión + cánones retenidos para operación", budgetBand: "4,0 – 8,0 M USD (referencia Uruguay ~6 M USD)", opexRule: "NUNCA endeudarse para gastos operativos permanentes: afectar cánones desde el año 1." },
  INT_T3_HUB: { track: "wb_investment", wbComponent: "Componente 3: Competitividad pyme forestal y plantas compartidas", instrument: "Préstamo Banco Mundial / financiación combinada (50 % Estado + 20 % local + 30 % pyme)", budgetBand: "3,0 – 5,0 M USD por complejo regional (ref. Corea)", opexRule: "Exigir contratos de suministro legal y reglas fiscales transparentes antes de construir." },
  INT_T4_HUB: { track: "wb_investment", wbComponent: "Componente 2: Trazabilidad interoperable y sistemas fronterizos", instrument: "Componente de facilitación comercial BM + centros ePhyto / eCITES", budgetBand: "0,2 – 1,0 M USD (integración y ventanilla única)", opexRule: "Conectarse a centros globales antes de construir enlaces bilaterales a medida." },
  INT_T4_BILAT: { track: "immediate_12m", wbComponent: "Componente 2: Trazabilidad interoperable y sistemas fronterizos", instrument: "Protocolo aduanero bilateral + AT regional (modelo SACU)", budgetBand: "0,2 – 0,6 M USD (piloto bilateral)", opexRule: "Empezar con un país vecino de tránsito; prever 12 meses hasta plena operación." },
  INT_T5_MON: { track: "immediate_12m", wbComponent: "Acción rápida inmediata (0–12 meses · Recursos internos / AT)", instrument: "Mandato nacional + cofinanciación donante (Open Timber Portal / observadores)", budgetBand: "0,2 – 0,8 M USD / año", opexRule: "Instalar la mesa de respuesta en 14 días (art. 31) antes de la primera denuncia." },
  INT_T5_CERT: { track: "wb_investment", wbComponent: "Componente 3: Competitividad pyme forestal y plantas compartidas", instrument: "Subvenciones de contrapartida (IPF) + incentivos fiscales diferenciales (Gabón)", budgetBand: "2,0 USD/ha inicial; 2,6–4,2 USD/ha/año (FSC)", opexRule: "Basar la estrategia en acceso al mercado y ordenación, sin prometer primas de precio." },
  INT_T6_FIN: { track: "wb_investment", wbComponent: "Componente 3: Competitividad pyme forestal y plantas compartidas", instrument: "Garantía de crédito Banco Mundial + subvenciones escalonadas (Ghana / FOGAPE / FAMEX)", budgetBand: "5,0 – 25,0 M USD (línea de garantía ajustada al país)", opexRule: "Exigir cofinanciación bancaria comercial y capital propio de las empresas." }
};

export const UNIT_COSTS_BENCHMARKS_ES = [
  { layer: "Cartografía de tierras y catastro", scope: "Registro rural sistemático (Ruanda / Uganda)", range: "5–10 USD (Ruanda) a 25 USD/parcela (Uganda CEDP)", drivers: "Imágenes sistemáticas por zonas frente a 842 USD/parcela caso por caso", financing: "IPF Banco Mundial / Proyecto tierras", source: "Banco Mundial e ICR Uganda CEDP (2024–2025)" },
  { layer: "Geolocalización de pequeños productores", scope: "Polígonos parcelarios y perfilado (Indonesia)", range: "~12 € (~13 USD) / productor (5,50–13,50 USD/parcela)", drivers: "Agrupación cooperativa y captura GPS móvil", financing: "Donación / cofinanciación sectorial", source: "Universidad de Lund (2023) / CSIS–TREEO (2026)" },
  { layer: "Registro digital de agricultores", scope: "Identificación móvil y vales electrónicos (Zambia / Global)", range: "22 USD / agricultor (frente a 225–300 USD en papel)", drivers: "Registros móviles frente a padrones aislados en papel", financing: "Banco Mundial / AT donantes", source: "Banco Mundial AgriBook / CGAP" },
  { layer: "Monitoreo forestal nacional (NFMS / MRV)", scope: "Herramientas satelitales y MRV (Etiopía, RDC)", range: "1,54 M USD (Etiopía Oromia) – 2,49 M USD (RDC Maï-Ndombe)", drivers: "Validación en campo, enlace alertas-inspecciones; 100–200 k USD para planes", financing: "Banco Mundial BioCF / PAD / FAO", source: "Documentos de proyecto BM y FAO (2015–2025)" },
  { layer: "Trazabilidad nacional", scope: "Plataforma pública de cadena de custodia (Uruguay / Ghana)", range: "~6 M USD inicial; hasta 3× más barata en plataforma compartida", drivers: "Cruces de bases; Ghana financia operación con el 50 % de cánones retenidos", financing: "Préstamo BM (capex) + cánones (opex)", source: "Banco Mundial / Chatham House / IDH" },
  { layer: "Transformación compartida de madera", scope: "Complejo regional de secado y acabado (Corea)", range: "~5,0 mil M KRW (~3,7 M USD) en 3 años (~3,5 mil M públicos)", drivers: "50 % Estado + 20 % local + 30 % cooperativa; exige trozas legales aseguradas", financing: "Cofinanciación público–cooperativa", source: "Modelos de transformación compartida (2026)" },
  { layer: "Certificación forestal (FSC)", scope: "Pre-certificación de concesión y auditoría anual", range: "2,01 USD/ha inicial; 2,64–4,16 USD/ha/año (~3,71 USD/m³)", drivers: "Tamaño de concesión, frecuencia de auditoría, segregación física", financing: "Incentivo fiscal / subvenciones", source: "WWF / SFM / The Borneo Initiative" },
  { layer: "Sistema DDD (DDS) del operador UE", scope: "Configuración informática inicial (por firma importadora)", range: "5 000 € (pyme) – 90 000 € (gran empresa)", drivers: "Profundidad de cadena y verificación de polígonos", financing: "Coste privado del operador", source: "Comisión Europea SWD(2021) 326" }
];

export const REG_CROSSWALK_ES = [
  { code: "1", topic: "Libre de deforestación (y de degradación en madera)", theme: "T1", articles: "Arts. 2(3–7), 2(13), 3(a)" },
  { code: "2", topic: "Geolocalización", theme: "T1", articles: "Arts. 2(28), 9(1)(d)" },
  { code: "3", topic: "Legalidad (ocho ámbitos)", theme: "T2", articles: "Arts. 2(40), 3(b)" },
  { code: "4", topic: "Trazabilidad y segregación física", theme: "T3", articles: "Arts. 9, 10(2)(j)" },
  { code: "5", topic: "Evaluación y reducción del riesgo", theme: "T5", articles: "Arts. 10, 11, 13" },
  { code: "6", topic: "Datos y declaración de diligencia debida (DDD / DDS)", theme: "T4", articles: "Arts. 4, 9, 33" },
  { code: "7", topic: "Evaluación comparativa de países", theme: "T5", articles: "Art. 29, Regl. Ej. 2025/1093" },
  { code: "8", topic: "Preocupaciones fundadas (denuncias)", theme: "T5", articles: "Art. 31" },
  { code: "A", topic: "Certificación (facilitador)", theme: "T5", articles: "Orientaciones C/2026/3896 cap. 10" },
  { code: "B", topic: "Inclusión de pequeños productores y comunidades", theme: "T2", articles: "Art. 30" },
  { code: "C", topic: "Financiación para modernización", theme: "T6", articles: "Art. 30 / Equipo Europa" },
  { code: "D", topic: "Servicios e instalaciones compartidas de cumplimiento", theme: "T3", articles: "Art. 30" },
  { code: "E", topic: "Coordinación institucional", theme: "T6", articles: "Art. 30" },
  { code: "F", topic: "Estrategia comercial y de cadena de valor", theme: "T5", articles: "Arts. 29, 30" },
  { code: "G", topic: "Armonización regional", theme: "T6", articles: "Art. 30" },
  { code: "H", topic: "Cadena de custodia transfronteriza", theme: "T4", articles: "Arts. 9, 29" },
  { code: "I", topic: "Integración regional de transformación", theme: "T3", articles: "Art. 30" },
  { code: "J", topic: "Otros regímenes de acceso (CITES, FLEGT, Lacey, Reino Unido)", theme: "T4", articles: "Art. 3(b), considerandos" },
  { code: "K", topic: "Formalización y competencia leal", theme: "T2", articles: "Art. 2(40)" }
];

export const NDORANA_CONFIG_ES = {
  intro: {
    country: "República de Ndorana",
    neighbour: "Haute-Kessa (sin litoral)",
    context: "Ndorana es un país costero ficticio de África Central exportador de madera. Aproximadamente la mitad de su madera aserrada va a la UE. Su vecino sin litoral, Haute-Kessa, envía madera en rollo por el corredor portuario de Ndorana. Dispone de 3 rondas anuales con un presupuesto público fijo de 100 unidades por ronda (el saldo no se acumula). Elija con criterio: las medidas dependen entre sí, los pactos regionales tardan un año en surtir efecto y la industria debe coinvertir."
  },
  cards: [
    { id: "N_MAP", theme: "T1", title: "Publicar mapa forestal 2020 y validar linderos", cost: 25, gov: "Validar polígonos de concesiones y publicar línea base 2020.", priv: "Los aserraderos entregan polígonos de aprovisionamiento.", note: "Desbloquea el valor pleno de la trazabilidad y el diálogo con la UE." },
    { id: "N_PERMIT", theme: "T2", title: "Cerrar vacíos de permisos menores", cost: 15, gov: "Auditar y restringir permisos menores de corta.", priv: "Los exportadores descartan trozas sin verificar.", note: "Precaución: perjudica a las pymes sin compra pública legal." },
    { id: "N_PROC", theme: "T2", title: "Exigir madera legal en contratación pública", cost: 15, gov: "Exigir madera legal verificada en obras públicas.", priv: "Pequeños aserraderos se formalizan para licitar.", note: "Protege a los pequeños operadores al endurecer permisos." },
    { id: "N_TRAC", theme: "T3", title: "Modernizar y cruzar la plataforma de trazabilidad", cost: 30, gov: "Conectar cosecha, transporte, aserradero y aduanas.", priv: "Las plantas registran lotes segregados digitalmente.", note: "Rinde más con mapa 2020; corre riesgo de caer en el año 3 sin opex interno." },
    { id: "N_OPEX", theme: "T6", title: "Afectar el 10 % de cánones a gastos operativos", cost: 15, gov: "Dedicar parte de las tasas forestales a personal y conectividad.", priv: "El sector abona una tasa electrónica.", note: "Protege la trazabilidad cuando termina el apoyo donante en el año 3." },
    { id: "N_HUB", theme: "T3", title: "Cofinanciar centro compartido de secado y acabado", cost: 30, gov: "Coinvertir el 50 % en una planta compartida para pymes.", priv: "Las pymes aportan 30 % de capital y contratos de trozas.", note: "Necesita trazabilidad (y ojalá pacto vecino) para mantenerse abastecida." },
    { id: "N_BORDER", theme: "T4", title: "Conectar ventanilla única aduanera y eCITES", cost: 20, gov: "Enlazar permisos forestales con la ventanilla única portuaria.", priv: "Los exportadores envían datos DDD (DDS) antes de arribo.", note: "Agiliza la frontera una vez trazados los lotes." },
    { id: "N_NEIGH", theme: "T4", title: "Firmar pacto bilateral de tránsito con Haute-Kessa", cost: 20, gov: "Verificar en frontera el origen de las trozas de Haute-Kessa.", priv: "Transportistas usan manifiestos precintados.", note: "Demora de 1 año: rinde frutos desde la ronda SIGUIENTE." },
    { id: "N_COMP", theme: "T5", title: "Monitoreo independiente y protocolo de denuncias (art. 31)", cost: 15, gov: "Dar mandato a observadores y crear mesa de respuesta en 14 días.", priv: "Los exportadores divulgan orígenes y cooperan.", note: "Protege la credibilidad ante la denuncia de una ONG en el año 2." },
    { id: "N_CERT", theme: "T5", title: "Subvenciones de contrapartida para certificación grupal", cost: 20, gov: "Cofinanciar el 50 % de auditorías FSC/PEFC grupales.", priv: "Las pymes forman grupos y pagan el 50 % restante.", note: "Eleva la confianza de compradores y la inclusión pyme." },
    { id: "N_EU", theme: "T6", title: "Diálogo de clasificación con la UE (art. 30)", cost: 15, gov: "Presentar datos forestales verificados a la Comisión Europea.", priv: "Las asociaciones copresentan la hoja de ruta.", note: "Solo pesa si el mapa forestal 2020 ya está publicado." }
  ],
  events: {
    1: { title: "Choque año 1: compradores de la UE exigen polígonos", desc: "Importadores europeos advierten que suspenderán contratos de aserraderos sin polígonos (> 4 ha) ni cribado forestal 2020." },
    2: { title: "Choque año 2: denuncia de una ONG sobre permisos menores", desc: "Una ONG internacional presenta una preocupación fundada alegando que madera ilegal de permisos menores entró en envíos a la UE." },
    3: { title: "Choque año 3: concluye la financiación donante de trazabilidad", desc: "Hoy expira la donación trienal que costeaba los servidores de trazabilidad y los puestos de control en campo." }
  }
};

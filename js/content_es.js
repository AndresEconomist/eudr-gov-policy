// Contenido editorial en español (España) — lenguaje claro para responsables públicos y precisión jurídica EUDR
// Base jurídica: Reglamento (UE) 2023/1115 modificado por el Reglamento (UE) 2025/2650, Reg. de Ejec. (UE) 2025/1093,
// Reg. Delegado (UE) 2026/2102 y Orientaciones CE C(2026) 3896.

export const APP_META_ES = {
  title: "De la parcela al puerto",
  fullTitle: "De la parcela al puerto: el papel de los Gobiernos para facilitar el acceso a los mercados de la UE bajo el EUDR",
  subtitle: "Descubra qué exportaciones africanas están afectadas por las normas europeas contra la deforestación, qué deben probar los compradores del campo al puerto y cómo pueden actuar juntos Gobiernos y empresas.",
  contactOwner: "Andres F. Garcia, Economista sénior, Banco Mundial",
  disclaimer: "Las señales procedentes de datos públicos indican dónde es probable que existan brechas de preparación; nunca demuestran que un país tenga un incumplimiento. Esta herramienta no constituye asesoramiento jurídico, no certifica el cumplimiento y sus resultados son meramente indicativos."
};

export const CORE_MESSAGES_ES = [
  "Las empresas tramitan las declaraciones; los Gobiernos construyen las bases compartidas.",
  "Cumplir las normas protege el acceso al mercado europeo; rara vez trae un precio más alto.",
  "Las reformas dependen unas de otras: el orden en que se actúa importa.",
  "Compruebe los hechos sobre el terreno; nunca confíe solo en autodeclaraciones.",
  "Presupueste el personal y los costes de funcionamiento, no solo el software.",
  "Conéctese a lo que ya existe antes de construir desde cero.",
  "Los acuerdos regionales llevan tiempo: empiece con un solo país vecino.",
  "Trate al sector privado como socio coinversor, no solo como beneficiario."
];

export const GLOSSARY_ES = [
  { term: "Operador", cite: "Art. 2(15), Art. 4 (modificado por el Reg. 2025/2650)", def: "La persona física o jurídica que introduce por primera vez un producto cubierto en el mercado de la UE (o lo exporta desde la UE). Con las normas actualizadas, solo este primer operador presenta la declaración oficial." },
  { term: "Comerciante", cite: "Art. 2(17), Art. 5 (modificado por el Reg. 2025/2650)", def: "Cualquier empresa posterior en la cadena que revende productos cubiertos en el mercado de la UE. Los comerciantes no presentan declaraciones; solo la primera empresa que compra directamente al operador de la UE conserva el número de referencia DDD durante 5 años." },
  { term: "Geolocalización", cite: "Art. 2(28)", def: "La ubicación GPS exacta de la tierra donde se cultivó o aprovechó el producto: un único punto GPS para parcelas de 4 hectáreas o menos (y todas las explotaciones ganaderas), o un contorno completo para parcelas de más de 4 hectáreas." },
  { term: "Polígono", cite: "Art. 2(28)", def: "Un contorno digital cerrado trazado en un mapa alrededor de una parcela agrícola o forestal mayor de 4 hectáreas, como dibujar la linde de una finca con coordenadas GPS." },
  { term: "Fecha límite (cut-off)", cite: "Art. 2(13)", def: "31 de diciembre de 2020. La tierra no puede haber sido deforestada después de esa fecha y, en el caso de la madera, el bosque tampoco puede haber sido degradado después de esa fecha." },
  { term: "Declaración de diligencia debida — DDD (DDS)", cite: "Art. 4, Art. 33", def: "La declaración electrónica que presenta el importador europeo en el portal de la UE confirmando que el riesgo de deforestación e ilegalidad es nulo o despreciable. Genera el número de referencia necesario en aduanas." },
  { term: "Nivel de riesgo del país", cite: "Art. 29, Reg. de Ejec. (UE) 2025/1093", def: "La calificación asignada por la UE (Bajo, Estándar o Alto) a cada país productor. Fija las cuotas mínimas anuales de control de la UE —1 % de los operadores (Bajo), 3 % (Estándar) o 9 % de los operadores y 9 % del volumen (Alto)— y el acceso a comprobaciones simplificadas." },
  { term: "Segregación física", cite: "Art. 9, Art. 10(2)(j)", def: "Mantener los lotes verificados y conformes con el EUDR físicamente separados de los lotes no verificados durante el transporte, el almacenamiento y la transformación. Mezclarlos sobre el papel («balance de masas») no está permitido." },
  { term: "Cadena de custodia (CdC)", cite: "Orientaciones C/2026/3896", def: "El rastro documental o digital ininterrumpido que vincula cada envío exportado con las parcelas exactas donde se cultivó o aprovechó la materia prima." },
  { term: "Preocupación fundada", cite: "Art. 31", def: "Una denuncia respaldada por pruebas que cualquier persona u organización puede enviar a las autoridades europeas para señalar un posible incumplimiento." }
];

export const INTRO_SCREENS_ES = [
  {
    id: 1,
    tag: "Paso 1 de 5 · Qué productos cubre",
    title: "Siete materias primas cotidianas — en bruto y transformadas",
    keyIdea: "Las normas europeas cubren ganado bovino, cacao, café, aceite de palma, caucho, soja y madera, además de muchos productos elaborados con ellos.",
    body: "Si un envío entra o sale de la Unión Europea y contiene una de estas siete materias primas —o un producto transformado incluido en la lista, como manteca de cacao, chocolate, madera aserrada, contrachapado, pasta, papel, neumáticos o muebles de madera—, las reglas se aplican. Las actualizaciones recientes excluyeron libros impresos, pieles/cuero y algunos artículos de caucho, y añadieron el café soluble y ciertos derivados de palma a partir del 30 de diciembre de 2027.",
    cite: "Reglamento (UE) 2023/1115, arts. 1–2 y anexo I, modificado por el Reg. (UE) 2025/2650 y el Reg. Del. (UE) 2026/2102.",
    check: {
      prompt: "Un colega pregunta: «Nuestros exportadores envían manteca de cacao y madera aserrada en lugar de granos o trozas en bruto. ¿Estamos exentos?»",
      options: [
        { label: "Sí — solo se cubren materias primas agrícolas y trozas en bruto.", correct: false, feedback: "No es así. Los envíos de manteca de cacao y madera aserrada quedarían retenidos en aduanas de la UE, ya que la lista oficial incluye tanto materias primas como productos transformados." },
        { label: "No — la lista cubre tanto materias primas como productos transformados específicos.", correct: true, feedback: "Exacto. Manteca de cacao, chocolate, madera aserrada, tableros, papel y muebles de madera figuran en la lista oficial europea." }
      ]
    }
  },
  {
    id: 2,
    tag: "Paso 2 de 5 · Las tres reglas",
    title: "Tres cosas que cada envío debe demostrar",
    keyIdea: "Sin deforestación desde 2020, legal según las leyes de su país y respaldado por una declaración electrónica en la UE.",
    body: "Antes de vender un producto cubierto en Europa, debe superar tres pruebas a la vez: (1) proceder de tierras no deforestadas desde el 31 de diciembre de 2020 (y, para la madera, sin degradar bosques naturales), (2) cumplir las leyes del país productor en ocho ámbitos —tierras, medio ambiente, bosques, derechos de terceros, trabajo, derechos humanos, consentimiento comunitario (CLPI) e impuestos/aduanas— y (3) contar con una Declaración de diligencia debida — DDD (DDS) presentada por el importador europeo.",
    cite: "Reglamento (UE) 2023/1115, arts. 2(13), 2(40) y 3.",
    check: {
      prompt: "Un exportador demuestra que su cacao procede de tierras despejadas en 2015, pero carece de los permisos de uso de la tierra exigidos por la ley nacional. ¿Puede importarlo un comprador de la UE?",
      options: [
        { label: "Sí — demostrar que no hubo deforestación tras 2020 es suficiente.", correct: false, feedback: "No. El envío falla la segunda prueba: no basta con ser libre de deforestación; también debe cumplir las leyes nacionales." },
        { label: "No — debe ser libre de deforestación Y legal en el país de origen.", correct: true, feedback: "Correcto. Las tres condiciones son acumulativas: fallar una sola bloquea la entrada en el mercado europeo." }
      ]
    }
  },
  {
    id: 3,
    tag: "Paso 3 de 5 · Quién hace qué",
    title: "Las empresas presentan los papeles; los Gobiernos construyen las carreteras",
    keyIdea: "El deber legal recae en los importadores europeos; los Gobiernos aportan los mapas, permisos y enlaces aduaneros compartidos que mantienen competitivos a los productores locales.",
    body: "Los Gobiernos africanos no tienen ninguna obligación jurídica directa bajo el EUDR y los ministerios no pueden presentar declaraciones aduaneras en la UE en nombre de empresas privadas. Sin embargo, las pruebas que exigen los compradores europeos —mapas forestales de 2020 fiables, registros de parcelas verificados, permisos digitales y aduanas conectadas— son bienes públicos que los pequeños agricultores no pueden construir solos. La inversión pública inteligente abarata el cumplimiento para todos.",
    cite: "Reglamento (UE) 2023/1115, arts. 3–5 y 30; Foro Verde de la CE, «Países y asociaciones».",
    check: {
      prompt: "¿Debe un ministerio crear una agencia estatal para presentar las declaraciones DDD europeas en nombre de todos los exportadores?",
      options: [
        { label: "Sí — el Gobierno debería asumir la presentación legal de las empresas.", correct: false, feedback: "Eso generaría costes innecesarios y confusión jurídica. Según la ley de la UE, solo el importador europeo (o su representante autorizado) puede presentar la DDD en el portal de la UE." },
        { label: "No — las empresas declaran; el Gobierno aporta mapas fiables, permisos verificables e infraestructura compartida.", correct: true, feedback: "Acertado. El mayor valor del Gobierno está en proporcionar bases públicas creíbles que hagan asequible el cumplimiento para pequeños productores y pymes." }
      ]
    }
  },
  {
    id: 4,
    tag: "Paso 4 de 5 · Clasificación de riesgo",
    title: "Riesgo bajo significa menos inspecciones en la UE, no menos pruebas",
    keyIdea: "Incluso en países de «Riesgo bajo», los compradores siguen necesitando las coordenadas GPS de las parcelas y pruebas de legalidad nacional.",
    body: "La UE clasifica a los países productores en riesgo Bajo, Estándar o Alto. Hoy, 25 países africanos están en Riesgo bajo (al menos el 1 % de los operadores europeos inspeccionados al año, con comprobaciones simplificadas si no hay señales de alerta) y 29 en Riesgo estándar (al menos el 3 % inspeccionado, con evaluación y mitigación completas del riesgo). Lo decisivo es dónde se cultivó el producto —no desde qué puerto salió— y las coordenadas GPS junto con la legalidad son obligatorias en todos los niveles.",
    cite: "Reglamento (UE) 2023/1115, arts. 13, 16 y 29; Reglamento de Ejecución (UE) 2025/1093.",
    check: {
      prompt: "Si un país recibe la calificación de «Riesgo bajo» de la UE, ¿dejan sus exportadores de necesitar coordenadas GPS de las parcelas?",
      options: [
        { label: "Verdadero — el Riesgo bajo exime del mapeo GPS.", correct: false, feedback: "Cuidado: los envíos sin datos GPS serán rechazados. El Riesgo bajo aligera las evaluaciones adicionales si no hay alertas, pero nunca elimina la geolocalización ni la prueba de legalidad." },
        { label: "Falso — las coordenadas de parcela y la legalidad siguen siendo obligatorias.", correct: true, feedback: "Correcto. El Riesgo bajo reduce la tasa de control en la UE (1 % frente a 3 %) y simplifica comprobaciones, pero la ubicación de las parcelas y la legalidad siguen siendo obligatorias." }
      ]
    }
  },
  {
    id: 5,
    tag: "Paso 5 de 5 · Por qué actuar ahora",
    title: "Proteja su mercado y mantenga a los pequeños agricultores dentro",
    keyIdea: "El cumplimiento defiende los ingresos actuales de exportación más que generar una prima de precio; el gran riesgo social es que los pequeños productores queden excluidos.",
    body: "La experiencia demuestra que estas normas rara vez pagan un precio más alto: son el nuevo billete para seguir vendiendo en Europa (21 550 millones de euros en exportaciones africanas en 2025). Cuando reunir pruebas es caro o lento, los compradores europeos suelen prescindir de miles de pequeños agricultores y comprar solo a grandes fincas ya mapeadas. Los plazos entran en vigor el 30 de diciembre de 2026 para grandes y medianas empresas —y para TODOS los productos de madera ya cubiertos por el EUTR, con independencia del tamaño de la empresa— y el 30 de junio de 2027 para micro y pequeñas empresas en el resto de bienes.",
    cite: "Reglamento (UE) 2023/1115, art. 38(2)–(3) modificado por el Reg. (UE) 2025/2650; Eurostat Comext DS-045409 (2016–2025).",
    check: {
      prompt: "¿Cómo debería un Ministerio de Comercio o Economía presentar la preparación al EUDR ante el Consejo de Ministros?",
      options: [
        { label: "Como una forma segura de conseguir precios más altos en Europa.", correct: false, feedback: "Enfoque arriesgado: si la prima de precio no llega, los productores pierden la confianza en el programa." },
        { label: "Como la defensa de las exportaciones actuales a la UE y la protección de los pequeños agricultores.", correct: true, feedback: "Exacto. El argumento más sólido es proteger 21 550 M€ anuales de exportaciones y evitar que los pequeños productores queden fuera." }
      ]
    }
  }
];

export const ACTORS_ES = [
  { id: "all", label: "Todos los actores" },
  { id: "forestry_ag", label: "Bosques y Agricultura" },
  { id: "lands", label: "Tierras y Cartografía" },
  { id: "customs_trade", label: "Aduanas y Comercio" },
  { id: "finance", label: "Hacienda y Economía" },
  { id: "coordination", label: "Presidencia / Coordinación" },
  { id: "private", label: "Sector privado" },
  { id: "regional", label: "Socios regionales" }
];

export const COMMODITIES_ES = ["All", "Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"];

export const THEMES_ES = [
  {
    id: "T1",
    num: 1,
    name: "La tierra",
    color: "#2D6A4F",
    buyerQuestion: "¿Dónde se cultivó, y esa tierra era bosque en 2020?",
    regCodes: "EUDR arts. 2(3–7), 2(13), 2(28), 9 (Códigos internos: 1, 2)",
    whatBuyerMustProve: "Los compradores deben demostrar que cada parcela no fue deforestada tras el 31 de diciembre de 2020 (ni degradada en el caso de la madera) y presentar su ubicación GPS: un punto para parcelas de 4 hectáreas o menos (y fincas ganaderas), o un contorno completo para parcelas mayores de 4 hectáreas.",
    whyGovRole: "Los mapas satelitales globales suelen discrepar de los mapas nacionales e incluso entre sí. Los pequeños agricultores no pueden pagar solos el mapeo sistemático de sus fincas ni resolver disputas cartográficas con Europa.",
    govCanDo: {
      policyLaw: "Publicar un mapa forestal oficial de 2020 verificado sobre el terreno y conciliado con datos globales; fijar formatos abiertos (GeoJSON) y proteger la privacidad de los agricultores.",
      publicSystems: "Operar una vigilancia forestal que conecte alertas satelitales con inspecciones de campo, y mantener registros verificados de concesiones, permisos y parcelas.",
      institutions: "Crear un procedimiento sencillo entre ministerios para resolver discrepancias entre mapas nacionales y herramientas de la UE.",
      supportFirms: "Financiar campañas de mapeo zona por zona para pequeños agricultores con salvaguardas claras para los derechos sobre la tierra de las mujeres."
    },
    privateDoes: [
      "Mapear las fincas proveedoras y mantener actualizadas las coordenadas GPS.",
      "Comprobar las zonas de abastecimiento frente al mapa nacional de 2020 y herramientas abiertas (como WHISP).",
      "Colaborar a través de cooperativas para mapear juntas las parcelas de sus socios."
    ],
    workingTogether: "Campañas conjuntas Gobierno–sector con un único mapa nacional de 2020 y acuerdos cooperativos que protejan la privacidad del agricultor mientras entregan contornos verificados al comprador.",
    casesWorked: [
      { title: "Mapa nacional de cobertura 2020 de Costa de Marfil", detail: "Elaborado con verificación de campo entre varias instituciones, publicado en abierto y comparado con los mapas del Centro Común de Investigación (JRC) de la UE.", source: "Nota de entrega §6.4, 2026" },
      { title: "Mapeo masivo en Ruanda y Etiopía", detail: "Registrar zonas completas con imagen aérea costó solo ~5–6 USD por parcela (hasta 10 USD en un estudio) e impulsó la inversión agrícola, incluso en hogares encabezados por mujeres.", source: "Banco Mundial, 2024" },
      { title: "Registro rural por zonas en Uganda", detail: "Pasar de títulos individuales aislados al registro sistemático por zonas redujo el coste rural de ~842 USD a ~25 USD por parcela.", source: "Informe de cierre Banco Mundial" },
      { title: "Patrullas comunitarias en Perú y alertas en Brasil", detail: "Las patrullas guiadas por satélite redujeron a la mitad la pérdida forestal el primer año; en Brasil, las alertas acompañadas de inspecciones y restricciones de crédito frenaron con fuerza la deforestación en los años 2000.", source: "Revisión de impacto forestal, 2024" }
    ],
    casesStruggled: [
      { title: "Registro rural autodeclarado de Brasil (CAR)", mechanism: "Al trazar los propios agricultores sus lindes con escasa validación de campo, el registro se llenó de solapamientos.", warning: "Aumento rápido de inscripciones mientras la verificación de campo apenas avanza." },
      { title: "Guyana y Brasil tras 2019", mechanism: "La deforestación repuntó en cuanto terminaron los pagos externos o se debilitó el control sobre el terreno.", warning: "Depender únicamente de subvenciones temporales externas para costear la vigilancia." }
    ],
    costs: [
      { item: "Sistema nacional de vigilancia forestal (coste anual)", range: "1,0 M€ – 3,5 M€ / año", source: "ICR Banco Mundial Ghana FIP (2024) y referencias FAO" },
      { item: "Mapeo rural sistemático por zonas", range: "5 USD – 25 USD / parcela", source: "Ali et al. (2014); Deininger et al. (2008); ICR Banco Mundial Uganda" }
    ],
    quickCheck: {
      prompt: "Decisión ministerial: su Ministerio de Agricultura propone lanzar un portal gratuito donde los agricultores dibujen sus propias parcelas —sin presupuesto de verificación en campo— para alcanzar 1 millón de registros en 6 meses. ¿Lo aprueba?",
      options: [
        { label: "Aprobar — llegar rápido a 1 millón de parcelas autodeclaradas tranquilizará a los compradores de la UE.", correct: false, feedback: "Consecuencia: el CAR de Brasil alcanzó 7,65 M de parcelas pero, con solo ~3,3 % validadas, los solapamientos sobre áreas protegidas dejaron al 18–22 % de la soja hacia la UE expuesta a tala ilegal (Rajão et al., 2020, Science). Los compradores europeos rechazan autodeclaraciones sin validar." },
        { label: "Exigir bloqueos automáticos de solapamientos y un plan de validación financiado antes del lanzamiento.", correct: true, feedback: "Correcto. Registrar sin validar genera una falsa sensación de seguridad. Combine mapeo aéreo por zonas (5–25 USD/parcela) con control de solapamientos y validación en campo." }
      ]
    },
    questionsMinistry: [
      "¿Contamos con un mapa forestal oficial de 2020 verificado en campo y un mecanismo para resolver discrepancias con mapas de la UE?",
      "¿Se comprueban nuestros registros de parcelas y concesiones contra solapamientos en lugar de ser solo autodeclarados?"
    ],
    questionsIndustry: [
      "¿Qué porcentaje de nuestras exportaciones a la UE ya tiene contornos GPS (>4 ha) o puntos (≤4 ha)?",
      "¿Pueden las cooperativas mapear a sus socios sin crear registros duplicados?"
    ],
    whatWeDoNotKnow: "El coste total plurianual de mapear y mantener actualizados los contornos de pequeños agricultores en zonas agroforestales mixtas.",
    nextBridge: "Una vez sabido dónde se cultivó el producto, la siguiente pregunta del comprador es: ¿quién lo produjo y fue legal?"
  },
  {
    id: "T2",
    num: 2,
    name: "El productor",
    color: "#B96B20",
    buyerQuestion: "¿Quién lo produjo, y fue legal en el país?",
    regCodes: "EUDR art. 2(40) — ocho ámbitos jurídicos (Códigos internos: 3, B, K)",
    whatBuyerMustProve: "Los compradores deben demostrar el cumplimiento de las leyes del país productor en ocho ámbitos: derechos de uso de la tierra, medio ambiente, normas forestales, derechos de terceros, derechos laborales, derechos humanos, consentimiento libre, previo e informado — CLPI (FPIC), e impuestos, lucha anticorrupción, comercio y aduanas.",
    whyGovRole: "Solo el Estado redacta, expide y valida permisos, derechos de tierra y recibos fiscales. Sin listas claras ni una formalización asequible, los pequeños productores acaban desplazados al mercado informal local.",
    govCanDo: {
      policyLaw: "Vincular las leyes nacionales con los ocho ámbitos europeos, cerrar brechas en pequeños permisos de tala, integrar los derechos sobre árboles en el catastro y subir los textos oficiales al Repositorio EUDR de la UE/ITC.",
      publicSystems: "Digitalizar permisos de aprovechamiento, certificados fiscales y laborales para que los compradores puedan verificarlos rápido en línea.",
      institutions: "Crear una vía rápida y barata de formalización para pequeños agricultores y operadores artesanales.",
      supportFirms: "Exigir madera y productos legales verificados en la contratación pública para sostener la demanda interna formal."
    },
    privateDoes: [
      "Mantener un expediente de legalidad completo para cada envío.",
      "Documentar el cumplimiento laboral y el consentimiento comunitario — CLPI (FPIC).",
      "Apoyar a las cooperativas para custodiar y actualizar los documentos legales de sus socios."
    ],
    workingTogether: "Las asociaciones empresariales ayudan a diseñar listas prácticas de legalidad mientras los ministerios publican las leyes oficiales en el Repositorio de la UE/ITC.",
    casesWorked: [
      { title: "Sistema indonesio de legalidad maderera (SVLK)", detail: "Control obligatorio de legalidad con papel formal para observadores independientes, que permitió emitir licencias FLEGT.", source: "Revisión de reformas de legalidad" },
      { title: "Silvicultura comunitaria en México y Guatemala", detail: "Comunidades con derechos colectivos seguros gestionaron bosques bajo planes aprobados con respaldo técnico público.", source: "Informe de cierre Banco Mundial (México)" },
      { title: "Subvenciones jurídicas FAO–UE", detail: "Ayudas focalizadas completaron reglamentos del Código Forestal 2019 de Costa de Marfil y normas de compra pública legal en Perú.", source: "Revisión de reformas de legalidad" }
    ],
    casesStruggled: [
      { title: "Brechas en pequeños permisos (Liberia y Camerún)", mechanism: "Permisos privados o de tala menor se usaron para aprovechar grandes áreas fuera de los controles ordinarios.", warning: "Salto repentino de volúmenes movidos bajo permisos menores o de salvamento." },
      { title: "Registro separado de árboles en Ghana", mechanism: "Un registro en papel aparte para árboles tuvo poca adopción; vincular los derechos sobre árboles al registro de tierras funciona mucho mejor.", warning: "Formularios en papel aislados que los agricultores evitan." },
      { title: "Desplazamiento hacia el mercado informal", mechanism: "Endurecer la exportación sin premiar la oferta legal en el mercado interno empuja a las pymes a la informalidad.", warning: "Caída del volumen formal mientras el mercado local informal sigue creciendo." }
    ],
    costs: [
      { item: "Mapeo de leyes nacionales frente a los 8 ámbitos UE", range: "100 kUSD – 250 kUSD (asistencia técnica)", source: "Evaluación FAO–UE FLEGT Fase III (2021)" },
      { item: "Registro digital de pequeños agricultores", range: "22 USD / agricultor (frente a 225–300 USD en papel)", source: "Banco Mundial AgriBook / CGAP (2014–2018)" },
      { item: "Difusión legal y de cumplimiento en aldeas", range: "~300 € (~325 USD) / aldea", source: "Estudio Universidad de Lund (2023)" }
    ],
    quickCheck: {
      prompt: "Decisión ministerial: su Ministerio de Bosques endurece auditorías en grandes concesiones pero deja los pequeños permisos de tala poco controlados para evitar fricciones locales. ¿Cuál es el mayor riesgo?",
      options: [
        { label: "Riesgo bajo — los compradores europeos solo auditan grandes concesiones industriales.", correct: false, feedback: "Consecuencia: en Liberia, 63 permisos privados (PUP) sin reglamento cubrieron el 23 % del país (~30 % de los bosques) en dos años hasta que una moratoria presidencial los frenó (SIIB, 2012). Los permisos menores se convierten en vía de blanqueo que daña a todo el sector." },
        { label: "Riesgo alto — el volumen se desplaza hacia permisos menores sin control y daña la credibilidad nacional.", correct: true, feedback: "Correcto. Cierre las brechas de pequeños permisos al mismo tiempo y apoye a los pequeños aserraderos formales con registro sencillo y compra pública legal." }
      ]
    },
    questionsMinistry: [
      "¿Hemos subido nuestras leyes de los ocho ámbitos jurídicos al Repositorio EUDR de la UE/ITC?",
      "¿Crean los pequeños permisos una brecha que debilite la credibilidad de nuestras exportaciones?"
    ],
    questionsIndustry: [
      "¿Pueden nuestros proveedores presentar documentos verificables de tierra, trabajo e impuestos por cada lote?",
      "¿Tienen las asociaciones de productores personalidad jurídica y capacidad básica de archivo?"
    ],
    whatWeDoNotKnow: "Cómo valorarán en la práctica las autoridades europeas los derechos consuetudinarios de la tierra donde no existen títulos escritos formales.",
    nextBridge: "Incluso una cosecha legal y mapeada incumple el EUDR si los lotes verificados se mezclan con oferta desconocida por el camino."
  },
  {
    id: "T3",
    num: 3,
    name: "La cadena de suministro",
    color: "#6B3E26",
    buyerQuestion: "¿Por dónde pasó, y se mantuvo separado?",
    regCodes: "EUDR arts. 9, 10(2)(j) (Códigos internos: 4, D, I)",
    whatBuyerMustProve: "Los compradores deben rastrear cada lote exportado hasta sus parcelas de origen y probar que el material verificado se mantuvo físicamente separado de cualquier oferta no verificada. Mezclar lotes sobre el papel («balance de masas») está prohibido.",
    whyGovRole: "Las pymes no pueden construir cada una un sistema nacional de trazabilidad ni financiar solas centros compartidos de secado o aserrado. El Gobierno fija normas comunes y cruza bases de datos para frenar el fraude documental.",
    govCanDo: {
      policyLaw: "Fijar estándares comunes de cadena de custodia, gobernar con transparencia las zonas compartidas de transformación y verificar el origen de materias llegadas de países vecinos.",
      publicSystems: "Operar una plataforma pública de trazabilidad conectada a aduanas que cruce automáticamente cosechas, guías de transporte, entradas a fábrica y datos satelitales.",
      institutions: "Reservar tasas forestales o de exportación para costear de forma permanente el personal, la conexión de campo y el mantenimiento tras el fin de proyectos donantes.",
      supportFirms: "Cofinanciar centros compartidos de secado o molienda solo cuando el suministro legal y la disciplina fiscal estén garantizados."
    },
    privateDoes: [
      "Etiquetar y registrar lotes en cada traspaso y mantener la segregación física en patios y fábricas.",
      "Conectar los sistemas de gestión de la empresa a la plataforma nacional.",
      "Coinvertir en centros compartidos y garantizar materia prima legal."
    ],
    workingTogether: "Coinversión público-privada en centros compartidos (capital cooperativo más fondos públicos) combinada con cruces automáticos entre entradas a planta y permisos públicos de transporte.",
    casesWorked: [
      { title: "Trazabilidad ganadera nacional en Uruguay", detail: "Iniciada con un préstamo del Banco Mundial de ~6 MUSD, rastrea todo el ganado desde hace ~20 años con presupuesto nacional, protegiendo mercados de alto valor.", source: "Revisión de trazabilidad / BM" },
      { title: "Sistema de trazabilidad de madera en Ghana", detail: "Financia sus costes de funcionamiento con tasas forestales retenidas en lugar de depender de renovaciones de donantes.", source: "Revisión de sistemas de trazabilidad" },
      { title: "Aserraderos en red (Japón) y polos madereros (Corea)", detail: "Pequeños aserraderos hacen el corte inicial y plantas compartidas secan y acaban la madera; Corea cofinanció polos regionales (~50 % Estado, 20 % local, 30 % cooperativas, ~3,7 MUSD en total).", source: "Modelos de plantas compartidas, 2026" }
    ],
    casesStruggled: [
      { title: "Fraude de créditos digitales de madera en Brasil", mechanism: "Sin cruce con cosechas reales, el fraude pasó a internet: fábricas vendieron créditos digitales falsos sin talar madera legal.", warning: "Salidas declaradas de planta superiores a las cosechas verificadas." },
      { title: "SIGIF 2 (Camerún) y zona de Nkok (Gabón)", mechanism: "Puestos de control sin conexión restaron confianza (SIGIF 2); la zona de Nkok disparó las exportaciones, pero sus exenciones fiscales superaron el impuesto del sector y su sistema TraCer fue suspendido en 2023.", warning: "Puestos desconectados, exenciones excesivas o controles suspendidos." },
      { title: "Plantas subvencionadas sin suministro (Japón y Corea)", mechanism: "Instalaciones subvencionadas incumplieron metas al no asegurar suministro continuo de trozas.", warning: "Construir maquinaria antes de asegurar contratos de materia prima legal." }
    ],
    costs: [
      { item: "Plataforma nacional de trazabilidad", range: "~6 MUSD de inversión inicial (Uruguay) + presupuesto anual propio", source: "Banco Mundial ICR1535 (2011); Banco Mundial P181430 (2024)" },
      { item: "Plataforma pública compartida frente a sistemas aislados", range: "Hasta 3× más barata por empresa en una plataforma nacional", source: "Análisis sectorial IDH (2025–2026)" },
      { item: "Centro regional compartido de transformación de madera", range: "~3,76 MUSD total (~70 % aporte público en 3 años, Corea)", source: "Korea Forest Service (2024–2025)" }
    ],
    quickCheck: {
      prompt: "Decisión ministerial: un donante ofrece 5 MUSD para construir una plataforma digital de trazabilidad maderera, pero Hacienda no asigna ningún presupuesto nacional para personal ni internet de campo a partir del Año 3. ¿Qué ocurrirá?",
      options: [
        { label: "Seguir adelante — una vez creado el software, el coste de mantenerlo es mínimo.", correct: false, feedback: "Consecuencia: los puestos de campo quedan desconectados (como SIGIF 2 en Camerún o plataformas regionales tras las donaciones), erosionando la confianza europea y desperdiciando la inversión inicial." },
        { label: "Reservar desde el Año 1 tasas forestales o una contribución exportadora para financiar personal y mantenimiento.", correct: true, feedback: "Correcto. Uruguay (SNIG) y Ghana (tasas de la Forestry Commission) sostuvieron sus sistemas porque aseguraron financiación nacional desde el principio." }
      ]
    },
    questionsMinistry: [
      "¿Se cruzan automáticamente nuestras bases de cosecha, transporte, planta y exportación?",
      "¿Existe una fuente estable de ingresos nacionales (como tasas retenidas) para mantener operativo el sistema?"
    ],
    questionsIndustry: [
      "¿Pueden nuestras plantas y almacenes separar físicamente los lotes para la UE de los lotes del mercado interno?",
      "¿Nos conectamos a plataformas sectoriales existentes en lugar de usar hojas de cálculo aisladas?"
    ],
    whatWeDoNotKnow: "Aún no está documentada la rentabilidad a largo plazo de los nuevos polos regionales de madera cofinanciados en Corea.",
    nextBridge: "Incluso una cadena limpia y separada se atasca si las pruebas no llegan sin fricciones al comprador y a las aduanas de la UE."
  },
  {
    id: "T4",
    num: 4,
    name: "La frontera",
    color: "#1D5B79",
    buyerQuestion: "¿Pueden llegar los datos al comprador y a las aduanas de la UE?",
    regCodes: "EUDR arts. 4, 9, 33 y CSW-CERTEX de la UE (Códigos internos: 6, H, J)",
    whatBuyerMustProve: "Los importadores europeos cargan los datos GPS y presentan la declaración electrónica DDD (DDS) en el portal de la UE, e incluyen su número de referencia en la declaración aduanera. Las mercancías en tránsito por países vecinos exigen pruebas de origen ininterrumpidas.",
    whyGovRole: "Ventanillas únicas aduaneras, permisos fitosanitarios o CITES digitales y acuerdos de tránsito son infraestructura pública. Conectarse a plataformas globales existentes es mucho más barato que crear enlaces bilaterales a medida.",
    govCanDo: {
      policyLaw: "Adoptar formatos internacionales (GeoJSON, ePhyto, eCITES) para que un solo expediente del exportador sirva para EUDR, CITES y los mercados del Reino Unido o EE. UU.",
      publicSystems: "Conectar los permisos forestales y agrícolas con la ventanilla única aduanera nacional y las plataformas digitales globales.",
      institutions: "Acordar primero corredores bilaterales de verificación de origen con un país vecino de tránsito en vez de esperar tratados regionales completos.",
      supportFirms: "Reforzar las oficinas CITES y mesas de apoyo previo al embarque para exportadores."
    },
    privateDoes: [
      "Enviar a los compradores europeos paquetes completos de GPS y legalidad antes de zarpar.",
      "Realizar cargas de prueba con compradores de la UE antes de la temporada alta.",
      "Usar manifiestos sellados y registros continuos en envíos transfronterizos."
    ],
    workingTogether: "Pruebas piloto aduanas–exportadores para confirmar que los datos fluyen sin errores desde las empresas hasta las declaraciones de los compradores en la UE.",
    casesWorked: [
      { title: "Hub global ePhyto", detail: "Una central mundial compartida para certificados fitosanitarios electrónicos, mucho más económica que crear enlaces uno a uno con cada socio.", source: "Sistemas aduaneros y legalidad, 2026" },
      { title: "Enlaces aduaneros en África austral (SACU)", detail: "Conectó países de dos en dos antes de extenderse a toda la región, facilitando el reconocimiento mutuo de operadores fiables.", source: "Sistemas aduaneros y legalidad, 2026" },
      { title: "Portal de consulta de café de Etiopía", detail: "Permite a compradores internacionales consultar lotes de café en línea y descargar directamente los contornos de las parcelas.", source: "Casos de cumplimiento exportador" }
    ],
    casesStruggled: [
      { title: "Retrasos de licencias FLEGT en Viet Nam", mechanism: "Verificar el origen legal de la madera importada procesada para reexportación retrasó años la emisión de licencias.", warning: "Gran volumen de materia prima en tránsito sin acuerdos de origen." },
      { title: "Conexión digital sin documentos completos (SACU)", mechanism: "Los enlaces electrónicos no agilizaron el despacho cuando seguían faltando documentos de los operadores.", warning: "Esperar que el software resuelva documentación incompleta en origen." }
    ],
    costs: [
      { item: "Conexión a hubs globales (ePhyto GeNS / eCITES@ASYCUDA)", range: "113 kUSD despliegue + 40 kUSD/año (eCITES) — muy inferior a enlaces a medida", source: "CITES/UNCTAD (2020); STDF/PG/504 (2023)" },
      { item: "Implantación informática inicial DDD (por importador UE)", range: "5 000 € (pyme) – 90 000 € (gran empresa)", source: "Comisión Europea SWD(2021) 326" }
    ],
    quickCheck: {
      prompt: "Decisión ministerial: un proveedor propone construir por 2,5 MUSD un enlace informático bilateral a medida solo para enviar certificados fitosanitarios y CITES a dos puertos europeos. ¿Cuál es la mejor inversión?",
      options: [
        { label: "Construir el enlace bilateral a medida de 2,5 MUSD para esos dos puertos.", correct: false, feedback: "Consecuencia: la evaluación de STDF (2023) comprobó que los países que crearon interfaces propias gastaron a menudo más que todo el presupuesto global del Hub ePhyto (1,73 MUSD), quedando desconectados de otros socios." },
        { label: "Conectarse al Hub global IPPC ePhyto (GeNS) y al módulo abierto eCITES@ASYCUDA.", correct: true, feedback: "Correcto. Los hubs abiertos enlazan con TRACES en la UE y redujeron un 67,5 % los plazos CITES en Sri Lanka por ~113 kUSD de despliegue." }
      ]
    },
    questionsMinistry: [
      "¿Intercambia ya nuestra ventanilla única aduanera números de permiso con los ministerios de Bosques y Agricultura?",
      "¿Tenemos un acuerdo bilateral de verificación de origen con el vecino cuya madera o cacao pasa por nuestros puertos?"
    ],
    questionsIndustry: [
      "¿Hemos probado ya un archivo real con nuestros compradores europeos en el formato del portal de la UE?",
      "¿Comparten nuestros permisos CITES y certificados fitosanitarios el mismo identificador de lote?"
    ],
    whatWeDoNotKnow: "Aún no se han medido formalmente los ahorros exactos de tiempo en frontera logrados por las conexiones bilaterales de la SACU.",
    nextBridge: "Cuando los datos llegan sin problemas a la frontera europea, la cuestión decisiva es si compradores y autoridades de la UE confían en ellos."
  },
  {
    id: "T5",
    num: 5,
    name: "Confianza y mercados",
    color: "#5E4B7A",
    buyerQuestion: "¿Confiarán los compradores y la UE, y merece la pena?",
    regCodes: "EUDR arts. 10, 11, 29, 30, 31 (Códigos internos: 5, 7, 8, A, F)",
    whatBuyerMustProve: "Para países de riesgo Estándar o Alto, los compradores europeos deben evaluar el riesgo (art. 10) y reducirlo siempre que no sea despreciable (art. 11). Incluso en países de Riesgo bajo, toda preocupación fundada (art. 31) exige respuesta —y una sola alerta creíble de una ONG puede congelar toda la cadena.",
    whyGovRole: "La reputación del país se comparte entre todos sus exportadores: un escándalo perjudica a todo el sector. Solo el Gobierno puede publicar concesiones y sanciones en abierto, respaldar a observadores independientes, aportar datos verificados a la UE sobre el nivel de riesgo y operar una mesa rápida de respuesta a denuncias.",
    govCanDo: {
      policyLaw: "Exigir la publicación abierta de concesiones, permisos y sanciones, y aprobar un protocolo rápido para investigar preocupaciones fundadas.",
      publicSystems: "Alimentar portales abiertos (como Open Timber Portal) y remitir datos forestales verificados para las revisiones del nivel de riesgo de la UE.",
      institutions: "Otorgar mandato formal a observadores independientes, medir la rapidez de respuesta ministerial y mantener un diálogo estructurado con la UE.",
      supportFirms: "Cofinanciar la certificación grupal con sellos reconocidos (sin inventar etiquetas nacionales) y apoyar la transformación hacia productos de mayor valor."
    },
    privateDoes: [
      "Usar certificación independiente creíble (incluida la grupal para pequeños productores) como apoyo a la evaluación de riesgos, sabiendo que nunca sustituye al GPS.",
      "Compartir mapas de abastecimiento y responder rápido a las consultas de los compradores.",
      "Cofinanciar la promoción sectorial y la mejora de calidad."
    ],
    workingTogether: "Pactos tripartitos de transparencia (Gobierno, empresas y sociedad civil) respaldados por una mesa capaz de investigar en 14 días cualquier denuncia europea.",
    casesWorked: [
      { title: "Incentivos FSC en Gabón y planes de gestión en la Cuenca del Congo", detail: "Los planes de ordenación aprobados redujeron con fuerza la deforestación; Gabón alcanzó ~2,4 M ha certificadas FSC (dic. 2024) mediante incentivos fiscales, mejorando también la seguridad laboral.", source: "Revisión de certificación / Nota §9, 2024" },
      { title: "Observación independiente en Camerún", detail: "Formalizar el papel de los observadores independientes aumentó de forma notable la respuesta del ministerio a las infracciones detectadas.", source: "Revisión de reformas de legalidad" },
      { title: "Salida de la «tarjeta amarilla» pesquera en Tailandia", detail: "El paralelismo más cercano a una advertencia comercial de la UE: reformas legales, rastreo de buques y control levantaron la tarjeta amarilla y devolvieron el acceso al mercado.", source: "Casos de cumplimiento exportador" }
    ],
    casesStruggled: [
      { title: "Esperar que un sello sustituya la ley o suba el precio", mechanism: "Los estudios muestran poco efecto adicional sobre la deforestación cuando ya existen planes de gestión, y ninguna prima de precio fiable.", warning: "Presentar un certificado como atajo frente al GPS o la acción estatal." },
      { title: "Fin del AVA FLEGT de Camerún (2025)", mechanism: "Al desplazarse las exportaciones de madera hacia Asia, la influencia europea perdió fuerza y el acuerdo terminó en noviembre de 2025.", warning: "Pérdida de impulso reformista cuando cae la cuota de mercado de la UE." },
      { title: "Responder a preocupaciones fundadas (art. 31)", mechanism: "Ningún país productor cuenta aún con un historial probado de refutación rápida ante una denuncia formal en la UE.", warning: "Esperar a recibir la primera denuncia para decidir quién la investiga." }
    ],
    subPages: {
      credibility: {
        title: "5A. Credibilidad, seguimiento y respuesta a denuncias",
        summary: "Publicar concesiones y permisos en abierto, dar mandato formal a observadores independientes y fijar un protocolo de investigación de 14 días antes de que llegue la primera alerta de la UE."
      },
      marketStrategy: {
        title: "5B. Diálogo con la UE y competitividad sectorial",
        summary: "Presentar a la Comisión Europea datos forestales verificados en campo para la clasificación de riesgo; impulsar el salto de trozas a madera aserrada, chapa y carpintería conformes, centrando el argumento en conservar el mercado."
      }
    },
    costs: [
      { item: "Preparación de certificación forestal FSC", range: "~2,01 USD / hectárea (evaluación inicial)", source: "WWF / SFM (2015–2019)" },
      { item: "Auditorías anuales y mantenimiento FSC", range: "2,64 – 4,16 USD / ha / año (~3,71 USD / m³)", source: "WWF / The Borneo Initiative" },
      { item: "Certificación grupal de pequeños productores", range: "240 – 290 USD / agricultor (referencia grupal)", source: "Senawi et al. / MPOB, Journal of Oil Palm Research (2020–2021)" }
    ],
    quickCheck: {
      prompt: "Decisión ministerial: los exportadores piden al Ministerio presionar en Bruselas para que los certificados FSC o Rainforest Alliance eximan automáticamente a los envíos del mapeo GPS. ¿Cómo debe responder?",
      options: [
        { label: "Aceptar — la certificación independiente actúa como «vía verde» legal bajo el EUDR.", correct: false, feedback: "Consecuencia: según las Orientaciones CE C(2026) 3896 (cap. 10), la certificación NUNCA sustituye la geolocalización de parcelas, la legalidad ni la DDD del operador; solo respalda la evaluación y mitigación del riesgo." },
        { label: "Aclarar que la certificación ayuda a demostrar bajo riesgo, pero el GPS y la legalidad siguen siendo obligatorios.", correct: true, feedback: "Correcto. Cofinancie la certificación grupal para ayudar a las pymes ante los compradores, mientras construye el mapa 2020 y la geolocalización." }
      ]
    },
    questionsMinistry: [
      "¿Quién se encarga de investigar y responder públicamente en pocos días a una preocupación fundada en la UE?",
      "¿Estamos reuniendo datos forestales verificados para dialogar con la Comisión sobre nuestro nivel de riesgo?"
    ],
    questionsIndustry: [
      "¿Con qué rapidez podemos rastrear y aislar una parcela señalada por una ONG?",
      "¿Usamos la certificación grupal para reducir los costes de auditoría de pequeños productores?"
    ],
    whatWeDoNotKnow: "Qué peso otorgarán en la práctica las autoridades competentes de los Estados miembros a las respuestas gubernamentales ante las primeras denuncias.",
    nextBridge: "Los cinco pasos anteriores se desmoronan si los ministerios no se coordinan, no se financian los costes fijos y no se trabaja con los vecinos."
  },
  {
    id: "T6",
    num: 6,
    name: "Hacerlo funcionar",
    color: "#2F6F73",
    buyerQuestion: "¿Quién paga, quién coordina y quién colabora?",
    regCodes: "EUDR art. 30 e Iniciativa Equipo Europa (Códigos internos: C, E, G)",
    whatBuyerMustProve: "Los compradores necesitan sistemas que sigan funcionando el año que viene, no proyectos piloto pasajeros. Eso exige coordinación entre ministerios, financiación nacional permanente, crédito asequible para pymes y pilotos prácticos con vecinos.",
    whyGovRole: "Bosques, Agricultura, Tierras, Aduanas y Hacienda deben remar en la misma dirección; las pymes tienen dificultades para obtener crédito bancario; y los grandes tratados regionales se estancan si no se empieza por pilotos bilaterales.",
    govCanDo: {
      policyLaw: "Crear un grupo de trabajo interministerial (anclado en Presidencia o Hacienda/Comercio) con responsabilidades claras para cada organismo.",
      publicSystems: "Destinar ingresos locales permanentes (tasas forestales retenidas o una modesta contribución por tonelada exportada) a cubrir personal y mantenimiento.",
      institutions: "Empezar la cooperación regional con un solo país vecino y hubs globales compartidos en lugar de esperar acuerdos de toda la región.",
      supportFirms: "Ofrecer subvenciones escalonadas de cofinanciación y garantías bancarias para que las pymes financien mejoras sin depender de ayudas eternas."
    },
    privateDoes: [
      "Aportar capital propio y préstamos bancarios junto a las subvenciones públicas.",
      "Cogestionar contribuciones sectoriales que financien trazabilidad y apoyo a agricultores.",
      "Operar mesas de ayuda gremiales para pequeños exportadores."
    ],
    workingTogether: "Fondos mixtos público-privados (subvenciones de cofinanciación más garantías parciales de crédito) y juntas paritarias para gestionar las contribuciones del sector.",
    casesWorked: [
      { title: "Proyecto de diversificación arbórea de Ghana", detail: "Ofreció subvenciones escalonadas por tamaño empresarial exigiendo capital propio y préstamo bancario respaldado por garantía de crédito.", source: "Apoyo público al cumplimiento exportador" },
      { title: "FOGAPE (Chile) y FAMEX (Túnez)", detail: "Instrumentos consolidados de garantía de crédito (FOGAPE) y cofinanciación exportadora (FAMEX) que desbloquearon préstamos bancarios para pymes.", source: "Apoyo público al cumplimiento exportador" },
      { title: "Contribución sectorial en Malasia", detail: "Una modesta tasa por tonelada financia de forma estable investigación, asistencia técnica y servicios de cumplimiento.", source: "Apoyo público al cumplimiento exportador" }
    ],
    casesStruggled: [
      { title: "Salas regionales de monitoreo en la Amazonía (OTCA)", detail: "Se construyeron salas con fondos donantes, pero apenas se contrató personal y los sistemas divergieron al terminar la financiación externa.", warning: "Levantar oficinas con donaciones sin presupuesto nacional para pagar al equipo." },
      { title: "Normas regionales sobre el papel (ASEAN y CEDEAO)", detail: "Estándares acordados en la región cuyo reconocimiento mutuo quedó bloqueado años por diferencias de capacidad nacional.", warning: "Esperar un tratado de 15 países antes de arreglar una frontera entre dos." }
    ],
    costs: [
      { item: "Componente nacional de vigilancia forestal (Banco Mundial)", range: "1,54 MUSD (Etiopía) – 2,49 MUSD (RDC)", source: "Documentos de proyectos Banco Mundial (2015–2025)" },
      { item: "Subvenciones escalonadas y garantías de crédito para pymes", range: "50/50 (hasta 71 kUSD) + garantía bancaria media del 65 %", source: "Cadot et al. (2011); Cowan et al. (2015)" },
      { item: "Presupuesto nacional permanente de funcionamiento", range: "Tasas forestales (Ghana FC) o tasa de 16 MYR/t (Malasia MPOB)", source: "Nota Forestal Banco Mundial Ghana (2023); WEF (2026)" }
    ],
    quickCheck: {
      prompt: "Decisión ministerial: una comunidad económica regional propone esperar 4 años para negociar un tratado armonizado de trazabilidad entre 15 países antes de arreglar los controles de origen con su principal vecino de tránsito. ¿Qué aconseja la evidencia?",
      options: [
        { label: "Esperar el tratado de 15 países para que todas las fronteras usen el mismo software desde el primer día.", correct: false, feedback: "Consecuencia: la norma regional de madera ASEAN de 2020 seguía sin reconocimiento mutuo años después y las salas de la OTCA divergieron al terminar las donaciones (BNDES, 2024). Esperar hace perder el plazo de diciembre de 2026." },
        { label: "Lanzar primero un piloto bilateral práctico con su vecino de tránsito, conectado a hubs globales.", correct: true, feedback: "Correcto. La SACU triunfó conectando aduanas de dos en dos (empezando por Sudáfrica–Esuatini) antes de escalar a toda la región." }
      ]
    },
    questionsMinistry: [
      "¿Se sientan Hacienda y Aduanas a la misma mesa que Bosques y Agricultura?",
      "Si la financiación externa se detuviera mañana, ¿qué partes de nuestro sistema seguirían operando?"
    ],
    questionsIndustry: [
      "¿Qué parte de los servicios compartidos podría cubrir una modesta contribución del sector?",
      "¿Conocen los bancos locales cómo financiar inversiones de adaptación al EUDR?"
    ],
    whatWeDoNotKnow: "La tasa óptima por tonelada que sostenga los servicios sin reducir los ingresos de los pequeños agricultores cuando bajen los precios internacionales.",
    nextBridge: "Convierta ahora estos seis pasos en un plan de acción nacional o ponga a prueba su estrategia en la República de Ndorana."
  }
];

export const EIGHT_LESSONS_ES = [
  { id: 1, title: "Cumplir protege su mercado; rara vez paga un precio más alto", worked: "Tailandia levantó la tarjeta amarilla pesquera de la UE con reformas de control y mantuvo su acceso al mercado.", struggled: "Los estudios comerciales muestran fuertes pérdidas ante sanciones UE, mientras que el sistema SVLK indonesio no logró primas de precio fiables.", themes: ["T5"] },
  { id: 2, title: "Las alertas satelitales solo funcionan si siguen acciones — y decaen sin fondos", worked: "Alertas de Brasil en los 2000 con inspecciones y bloqueos de crédito; patrullas comunitarias en Perú.", struggled: "La deforestación repuntó en Brasil tras 2019 y en Guyana al acabar los pagos externos.", themes: ["T1", "T5", "T6"] },
  { id: 3, title: "Compruebe los hechos; nunca confíe solo en autodeclaraciones", worked: "Las auditorías independientes de OSINFOR en Perú destaparon infracciones y generaron confianza en compradores.", struggled: "El registro rural autodeclarado brasileño (CAR) se llenó de solapamientos al faltar validación en campo.", themes: ["T1", "T2", "T3"] },
  { id: 4, title: "Presupueste el personal y el funcionamiento, no solo el software", worked: "Trazabilidad ganadera en Uruguay (20 años) y maderera en Ghana financiadas con ingresos nacionales propios.", struggled: "Las salas regionales amazónicas perdieron personal y se descoordinaron al concluir las donaciones.", themes: ["T3", "T4", "T6"] },
  { id: 5, title: "Conéctese a hubs existentes; avance en la región de dos en dos", worked: "Adhesión al Hub global ePhyto; conexiones aduaneras de la SACU desplegadas por parejas de países.", struggled: "La norma regional de madera de la ASEAN siguió sin reconocimiento mutuo años después de aprobarse.", themes: ["T4", "T6"] },
  { id: 6, title: "Organizar a pequeños agricultores ayuda, pero no garantiza que sigan exportando", worked: "Silvicultura comunitaria en México y Guatemala; certificación grupal reduciendo costes de auditoría.", struggled: "Muchos pequeños productores sin agrupar quedaron fuera al subir los costes de cumplimiento.", themes: ["T2", "T6"] },
  { id: 7, title: "La gestión forestal real importa más que la etiqueta", worked: "Los planes de gestión aprobados en la Cuenca del Congo redujeron con claridad la deforestación.", struggled: "La certificación aportó poco impacto adicional donde ya existían planes sólidos.", themes: ["T5"] },
  { id: 8, title: "Las plantas compartidas necesitan suministro asegurado, demanda y finanzas limpias", worked: "Aserraderos en red en Japón; polos regionales de madera cofinanciados en Corea.", struggled: "Plantas subvencionadas quedaron infrautilizadas sin trozas; Nkok sufrió alto coste fiscal y suspensión de TraCer.", themes: ["T3", "T6"] }
];

export const MARKET_FAILURES_ES = [
  { id: "MF1", name: "Faltan bases públicas", desc: "Ninguna empresa obtiene beneficio creando un mapa forestal oficial de 2020 o una guía legal nacional; sin el Gobierno, nadie los produce.", themes: ["T1", "T2", "T5"] },
  { id: "MF2", name: "Todos esperan a que otro empiece", desc: "Ministerios, empresas y países vecinos se bloquean porque cada uno espera a que los demás inviertan primero.", themes: ["T3", "T4", "T6"] },
  { id: "MF3", name: "Los compradores no pueden verificar pruebas", desc: "Si un comprador europeo no puede comprobar que los documentos del proveedor son reales, prefiere descartar al proveedor.", themes: ["T3", "T5"] },
  { id: "MF4", name: "Sin crédito asequible para pymes", desc: "Pequeñas empresas y cooperativas no consiguen préstamos bancarios para costear mapeo GPS, separación física o mejoras.", themes: ["T6"] },
  { id: "MF5", name: "Demasiado caro para pequeños agricultores solos", desc: "El coste por tonelada es asumible para grandes fincas, pero prohibitivo para pequeños productores y microaserraderos.", themes: ["T2", "T3"] },
  { id: "MF6", name: "Un escándalo perjudica a todos", desc: "Un mal actor o una denuncia sin respuesta daña la reputación de todos los exportadores del país.", themes: ["T5"] },
  { id: "MF7", name: "Brechas en las normas públicas", desc: "Reglas confusas, brechas en pequeños permisos, control débil y agencias sin presupuesto perjudican a los exportadores cumplidores.", themes: ["T2", "T6"] }
];

export const INTERVENTIONS_ES = [
  {
    id: "INT_T1_BASE", name: "Publicar un mapa forestal de 2020 verificado en campo", theme: "T1", topic: "Mapa de referencia y vigilancia forestal",
    marketFailure: "MF1", responseType: "Construir un bien público ausente", stage: "Build", actors: ["forestry_ag", "lands", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Alinear la definición forestal nacional con datos satelitales globales y publicar un mapa de 2020 abierto y validado en campo.",
    privateRole: "Comprobar las parcelas proveedoras frente al mapa nacional y señalar anomalías.",
    jointArrangement: "Grupo técnico entre Ministerio de Bosques, cartógrafos de la UE/globales y sector privado.",
    dependsOn: [], costRange: "1,0 M€ – 3,5 M€ / año (sistema y verificación de campo)", relatedCases: "Mapa nacional 2020 de Costa de Marfil",
    warningSigns: "Publicar un mapa sin verificación de campo ni mecanismo para resolver discrepancias."
  },
  {
    id: "INT_T1_REG", name: "Lanzar mapeo zona por zona de pequeños agricultores", theme: "T1", topic: "Geolocalización y derechos de tierra",
    marketFailure: "MF5", responseType: "Modernizar y conectar un sistema público", stage: "Build", actors: ["lands", "forestry_ag", "private"], commodities: ["Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Mapear zonas completas (contornos >4 ha, puntos ≤4 ha) con salvaguardas para los derechos de tierra de las mujeres.",
    privateRole: "Las cooperativas movilizan a agricultores y verifican lindes; los exportadores cofinancian equipos de campo.",
    jointArrangement: "El registro público guarda los identificadores oficiales y los compradores acceden solo a los contornos de cumplimiento.",
    dependsOn: ["INT_T1_BASE"], costRange: "5 USD – 25 USD / parcela (referencias Ruanda, Etiopía, Uganda)", relatedCases: "Mapeo sistemático Ruanda, Etiopía, Uganda",
    warningSigns: "Aceptar autodeclaraciones sin revisar (lección CAR de Brasil)."
  },
  {
    id: "INT_T2_LAW", name: "Publicar guías legales (8 ámbitos) en el Repositorio UE/ITC", theme: "T2", topic: "Claridad jurídica y repositorio",
    marketFailure: "MF1", responseType: "Adoptar una herramienta existente", stage: "Build", actors: ["forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Publicar listas claras de los ocho ámbitos legales y subir los textos oficiales al Repositorio EUDR de la UE/ITC.",
    privateRole: "Usar las listas al incorporar proveedores y mantener expedientes completos por lote.",
    jointArrangement: "Taller jurídico ministerio–sector comprobando que las listas coincidan con lo que piden compradores de la UE.",
    dependsOn: [], costRange: "Coste bajo (asistencia técnica)", relatedCases: "Subvenciones jurídicas FAO-UE FLEGT",
    warningSigns: "Dejar abiertas brechas en permisos menores mientras se endurecen las reglas a concesiones grandes."
  },
  {
    id: "INT_T2_FORM", name: "Simplificar la formalización y comprar madera legal en obra pública", theme: "T2", topic: "Formalización y demanda interna",
    marketFailure: "MF7", responseType: "Modernizar y conectar un sistema público", stage: "Upgrade", actors: ["forestry_ag", "finance", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Crear una inscripción rápida y económica para pequeños operadores y exigir madera legal verificada en contratación pública.",
    privateRole: "Las asociaciones agrupan solicitudes de sus socios y se comprometen a suministrar solo producto legal.",
    jointArrangement: "La demanda pública estable compensa el coste de cumplimiento de las pymes formalizadas.",
    dependsOn: ["INT_T2_LAW"], costRange: "Coste administrativo y técnico moderado", relatedCases: "Compra pública en Perú; silvicultura comunitaria en México",
    warningSigns: "Endurecer la exportación sin demanda legal local alimenta un mercado interno informal."
  },
  {
    id: "INT_T3_TRAC", name: "Construir una plataforma nacional de trazabilidad con cruces", theme: "T3", topic: "Trazabilidad y segregación física",
    marketFailure: "MF3", responseType: "Modernizar y conectar un sistema público", stage: "Upgrade", actors: ["forestry_ag", "customs_trade", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Cattle"],
    govRole: "Operar una plataforma nacional que cruce automáticamente cosecha, transporte, entrada a fábrica y aduanas.",
    privateRole: "Registrar lotes separados digitalmente y enlazar el software de la empresa con la plataforma pública.",
    jointArrangement: "Tasas retenidas financian de forma permanente personal, mantenimiento y conexión de campo.",
    dependsOn: ["INT_T1_REG"], costRange: "~6 MUSD inversión inicial (Uruguay) + presupuesto anual propio", relatedCases: "Trazabilidad ganadera Uruguay; madera Ghana",
    warningSigns: "Puestos de campo sin conexión (SIGIF 2) o créditos digitales de planta sin verificar (Brasil)."
  },
  {
    id: "INT_T3_HUB", name: "Cofinanciar un centro compartido de secado y aserrado", theme: "T3", topic: "Centros compartidos de transformación",
    marketFailure: "MF5", responseType: "Coinvertir en una solución compartida", stage: "Connect and sustain", actors: ["finance", "forestry_ag", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Cofinanciar centros compartidos solo con contratos de suministro legal y reglas fiscales limpias.",
    privateRole: "Cooperativas y pymes aportan ~30 % de capital, operan el centro y garantizan materia prima.",
    jointArrangement: "Junta gestora compartida sostenida por tarifas de uso transparentes.",
    dependsOn: ["INT_T3_TRAC"], costRange: "~3,7 MUSD total (~70 % aporte público en 3 años, Corea)", relatedCases: "Aserraderos Saiki (Japón); polos madera Corea",
    warningSigns: "Construir fábricas subvencionadas antes de asegurar suministro legal o transparencia fiscal (Nkok)."
  },
  {
    id: "INT_T4_HUB", name: "Conectar la ventanilla única aduanera a los hubs ePhyto y eCITES", theme: "T4", topic: "Aduanas e intercambio fronterizo",
    marketFailure: "MF2", responseType: "Adoptar una herramienta existente", stage: "Connect and sustain", actors: ["customs_trade", "forestry_ag"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Conectarse a los hubs globales ePhyto y eCITES y vincular permisos forestales/agrícolas con la ventanilla única aduanera.",
    privateRole: "Enviar expedientes previos al embarque listos para las declaraciones DDD de los compradores europeos.",
    jointArrangement: "Piloto conjunto aduanas–exportadores probando el flujo completo hacia fronteras de la UE.",
    dependsOn: ["INT_T3_TRAC"], costRange: "Bajo–moderado (muy inferior a enlaces bilaterales a medida)", relatedCases: "Hub global ePhyto; portal café Etiopía",
    warningSigns: "Suponer que el enlace informático resuelve documentación incompleta en origen."
  },
  {
    id: "INT_T4_BILAT", name: "Acordar un corredor bilateral de tránsito y verificación de origen", theme: "T4", topic: "Cadena de custodia transfronteriza",
    marketFailure: "MF2", responseType: "Conectar y sostener", stage: "Connect and sustain", actors: ["customs_trade", "regional"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Firmar un acuerdo práctico de control de origen e intercambio de datos con un primer país vecino de tránsito.",
    privateRole: "Transportistas y puertos emplean manifiestos sellados e ininterrumpidos.",
    jointArrangement: "Piloto bilateral de confianza aduanera.",
    dependsOn: ["INT_T4_HUB"], costRange: "Coste moderado de coordinación bilateral", relatedCases: "Conexión aduanera SACU por parejas",
    warningSigns: "Esperar un tratado regional completo antes de resolver una frontera de dos países."
  },
  {
    id: "INT_T5_MON", name: "Publicar permisos abiertos, apoyar observadores y abrir mesa de denuncias", theme: "T5", topic: "Confianza y respuesta rápida",
    marketFailure: "MF6", responseType: "Construir un bien público ausente", stage: "Build", actors: ["forestry_ag", "coordination", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Oil Palm"],
    govRole: "Publicar concesiones y permisos en línea, formalizar observadores independientes y crear una mesa de 14 días para investigar preocupaciones fundadas.",
    privateRole: "Compartir mapas de abastecimiento y colaborar con comprobaciones independientes.",
    jointArrangement: "Pacto tripartito de transparencia entre ministerio, sector y sociedad civil.",
    dependsOn: [], costRange: "Coste anual de funcionamiento bajo–moderado", relatedCases: "Observación independiente Camerún; reforma pesquera Tailandia",
    warningSigns: "Esperar a que llegue la primera denuncia de la UE para decidir quién la investiga."
  },
  {
    id: "INT_T5_CERT", name: "Cofinanciar certificación grupal y compartir datos forestales con la UE", theme: "T5", topic: "Certificación y diálogo de riesgo UE",
    marketFailure: "MF3", responseType: "Coinvertir en una herramienta de mercado", stage: "Upgrade", actors: ["private", "forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Cofinanciar certificación grupal para pymes con sellos existentes y presentar datos forestales verificados a la UE para la clasificación de riesgo.",
    privateRole: "Formar grupos de certificación y mantener planes de ordenación aprobados.",
    jointArrangement: "Ventanilla de cofinanciación vinculada a compromisos de compra.",
    dependsOn: ["INT_T1_BASE"], costRange: "Subvención escalonada de cofinanciación", relatedCases: "Gabón 2,4 M ha FSC; planes de gestión Cuenca del Congo",
    warningSigns: "Presentar la certificación como sustituto del GPS o prometer primas de precio."
  },
  {
    id: "INT_T6_FIN", name: "Lanzar subvenciones escalonadas, garantías de crédito y tasa de mantenimiento", theme: "T6", topic: "Financiación asequible y presupuesto estable",
    marketFailure: "MF4", responseType: "Desbloquear el crédito privado", stage: "Connect and sustain", actors: ["finance", "private", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Ofrecer subvenciones escalonadas y garantías bancarias parciales para pymes; destinar una modesta contribución sectorial a costes de funcionamiento.",
    privateRole: "Las empresas aportan capital propio más préstamos bancarios; las asociaciones cogestionan mesas de apoyo.",
    jointArrangement: "Fondo sectorial público-privado con supervisión fiduciaria independiente.",
    dependsOn: [], costRange: "Ajustado por país (modelos Ghana / Chile FOGAPE / Túnez FAMEX)", relatedCases: "Proyecto arbóreo Ghana; contribución Malasia",
    warningSigns: "Financiar software puntual sin presupuesto para personal ni mantenimiento (lección OTCA)."
  }
];

export const REG_CROSSWALK_ES = [
  { code: "1", topic: "Libre de deforestación (y de degradación para la madera)", theme: "T1", articles: "Arts. 2(3–7), 2(13), 3(a)" },
  { code: "2", topic: "Geolocalización de parcelas", theme: "T1", articles: "Arts. 2(28), 9(1)(d)" },
  { code: "3", topic: "Legalidad nacional (ocho ámbitos)", theme: "T2", articles: "Arts. 2(40), 3(b)" },
  { code: "4", topic: "Trazabilidad y segregación física", theme: "T3", articles: "Arts. 9, 10(2)(j)" },
  { code: "5", topic: "Evaluación y mitigación del riesgo", theme: "T5", articles: "Arts. 10, 11, 13" },
  { code: "6", topic: "Declaración electrónica — DDD (DDS)", theme: "T4", articles: "Arts. 4, 9, 33" },
  { code: "7", topic: "Clasificación de riesgo por país", theme: "T5", articles: "Art. 29, Reg. de Ejec. 2025/1093" },
  { code: "8", topic: "Denuncias formales (preocupaciones fundadas)", theme: "T5", articles: "Art. 31" },
  { code: "A", topic: "Certificación independiente (habilitador)", theme: "T5", articles: "Orientaciones C/2026/3896 cap. 10" },
  { code: "B", topic: "Inclusión de pequeños productores y comunidades (habilitador)", theme: "T2", articles: "Art. 30" },
  { code: "C", topic: "Financiación para la mejora (habilitador)", theme: "T6", articles: "Art. 30 / Equipo Europa" },
  { code: "D", topic: "Servicios y plantas compartidas (habilitador)", theme: "T3", articles: "Art. 30" },
  { code: "E", topic: "Coordinación interministerial (habilitador)", theme: "T6", articles: "Art. 30" },
  { code: "F", topic: "Estrategia de mercado y competitividad (habilitador)", theme: "T5", articles: "Arts. 29, 30" },
  { code: "G", topic: "Cooperación regional (habilitador)", theme: "T6", articles: "Art. 30" },
  { code: "H", topic: "Cadena de custodia transfronteriza (habilitador)", theme: "T4", articles: "Arts. 9, 29" },
  { code: "I", topic: "Integración regional de transformación (habilitador)", theme: "T3", articles: "Art. 30" },
  { code: "J", topic: "Otras normas comerciales (CITES, FLEGT, Lacey, R. U.)", theme: "T4", articles: "Art. 3(b), Considerandos" },
  { code: "K", topic: "Formalización y competencia leal interna (habilitador)", theme: "T2", articles: "Art. 2(40)" }
];

export const NDORANA_CONFIG_ES = {
  intro: {
    country: "República de Ndorana",
    neighbour: "Haute-Kessa (sin litoral)",
    context: "Póngase en el Consejo de Ministros de Ndorana, un país costero ficticio de África central que exporta la mitad de su madera transformada a Europa, mientras su vecino sin litoral Haute-Kessa embarca trozas por su puerto. Dispone de 3 rondas presupuestarias anuales de 100 unidades (el saldo no gastado no se acumula). Elija con cuidado: las reformas dependen entre sí, los acuerdos fronterizos tardan un año en dar fruto y el sector privado debe coinvertir.",
    weaknesses: [
      "Sin mapa forestal oficial de 2020; límites de concesiones desactualizados",
      "Brechas en pequeños permisos de tala",
      "Sistema de trazabilidad financiado por donantes que falla sin conexión",
      "Las pymes no pueden costear la certificación forestal",
      "Alrededor de la mitad de la madera nacional se comercia en la informalidad",
      "No se puede verificar el origen de las trozas llegadas de Haute-Kessa",
      "Sin equipo preparado para responder a denuncias de ONG o compradores"
    ]
  },
  cards: [
    { id: "N_MAP", theme: "T1", title: "Publicar mapa forestal 2020 y validar lindes", cost: 25, gov: "Verificar concesiones en campo y publicar el mapa de 2020.", priv: "Los aserraderos envían contornos de parcelas proveedoras.", note: "Desbloquea todo el valor de la Trazabilidad y del Diálogo con la UE." },
    { id: "N_PERMIT", theme: "T2", title: "Cerrar brechas en pequeños permisos", cost: 15, gov: "Auditar y endurecer los pequeños permisos de tala.", priv: "Los exportadores dejan de comprar trozas no verificadas.", note: "Cuidado: golpea a pequeños aserraderos si no se combina con Compra Pública Legal." },
    { id: "N_PROC", theme: "T2", title: "Exigir madera legal en proyectos públicos", cost: 15, gov: "Exigir madera legal verificada en obras estatales.", priv: "Pequeños aserraderos se formalizan para licitar contratos públicos.", note: "Protege a las pymes al endurecer los pequeños permisos." },
    { id: "N_TRAC", theme: "T3", title: "Modernizar y cruzar el sistema de trazabilidad", cost: 30, gov: "Conectar cosechas, transporte, entradas a fábrica y aduanas.", priv: "Las plantas registran lotes separados en línea.", note: "Funciona mejor con el Mapa 2020; decae en el Año 3 sin Fondos de Funcionamiento." },
    { id: "N_OPEX", theme: "T6", title: "Destinar tasas forestales a costes de funcionamiento", cost: 15, gov: "Reservar el 10 % de las tasas para personal e internet en campo.", priv: "El sector abona una pequeña tasa de despacho digital.", note: "Mantiene viva la trazabilidad cuando expira la donación en el Año 3." },
    { id: "N_HUB", theme: "T3", title: "Cofinanciar centro compartido de secado y acabado", cost: 30, gov: "Aportar el 50 % de capital público para un centro de pymes.", priv: "Las pymes invierten el 30 % y comprometen suministro legal.", note: "Necesita Trazabilidad (e idealmente el Pacto Vecinal) para mantenerse abastecido." },
    { id: "N_BORDER", theme: "T4", title: "Conectar ventanilla única aduanera y eCITES", cost: 20, gov: "Enlazar los permisos forestales con la aduana portuaria.", priv: "Los exportadores envían expedientes antes del embarque.", note: "Agiliza el paso a Europa una vez rastreados los lotes." },
    { id: "N_NEIGH", theme: "T4", title: "Firmar pacto de tránsito con Haute-Kessa", cost: 20, gov: "Verificar el origen de las trozas de Haute-Kessa en frontera.", priv: "Los transportistas usan manifiestos de origen sellados.", note: "Desfase de 1 año: rinde frutos a partir de la ronda SIGUIENTE a la firma." },
    { id: "N_COMP", theme: "T5", title: "Apoyar observadores y mesa de denuncias", cost: 15, gov: "Dar mandato a observadores y abrir mesa de respuesta en 14 días.", priv: "Los exportadores comparten mapas y colaboran.", note: "Protege la reputación durante la denuncia de ONG del Año 2." },
    { id: "N_CERT", theme: "T5", title: "Subvenciones para certificación grupal", cost: 20, gov: "Cubrir el 50 % de los costes de auditoría grupal FSC/PEFC.", priv: "Las pymes se agrupan y pagan el 50 % restante.", note: "Aumenta la confianza de compradores y la inclusión de pymes." },
    { id: "N_EU", theme: "T6", title: "Compartir datos forestales verificados con la UE", cost: 15, gov: "Presentar datos forestales validados a la Comisión Europea.", priv: "Las asociaciones copresentan la hoja de ruta.", note: "Solo tiene peso real si el Mapa Forestal 2020 ya está publicado." }
  ],
  events: {
    1: { title: "Choque Año 1: los compradores europeos exigen contornos GPS", desc: "Grandes importadores europeos avisan de que suspenderán pedidos a aserraderos sin contornos >4 ha ni comprobación 2020." },
    2: { title: "Choque Año 2: una ONG presenta una denuncia formal en la UE", desc: "Una ONG internacional presenta una preocupación fundada alegando que madera ilegal de pequeños permisos de Ndorana entró en envíos hacia Europa." },
    3: { title: "Choque Año 3: expira la donación de trazabilidad", desc: "Hoy termina la subvención de 3 años que financiaba los servidores de trazabilidad y los puestos de campo de Ndorana." }
  }
};

export const INTERVENTION_FINANCING_ES = {
  INT_T1_BASE: {
    track: "immediate_12m",
    wbComponent: "Componente 1: Mapa de referencia e infraestructura espacial",
    instrument: "Donación / Asistencia técnica (Equipo Europa, FAO, FMAM) o préstamo IPF del Banco Mundial",
    budgetBand: "1,0 MUSD – 3,5 MUSD (mapa 2020 + vigilancia forestal)",
    opexRule: "Financiar la vigilancia satelital continua y el personal con el presupuesto forestal nacional."
  },
  INT_T1_REG: {
    track: "wb_investment",
    wbComponent: "Componente 1: Mapa de referencia e infraestructura espacial",
    instrument: "Préstamo del Banco Mundial (IPF / PforR) + cofinanciación cooperativa",
    budgetBand: "5 USD – 25 USD / parcela (mapeo por zonas)",
    opexRule: "Mapear zonas completas sistemáticamente: hasta 30× más barato que la titulación individual aislada."
  },
  INT_T2_LAW: {
    track: "immediate_12m",
    wbComponent: "Logro rápido nacional / Asistencia técnica (0–12 meses)",
    instrument: "Juristas ministeriales + donación de asistencia técnica (FAO / ITC)",
    budgetBand: "0,1 MUSD – 0,25 MUSD (guías legales y carga en línea)",
    opexRule: "Sin deuda; aporta claridad inmediata a los compradores europeos."
  },
  INT_T2_FORM: {
    track: "wb_investment",
    wbComponent: "Componente 4: Gobernanza legal y demanda interna",
    instrument: "Norma nacional de compra pública legal + componente por resultados del Banco Mundial",
    budgetBand: "0,5 MUSD – 2,0 MUSD (registro digital + difusión)",
    opexRule: "Combinar el control de pequeños permisos con compra pública legal para evitar fugas a la informalidad."
  },
  INT_T3_TRAC: {
    track: "wb_investment",
    wbComponent: "Componente 2: Trazabilidad conectada y sistemas fronterizos",
    instrument: "Préstamo del Banco Mundial (inversión inicial) + tasas forestales retenidas (funcionamiento)",
    budgetBand: "4,0 MUSD – 8,0 MUSD (construcción inicial; referencia Uruguay ~6 MUSD)",
    opexRule: "Nunca endeudarse para costes fijos permanentes: reservar tasas forestales desde el Año 1."
  },
  INT_T3_HUB: {
    track: "wb_investment",
    wbComponent: "Componente 3: Competitividad de pymes madereras y centros compartidos",
    instrument: "Préstamo del Banco Mundial / financiación mixta (50 % Estado + 20 % local + 30 % capital pyme)",
    budgetBand: "3,0 MUSD – 5,0 MUSD por centro regional (referencia Corea ~3,7 MUSD)",
    opexRule: "Asegurar contratos de suministro legal y reglas fiscales transparentes antes de iniciar obras."
  },
  INT_T4_HUB: {
    track: "wb_investment",
    wbComponent: "Componente 2: Trazabilidad conectada y sistemas fronterizos",
    instrument: "Componente de facilitación del comercio del Banco Mundial + hubs globales ePhyto / eCITES",
    budgetBand: "0,2 MUSD – 1,0 MUSD (integración en hubs y ventanilla única)",
    opexRule: "Conectarse a los hubs globales antes de construir enlaces bilaterales a medida."
  },
  INT_T4_BILAT: {
    track: "immediate_12m",
    wbComponent: "Componente 2: Trazabilidad conectada y sistemas fronterizos",
    instrument: "Acuerdo aduanero bilateral + asistencia regional (modelo SACU)",
    budgetBand: "0,2 MUSD – 0,6 MUSD (piloto bilateral)",
    opexRule: "Empezar con un país vecino de tránsito y prever 12 meses o más para su pleno rendimiento."
  },
  INT_T5_MON: {
    track: "immediate_12m",
    wbComponent: "Logro rápido nacional / Asistencia técnica (0–12 meses)",
    instrument: "Mandato nacional + cofinanciación con donaciones (Open Timber Portal / observadores independientes)",
    budgetBand: "0,2 MUSD – 0,8 MUSD / año",
    opexRule: "Instalar una mesa de respuesta de 14 días antes de recibir la primera alerta de la UE."
  },
  INT_T5_CERT: {
    track: "wb_investment",
    wbComponent: "Componente 3: Competitividad de pymes madereras y centros compartidos",
    instrument: "Subvenciones de cofinanciación + impuestos forestales reducidos para concesiones certificadas (modelo Gabón)",
    budgetBand: "2,0 USD/ha preparación; 2,6–4,2 USD/ha/año mantenimiento (FSC)",
    opexRule: "Enfocar en mantener el acceso a Europa y mejorar la gestión, sin prometer primas de precio."
  },
  INT_T6_FIN: {
    track: "wb_investment",
    wbComponent: "Componente 3: Competitividad de pymes madereras y centros compartidos",
    instrument: "Garantía de crédito del Banco Mundial + subvenciones escalonadas (Ghana / FOGAPE / FAMEX)",
    budgetBand: "5,0 MUSD – 25,0 MUSD (línea de crédito / garantía según tamaño del país)",
    opexRule: "Exigir cofinanciación bancaria y capital propio de las empresas para evitar dependencia de subvenciones."
  }
};

export const UNIT_COSTS_BENCHMARKS_ES = [
  { layer: "Cartografía de tierras", scope: "Mapeo rural por zonas (Ruanda / Etiopía / Uganda)", range: "5–6 USD (Ruanda/Etiopía) a 25 USD/parcela (Uganda)", drivers: "Imagen aérea por zonas frente a 842 USD/parcela de forma aislada", financing: "Préstamo BM / Proyecto de tierras", source: "Ali, Deininger & Goldstein (2014, JDE); ICR Banco Mundial Uganda" },
  { layer: "GPS pequeños agricultores", scope: "Contornos de parcela y perfilado (Indonesia)", range: "~12 € (~13 USD) / agricultor (5,50–13,50 USD/parcela)", drivers: "Agrupación cooperativa y captura GPS móvil", financing: "Donación / Cofinanciación sectorial", source: "Universidad de Lund (2023) / CSIS–TREEO (2026)" },
  { layer: "Registro de agricultores", scope: "Identificación digital de productores (Zambia / Global)", range: "22 USD / agricultor (frente a 225–300 USD en papel)", drivers: "Registros móviles frente a formularios en papel", financing: "Banco Mundial / Asistencia técnica", source: "Banco Mundial AgriBook / CGAP (2014–2018)" },
  { layer: "Vigilancia forestal", scope: "Herramientas nacionales/regionales de seguimiento (Etiopía, RDC)", range: "1,54 MUSD (Etiopía) – 2,49 MUSD (RDC)", drivers: "Verificación en campo y enlace alerta–inspección; 100–200 kUSD por plan", financing: "Banco Mundial BioCF / FAO", source: "Documentos Banco Mundial y FAO (2015–2025)" },
  { layer: "Trazabilidad nacional", scope: "Plataforma pública de cadena de custodia (Uruguay / Ghana)", range: "~6 MUSD inversión inicial; hasta 3× más barata que sistemas separados", drivers: "Cruces automáticos y conexión de campo; ingresos propios Forestry Commission en Ghana", financing: "Préstamo BM (inversión) + Tasas (funcionamiento)", source: "Banco Mundial ICR1535 (2011); Nota Forestal Ghana (2023); IDH" },
  { layer: "Hubs fronterizos digitales", scope: "Módulos abiertos eCITES@ASYCUDA y Hub IPPC ePhyto", range: "113 kUSD + 40 kUSD/año (eCITES); 1,73 MUSD (Hub ePhyto global)", drivers: "Hubs abiertos en la nube frente a enlaces bilaterales costosos", financing: "STDF / Facilitación Comercial BM", source: "CITES/UNCTAD (2020); Evaluación STDF/PG/504 (2023)" },
  { layer: "Transformación compartida", scope: "Centro regional cofinanciado de secado y acabado (Corea)", range: "~3,76 MUSD total (~70 % aporte público en 3 años)", drivers: "50 % Estado + 20 % local + 30 %+ cooperativas; exige trozas legales aseguradas", financing: "Cofinanciación mixta público-cooperativa", source: "Korea Forest Service (2024–2025)" },
  { layer: "Certificación forestal (FSC)", scope: "Preparación de concesión y auditorías anuales", range: "2,01 USD/ha preparación; 2,64–4,16 USD/ha/año (~3,71 USD/m³)", drivers: "Tamaño de concesión, planes de gestión y auditoría grupal", financing: "Incentivos fiscales / Subvenciones escalonadas", source: "WWF / SFM / The Borneo Initiative" },
  { layer: "Sistema DDD importador UE", scope: "Implantación informática única (por importador UE)", range: "5 000 € (pyme) – 90 000 € (gran empresa)", drivers: "Complejidad de la cadena y verificación GPS", financing: "Coste privado del importador", source: "Comisión Europea SWD(2021) 326" }
];

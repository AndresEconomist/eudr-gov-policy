// Contenu français relu et conforme à la terminologie officielle EUR-Lex / CITES / FAO :
// « De la parcelle au port : le rôle des pouvoirs publics pour faciliter l’accès aux marchés de l’UE dans le cadre du RDUE »
// Glossaire respecté : RDUE, RBUE, DDR, APV, CLIP, code SH, grumes, sciages, placages, contreplaqué,
// chaîne de contrôle (CdC), ségrégation physique, risque négligeable, préoccupation étayée (art. 31), mise sur le marché.

export const APP_META_FR = {
  title: "De la parcelle au port",
  fullTitle: "De la parcelle au port : le rôle des pouvoirs publics pour faciliter l’accès aux marchés de l’UE dans le cadre du RDUE",
  subtitle: "Mesurez ce que le règlement européen contre la déforestation met en jeu pour les exportations de votre pays, ce qui doit être prouvé de la parcelle au port et comment pouvoirs publics et secteur privé peuvent agir ensemble.",
  contactOwner: "Andres F. Garcia, Économiste senior, Banque mondiale",
  disclaimer: "Les signaux issus des données publiques indiquent où des lacunes sont probables ; ils n’établissent jamais qu’un pays rencontre un problème. Cet outil ne constitue pas un avis juridique, ne certifie pas la conformité et ses propositions de programme sont purement indicatives."
};

export const CORE_MESSAGES_FR = [
  "Les entreprises se conforment au RDUE ; les pouvoirs publics rendent la conformité moins coûteuse et plus crédible.",
  "La conformité protège l’accès au marché ; elle génère rarement une prime de prix.",
  "Les interventions dépendent les unes des autres : l’ordre et la combinaison priment.",
  "Vérifier plutôt que d’accepter de simples déclarations.",
  "Financer les équipes et les coûts récurrents, pas uniquement la plateforme.",
  "Se connecter à l’existant avant de construire du neuf.",
  "La coopération régionale est utile mais lente : démarrer par des pilotes bilatéraux.",
  "Le secteur privé est un partenaire, pas seulement un bénéficiaire."
];

export const GLOSSARY_FR = [
  { term: "Opérateur", cite: "Art. 2(15), art. 4 (modifié par le règl. 2025/2650)", def: "Toute personne physique ou morale qui met pour la première fois un produit concerné sur le marché de l’UE ou l’exporte depuis l’UE. Selon le règlement (UE) 2025/2650, seul le premier opérateur dépose une déclaration de diligence raisonnée (DDR)." },
  { term: "Commerçant", cite: "Art. 2(17), art. 5", def: "Toute personne de la chaîne d’approvisionnement autre que l’opérateur qui met des produits concernés à disposition sur le marché de l’UE. Les commerçants en aval collectent et conservent les numéros de référence en amont." },
  { term: "Géolocalisation", cite: "Art. 2(28)", def: "Les coordonnées géographiques des parcelles de production : un point (latitude/longitude) pour les parcelles de moins de 4 ha (et tous les établissements d’élevage bovin), ou un polygone pour les parcelles de plus de 4 ha." },
  { term: "Polygone", cite: "Art. 2(28)", def: "Une forme fermée de coordonnées de latitude et de longitude traçant le périmètre d’une parcelle de production supérieure à 4 ha." },
  { term: "Date limite", cite: "Art. 2(13)", def: "Le 31 décembre 2020. Les terres ne doivent pas avoir fait l’objet d’une déforestation (ni, pour le bois, d’une dégradation des forêts) après cette date." },
  { term: "Déclaration de diligence raisonnée (DDR)", cite: "Art. 4, art. 33", def: "Déclaration électronique déposée par l’opérateur de l’UE dans le système d’information du RDUE, attestant un risque négligeable de déforestation et d’illégalité, et générant un numéro de référence douanier." },
  { term: "Niveau de risque", cite: "Art. 29, règl. d’exécution (UE) 2025/1093", def: "Catégorie attribuée au pays de production (risque faible, standard ou élevé). Elle détermine le taux minimal de contrôles des autorités de l’UE (1 %, 3 % ou 9 %) et l’accès à la diligence raisonnée simplifiée." },
  { term: "Ségrégation physique", cite: "Art. 9, art. 10(2)(j)", def: "Séparation physique stricte des matières premières conformes au RDUE de celles d’origine inconnue ou non conforme tout au long du transport, du stockage et de la transformation (le bilan massique est interdit)." },
  { term: "Chaîne de contrôle (CdC)", cite: "Orientations C/2026/3896", def: "Traçabilité documentaire continue reliant chaque lot exporté aux parcelles exactes où la matière première a été cultivée ou récoltée." },
  { term: "Préoccupation étayée", cite: "Art. 31", def: "Notification fondée sur des éléments probants soumise par toute personne physique ou morale aux autorités compétentes de l’UE concernant un manquement potentiel." }
];

export const INTRO_SCREENS_FR = [
  {
    id: 1,
    tag: "Écran 1 sur 5 · Champ d’application",
    title: "Sept matières premières et leurs produits dérivés",
    keyIdea: "Le RDUE couvre les bovins, le cacao, le café, le palmier à huile, le caoutchouc, le soja et le bois, ainsi que des produits dérivés définis.",
    body: "En vertu du règlement (UE) 2023/1115 (art. 1–2, annexe I), les produits mis sur le marché de l’UE, mis à disposition sur celui-ci ou exportés depuis l’UE doivent être conformes. L’annexe I a été modifiée par le règlement (UE) 2025/2650 (retrait du chapitre 49 sur les imprimés) et le règlement délégué (UE) 2026/2102 (retrait des cuirs et peaux de bovins et de certains articles en caoutchouc ; ajout du café soluble et de dérivés oléochimiques à compter du 30 décembre 2027).",
    cite: "Règlement (UE) 2023/1115, art. 1–2 et annexe I, modifié par les règlements (UE) 2025/2650 et (UE) 2026/2102.",
    check: {
      prompt: "Un ministère demande : « Puisque nos exportateurs expédient du beurre de cacao et des sciages plutôt que des fèves brutes ou des grumes, sont-ils exemptés ? »",
      options: [
        { label: "Oui : seules les matières premières agricoles brutes sont visées.", correct: false, feedback: "Conséquence : les expéditions de beurre de cacao (code SH 1804) et de sciages (code SH 4407) seraient bloquées aux douanes de l’UE. L’annexe I couvre explicitement ces produits transformés." },
        { label: "Non : l’annexe I couvre à la fois les matières premières brutes et les produits dérivés listés.", correct: true, feedback: "Exact. Pâte, beurre et poudre de cacao, chocolat, sciages, placages, pâte à papier, papier et meubles en bois figurent à l’annexe I." }
      ]
    }
  },
  {
    id: 2,
    tag: "Écran 2 sur 5 · Trois conditions",
    title: "Trois conditions cumulatives, une seule déclaration",
    keyIdea: "Chaque lot couvert doit être « zéro déforestation », produit légalement et accompagné d’une déclaration de diligence raisonnée (DDR).",
    body: "L’article 3 impose trois conditions cumulatives : (1) absence de déforestation après le 31 décembre 2020 (et, pour le bois, absence de dégradation des forêts) ; (2) respect de la législation pertinente du pays de production dans huit domaines juridiques (art. 2(40)) ; et (3) couverture par une DDR électronique (ou déclaration simplifiée pour les micro et petits opérateurs primaires des pays à faible risque).",
    cite: "Règlement (UE) 2023/1115, art. 2(13), 2(40) et 3.",
    check: {
      prompt: "Un exportateur prouve que son cacao provient d’une parcelle défrichée en 2015, mais ne dispose pas des titres d’utilisation des terres exigés par la loi nationale. L’acheteur européen peut-il le mettre sur le marché ?",
      options: [
        { label: "Oui : l’absence de déforestation après 2020 suffit.", correct: false, feedback: "Conséquence : le lot enfreint l’article 3, point b). Le respect simultané du critère « zéro déforestation » ET de la légalité nationale (art. 2(40)) est obligatoire." },
        { label: "Non : les deux conditions doivent être démontrées conjointement.", correct: true, feedback: "Exact. Les trois conditions de l’article 3 sont cumulatives." }
      ]
    }
  },
  {
    id: 3,
    tag: "Écran 3 sur 5 · Répartition des rôles",
    title: "Les entreprises se conforment ; les pouvoirs publics facilitent",
    keyIdea: "L’obligation juridique pèse sur les opérateurs de l’UE ; l’État fournit des biens publics pour préserver la compétitivité des filières nationales.",
    body: "Les gouvernements des pays producteurs n’ont aucune obligation juridique directe au titre du RDUE. Toutefois, les preuves exigées par les acheteurs (carte forestière de référence 2020, registres parcellaires, permis vérifiables, passerelles douanières) relèvent largement de biens publics. Les pouvoirs publics rendent la conformité plus abordable, plus crédible et plus inclusive, en partenariat avec le secteur privé.",
    cite: "Règlement (UE) 2023/1115, art. 3–5 et 30 ; Forum vert de la Commission européenne.",
    check: {
      prompt: "Un ministère doit-il créer une agence publique chargée de déposer les DDR européennes au nom de tous les exportateurs nationaux ?",
      options: [
        { label: "Oui : l’État doit assumer le dépôt réglementaire des opérateurs.", correct: false, feedback: "Conséquence : surcharge budgétaire et confusion juridique. Seul l’opérateur de l’UE (ou son mandataire) peut déposer une DDR dans le système d’information du RDUE." },
        { label: "Non : les entreprises déposent et se conforment ; l’État fournit cartes publiques, permis vérifiables et infrastructures partagées.", correct: true, feedback: "Exact. L’avantage comparatif de l’État réside dans les biens publics et la réduction des coûts pour les PME et les petits producteurs." }
      ]
    }
  },
  {
    id: 4,
    tag: "Écran 4 sur 5 · Évaluation des pays",
    title: "Le niveau de risque module les contrôles, pas les preuves",
    keyIdea: "Même dans les pays à faible risque, les acheteurs doivent toujours recueillir la géolocalisation et les preuves de légalité.",
    body: "Selon le règlement d’exécution (UE) 2025/1093, 25 pays africains sont classés à faible risque (contrôles annuels sur 1 % des opérateurs ; diligence raisonnée simplifiée au titre de l’art. 13) et 29 à risque standard (contrôles sur 3 % ; évaluation et atténuation complètes des risques). Le pays de production — et non le pays de transit — détermine le classement, et la géolocalisation reste obligatoire dans tous les cas.",
    cite: "Règlement (UE) 2023/1115, art. 13, 16 et 29 ; règlement d’exécution (UE) 2025/1093.",
    check: {
      prompt: "Si un pays est classé à faible risque, ses exportateurs sont-ils dispensés de fournir les coordonnées GPS des parcelles ?",
      options: [
        { label: "Oui : le faible risque dispense de la géolocalisation.", correct: false, feedback: "Conséquence : les lots seraient refusés au port. L’article 13 supprime l’évaluation et l’atténuation des risques, mais maintient la collecte d’informations de l’article 9 (géolocalisation et légalité)." },
        { label: "Non : la géolocalisation et les preuves de légalité restent exigées.", correct: true, feedback: "Exact. Le faible risque allège les vérifications de l’acheteur et les taux d’inspection (1 % contre 3 %), sans supprimer les données parcellaires." }
      ]
    }
  },
  {
    id: 5,
    tag: "Écran 5 sur 5 · Enjeux économiques",
    title: "Protéger l’accès au marché plutôt qu’espérer une prime",
    keyIdea: "La conformité défend les recettes d’exportation existantes ; le principal risque social est l’exclusion des petits producteurs.",
    body: "Les données montrent que la conformité au RDUE protège l’accès au marché européen sans garantir de prime de prix durable. Lorsque le coût de mise en conformité à la tonne est élevé ou que les polygones manquent, les acheteurs tendent à écarter les chaînes d’approvisionnement fragmentées au profit de grandes plantations déjà cartographiées. L’action publique détermine l’inclusion des petits producteurs.",
    cite: "Note de transfert § 2 et § 5.1 ; Eurostat Comext DS-045409 (2016–2025) ; dates d’application : 30 déc. 2026 et 30 juin 2027.",
    check: {
      prompt: "Comment un ministère du Commerce doit-il présenter la préparation au RDUE au Conseil des ministres et aux filières ?",
      options: [
        { label: "Comme un moyen garanti d’obtenir des prix plus élevés en Europe.", correct: false, feedback: "Conséquence : cela crée des attentes irréalistes chez les producteurs lorsque les primes ne se matérialisent pas." },
        { label: "Comme la protection de l’accès actuel au marché de l’UE et la prévention de l’exclusion des petits producteurs.", correct: true, feedback: "Exact. L’enjeu économique consiste à sécuriser les exportations exposées (21,55 Md€ pour l’Afrique en 2025) et à maintenir les petits exploitants dans les filières." }
      ]
    }
  }
];

export const ACTORS_FR = [
  { id: "all", label: "Tous les acteurs" },
  { id: "forestry_ag", label: "Forêts et Agriculture" },
  { id: "lands", label: "Domaines et Cadastre" },
  { id: "customs_trade", label: "Douanes et Commerce" },
  { id: "finance", label: "Finances et Économie" },
  { id: "coordination", label: "Cellule de coordination" },
  { id: "private", label: "Secteur privé" },
  { id: "regional", label: "Organismes régionaux" }
];

export const COMMODITIES_FR = ["All", "Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"];

export const THEMES_FR = [
  {
    id: "T1",
    num: 1,
    name: "La terre",
    color: "#2D6A4F",
    buyerQuestion: "Où le produit a-t-il été cultivé, et cette terre était-elle forestière en 2020 ?",
    regCodes: "RDUE art. 2(3–7), 2(13), 2(28), 9 (codes internes : 1, 2)",
    whatBuyerMustProve: "L’acheteur doit prouver que chaque parcelle n’a pas fait l’objet de déforestation après le 31 décembre 2020 (et, pour le bois, de dégradation) et fournir sa géolocalisation : un point en deçà de 4 ha (et pour les bovins) et un polygone au-delà de 4 ha.",
    whyGovRole: "Les cartes satellitaires mondiales divergent souvent des définitions forestières nationales et entre elles. Les petits producteurs ne peuvent financer seuls un cadastre systématique ni la réconciliation avec la carte de référence.",
    govCanDo: {
      policyLaw: "Publier une carte forestière officielle de référence 2020 validée sur le terrain et réconciliée avec les cartes mondiales ; fixer des normes géospatiales ouvertes (GeoJSON) et protéger les données.",
      publicSystems: "Exploiter un suivi forestier national reliant les alertes satellitaires aux inspections de terrain ; tenir des registres validés des concessions, permis et parcelles.",
      institutions: "Mettre en place une procédure claire de règlement des écarts cartographiques entre ministères nationaux et outils de l’UE.",
      supportFirms: "Financer des campagnes de cartographie systématique par zone pour les petits producteurs, avec des garanties pour les droits fonciers des femmes."
    },
    privateDoes: [
      "Cartographier les bassins d’approvisionnement et actualiser les polygones.",
      "Vérifier les parcelles par rapport à la carte nationale de référence et aux outils ouverts (ex. WHISP).",
      "Mobiliser les coopératives pour cartographier collectivement les parcelles de leurs membres."
    ],
    workingTogether: "Campagnes conjointes État–filières s’appuyant sur la carte nationale de référence et des accords de partage de données protégeant la confidentialité des producteurs tout en fournissant aux acheteurs des polygones vérifiables.",
    casesWorked: [
      { title: "Carte nationale d’occupation des sols 2020 de Côte d’Ivoire", detail: "Élaborée avec validation de terrain multi-institutionnelle, publiée en accès ouvert et comparée aux cartes du Centre commun de recherche (JRC) de l’UE.", source: "Note de transfert § 6.4, 2026" },
      { title: "Enregistrement foncier au Rwanda et en Éthiopie", detail: "La cartographie systématique par imagerie a coûté environ 5 à 6 USD par parcelle (une source mentionne 10 USD) et a accru l’investissement foncier, y compris des ménages dirigés par des femmes.", source: "Banque mondiale / Analyse comparative, 2024" },
      { title: "Enregistrement systématique par zone en Ouganda", detail: "Le passage du bornage au cas par cas à l’enregistrement systématique par zone a réduit le coût rural de ~842 USD à ~25 USD par parcelle.", source: "Rapport d’achèvement Banque mondiale" },
      { title: "Suivi communautaire au Pérou et plan PPCDAm au Brésil", detail: "Les patrouilles communautaires dotées d’alertes satellitaires ont réduit de moitié la perte forestière la première année ; au Brésil, les alertes reliées aux inspections et aux restrictions de crédit ont fortement freiné la déforestation dans les années 2000.", source: "Revue d’impact du suivi forestier, 2024" }
    ],
    casesStruggled: [
      { title: "Registre environnemental rural auto-déclaré du Brésil (CAR)", mechanism: "Des limites auto-déclarées et très peu validées (quelques pourcents seulement) ont généré de nombreux chevauchements et des revendications informelles de titres.", warning: "Explosion des inscriptions alors que la validation de terrain reste quasi nulle." },
      { title: "Guyana et Brésil après 2019", mechanism: "La déforestation a rebondi dès l’arrêt des paiements basés sur les résultats ou le relâchement des contrôles de terrain.", warning: "Suivi et contrôle financés exclusivement par des subventions extérieures temporaires." }
    ],
    costs: [
      { item: "Système national de suivi des forêts (fonctionnement annuel)", range: "1,0 M€ – 3,5 M€ / an", source: "Revue d’impact du suivi forestier" },
      { item: "Enregistrement systématique des parcelles rurales", range: "5 – 25 USD / parcelle", source: "Rapports Banque mondiale Rwanda / Éthiopie / Ouganda" }
    ],
    questionsMinistry: [
      "Disposons-nous d’une carte de référence forestière 2020 officielle réconciliée avec celle du JRC européen et d’une procédure pour traiter les écarts ?",
      "Nos registres de concessions et de parcelles sont-ils validés contre les chevauchements plutôt que simplement auto-déclarés ?"
    ],
    questionsIndustry: [
      "Quelle part de nos approvisionnements destinés à l’UE dispose déjà de polygones GeoJSON (> 4 ha) ou de points GPS (< 4 ha) ?",
      "Les coopératives sont-elles outillées pour cartographier sans créer de doublons ?"
    ],
    whatWeDoNotKnow: "Le coût exact par petit producteur lorsque l’on combine cartographie initiale et mise à jour pluriannuelle des polygones dans des zones agroforestières fragmentées.",
    nextBridge: "Une fois l’origine géographique établie, l’acheteur demande qui a produit la marchandise et si la production était légale."
  },
  {
    id: "T2",
    num: 2,
    name: "Le producteur",
    color: "#B96B20",
    buyerQuestion: "Qui a produit la marchandise, et était-ce légal ?",
    regCodes: "RDUE art. 2(40) — huit domaines juridiques (codes internes : 3, B, K)",
    whatBuyerMustProve: "L’acheteur doit prouver la conformité aux lois du pays de production dans huit domaines : droits d’utilisation des terres, protection de l’environnement, règles forestières, droits des tiers, droit du travail, droits humains, consentement libre, informé et préalable (CLIP/FPIC), et règles fiscales, anticorruption, commerciales et douanières.",
    whyGovRole: "Seul l’État définit, délivre et authentifie les permis, titres fonciers et quitus fiscaux. Sans listes de contrôle claires ni formalisation accessible, les petits opérateurs basculent vers le marché informel.",
    govCanDo: {
      policyLaw: "Cartographier le droit national face aux huit domaines de l’art. 2(40), fermer les failles des petits permis, clarifier la propriété des arbres dans le registre foncier et déposer les textes au répertoire législatif de l’UE/CCI (ouvert le 11 déc. 2026).",
      publicSystems: "Numériser les permis d’exploitation, quittances fiscales et attestations sociales afin qu’ils soient vérifiables en ligne.",
      institutions: "Créer une voie de formalisation simple et peu coûteuse pour les petits producteurs et exploitants artisanaux.",
      supportFirms: "Exiger des produits légaux vérifiés dans la commande publique afin de soutenir la demande intérieure."
    },
    privateDoes: [
      "Tenir des dossiers de légalité complets par expédition.",
      "Documenter le respect du droit du travail et du CLIP.",
      "Structurer des coopératives chargées de conserver et d’actualiser les pièces des membres."
    ],
    workingTogether: "Les associations professionnelles co-conçoivent des grilles de formalisation simplifiées tandis que les ministères publient les textes officiels dans le répertoire législatif du RDUE.",
    casesWorked: [
      { title: "Système indonésien de vérification de la légalité du bois (SVLK)", detail: "Vérification obligatoire sur la quasi-totalité des concessions, avec un rôle formel pour les observateurs indépendants ; a permis la délivrance de licences FLEGT.", source: "Revue des réformes mondiales de légalité" },
      { title: "Foresterie communautaire au Mexique et au Guatemala", detail: "Des communautés disposant d’une tenure collective sécurisée gèrent les forêts selon des plans approuvés avec appui technique public.", source: "Rapport d’achèvement Banque mondiale (Mexique)" },
      { title: "Subventions FAO-UE FLEGT", detail: "De petites subventions ont appuyé la rédaction de textes d’application pour le Code forestier 2019 en Côte d’Ivoire et les marchés publics au Pérou.", source: "Revue des réformes mondiales de légalité" }
    ],
    casesStruggled: [
      { title: "Failles des petits permis (Liberia et Cameroun)", mechanism: "Des permis d’usage privé ou petits titres ont servi à exploiter de vastes surfaces hors du système des concessions.", warning: "Croissance rapide des volumes transitant par de petits permis ou autorisations de récupération." },
      { title: "Enregistrement séparé des arbres au Ghana", mechanism: "Une procédure bureaucratique distincte a connu une faible adhésion ; intégrer le droit sur l’arbre au cadastre foncier est plus efficace.", warning: "Registres papier isolés que les agriculteurs évitent." },
      { title: "Marché intérieur à deux vitesses", mechanism: "Durcir les contrôles à l’export sans demande intérieure de bois légal pousse les petits opérateurs vers le marché informel local.", warning: "Chute des volumes formels alors que les prix du bois informel local se maintiennent." }
    ],
    costs: [
      { item: "Cartographie juridique nationale face à l’art. 2(40)", range: "100 000 – 250 000 USD (assistance technique)", source: "Référentiels FAO-UE FLEGT / ONU-REDD" },
      { item: "Enregistrement numérique des petits producteurs", range: "22 USD / agriculteur (contre 225–300 USD sur papier)", source: "Banque mondiale AgriBook / CGAP (2014–2018)" },
      { item: "Sensibilisation et vulgarisation juridique villageoise", range: "~300 € (~325 USD) / village", source: "Étude Université de Lund (2023)" }
    ],
    questionsMinistry: [
      "Avons-nous déposé nos lois couvrant les huit domaines de l’art. 2(40) dans le répertoire législatif CE/CCI ?",
      "Certains petits permis créent-ils une faille réglementaire ?"
    ],
    questionsIndustry: [
      "Nos fournisseurs peuvent-ils produire des justificatifs fonciers, sociaux et fiscaux vérifiables pour chaque lot ?",
      "Les groupements de producteurs disposent-ils de la personnalité juridique ?"
    ],
    whatWeDoNotKnow: "La manière dont les autorités compétentes de l’UE apprécieront les preuves de tenure coutumière en l’absence de titres formels.",
    nextBridge: "Une production légale et cartographiée reste non conforme si les lots conformes sont mélangés à des lots d’origine inconnue."
  },
  {
    id: "T3",
    num: 3,
    name: "La chaîne d’approvisionnement",
    color: "#6B3E26",
    buyerQuestion: "Où le produit est-il passé, et a-t-il été séparé physiquement ?",
    regCodes: "RDUE art. 9, 10(2)(j) (codes internes : 4, D, I)",
    whatBuyerMustProve: "L’acheteur doit relier chaque lot exporté à ses parcelles d’origine et démontrer une ségrégation physique stricte vis-à-vis de toute matière d’origine inconnue ou non conforme (le bilan massique est interdit).",
    whyGovRole: "Des PME fragmentées ne peuvent bâtir seules une infrastructure nationale interopérable ni financer des unités de séchage ou de sciage partagées. L’État fixe les normes de traçabilité et recoupe les bases de données pour empêcher la fraude aux crédits papier.",
    govCanDo: {
      policyLaw: "Édicter des normes de chaîne de contrôle (CdC) reliées aux douanes et encadrer les zones de transformation partagées ; vérifier l’origine des matières premières importées des pays voisins.",
      publicSystems: "Exploiter une dorsale publique de traçabilité recoupant inventaires forestiers, lettres de voiture, entrées en usine, douanes et imagerie satellitaire.",
      institutions: "Affecter des recettes domestiques (redevances retenues, taxes sectorielles) aux salaires, à la connectivité de terrain et à la maintenance.",
      supportFirms: "Co-financer des plateformes partagées de transformation uniquement lorsque l’approvisionnement légal et la discipline fiscale sont garantis."
    },
    privateDoes: [
      "Marquer et enregistrer les lots à chaque étape ; maintenir la ségrégation physique sur parc et en scierie.",
      "Connecter les progiciels d’entreprise au système public.",
      "Co-investir en fonds propres dans les unités partagées et garantir l’approvisionnement en grumes."
    ],
    workingTogether: "Co-financement public-privé d’unités de transformation partagées (fonds propres coopératifs + financement public) couplé au recoupement automatique entre registres d’usine et permis de transport.",
    casesWorked: [
      { title: "Traçabilité nationale du bétail en Uruguay", detail: "Lancée avec un prêt de la Banque mondiale (~6 M USD), elle suit tout le cheptel depuis ~20 ans comme bien public financé sur ressources nationales.", source: "Revue traçabilité / Banque mondiale" },
      { title: "Système de traçabilité du bois au Ghana (GWTS)", detail: "Coûts de fonctionnement financés par 50 % des redevances d’abattage retenues à la source, réduisant la dépendance aux bailleurs.", source: "Chatham House / FAO" },
      { title: "Modèle en étoile du Japon (Saiki) et complexes bois de Corée", detail: "Les petites scieries débitent les grumes tandis qu’une usine partagée sèche et finit les sciages ; la Corée co-finance (~50 % État, 20 % collectivité, 30 % coopérative ; ~5,0 Md KRW au total dont 3,5 Md KRW publics).", source: "Modèles d’unités partagées, 2026" }
    ],
    casesStruggled: [
      { title: "Fraude aux crédits numériques au Brésil", mechanism: "Sans recoupement entre bases de données, la fraude s’est déplacée vers la vente de crédits papier par des scieries n’ayant rien récolté.", warning: "Volumes déclarés en sortie d’usine supérieurs aux récoltes vérifiées." },
      { title: "SIGIF 2 au Cameroun et zone de Nkok au Gabon (TraCer)", mechanism: "Des postes de contrôle hors ligne ont limité la confiance (SIGIF 2) ; à Nkok, les exonérations fiscales ont dépassé l’impôt du secteur forestier et le système TraCer a été suspendu en 2023 pour irrégularités.", warning: "Postes de terrain manuels, exonérations opaques ou contrôles suspendus." },
      { title: "Unités subventionnées sous-approvisionnées (Japon / Corée)", mechanism: "Plusieurs installations subventionnées ont manqué leurs objectifs faute d’accès sécurisé aux grumes.", warning: "Construire des équipements avant d’avoir sécurisé les contrats d’approvisionnement légal." }
    ],
    costs: [
      { item: "Système national de traçabilité (investissement initial)", range: "~6 M USD (référence Uruguay) + coûts récurrents domestiques", source: "Banque mondiale / IDH (3× moins cher en plateforme partagée)" },
      { item: "Complexe régional partagé de transformation du bois", range: "~5,0 Md KRW (~3,7 M USD) sur 3 ans (~3,5 Md KRW publics)", source: "Modèles d’unités partagées, 2026" }
    ],
    questionsMinistry: [
      "Nos bases de récolte, transport, transformation et douane sont-elles recoupées automatiquement ?",
      "Une ligne budgétaire domestique pérenne finance-t-elle les équipes et la connectivité de terrain ?"
    ],
    questionsIndustry: [
      "Nos scieries et entrepôts séparent-ils physiquement les lots conformes RDUE des lots destinés au marché intérieur ?",
      "Sommes-nous connectés à la plateforme sectorielle plutôt qu’à des tableurs isolés ?"
    ],
    whatWeDoNotKnow: "Le taux d’utilisation et la rentabilité à long terme des nouveaux complexes bois co-financés en Corée ne sont pas encore publiés.",
    nextBridge: "Une chaîne ségréguée échoue encore si les données ne parviennent pas proprement aux acheteurs et aux douanes de l’UE."
  },
  {
    id: "T4",
    num: 4,
    name: "La frontière",
    color: "#1D5B79",
    buyerQuestion: "Les données peuvent-elles parvenir à l’acheteur et aux douanes de l’UE ?",
    regCodes: "RDUE art. 4, 9, 33 et guichet unique CSW-CERTEX (codes internes : 6, H, J)",
    whatBuyerMustProve: "L’opérateur européen dépose sa DDR avec les coordonnées géographiques dans le système d’information (TRACES) et reporte son numéro de référence sur la déclaration en douane vérifiée via CSW-CERTEX. Les produits transitant par un pays voisin exigent un historique continu.",
    whyGovRole: "Les guichets uniques douaniers, certificats phytosanitaires/CITES électroniques et accords de transit sont des infrastructures régaliennes. Se connecter aux hubs mondiaux coûte bien moins cher que de bâtir des liaisons bilatérales isolées.",
    govCanDo: {
      policyLaw: "Adopter des standards ouverts (GeoJSON, ePhyto, eCITES) afin qu’un même dossier réponde au RDUE, à la CITES, au FLEGT et aux régimes britannique ou américain.",
      publicSystems: "Connecter les registres forestiers et agricoles aux guichets uniques douaniers et aux hubs mondiaux.",
      institutions: "Négocier des protocoles bilatéraux d’échange de données et de vérification d’origine avec les pays voisins de transit avant d’attendre un traité régional complet.",
      supportFirms: "Renforcer les autorités scientifiques CITES (avis de commerce non préjudiciable — ACNP) et les guichets de pré-dédouanement."
    },
    privateDoes: [
      "Transmettre des dossiers complets (géolocalisation et légalité) avant l’embarquement.",
      "Tester la transmission des données DDR avec les acheteurs européens avant la haute saison.",
      "Veiller au scellage et à la continuité documentaire des chargements en transit transfrontalier."
    ],
    workingTogether: "Pilotes conjoints douanes–exportateurs testant l’échange de bout en bout entre progiciels privés, guichet unique national et format TRACES de l’acheteur.",
    casesWorked: [
      { title: "Hub mondial ePhyto", detail: "Plateforme mondiale de certificats phytosanitaires électroniques utilisée par de nombreux pays : nettement moins coûteuse que des liaisons bilatérales sur mesure.", source: "Légalité forestière et systèmes douaniers, 2026" },
      { title: "Connectivité douanière de la SACU", detail: "Déployée une paire de pays à la fois avant intégration régionale, permettant la reconnaissance mutuelle d’opérateurs agréés.", source: "Légalité forestière et systèmes douaniers, 2026" },
      { title: "Système éthiopien de traçabilité du café", detail: "Permet aux acheteurs internationaux de consulter les lots et de télécharger directement les polygones des parcelles.", source: "Cas de conformité des pays exportateurs" }
    ],
    casesStruggled: [
      { title: "Retards de licences FLEGT au Viet Nam", mechanism: "La vérification de l’origine légale des bois bruts importés puis transformés pour l’exportation a ralenti la délivrance des licences pendant des années.", warning: "Part élevée de matières premières réexportées ou en transit sans accord d’origine." },
      { title: "Liaison informatique sans dossiers complets (SACU)", mechanism: "L’échange électronique douanier n’a pas accéléré le passage lorsque les déclarations des opérateurs restaient incomplètes.", warning: "Croire que l’informatique corrige des pièces justificatives manquantes en amont." }
    ],
    costs: [
      { item: "Connexion aux hubs mondiaux (ePhyto / eCITES)", range: "100 000 – 500 000 USD d’intégration", source: "Légalité forestière et systèmes douaniers (2026)" },
      { item: "Mise en place IT DDR côté entreprise", range: "5 000 € (PME) – 90 000 € (grand groupe)", source: "Commission européenne SWD(2021) 326" }
    ],
    questionsMinistry: [
      "Notre guichet unique douanier échange-t-il automatiquement ses références avec les administrations forestières et agricoles ?",
      "Avons-nous un protocole bilatéral de vérification d’origine avec nos voisins dont les produits transitent par nos ports ?"
    ],
    questionsIndustry: [
      "Avons-nous testé un fichier d’essai avec nos acheteurs européens au format du système d’information du RDUE ?",
      "Les permis CITES et certificats phytosanitaires portent-ils le même identifiant de lot ?"
    ],
    whatWeDoNotKnow: "Les gains exacts de temps de dédouanement issus de la connectivité bilatérale de la SACU n’ont pas encore été mesurés formellement.",
    nextBridge: "Une fois les données transmises à la frontière, reste la question décisive : les acheteurs et l’UE auront-ils confiance dans le dispositif ?"
  },
  {
    id: "T5",
    num: 5,
    name: "Confiance et marchés",
    color: "#5E4B7A",
    buyerQuestion: "Les acheteurs et l’UE y croiront-ils, et cela en vaut-il la peine ?",
    regCodes: "RDUE art. 10, 29, 30, 31 (codes internes : 5, 7, 8, A, F)",
    whatBuyerMustProve: "Les acheteurs évaluent et atténuent le risque (hors faible risque) et doivent répondre à toute préoccupation étayée (art. 31). Une seule plainte crédible peut bloquer toute une filière d’approvisionnement.",
    whyGovRole: "La crédibilité est un bien public collectif : un seul scandale pénalise tous les exportateurs d’un pays. Seul l’État peut publier les concessions et sanctions, donner un rôle formel aux observateurs indépendants, dialoguer avec l’UE sur le classement (art. 29) et instruire rapidement les plaintes.",
    subPages: {
      credibility: {
        title: "5A. Crédibilité, observation indépendante et réponse aux plaintes",
        summary: "Publier ouvertement les registres de concessions et de permis, doter les observateurs indépendants d’un mandat formel et mettre en place un protocole d’enquête de 14 jours pour toute préoccupation étayée (art. 31) avant la première alerte."
      },
      marketStrategy: {
        title: "5B. Relation de marché et compétitivité de la filière",
        summary: "Engager le dialogue avec la Commission européenne (art. 30) sur la base de données forestières vérifiées pour le classement de risque (art. 29) ; faire évoluer les exportations de bois des grumes vers des sciages, placages et menuiseries conformes à plus forte valeur ajoutée."
      }
    },
    govCanDo: {
      policyLaw: "Rendre publiques les attributions de concessions, permis et sanctions ; instituer un protocole officiel de réponse aux préoccupations étayées (art. 31).",
      publicSystems: "Publier des portails en données ouvertes (ex. Open Timber Portal) et soumettre des données nationales vérifiées pour la révision du classement de risque.",
      institutions: "Doter les observateurs indépendants d’un statut formel et suivre le taux de réponse du ministère ; piloter le dialogue structuré avec l’UE (art. 30).",
      supportFirms: "Co-financer la certification de groupe (sans créer de nouveau label national) et appuyer la montée en gamme et l’intelligence de marché."
    },
    privateDoes: [
      "Adopter des certifications tierces reconnues (y compris en groupe) en appui à l’évaluation des risques.",
      "Publier les cartes d’approvisionnement et répondre rapidement aux demandes des acheteurs.",
      "Co-financer la promotion sectorielle et la transformation à plus forte valeur ajoutée."
    ],
    workingTogether: "Pactes tripartites de transparence (État + industrie + société civile) associés à une cellule d’enquête rapide sur les alertes de l’art. 31.",
    casesWorked: [
      { title: "Incitations FSC au Gabon et plans d’aménagement dans le bassin du Congo", detail: "Les plans d’aménagement approuvés réduisent fortement la déforestation ; le Gabon a atteint ~2,4 millions d’ha certifiés FSC (déc. 2024) grâce à des incitations fiscales, avec des acquis sociaux notables.", source: "Revue certification / Note § 9, 2024" },
      { title: "Observation indépendante au Cameroun", detail: "La formalisation de l’observation indépendante a nettement accru le taux de réponse du ministère aux rapports d’infractions.", source: "Revue des réformes mondiales de légalité" },
      { title: "Réforme « carton jaune » pêche en Thaïlande", detail: "Meilleur analogue d’une réponse à un avertissement commercial européen : réformes juridiques, suivi des navires et sanctions ont permis la levée du carton jaune et le maintien de l’accès au marché.", source: "Cas de conformité des pays exportateurs" }
    ],
    casesStruggled: [
      { title: "La certification comme garantie isolée ou source de prime", mechanism: "Les études montrent peu d’effet additionnel sur la déforestation lorsque des plans d’aménagement existent déjà, et aucune prime de prix fiable.", warning: "Présenter un certificat comme un substitut à la géolocalisation ou au contrôle public." },
      { title: "Fin de l’APV FLEGT du Cameroun (2025)", mechanism: "Avec le basculement des exportations de bois vers l’Asie, le levier européen s’est érodé et l’APV a pris fin en 2025.", warning: "Essoufflement des réformes lorsque la part du marché européen recule sans alignement des acheteurs." },
      { title: "Réfutation des préoccupations étayées (art. 31)", mechanism: "Aucun exemple documenté n’existe encore d’un gouvernement ayant réfuté avec succès une plainte formelle auprès de l’UE.", warning: "Attendre la première plainte pour créer une procédure d’enquête." }
    ],
    costs: [
      { item: "Pré-certification FSC (aménagement forestier)", range: "~2,01 USD / ha (évaluation initiale)", source: "WWF / Référentiel GDF (2015–2019)" },
      { item: "Maintenance annuelle FSC", range: "2,64 – 4,16 USD / ha / an (~3,71 USD / m³ récolté)", source: "WWF / The Borneo Initiative" },
      { item: "Certification de groupe des petits producteurs", range: "240 – 290 USD / producteur (référence MSPO)", source: "Journal of Oil Palm Research (2021)" }
    ],
    questionsMinistry: [
      "Qui est mandaté pour enquêter et répondre publiquement en quelques jours à une préoccupation étayée (art. 31) ?",
      "Rassemblons-nous des données forestières vérifiées pour dialoguer avec la Commission sur notre niveau de risque (art. 29) ?"
    ],
    questionsIndustry: [
      "En combien de temps pouvons-nous isoler une parcelle signalée si un acheteur reçoit une alerte ?",
      "Utilisons-nous la certification de groupe pour diviser les coûts d’audit ?"
    ],
    whatWeDoNotKnow: "La façon dont les autorités compétentes des États membres de l’UE apprécieront les éléments de réponse des gouvernements lors des plaintes art. 31.",
    nextBridge: "Les cinq piliers techniques s’effondrent sans coordination interministérielle, financement pérenne des coûts récurrents et coopération régionale pragmatique."
  },
  {
    id: "T6",
    num: 6,
    name: "Passer à l’action",
    color: "#2F6F73",
    buyerQuestion: "Qui paie, qui coordonne, qui s’associe ?",
    regCodes: "RDUE art. 30 et Initiative Équipe Europe (codes internes : C, E, G)",
    whatBuyerMustProve: "Les acheteurs ont besoin de systèmes qui fonctionnent encore l’an prochain, pas de pilotes éphémères. Cela exige coordination interministérielle, financement domestique récurrent, accès au crédit pour les PME et pilotes régionaux ciblés.",
    whyGovRole: "Forêts, Agriculture, Domaines, Douanes et Finances doivent agir ensemble ; les PME manquent d’accès au crédit ; et l’intégration régionale s’enlise sans projets pilotes bilatéraux.",
    govCanDo: {
      policyLaw: "Mandater un groupe de travail interministériel RDUE (rattaché à la Primature, à l’Économie ou au Commerce) avec responsabilités claires.",
      publicSystems: "Affecter des recettes domestiques (redevances forestières retenues, prélèvement à la tonne) aux coûts récurrents de fonctionnement.",
      institutions: "Démarrer la coopération régionale par des pilotes entre deux pays voisins et des infrastructures partagées.",
      supportFirms: "Déployer des subventions de contrepartie échelonnées et des garanties de crédit via les banques commerciales."
    },
    privateDoes: [
      "Co-investir en fonds propres et emprunts bancaires aux côtés des subventions publiques.",
      "Co-gérer les prélèvements sectoriels dédiés aux services partagés.",
      "Animer des guichets d’appui aux PME exportatrices."
    ],
    workingTogether: "Financements mixtes (subventions de contrepartie + garanties partielles de crédit) et comités paritaires de gestion des redevances sectorielles.",
    casesWorked: [
      { title: "Projet de diversification des cultures pérennes au Ghana", detail: "Subventions de contrepartie par taille d’entreprise exigeant apport propre et prêt bancaire adossé à une garantie de crédit.", source: "Appui public à la conformité export" },
      { title: "FOGAPE (Chili) et FAMEX (Tunisie)", detail: "Instruments durables de garantie de crédit (FOGAPE) et de subventions à l’exportation (FAMEX) débloquant le financement bancaire des PME.", source: "Appui public à la conformité export" },
      { title: "Prélèvement sectoriel en Malaisie", detail: "Un prélèvement modeste à la tonne finance durablement recherche, vulgarisation et services de conformité.", source: "Appui public à la conformité export" }
    ],
    casesStruggled: [
      { title: "Suivi régional amazonien (OTCA / ACTO)", detail: "Des salles de suivi régionales ont été créées, mais peu de chercheurs ont été recrutés et les systèmes ont divergé dès la fin du financement extérieur.", warning: "Financer l’investissement initial sur don sans budget national de fonctionnement." },
      { title: "Normes régionales ASEAN et CEDEAO", detail: "Adoptées sur le papier, mais bloquées faute de reconnaissance mutuelle ou de capacités nationales.", warning: "Attendre un traité à 15 pays avant de régler un passage frontalier entre 2 voisins." }
    ],
    costs: [
      { item: "Sous-composante suivi forestier / MRV (Banque mondiale)", range: "1,54 M USD (Éthiopie Oromia) – 2,49 M USD (RDC Maï-Ndombe)", source: "Documents de projet Banque mondiale (2015–2025)" },
      { item: "Subventions de contrepartie PME et garanties de crédit", range: "Échelonnées par taille (50–70 % subvention + prêt bancaire)", source: "Ghana / Chili FOGAPE / Tunisie FAMEX" },
      { item: "Financement domestique récurrent (modèle autonome)", range: "50 % redevances retenues (Ghana) ou taxe à la tonne (Malaisie)", source: "Chatham House / FAO" }
    ],
    questionsMinistry: [
      "Notre cellule de coordination associe-t-elle Finances et Douanes aux ministères des Forêts et de l’Agriculture ?",
      "Si les financements extérieurs s’arrêtaient demain, quelles briques de notre dispositif continueraient de fonctionner ?"
    ],
    questionsIndustry: [
      "Quelle part des coûts de guichet ou de traçabilité une redevance professionnelle peut-elle couvrir ?",
      "Les banques commerciales locales connaissent-elles les besoins de financement liés au RDUE ?"
    ],
    whatWeDoNotKnow: "Les taux optimaux de prélèvement à la tonne préservant les marges des petits producteurs lors de fortes variations des cours mondiaux.",
    nextBridge: "Transformez maintenant ces six thèmes en programme indicatif national ou testez votre stratégie en République de Ndorana."
  }
];

export const EIGHT_LESSONS_FR = [
  { id: 1, title: "La conformité protège l’accès ; elle paie rarement une prime", worked: "La Thaïlande a levé son carton jaune pêche de l’UE grâce à des réformes de contrôle et retrouvé son accès au marché.", struggled: "Le SVLK indonésien n’a pas généré de prime de prix fiable ; les cartons de l’UE entraînent de lourdes pertes.", themes: ["T5"] },
  { id: 2, title: "Les alertes fonctionnent si elles entraînent des sanctions, et s’éteignent si le soutien cesse", worked: "Alertes du Brésil dans les années 2000 reliées aux inspections et au crédit ; patrouilles communautaires au Pérou.", struggled: "Rebond de la déforestation au Brésil après 2019 et au Guyana après l’arrêt des paiements.", themes: ["T1", "T5", "T6"] },
  { id: 3, title: "Vérifier, ne pas se contenter de déclarations", worked: "Les audits indépendants d’OSINFOR au Pérou ont révélé les infractions et renforcé la confiance des acheteurs.", struggled: "Le registre rural auto-déclaré du Brésil (CAR) s’est rempli de chevauchements faute de validation.", themes: ["T1", "T2", "T3"] },
  { id: 4, title: "Financer les équipes et les coûts récurrents, pas seulement l’outil", worked: "Traçabilité bovine en Uruguay (20 ans) et du bois au Ghana financée par redevances retenues.", struggled: "Les salles régionales amazoniennes (ACTO) ont perdu leurs effectifs à la fin des subventions.", themes: ["T3", "T4", "T6"] },
  { id: 5, title: "Connecter plutôt que reconstruire ; démarrer à deux pays", worked: "Connexion au hub mondial ePhyto ; connectivité douanière SACU déployée par paires de pays.", struggled: "Norme régionale ASEAN adoptée en 2020 sans reconnaissance mutuelle plusieurs années après.", themes: ["T4", "T6"] },
  { id: 6, title: "Les petits producteurs ont besoin d’une structure collective, sans garantie automatique", worked: "Foresterie communautaire au Mexique et au Guatemala ; certification de groupe réduisant les coûts.", struggled: "De nombreux petits producteurs non organisés restent écartés des chaînes d’exportation.", themes: ["T2", "T6"] },
  { id: 7, title: "L’aménagement compte plus que l’étiquette", worked: "Les plans d’aménagement approuvés dans le bassin du Congo ont nettement réduit la déforestation.", struggled: "La certification a montré peu d’effet additionnel sur la déforestation là où des plans existaient déjà.", themes: ["T5"] },
  { id: 8, title: "Les unités partagées exigent approvisionnement sécurisé et discipline fiscale", worked: "Modèle en étoile de Saiki au Japon ; complexes co-financés en Corée.", struggled: "Unités japonaises sous-approvisionnées ; zone de Nkok au Gabon pénalisée par son coût fiscal et la suspension de TraCer.", themes: ["T3", "T6"] }
];

export const MARKET_FAILURES_FR = [
  { id: "MF1", name: "Absence de biens publics", desc: "Aucune entreprise n’est rémunérée pour produire une carte forestière 2020 officielle ou un guide juridique national.", themes: ["T1", "T2", "T5"] },
  { id: "MF2", name: "Défauts de coordination", desc: "Administrations, systèmes et pays voisins s’attendent mutuellement avant d’investir.", themes: ["T3", "T4", "T6"] },
  { id: "MF3", name: "Asymétries d’information", desc: "Les acheteurs ne peuvent vérifier les déclarations et écartent les fournisseurs par prudence.", themes: ["T3", "T5"] },
  { id: "MF4", name: "Contraintes de financement", desc: "Les PME et coopératives n’accèdent pas au crédit pour la cartographie ou la ségrégation physique.", themes: ["T6"] },
  { id: "MF5", name: "Déséconomies d’échelle", desc: "Le coût unitaire de conformité est prohibitif pour les petits producteurs et micro-scieries.", themes: ["T2", "T3"] },
  { id: "MF6", name: "Externalités de réputation", desc: "Un acteur défaillant ou une plainte non traitée pénalise tous les exportateurs du pays.", themes: ["T5"] },
  { id: "MF7", name: "Défaillances publiques", desc: "Textes fragmentés, failles des petits permis, contrôles faibles et agences sous-financées.", themes: ["T2", "T6"] }
];

export const INTERVENTIONS_FR = [
  {
    id: "INT_T1_BASE", name: "Publier une carte forestière de référence 2020 validée sur le terrain", theme: "T1", topic: "Référentiel forestier et cartographie",
    marketFailure: "MF1", responseType: "Combler une lacune publique", stage: "Construire", actors: ["forestry_ag", "lands", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Réconcilier la définition forestière nationale avec les cartes satellitaires mondiales et publier la référence 2020 en accès ouvert.",
    privateRole: "Vérifier les polygones d’approvisionnement sur la carte nationale et signaler les anomalies.",
    jointArrangement: "Groupe technique entre ministère des Forêts, JRC/cartographes et interprofessions.",
    dependsOn: [], costRange: "1,0 M€ – 3,5 M€ / an (système et validation)", relatedCases: "Carte nationale 2020 de Côte d’Ivoire",
    warningSigns: "Publier une carte sans validation de terrain ni procédure de règlement des différends."
  },
  {
    id: "INT_T1_REG", name: "Campagne systématique de cartographie des petits producteurs", theme: "T1", topic: "Géolocalisation parcellaire et foncier",
    marketFailure: "MF5", responseType: "Moderniser et connecter un système public", stage: "Construire", actors: ["lands", "forestry_ag", "private"], commodities: ["Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Déployer une cartographie systématique par zone (polygones GeoJSON > 4 ha, points < 4 ha) avec garanties pour les droits des femmes.",
    privateRole: "Les coopératives mobilisent leurs membres et valident les limites ; les exportateurs co-financent les enquêteurs.",
    jointArrangement: "Le registre public détient les identifiants officiels ; les acheteurs accèdent aux seuls polygones de conformité.",
    dependsOn: ["INT_T1_BASE"], costRange: "5 – 25 USD / parcelle (références Rwanda / Ouganda)", relatedCases: "Enregistrement systématique Rwanda, Éthiopie, Ouganda",
    warningSigns: "Accepter des auto-déclarations non vérifiées (leçon du CAR brésilien)."
  },
  {
    id: "INT_T2_LAW", name: "Cartographier le droit national (art. 2(40)) et publier au répertoire CCI", theme: "T2", topic: "Clarté juridique et répertoire",
    marketFailure: "MF1", responseType: "Adopter un outil existant", stage: "Construire", actors: ["forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Publier des listes de contrôle claires couvrant les huit domaines et déposer les textes officiels au répertoire RDUE de la CE/CCI.",
    privateRole: "Utiliser ces listes pour l’agrément des fournisseurs et archiver les dossiers par expédition.",
    jointArrangement: "Atelier juridique ministère–associations validant les listes avec les acheteurs de l’UE.",
    dependsOn: [], costRange: "100 000 – 250 000 USD (assistance technique)", relatedCases: "Subventions FAO-UE FLEGT",
    warningSigns: "Laisser ouvertes les failles des petits permis tout en durcissant les concessions."
  },
  {
    id: "INT_T2_FORM", name: "Formalisation simplifiée et commande publique de bois légal", theme: "T2", topic: "Formalisation et concurrence loyale",
    marketFailure: "MF7", responseType: "Moderniser et connecter un système public", stage: "Moderniser", actors: ["forestry_ag", "finance", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Créer une voie d’enregistrement simple et abordable pour les petits opérateurs et exiger du bois légal dans les marchés publics.",
    privateRole: "Les associations regroupent les dossiers de leurs membres et s’engagent sur un approvisionnement légal.",
    jointArrangement: "La demande publique compense le coût de formalisation des PME.",
    dependsOn: ["INT_T2_LAW"], costRange: "0,5 – 2,0 M USD (registre numérique et appui)", relatedCases: "Marchés publics au Pérou ; foresterie communautaire au Mexique",
    warningSigns: "Durcir l’exportation sans demande intérieure légale crée un marché informel parallèle."
  },
  {
    id: "INT_T3_TRAC", name: "Dorsale publique de traçabilité avec recoupement automatique", theme: "T3", topic: "Traçabilité et ségrégation physique",
    marketFailure: "MF3", responseType: "Moderniser et connecter un système public", stage: "Moderniser", actors: ["forestry_ag", "customs_trade", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Cattle"],
    govRole: "Exploiter une dorsale publique de chaîne de contrôle recoupant récolte, transport, usine et douane.",
    privateRole: "Enregistrer les lots séparés numériquement et connecter les logiciels d’entreprise par API.",
    jointArrangement: "Des redevances sectorielles retenues financent en permanence les équipes et la connectivité.",
    dependsOn: ["INT_T1_REG"], costRange: "4 – 8 M USD (investissement initial ; ~6 M USD Uruguay)", relatedCases: "Traçabilité Uruguay ; GWTS Ghana",
    warningSigns: "Postes de terrain hors ligne (SIGIF 2) ou faux crédits en scierie (Brésil)."
  },
  {
    id: "INT_T3_HUB", name: "Unité partagée de transformation co-financée", theme: "T3", topic: "Infrastructures partagées de conformité",
    marketFailure: "MF5", responseType: "Subventionner une solution de marché", stage: "Connecter et pérenniser", actors: ["finance", "forestry_ag", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Co-financer des unités partagées de séchage/finition uniquement sous réserve de contrats d’approvisionnement légal et de discipline fiscale.",
    privateRole: "Les PME/coopératives apportent ~30 % de fonds propres, gèrent l’unité et garantissent les grumes.",
    jointArrangement: "Conseil de gestion paritaire doté de redevances d’usage affectées.",
    dependsOn: ["INT_T3_TRAC"], costRange: "3 – 5 M USD / complexe (référence Corée 5,0 Md KRW)", relatedCases: "Saiki au Japon ; complexes bois de Corée",
    warningSigns: "Construire des usines subventionnées sans approvisionnement sécurisé ni règles fiscales transparentes (leçon de Nkok)."
  },
  {
    id: "INT_T4_HUB", name: "Connecter le guichet unique aux hubs ePhyto / eCITES et aux DDR", theme: "T4", topic: "Échange de données douanières",
    marketFailure: "MF2", responseType: "Adopter un outil existant", stage: "Connecter et pérenniser", actors: ["customs_trade", "forestry_ag"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Rejoindre les hubs mondiaux ePhyto/eCITES et relier les permis forestiers/agricoles au guichet unique douanier.",
    privateRole: "Soumettre avant embarquement les dossiers complets compatibles avec les numéros de référence DDR.",
    jointArrangement: "Pilote douanes–exportateurs testant la compatibilité CSW-CERTEX.",
    dependsOn: ["INT_T3_TRAC"], costRange: "0,2 – 1,0 M USD (intégration hub et API)", relatedCases: "Hub mondial ePhyto ; portail café Éthiopie",
    warningSigns: "Croire que l’interface informatique compense des dossiers incomplets en amont."
  },
  {
    id: "INT_T4_BILAT", name: "Corridor bilatéral de transit et de vérification d’origine", theme: "T4", topic: "Chaîne de contrôle transfrontalière",
    marketFailure: "MF2", responseType: "Connecter et pérenniser", stage: "Connecter et pérenniser", actors: ["customs_trade", "regional"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Signer un protocole bilatéral d’échange de données et de vérification d’origine avec le pays voisin de transit immédiat.",
    privateRole: "Les transporteurs et opérateurs portuaires utilisent des manifestes scellés continus.",
    jointArrangement: "Pilote bilatéral de reconnaissance mutuelle douanière.",
    dependsOn: ["INT_T4_HUB"], costRange: "0,2 – 0,6 M USD (pilote bilatéral)", relatedCases: "Connectivité douanière par paires SACU",
    warningSigns: "Attendre un traité régional complet avant de régler un goulot d’étranglement entre deux pays."
  },
  {
    id: "INT_T5_MON", name: "Portail ouvert des concessions, observation indépendante et protocole art. 31", theme: "T5", topic: "Crédibilité et réponse aux plaintes",
    marketFailure: "MF6", responseType: "Combler une lacune publique", stage: "Construire", actors: ["forestry_ag", "coordination", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Oil Palm"],
    govRole: "Publier concessions et permis, mandater des observateurs indépendants et instaurer un protocole d’enquête de 14 jours (art. 31).",
    privateRole: "Publier les cartes d’approvisionnement et coopérer avec les audits indépendants.",
    jointArrangement: "Pacte tripartite de transparence (ministère + industrie + société civile).",
    dependsOn: [], costRange: "0,2 – 0,8 M USD / an", relatedCases: "Observation indépendante au Cameroun ; Thaïlande",
    warningSigns: "Attendre la première plainte européenne pour mettre en place une procédure d’enquête."
  },
  {
    id: "INT_T5_CERT", name: "Certification de groupe et dialogue de classement avec l’UE (art. 29/30)", theme: "T5", topic: "Certification et stratégie de marché",
    marketFailure: "MF3", responseType: "Subventionner une solution de marché", stage: "Moderniser", actors: ["private", "forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Co-financer la certification de groupe des PME/coopératives et dialoguer avec l’UE (art. 30) sur la base de données vérifiées.",
    privateRole: "Constituer des groupements certifiés et tenir à jour les plans d’aménagement.",
    jointArrangement: "Guichet de subventions de contrepartie adossé à des engagements d’achat.",
    dependsOn: ["INT_T1_BASE"], costRange: "2,0 USD/ha initial ; 2,6–4,2 USD/ha/an (FSC)", relatedCases: "2,4 M ha FSC au Gabon ; bassin du Congo",
    warningSigns: "Présenter la certification comme un substitut à la géolocalisation ou promettre une prime de prix."
  },
  {
    id: "INT_T6_FIN", name: "Subventions de contrepartie et garanties de crédit (avec redevance récurrente)", theme: "T6", topic: "Financement et coûts récurrents",
    marketFailure: "MF4", responseType: "Subventionner une solution de marché", stage: "Connecter et pérenniser", actors: ["finance", "private", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Lancer des subventions échelonnées et garanties partielles via les banques commerciales ; affecter une redevance sectorielle à la maintenance.",
    privateRole: "Les entreprises apportent fonds propres et prêts bancaires ; les associations co-gèrent les guichets d’appui.",
    jointArrangement: "Fonds sectoriel public-privé doté d’une gouvernance fiduciaire indépendante.",
    dependsOn: [], costRange: "5 – 25 M USD (ligne de crédit / garantie selon taille du pays)", relatedCases: "Ghana Tree Crop ; Chili FOGAPE ; Tunisie FAMEX",
    warningSigns: "Financer des plateformes informatiques ponctuelles sans budget de fonctionnement (leçon ACTO)."
  }
];

export const INTERVENTION_FINANCING_FR = {
  INT_T1_BASE: { track: "immediate_12m", wbComponent: "Composante 1 : Référentiel forestier et infrastructure spatiale", instrument: "Don / AT (Équipe Europe, FAO, FEM) ou Composante 1 IPF Banque mondiale", budgetBand: "1,0 – 3,5 M USD (référentiel et suivi)", opexRule: "Financer le suivi satellitaire récurrent sur budget national forestier." },
  INT_T1_REG: { track: "wb_investment", wbComponent: "Composante 1 : Référentiel forestier et infrastructure spatiale", instrument: "Prêt Banque mondiale (IPF / PforR) + cofinancement coopératif", budgetBand: "5 – 25 USD / parcelle (cartographie systématique)", opexRule: "Privilégier les campagnes systématiques par zone (30× moins chères que le cas par cas)." },
  INT_T2_LAW: { track: "immediate_12m", wbComponent: "Action rapide immédiate (0–12 mois · Ressources nationales / AT)", instrument: "Juristes nationaux + Don d’assistance technique (FAO / CCI)", budgetBand: "0,10 – 0,25 M USD (cartographie juridique et dépôt)", opexRule: "Zéro endettement nécessaire ; fort impact immédiat auprès des acheteurs." },
  INT_T2_FORM: { track: "wb_investment", wbComponent: "Composante 4 : Gouvernance légale et demande intérieure", instrument: "Décret d’achat public légal + indicateur lié aux décaissements (PforR)", budgetBand: "0,5 – 2,0 M USD (registre numérique et vulgarisation)", opexRule: "Coupler fermeture des failles des petits permis et commande publique légale." },
  INT_T3_TRAC: { track: "wb_investment", wbComponent: "Composante 2 : Traçabilité interopérable et systèmes frontaliers", instrument: "Prêt Banque mondiale (IPF) pour l’investissement + redevances retenues pour le fonctionnement", budgetBand: "4,0 – 8,0 M USD (référence Uruguay ~6 M USD)", opexRule: "NE JAMAIS emprunter pour les coûts récurrents permanents : affecter des redevances dès l’an 1." },
  INT_T3_HUB: { track: "wb_investment", wbComponent: "Composante 3 : Compétitivité des PME forestières et unités partagées", instrument: "Prêt Banque mondiale / finance mixte (50 % État + 20 % local + 30 % PME)", budgetBand: "3,0 – 5,0 M USD par pôle régional (réf. Corée)", opexRule: "Exiger des contrats d’approvisionnement légal et une fiscalité transparente avant travaux." },
  INT_T4_HUB: { track: "wb_investment", wbComponent: "Composante 2 : Traçabilité interopérable et systèmes frontaliers", instrument: "Composante facilitation des échanges Banque mondiale + hubs ePhyto / eCITES", budgetBand: "0,2 – 1,0 M USD (intégration hub et guichet unique)", opexRule: "Se raccorder aux hubs mondiaux avant de bâtir des liaisons bilatérales sur mesure." },
  INT_T4_BILAT: { track: "immediate_12m", wbComponent: "Composante 2 : Traçabilité interopérable et systèmes frontaliers", instrument: "Protocole douanier bilatéral + AT régionale (modèle SACU)", budgetBand: "0,2 – 0,6 M USD (pilote bilatéral)", opexRule: "Démarrer avec un voisin de transit ; prévoir 12 mois avant plein effet opérationnel." },
  INT_T5_MON: { track: "immediate_12m", wbComponent: "Action rapide immédiate (0–12 mois · Ressources nationales / AT)", instrument: "Mandat national + cofinancement don (Open Timber Portal / observateurs)", budgetBand: "0,2 – 0,8 M USD / an", opexRule: "Mettre en place le guichet d’enquête 14 jours (art. 31) avant la première plainte." },
  INT_T5_CERT: { track: "wb_investment", wbComponent: "Composante 3 : Compétitivité des PME forestières et unités partagées", instrument: "Subventions de contrepartie (IPF) + incitations fiscales différentielles (Gabon)", budgetBand: "2,0 USD/ha initial ; 2,6–4,2 USD/ha/an (FSC)", opexRule: "Fonder le discours sur l’accès au marché et la gestion, sans promettre de prime de prix." },
  INT_T6_FIN: { track: "wb_investment", wbComponent: "Composante 3 : Compétitivité des PME forestières et unités partagées", instrument: "Garantie de crédit Banque mondiale + subventions échelonnées (Ghana / FOGAPE / FAMEX)", budgetBand: "5,0 – 25,0 M USD (ligne de garantie adaptée au pays)", opexRule: "Exiger un cofinancement bancaire commercial et des fonds propres des entreprises." }
};

export const UNIT_COSTS_BENCHMARKS_FR = [
  { layer: "Cartographie foncière et cadastrale", scope: "Enregistrement systématique rural (Rwanda / Ouganda)", range: "5–10 USD (Rwanda) à 25 USD/parcelle (Ouganda CEDP)", drivers: "Imagerie systématique par zone contre 842 USD/parcelle au cas par cas", financing: "IPF Banque mondiale / Projet foncier", source: "Banque mondiale & ICR Ouganda CEDP (2024–2025)" },
  { layer: "Géolocalisation des petits producteurs", scope: "Polygones parcellaires et profilage (Indonésie)", range: "~12 € (~13 USD) / producteur (5,50–13,50 USD/parcelle)", drivers: "Regroupement coopératif et collecte GPS mobile", financing: "Don / cofinancement filière", source: "Université de Lund (2023) / CSIS–TREEO (2026)" },
  { layer: "Enregistrement numérique des exploitants", scope: "Identification mobile et bons électroniques (Zambie / Global)", range: "22 USD / exploitant (contre 225–300 USD sur papier)", drivers: "Registres mobiles contre systèmes papier isolés", financing: "Banque mondiale / AT bailleurs", source: "Banque mondiale AgriBook / CGAP" },
  { layer: "Suivi forestier national (NFMS / MRV)", scope: "Outils satellitaires et MRV (Éthiopie, RDC)", range: "1,54 M USD (Éthiopie Oromia) – 2,49 M USD (RDC Maï-Ndombe)", drivers: "Validation terrain, liaison alertes-inspections ; 100–200 k USD pour plans", financing: "Banque mondiale BioCF / PAD / FAO", source: "Documents de projet Banque mondiale & FAO (2015–2025)" },
  { layer: "Traçabilité nationale", scope: "Dorsale publique de chaîne de contrôle (Uruguay / Ghana)", range: "~6 M USD initial ; jusqu’à 3× moins cher en plateforme partagée", drivers: "Recoupement de bases ; Ghana finance le fonctionnement par 50 % des redevances", financing: "Prêt BM (investissement) + redevances (opex)", source: "Banque mondiale / Chatham House / IDH" },
  { layer: "Transformation partagée du bois", scope: "Complexe régional de séchage et finition (Corée)", range: "~5,0 Md KRW (~3,7 M USD) sur 3 ans (~3,5 Md KRW publics)", drivers: "50 % État + 20 % local + 30 % coopérative ; exige un approvisionnement légal sécurisé", financing: "Co-financement public–coopératif", source: "Modèles d’unités partagées (2026)" },
  { layer: "Certification forestière (FSC)", scope: "Pré-certification de concession et audit annuel", range: "2,01 USD/ha initial ; 2,64–4,16 USD/ha/an (~3,71 USD/m³)", drivers: "Taille de la concession, fréquence d’audit, ségrégation physique", financing: "Incitation fiscale / subventions", source: "WWF / SFM / The Borneo Initiative" },
  { layer: "Système DDR côté opérateur UE", scope: "Mise en conformité IT initiale (par entreprise importatrice)", range: "5 000 € (PME) – 90 000 € (grand groupe)", drivers: "Profondeur de chaîne et vérification des polygones", financing: "Coût privé de l’opérateur", source: "Commission européenne SWD(2021) 326" }
];

export const REG_CROSSWALK_FR = [
  { code: "1", topic: "Zéro déforestation (et zéro dégradation pour le bois)", theme: "T1", articles: "Art. 2(3–7), 2(13), 3(a)" },
  { code: "2", topic: "Géolocalisation", theme: "T1", articles: "Art. 2(28), 9(1)(d)" },
  { code: "3", topic: "Légalité (huit domaines)", theme: "T2", articles: "Art. 2(40), 3(b)" },
  { code: "4", topic: "Traçabilité et ségrégation physique", theme: "T3", articles: "Art. 9, 10(2)(j)" },
  { code: "5", topic: "Évaluation et atténuation des risques", theme: "T5", articles: "Art. 10, 11, 13" },
  { code: "6", topic: "Données et déclaration de diligence raisonnée (DDR)", theme: "T4", articles: "Art. 4, 9, 33" },
  { code: "7", topic: "Évaluation comparative des pays", theme: "T5", articles: "Art. 29, règl. d’exéc. 2025/1093" },
  { code: "8", topic: "Préoccupations étayées (plaintes)", theme: "T5", articles: "Art. 31" },
  { code: "A", topic: "Certification (facteur facilitateur)", theme: "T5", articles: "Orientations C/2026/3896 ch. 10" },
  { code: "B", topic: "Inclusion des petits producteurs et communautés", theme: "T2", articles: "Art. 30" },
  { code: "C", topic: "Financement de la mise à niveau", theme: "T6", articles: "Art. 30 / Équipe Europe" },
  { code: "D", topic: "Services et infrastructures partagés de conformité", theme: "T3", articles: "Art. 30" },
  { code: "E", topic: "Coordination institutionnelle", theme: "T6", articles: "Art. 30" },
  { code: "F", topic: "Stratégie de marché et de chaîne de valeur", theme: "T5", articles: "Art. 29, 30" },
  { code: "G", topic: "Harmonisation régionale", theme: "T6", articles: "Art. 30" },
  { code: "H", topic: "Chaîne de contrôle transfrontalière", theme: "T4", articles: "Art. 9, 29" },
  { code: "I", topic: "Intégration régionale de la transformation", theme: "T3", articles: "Art. 30" },
  { code: "J", topic: "Autres régimes d’accès au marché (CITES, FLEGT, Lacey, R.-U.)", theme: "T4", articles: "Art. 3(b), considérants" },
  { code: "K", topic: "Formalisation et concurrence loyale", theme: "T2", articles: "Art. 2(40)" }
];

export const NDORANA_CONFIG_FR = {
  intro: {
    country: "République de Ndorana",
    neighbour: "Haute-Kessa (enclavée)",
    context: "Ndorana est un pays côtier fictif d’Afrique centrale exportateur de bois. Environ la moitié de ses sciages est destinée à l’UE. Son voisin enclavé, la Haute-Kessa, expédie des grumes par le corridor portuaire de Ndorana. Vous disposez de 3 tours annuels avec un budget public fixe de 100 unités par tour (le reliquat n’est pas reportable). Choisissez avec discernement : les mesures dépendent les unes des autres, les accords régionaux mettent un an à produire effet et l’industrie doit co-investir."
  },
  cards: [
    { id: "N_MAP", theme: "T1", title: "Publier la carte forestière 2020 et valider les limites", cost: 25, gov: "Valider les polygones des concessions et publier la référence 2020.", priv: "Les scieries soumettent leurs polygones d’approvisionnement.", note: "Débloque la pleine valeur de la traçabilité et du dialogue UE." },
    { id: "N_PERMIT", theme: "T2", title: "Fermer les failles des petits permis", cost: 15, gov: "Auditer et encadrer les petits permis d’abattage.", priv: "Les exportateurs écartent les grumes non vérifiées.", note: "Attention : pénalise les PME sans commande publique légale." },
    { id: "N_PROC", theme: "T2", title: "Exiger du bois légal dans les marchés publics", cost: 15, gov: "Imposer du bois légal vérifié dans les chantiers publics.", priv: "Les petites scieries se formalisent pour soumissionner.", note: "Protège les petits opérateurs lorsque les permis sont durcis." },
    { id: "N_TRAC", theme: "T3", title: "Moderniser et recouper la dorsale de traçabilité", cost: 30, gov: "Relier récolte, transport, usine et douane.", priv: "Les usines enregistrent les lots séparés numériquement.", note: "Plus efficace avec la carte 2020 ; risque d’arrêt en année 3 sans budget récurrent." },
    { id: "N_OPEX", theme: "T6", title: "Affecter 10 % des redevances aux coûts récurrents", cost: 15, gov: "Dédier une part des taxes forestières aux équipes et à la connectivité.", priv: "La filière acquitte une redevance électronique.", note: "Protège la traçabilité à la fin de l’appui des bailleurs en année 3." },
    { id: "N_HUB", theme: "T3", title: "Co-financer un pôle partagé de séchage et finition", cost: 30, gov: "Co-investir à 50 % dans un pôle PME partagé.", priv: "Les PME apportent 30 % de fonds propres et les contrats de grumes.", note: "Exige la traçabilité (et idéalement l’accord voisin) pour tourner." },
    { id: "N_BORDER", theme: "T4", title: "Connecter guichet unique douanier et eCITES", cost: 20, gov: "Relier les permis forestiers au guichet unique portuaire.", priv: "Les exportateurs transmettent les données DDR avant arrivée.", note: "Accélère le passage frontière une fois les lots tracés." },
    { id: "N_NEIGH", theme: "T4", title: "Signer un pacte bilatéral de transit avec la Haute-Kessa", cost: 20, gov: "Vérifier à la frontière l’origine des grumes de Haute-Kessa.", priv: "Les transporteurs utilisent des manifestes scellés.", note: "Délai d’un an : produit ses effets dès le tour SUIVANT." },
    { id: "N_COMP", theme: "T5", title: "Observation indépendante et protocole de plaintes (art. 31)", cost: 15, gov: "Mandater des observateurs et créer une cellule de réponse 14 jours.", priv: "Les exportateurs publient leurs sources et coopèrent.", note: "Protège la crédibilité lors de la plainte ONG en année 2." },
    { id: "N_CERT", theme: "T5", title: "Subventions de contrepartie pour certification de groupe", cost: 20, gov: "Co-financer 50 % des audits FSC/PEFC de groupe.", priv: "Les PME forment des groupements et paient les 50 % restants.", note: "Renforce la confiance des acheteurs et l’inclusion des PME." },
    { id: "N_EU", theme: "T6", title: "Dialogue de classement avec l’UE (art. 30)", cost: 15, gov: "Présenter des données forestières vérifiées à la Commission.", priv: "Les associations co-présentent la feuille de route.", note: "N’a de poids que si la carte forestière 2020 est déjà publiée." }
  ],
  events: {
    1: { title: "Choc année 1 : les acheteurs UE exigent les polygones", desc: "Les principaux importateurs européens avertissent qu’ils suspendront les contrats des scieries incapables de fournir des polygones (> 4 ha) et un filtrage 2020." },
    2: { title: "Choc année 2 : plainte d’une ONG sur les petits permis", desc: "Une ONG internationale dépose une préoccupation étayée alléguant l’entrée de bois illégal issu de petits permis dans les expéditions vers l’UE." },
    3: { title: "Choc année 3 : fin du financement bailleur de la traçabilité", desc: "Le don triennal qui finançait les serveurs de traçabilité et les postes de contrôle de terrain expire aujourd’hui." }
  }
};

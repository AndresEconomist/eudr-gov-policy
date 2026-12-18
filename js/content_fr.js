// Contenu éditorial français (France) — langage clair pour décideurs publics et conformité juridique RDUE
// Base juridique : Règlement (UE) 2023/1115 modifié par le Règlement (UE) 2025/2650, Règ. d’exéc. (UE) 2025/1093,
// Règ. dél. (UE) 2026/2102 et Orientations CE C(2026) 3896.

export const APP_META_FR = {
  title: "De la parcelle au port",
  fullTitle: "De la parcelle au port : le rôle des pouvoirs publics pour faciliter l’accès aux marchés de l’UE sous le RDUE",
  subtitle: "Découvrez quelles exportations africaines sont concernées par les règles européennes contre la déforestation, ce que les acheteurs doivent prouver du champ au port et comment État et entreprises peuvent agir ensemble.",
  contactOwner: "Andres F. Garcia, Économiste principal, Banque mondiale",
  disclaimer: "Les signaux issus des données publiques indiquent où des écarts de préparation sont probables ; ils n’établissent jamais qu’un pays présente un manquement. Cet outil ne constitue pas un conseil juridique, ne certifie pas la conformité et ses résultats sont purement indicatifs."
};

export const CORE_MESSAGES_FR = [
  "Les entreprises gèrent les déclarations ; l’État construit les infrastructures partagées.",
  "Se conformer protège l’accès au marché européen — cela apporte rarement un meilleur prix.",
  "Les réformes dépendent les unes des autres : l’ordre d’action compte.",
  "Vérifiez sur le terrain — ne vous contentez jamais d’autodéclarations.",
  "Financez les équipes et le fonctionnement, pas seulement le logiciel.",
  "Branchez-vous sur l’existant avant de construire à neuf.",
  "Les accords régionaux sont longs — commencez avec un seul pays voisin.",
  "Traitez le secteur privé comme un partenaire co-investisseur, pas comme un simple bénéficiaire."
];

export const GLOSSARY_FR = [
  { term: "Opérateur", cite: "Art. 2(15), Art. 4 (modifié par le Règ. 2025/2650)", def: "La personne physique ou morale qui met un produit couvert sur le marché de l’UE pour la première fois (ou l’exporte hors de l’UE). Selon les règles actualisées, seul ce premier opérateur dépose la déclaration officielle." },
  { term: "Commerçant", cite: "Art. 2(17), Art. 5 (modifié par le Règ. 2025/2650)", def: "Toute entreprise située plus loin dans la chaîne qui revend des produits couverts sur le marché de l’UE. Les commerçants ne déposent pas de déclaration ; seul le premier acheteur direct de l’opérateur UE conserve le numéro de référence DDR pendant 5 ans." },
  { term: "Géolocalisation", cite: "Art. 2(28)", def: "La position GPS exacte du terrain où le produit a été cultivé ou récolté : un point GPS unique pour les parcelles de 4 hectares ou moins (et tous les élevages bovins), ou un contour complet pour les parcelles de plus de 4 hectares." },
  { term: "Polygone", cite: "Art. 2(28)", def: "Un contour numérique fermé tracé sur une carte autour d’une parcelle agricole ou forestière de plus de 4 hectares — comme suivre la clôture d’un champ avec des points GPS." },
  { term: "Date limite (cut-off)", cite: "Art. 2(13)", def: "Le 31 décembre 2020. La terre ne doit pas avoir été déboisée après cette date — et pour le bois, la forêt ne doit pas non plus avoir été dégradée après cette date." },
  { term: "Déclaration de diligence raisonnée (DDR)", cite: "Art. 4, Art. 33", def: "La déclaration électronique déposée par l’importateur européen sur le portail de l’UE pour confirmer que le risque de déforestation et d’illégalité est négligeable. Elle génère le numéro de référence exigé en douane." },
  { term: "Niveau de risque pays", cite: "Art. 29, Règ. d’exéc. (UE) 2025/1093", def: "La catégorie attribuée par l’UE (Faible, Standard ou Élevé) à chaque pays producteur. Elle fixe les taux annuels minimaux de contrôle par les autorités UE — 1 % des opérateurs (Faible), 3 % (Standard) ou 9 % des opérateurs et 9 % des volumes (Élevé) — ainsi que l’accès aux vérifications simplifiées." },
  { term: "Ségrégation physique", cite: "Art. 9, Art. 10(2)(j)", def: "Le fait de garder les lots vérifiés et conformes au RDUE physiquement séparés des lots d’origine inconnue durant le transport, le stockage et la transformation. Le mélange comptable (« bilan massique ») est interdit." },
  { term: "Chaîne de contrôle (CdC)", cite: "Orientations C/2026/3896", def: "La piste documentaire ou numérique ininterrompue qui relie chaque lot exporté aux parcelles exactes où la matière première a été cultivée ou récoltée." },
  { term: "Préoccupation étayée", cite: "Art. 31", def: "Une plainte fondée sur des preuves que toute personne ou organisation peut transmettre aux autorités européennes pour signaler une suspicion de non-conformité." }
];

export const INTRO_SCREENS_FR = [
  {
    id: 1,
    tag: "Étape 1 sur 5 · Produits couverts",
    title: "Sept matières premières courantes — brutes et transformées",
    keyIdea: "Le règlement européen couvre les bovins, le cacao, le café, l’huile de palme, le caoutchouc, le soja et le bois — ainsi que de nombreux produits dérivés.",
    body: "Dès qu’un envoi entre ou sort de l’Union européenne et contient l’une de ces sept matières premières — ou un produit transformé listé comme le beurre de cacao, le chocolat, le bois scié, le contreplaqué, la pâte à papier, le papier, les pneus ou les meubles en bois — les règles s’appliquent. Les mises à jour récentes ont retiré les livres imprimés, les cuirs/peaux et certains articles en caoutchouc, tout en ajoutant le café soluble et certains dérivés de palme à compter du 30 décembre 2027.",
    cite: "Règlement (UE) 2023/1115, art. 1–2 et annexe I, modifié par le Règ. (UE) 2025/2650 et le Règ. dél. (UE) 2026/2102.",
    check: {
      prompt: "Un collègue demande : « Nos exportateurs expédient du beurre de cacao et du bois scié plutôt que des fèves ou des grumes brutes. Sommes-nous exemptés ? »",
      options: [
        { label: "Oui — seules les matières premières brutes sont couvertes.", correct: false, feedback: "Attention : les envois de beurre de cacao et de bois scié seraient bloqués en douane européenne, car la liste officielle de l’UE couvre à la fois les produits bruts et transformés." },
        { label: "Non — la liste couvre les matières brutes comme les produits transformés visés.", correct: true, feedback: "Exactement. Le beurre de cacao, le chocolat, le bois scié, les panneaux, le papier et les meubles en bois figurent tous sur la liste officielle." }
      ]
    }
  },
  {
    id: 2,
    tag: "Étape 2 sur 5 · Les trois règles",
    title: "Trois preuves exigées pour chaque expédition",
    keyIdea: "Zéro déforestation après 2020, légalité selon vos lois nationales et dépôt d’une déclaration électronique en UE.",
    body: "Avant qu’un produit couvert puisse être vendu en Europe, il doit franchir trois tests simultanément : (1) provenir de terres non déboisées depuis le 31 décembre 2020 (et, pour le bois, sans dégradation des forêts naturelles), (2) respecter la législation de votre pays dans huit domaines — foncier, environnement, forêts, droits des tiers, travail, droits humains, consentement communautaire (CLIP) et fiscalité/douanes — et (3) être couvert par une Déclaration de diligence raisonnée (DDR) déposée par l’acheteur européen.",
    cite: "Règlement (UE) 2023/1115, art. 2(13), 2(40) et 3.",
    check: {
      prompt: "Un exportateur prouve que son cacao vient d’une terre défrichée en 2015, mais ne dispose pas des titres d’usage requis par la loi nationale. L’acheteur européen peut-il l’importer ?",
      options: [
        { label: "Oui — prouver l’absence de déforestation après 2020 suffit.", correct: false, feedback: "Non. L’envoi échoue au deuxième test : prouver l’absence de déforestation ne suffit pas si la production n’est pas conforme aux lois nationales." },
        { label: "Non — il faut prouver à la fois zéro déforestation ET la légalité nationale.", correct: true, feedback: "Exact. Les trois conditions sont cumulatives : si une seule manque, l’accès au marché européen est bloqué." }
      ]
    }
  },
  {
    id: 3,
    tag: "Étape 3 sur 5 · Qui fait quoi",
    title: "Les entreprises gèrent la déclaration ; l’État construit les routes",
    keyIdea: "L’obligation légale incombe aux importateurs européens ; les pouvoirs publics fournissent les cartes, permis et liens douaniers partagés qui rendent les producteurs locaux compétitifs.",
    body: "Les gouvernements africains n’ont aucune obligation juridique directe au titre du RDUE et les ministères ne peuvent pas déposer de déclarations douanières UE à la place des entreprises privées. Pourtant, les preuves demandées par les acheteurs européens — cartes forestières 2020 fiables, registres de parcelles vérifiés, permis numériques et guichets douaniers connectés — sont des biens publics que les petits producteurs ne peuvent bâtir seuls. L’action publique abaisse le coût de conformité pour tous.",
    cite: "Règlement (UE) 2023/1115, art. 3–5 et 30 ; Forum vert de la CE, « Pays et partenariats ».",
    check: {
      prompt: "Un ministère doit-il créer une agence publique chargée de déposer les DDR européennes au nom de tous les exportateurs ?",
      options: [
        { label: "Oui — l’État devrait prendre en charge le dépôt juridique pour les entreprises.", correct: false, feedback: "Cela créerait un coût inutile et une confusion juridique. En droit européen, seul l’opérateur européen (ou son mandataire) peut déposer la DDR sur le portail UE." },
        { label: "Non — les entreprises déclarent ; l’État fournit cartes fiables, permis vérifiables et infrastructures partagées.", correct: true, feedback: "Tout juste. L’État crée le plus de valeur en offrant des fondations publiques crédibles qui rendent la conformité abordable pour les petits producteurs et les PME." }
      ]
    }
  },
  {
    id: 4,
    tag: "Étape 4 sur 5 · Classement pays",
    title: "Risque faible signifie moins d’inspections UE — pas moins de preuves",
    keyIdea: "Même dans les pays classés « Risque faible », les acheteurs ont toujours besoin des coordonnées GPS des parcelles et des preuves de légalité.",
    body: "L’UE classe les pays producteurs en risque Faible, Standard ou Élevé. Aujourd’hui, 25 pays africains sont classés Risque faible (au moins 1 % des opérateurs UE contrôlés par an, avec des vérifications acheteur simplifiées en l’absence de signal d’alerte) et 29 en Risque standard (au moins 3 % contrôlés, avec évaluation et atténuation complètes des risques). C’est le pays de production — et non le port de transit — qui compte, et les coordonnées GPS ainsi que la légalité restent obligatoires dans toutes les catégories.",
    cite: "Règlement (UE) 2023/1115, art. 13, 16 et 29 ; Règlement d’exécution (UE) 2025/1093.",
    check: {
      prompt: "Si un pays est classé « Risque faible » par l’UE, ses exportateurs sont-ils dispensés de fournir les coordonnées GPS des parcelles ?",
      options: [
        { label: "Vrai — le statut Risque faible dispense de cartographie GPS.", correct: false, feedback: "Prudence : sans données GPS, les cargaisons seront refusées. Le statut Risque faible allège l’évaluation des risques en l’absence d’alerte, mais ne supprime jamais la géolocalisation ni la légalité." },
        { label: "Faux — les coordonnées des parcelles et la légalité restent obligatoires.", correct: true, feedback: "Exact. Le classement Risque faible réduit le taux d’inspection UE (1 % contre 3 %) et simplifie les contrôles, mais les coordonnées GPS et la légalité demeurent exigées partout." }
      ]
    }
  },
  {
    id: 5,
    tag: "Étape 5 sur 5 · Pourquoi agir maintenant",
    title: "Protéger vos marchés — et garder les petits producteurs dans la course",
    keyIdea: "La conformité défend les recettes d’exportation existantes plutôt qu’elle n’offre une prime de prix ; le grand risque social est l’exclusion des petits producteurs.",
    body: "L’expérience montre que ces règles apportent rarement un meilleur prix à l’exportation : elles deviennent le nouveau passeport pour rester sur le marché européen (21,55 milliards d’euros d’exportations africaines en 2025). Lorsque les preuves coûtent cher à réunir, les acheteurs européens tendent à écarter les petits planteurs au profit de grandes exploitations déjà cartographiées. Les échéances arrivent le 30 décembre 2026 pour les grandes et moyennes entreprises — ainsi que pour TOUS les produits bois déjà couverts par le RBUE, quelle que soit la taille de l’entreprise — et le 30 juin 2027 pour les micro et petites entreprises sur les autres produits.",
    cite: "Règlement (UE) 2023/1115, art. 38(2)–(3) modifié par le Règ. (UE) 2025/2650 ; Eurostat Comext DS-045409 (2016–2025).",
    check: {
      prompt: "Comment un ministère du Commerce ou de l’Économie doit-il présenter la préparation au RDUE au Conseil des ministres ?",
      options: [
        { label: "Comme une garantie d’obtenir des prix de vente plus élevés en Europe.", correct: false, feedback: "Message risqué : si la prime de prix ne se concrétise pas, les producteurs perdront confiance dans le programme." },
        { label: "Comme la défense des recettes d’exportation actuelles vers l’UE et la protection des petits producteurs.", correct: true, feedback: "Exactement. L’argument économique solide consiste à sécuriser 21,55 Md€ d’exportations annuelles et à éviter l’exclusion des petits producteurs." }
      ]
    }
  }
];

export const ACTORS_FR = [
  { id: "all", label: "Tous les acteurs" },
  { id: "forestry_ag", label: "Forêts et Agriculture" },
  { id: "lands", label: "Foncier et Cartographie" },
  { id: "customs_trade", label: "Douanes et Commerce" },
  { id: "finance", label: "Finances et Économie" },
  { id: "coordination", label: "Primature / Coordination" },
  { id: "private", label: "Secteur privé" },
  { id: "regional", label: "Partenaires régionaux" }
];

export const COMMODITIES_FR = ["All", "Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"];

export const THEMES_FR = [
  {
    id: "T1",
    num: 1,
    name: "La terre",
    color: "#2D6A4F",
    buyerQuestion: "Où le produit a-t-il poussé, et cette terre était-elle boisée en 2020 ?",
    regCodes: "RDUE art. 2(3–7), 2(13), 2(28), 9 (Codes internes : 1, 2)",
    whatBuyerMustProve: "Les acheteurs doivent prouver que chaque parcelle n’a pas été déboisée après le 31 décembre 2020 (ni dégradée pour le bois) et fournir sa position GPS : un point pour les parcelles de 4 hectares ou moins (et les élevages bovins), ou un contour complet au-delà de 4 hectares.",
    whyGovRole: "Les cartes satellitaires mondiales contredisent souvent les cartes nationales — et même entre elles. Les petits producteurs ne peuvent financer seuls la cartographie de leurs parcelles ni arbitrer des litiges cartographiques avec l’Europe.",
    govCanDo: {
      policyLaw: "Publier une carte forestière officielle de référence 2020 vérifiée sur le terrain et alignée sur les données mondiales ; fixer des formats ouverts (GeoJSON) et protéger les données des agriculteurs.",
      publicSystems: "Gérer une veille forestière reliant alertes satellites et contrôles terrain, et tenir des registres vérifiés de concessions, permis et parcelles.",
      institutions: "Mettre en place une procédure interministérielle simple pour résoudre les écarts entre cartes nationales et outils européens.",
      supportFirms: "Financer des campagnes de cartographie zone par zone pour les petits producteurs, avec des garanties explicites pour les droits fonciers des femmes."
    },
    privateDoes: [
      "Cartographier les parcelles fournisseurs et tenir les coordonnées GPS à jour.",
      "Vérifier les zones d’approvisionnement avec la carte nationale 2020 et des outils ouverts (ex. WHISP).",
      "Passer par les coopératives pour cartographier ensemble les parcelles des membres."
    ],
    workingTogether: "Campagnes conjointes État–filières sur une carte nationale 2020 unique, encadrées par des accords coopératifs qui protègent la vie privée des planteurs tout en fournissant des contours vérifiés aux acheteurs.",
    casesWorked: [
      { title: "Carte nationale 2020 de Côte d’Ivoire", detail: "Construite avec validation terrain multi-institutions, publiée en accès libre et comparée aux cartes du Centre commun de recherche (JRC) de l’UE.", source: "Note de passation §6.4, 2026" },
      { title: "Cartographie systématique au Rwanda et en Éthiopie", detail: "L’enregistrement zone par zone par imagerie aérienne n’a coûté que ~5–6 USD par parcelle (jusqu’à 10 USD selon une étude) et a stimulé l’investissement foncier, y compris chez les femmes chefs de ménage.", source: "Banque mondiale, 2024" },
      { title: "Enregistrement foncier par zone en Ouganda", detail: "Passer du titre individuel ponctuel à la cartographie par zone a réduit le coût rural d’environ 842 USD à ~25 USD par parcelle.", source: "Rapport d’achèvement Banque mondiale" },
      { title: "Patrouilles communautaires (Pérou) et alertes au Brésil", detail: "Les patrouilles guidées par satellite ont réduit de moitié la perte forestière la première année ; au Brésil, les alertes suivies d’inspections et de blocages de crédit ont fait chuter la déforestation dans les années 2000.", source: "Revue d’impact du suivi forestier, 2024" }
    ],
    casesStruggled: [
      { title: "Registre rural autodéclaré du Brésil (CAR)", mechanism: "Les limites tracées par les propriétaires sans contrôle terrain suffisant ont généré de multiples chevauchements.", warning: "Inscriptions en forte hausse alors que la validation terrain stagne." },
      { title: "Guyana et Brésil après 2019", mechanism: "La déforestation est repartie dès l’arrêt des paiements externes ou le relâchement des contrôles terrain.", warning: "Suivi forestier dépendant uniquement de financements extérieurs temporaires." }
    ],
    costs: [
      { item: "Système national de suivi forestier (fonctionnement annuel)", range: "1,0 M€ – 3,5 M€ / an", source: "ICR Banque mondiale Ghana FIP (2024) et repères FAO" },
      { item: "Cartographie rurale systématique", range: "5 USD – 25 USD / parcelle", source: "Ali et al. (2014) ; Deininger et al. (2008) ; ICR Banque mondiale Ouganda" }
    ],
    quickCheck: {
      prompt: "Mise en situation : votre ministère de l’Agriculture propose un portail gratuit où les planteurs tracent eux-mêmes leurs parcelles — sans budget de validation terrain — pour atteindre 1 million d’inscriptions en 6 mois. Approuvez-vous ?",
      options: [
        { label: "Approuver — 1 million de parcelles autodéclarées rassureront vite les acheteurs UE.", correct: false, feedback: "Conséquence : le CAR brésilien a atteint 7,65 M d’inscriptions mais, avec ~3,3 % validées, les chevauchements sur aires protégées ont laissé 18–22 % du soja vers l’UE exposé à la déforestation illégale (Rajão et al., 2020, Science). Les acheteurs UE rejettent l’autodéclaration non vérifiée." },
        { label: "Exiger des blocages automatiques de chevauchement et un plan de validation financé avant le lancement.", correct: true, feedback: "Exact. Enregistrer sans valider crée un faux sentiment de sécurité. Associez cartographie aérienne par zone (5–25 USD/parcelle) et vérification terrain." }
      ]
    },
    questionsMinistry: [
      "Disposons-nous d’une carte forestière 2020 vérifiée sur le terrain et d’une procédure claire en cas d’écart avec les cartes satellites UE ?",
      "Nos registres de parcelles et concessions sont-ils contrôlés contre les chevauchements plutôt que simplement autodéclarés ?"
    ],
    questionsIndustry: [
      "Quelle part de nos exportations vers l’UE dispose déjà de contours GPS (>4 ha) ou de points (≤4 ha) ?",
      "Les coopératives peuvent-elles cartographier leurs membres sans créer de doublons ?"
    ],
    whatWeDoNotKnow: "Le coût total sur plusieurs années pour cartographier et maintenir à jour les contours des petits producteurs en zones agroforestières mixtes.",
    nextBridge: "Une fois l’origine géographique établie, l’acheteur pose la deuxième question : qui a produit ce lot, et était-ce légal ?"
  },
  {
    id: "T2",
    num: 2,
    name: "Le producteur",
    color: "#B96B20",
    buyerQuestion: "Qui a produit ce lot, et était-ce légal dans le pays ?",
    regCodes: "RDUE art. 2(40) — huit domaines juridiques (Codes internes : 3, B, K)",
    whatBuyerMustProve: "Les acheteurs doivent démontrer le respect des lois du pays de production dans huit domaines : droit d’usage des terres, environnement, règles forestières, droits des tiers, droit du travail, droits humains, consentement libre, informé et préalable (CLIP), et fiscalité, lutte anticorruption, commerce et douanes.",
    whyGovRole: "Seul l’État définit, délivre et authentifie les permis, titres fonciers et reçus fiscaux. Sans listes de contrôle claires ni formalisation abordable, les petits opérateurs basculent vers le marché informel local.",
    govCanDo: {
      policyLaw: "Cartographier les lois nationales face aux huit domaines européens, fermer les failles des petits permis de coupe, intégrer les droits sur les arbres dans le cadastre et déposer les textes officiels dans le répertoire UE/ITC.",
      publicSystems: "Numériser permis de récolte, attestations fiscales et sociales afin que les acheteurs puissent les vérifier rapidement en ligne.",
      institutions: "Créer un parcours de formalisation simple et peu coûteux pour les petits producteurs et artisans.",
      supportFirms: "Exiger du bois et des produits légaux vérifiés dans la commande publique afin de soutenir la demande intérieure pour l’offre formelle."
    },
    privateDoes: [
      "Constituer un dossier de légalité complet pour chaque expédition.",
      "Documenter la conformité sociale et le consentement des communautés (CLIP).",
      "Appuyer les coopératives pour tenir à jour les justificatifs légaux des membres."
    ],
    workingTogether: "Les associations professionnelles aident à concevoir des fiches pratiques de légalité tandis que les ministères publient les références officielles dans le répertoire UE/ITC.",
    casesWorked: [
      { title: "Système indonésien de légalité du bois (SVLK)", detail: "Contrôle de légalité obligatoire adossé à un rôle officiel pour les observateurs indépendants, ayant ouvert la voie aux autorisations FLEGT.", source: "Revue des réformes de légalité" },
      { title: "Foresterie communautaire au Mexique et au Guatemala", detail: "Des communautés dotées de droits fonciers collectifs sécurisés ont géré les forêts selon des plans approuvés avec un appui technique public.", source: "Rapport d’achèvement Banque mondiale (Mexique)" },
      { title: "Subventions juridiques FAO–UE", detail: "Des appuis ciblés ont finalisé les textes d’application du Code forestier 2019 en Côte d’Ivoire et les règles d’achat public légal au Pérou.", source: "Revue des réformes de légalité" }
    ],
    casesStruggled: [
      { title: "Failles des petits permis (Liberia et Cameroun)", mechanism: "Des permis privés ou de coupe secondaire ont servi à récolter de vastes zones hors des contrôles classiques de concession.", warning: "Hausse soudaine des volumes circulant sous petits permis ou coupes de récupération." },
      { title: "Enregistrement séparé des arbres au Ghana", mechanism: "Une démarche papier distincte pour les arbres a peu séduit les planteurs ; intégrer les droits sur les arbres au registre foncier fonctionne bien mieux.", warning: "Formulaires papier isolés que les agriculteurs évitent." },
      { title: "Basculement vers le marché informel", mechanism: "Durcir les règles d’exportation sans demande publique légale intérieure pousse les petits opérateurs vers l’informel.", warning: "Recul des volumes formels alors que le marché local informel reste dynamique." }
    ],
    costs: [
      { item: "Mise en correspondance des lois avec les 8 domaines UE", range: "100 kUSD – 250 kUSD (assistance technique)", source: "Évaluation FAO–UE FLEGT Phase III (2021)" },
      { item: "Enregistrement numérique des petits producteurs", range: "22 USD / producteur (contre 225–300 USD sur papier)", source: "Banque mondiale AgriBook / CGAP (2014–2018)" },
      { item: "Sensibilisation juridique au niveau des villages", range: "~300 € (~325 USD) / village", source: "Étude Université de Lund (2023)" }
    ],
    quickCheck: {
      prompt: "Mise en situation : votre ministère des Forêts durcit les audits des grandes concessions, mais laisse les petits permis de coupe peu contrôlés pour ménager les opérateurs locaux. Quel est le risque principal ?",
      options: [
        { label: "Risque faible — les acheteurs UE n’auditent que les grandes concessions industrielles.", correct: false, feedback: "Conséquence : au Liberia, 63 permis privés (PUP) non encadrés ont couvert 23 % du territoire national (~30 % des forêts) en deux ans avant un moratoire présidentiel (SIIB, 2012). Les petits permis deviennent une filière de blanchiment qui entache tout le pays." },
        { label: "Risque élevé — les volumes basculent vers ces petits permis, minant la crédibilité nationale.", correct: true, feedback: "Exact. Fermez les failles des petits permis en même temps — et protégez les petites scieries honnêtes via une formalisation simple et la commande publique légale." }
      ]
    },
    questionsMinistry: [
      "Avons-nous déposé nos lois couvrant les huit domaines juridiques dans le répertoire UE/ITC ?",
      "Les petits permis créent-ils une faille qui fragilise la crédibilité de nos exportations ?"
    ],
    questionsIndustry: [
      "Nos fournisseurs peuvent-ils fournir des justificatifs fonciers, sociaux et fiscaux vérifiables pour chaque lot ?",
      "Les groupements de producteurs disposent-ils d’un statut légal et de capacités d’archivage ?"
    ],
    whatWeDoNotKnow: "La manière dont les autorités européennes évalueront en pratique les droits fonciers coutumiers en l’absence de titre écrit formel.",
    nextBridge: "Même légale et cartographiée, une récolte échoue au RDUE si les lots vérifiés sont mélangés à des lots d’origine inconnue en cours de route."
  },
  {
    id: "T3",
    num: 3,
    name: "La chaîne d’approvisionnement",
    color: "#6B3E26",
    buyerQuestion: "Par où le produit est-il passé, et a-t-il été gardé séparé ?",
    regCodes: "RDUE art. 9, 10(2)(j) (Codes internes : 4, D, I)",
    whatBuyerMustProve: "Les acheteurs doivent remonter chaque lot exporté jusqu’aux parcelles d’origine et prouver que les produits conformes sont restés physiquement séparés de tout lot non vérifié. Le mélange comptable (« bilan massique ») est interdit.",
    whyGovRole: "Les PME ne peuvent bâtir chacune un système national de traçabilité ni financer seules des centres partagés de séchage ou sciage. L’État fixe des normes communes et croise les bases de données pour bloquer les faux papiers.",
    govCanDo: {
      policyLaw: "Édicter des normes communes de chaîne de contrôle, encadrer de façon transparente les zones de transformation partagées et vérifier l’origine des matières venues des pays voisins.",
      publicSystems: "Opérer une plateforme publique de traçabilité connectée aux douanes qui croise automatiquement récoltes, lettres de voiture, entrées en usine et images satellites.",
      institutions: "Affecter des redevances forestières ou taxes d’exportation au financement permanent des équipes, de la connexion terrain et de la maintenance.",
      supportFirms: "Co-financer des centres partagés de séchage ou transformation uniquement lorsque l’approvisionnement légal et la discipline budgétaire sont garantis."
    },
    privateDoes: [
      "Étiqueter et enregistrer les lots à chaque transfert et maintenir la ségrégation physique en parc et en usine.",
      "Connecter les logiciels d’entreprise à la plateforme nationale.",
      "Co-investir au capital des centres partagés et garantir l’approvisionnement légal."
    ],
    workingTogether: "Co-financement public–privé de centres partagés (capital coopératif + financement public) couplé au croisement automatique entre registres d’usines et permis de transport publics.",
    casesWorked: [
      { title: "Traçabilité nationale bovine en Uruguay", detail: "Lancée avec un prêt Banque mondiale d’environ 6 MUSD, elle suit tout le cheptel depuis ~20 ans sur budget national, sécurisant l’accès aux marchés exigeants.", source: "Revue traçabilité / Banque mondiale" },
      { title: "Système de traçabilité du bois au Ghana", detail: "Le fonctionnement courant est financé par des redevances forestières dédiées, limitant la dépendance aux bailleurs.", source: "Revue des systèmes de traçabilité" },
      { title: "Scieries en réseau (Japon) et pôles bois (Corée)", detail: "Les petites scieries assurent le débit primaire tandis que des unités partagées sèchent et finissent le bois ; la Corée a co-financé ses pôles (~50 % État, 20 % local, 30 % coopératives, ~3,7 MUSD au total).", source: "Modèles d’unités partagées, 2026" }
    ],
    casesStruggled: [
      { title: "Fraude aux crédits numériques de bois au Brésil", mechanism: "Sans croisement avec les récoltes réelles, la fraude s’est déplacée en ligne via la vente de faux crédits numériques par des scieries sans coupe légale.", warning: "Volumes déclarés en sortie d’usine supérieurs aux récoltes vérifiées." },
      { title: "SIGIF 2 (Cameroun) et zone de Nkok (Gabon)", mechanism: "Des postes terrain hors ligne ont entamé la confiance (SIGIF 2) ; la zone de Nkok a dopé les exportations mais ses exonérations fiscales ont dépassé l’impôt du secteur et son contrôle TraCer a été suspendu en 2023.", warning: "Postes terrain hors ligne, exonérations excessives ou contrôles suspendus." },
      { title: "Usines subventionnées sous-approvisionnées (Japon / Corée)", mechanism: "Des installations aidées n’ont pas atteint leurs objectifs faute de contrat d’approvisionnement en grumes.", warning: "Construire les machines avant de sécuriser l’approvisionnement légal." }
    ],
    costs: [
      { item: "Plateforme nationale de traçabilité", range: "~6 MUSD d’investissement initial (Uruguay) + budget annuel dédié", source: "Banque mondiale ICR1535 (2011) ; Banque mondiale P181430 (2024)" },
      { item: "Plateforme publique partagée vs outils isolés", range: "Jusqu’à 3× moins cher par entreprise sur une plateforme partagée", source: "Analyse sectorielle IDH (2025–2026)" },
      { item: "Centre régional partagé de transformation du bois", range: "~3,76 MUSD au total (~70 % part publique sur 3 ans, modèle Corée)", source: "Korea Forest Service (2024–2025)" }
    ],
    quickCheck: {
      prompt: "Mise en situation : un bailleur offre 5 MUSD pour bâtir une plateforme numérique de traçabilité bois, mais le ministère des Finances ne prévoit aucun budget national pour les équipes et la connexion terrain après l’An 3. Que se passe-t-il ?",
      options: [
        { label: "Lancer quand même — une fois le logiciel livré, les frais courants sont négligeables.", correct: false, feedback: "Conséquence : les postes terrain passent hors ligne (comme SIGIF 2 au Cameroun ou les salles régionales post-don), détruisant la confiance des acheteurs européens et gaspillant l’investissement initial." },
        { label: "Affecter dès l’An 1 une redevance forestière ou contribution export dédiée aux équipes et à la maintenance.", correct: true, feedback: "Exact. L’Uruguay (SNIG) et le Ghana (redevances Forestry Commission) ont pérennisé leurs systèmes grâce à un financement domestique prévu dès le départ." }
      ]
    },
    questionsMinistry: [
      "Nos bases de récolte, transport, usine et exportation se croisent-elles automatiquement ?",
      "Avons-nous une recette domestique dédiée (redevances) pour financer durablement les équipes et la connexion terrain ?"
    ],
    questionsIndustry: [
      "Nos usines et entrepôts peuvent-ils séparer physiquement les lots destinés à l’UE des lots locaux ?",
      "Sommes-nous connectés aux plateformes sectorielles existantes plutôt que sur des tableurs isolés ?"
    ],
    whatWeDoNotKnow: "La rentabilité à long terme des nouveaux pôles régionaux bois co-financés en Corée n’est pas encore documentée.",
    nextBridge: "Même une chaîne propre et séparée bloque si les preuves ne parviennent pas sans friction aux acheteurs et aux douanes européennes."
  },
  {
    id: "T4",
    num: 4,
    name: "La frontière",
    color: "#1D5B79",
    buyerQuestion: "Les données parviennent-elles à l’acheteur et aux douanes UE ?",
    regCodes: "RDUE art. 4, 9, 33 et guichet UE CSW-CERTEX (Codes internes : 6, H, J)",
    whatBuyerMustProve: "Les importateurs européens déposent la DDR avec les coordonnées GPS sur le portail UE, puis reportent son numéro de référence dans la déclaration en douane. Les marchandises transitant par un voisin exigent une preuve d’origine continue.",
    whyGovRole: "Guichets uniques douaniers, permis phytosanitaires ou CITES électroniques et accords de transit relèvent des infrastructures publiques. Se connecter à des plateformes mondiales existantes coûte bien moins cher que bâtir des liens sur mesure pays par pays.",
    govCanDo: {
      policyLaw: "Adopter des formats internationaux (GeoJSON, ePhyto, eCITES) afin qu’un seul dossier exportateur serve à la fois pour le RDUE, la CITES et les marchés britannique ou américain.",
      publicSystems: "Relier les systèmes de permis forestiers et agricoles au guichet unique douanier national et aux plateformes mondiales.",
      institutions: "Conclure d’abord un protocole bilatéral de vérification d’origine avec un seul pays voisin de transit plutôt qu’attendre un traité régional complet.",
      supportFirms: "Renforcer les autorités CITES et des guichets d’appui pré-embarquement pour les exportateurs."
    },
    privateDoes: [
      "Transmettre aux acheteurs UE des dossiers GPS et de légalité complets avant l’embarquement.",
      "Réaliser des essais d’envoi au format du portail UE avant la haute saison.",
      "Utiliser des manifestes scellés et des registres de transit continus aux frontières."
    ],
    workingTogether: "Tests pilotes douanes–exportateurs vérifiant le transfert fluide des données depuis les logiciels d’entreprise jusqu’aux déclarations des acheteurs européens.",
    casesWorked: [
      { title: "Hub mondial ePhyto", detail: "Une plateforme mondiale partagée pour les certificats phytosanitaires électroniques — bien plus économique que des connexions bilatérales sur mesure.", source: "Systèmes douaniers et légalité, 2026" },
      { title: "Connexions douanières en Afrique australe (SACU)", detail: "Déployées deux pays à la fois avant l’extension régionale, permettant la reconnaissance mutuelle d’opérateurs de confiance.", source: "Systèmes douaniers et légalité, 2026" },
      { title: "Portail de recherche café d’Éthiopie", detail: "Permet aux acheteurs internationaux de consulter les lots de café en ligne et de télécharger directement les contours de parcelles.", source: "Cas de conformité à l’exportation" }
    ],
    casesStruggled: [
      { title: "Retards de licences FLEGT au Viet Nam", mechanism: "Vérifier l’origine légale des bois importés transformés pour la réexportation a retardé la délivrance des licences pendant des années.", warning: "Part élevée de matières en transit sans accord de vérification d’origine." },
      { title: "Lien numérique sans dossiers complets (SACU)", mechanism: "L’interconnexion informatique n’a pas accéléré le dédouanement lorsque les documents des opérateurs restaient incomplets.", warning: "Croire que le logiciel résout l’absence de pièces justificatives en amont." }
    ],
    costs: [
      { item: "Connexion aux hubs mondiaux (ePhyto GeNS / eCITES@ASYCUDA)", range: "113 kUSD déploiement + 40 kUSD/an (eCITES) — bien moins cher que des liens sur mesure", source: "CITES/CNUCED (2020) ; STDF/PG/504 (2023)" },
      { item: "Mise en place informatique DDR (par importateur UE)", range: "5 000 € (PME) – 90 000 € (grande entreprise)", source: "Commission européenne SWD(2021) 326" }
    ],
    quickCheck: {
      prompt: "Mise en situation : un prestataire propose de développer pour 2,5 MUSD une passerelle bilatérale sur mesure vers deux ports européens pour les certificats phytosanitaires et CITES. Quelle est la meilleure décision ?",
      options: [
        { label: "Construire la passerelle sur mesure de 2,5 MUSD vers ces deux ports.", correct: false, feedback: "Conséquence : l’évaluation STDF (2023) montre que les interfaces nationales sur mesure ont souvent coûté plus que tout le budget mondial du Hub ePhyto (1,73 MUSD), tout en isolant le pays des autres partenaires." },
        { label: "Se brancher sur le Hub mondial IPPC ePhyto (GeNS) et le module ouvert eCITES@ASYCUDA.", correct: true, feedback: "Exact. Ces hubs ouverts se connectent à TRACES en UE et ont réduit de 67,5 % les délais CITES au Sri Lanka pour ~113 kUSD de déploiement." }
      ]
    },
    questionsMinistry: [
      "Notre guichet unique douanier échange-t-il déjà les numéros de permis avec les ministères des Forêts et de l’Agriculture ?",
      "Avons-nous un accord bilatéral de vérification d’origine avec le voisin dont le bois ou le cacao traverse nos ports ?"
    ],
    questionsIndustry: [
      "Avons-nous testé un fichier réel avec nos acheteurs européens au format du portail UE ?",
      "Nos permis CITES et certificats phytosanitaires partagent-ils les mêmes identifiants de lot ?"
    ],
    whatWeDoNotKnow: "Les gains exacts de temps de dédouanement issus des connexions douanières bilatérales de la SACU ne sont pas encore mesurés formellement.",
    nextBridge: "Une fois les données transmises proprement à la frontière, la question décisive devient : les acheteurs et l’UE y feront-ils confiance ?"
  },
  {
    id: "T5",
    num: 5,
    name: "Confiance et marchés",
    color: "#5E4B7A",
    buyerQuestion: "Les acheteurs et l’UE y croiront-ils — et le jeu en vaut-il la chandelle ?",
    regCodes: "RDUE art. 10, 11, 29, 30, 31 (Codes internes : 5, 7, 8, A, F)",
    whatBuyerMustProve: "Pour les pays à risque Standard ou Élevé, les acheteurs européens doivent évaluer le risque (art. 10) et le réduire dès qu’il n’est pas négligeable (art. 11). Même pour un pays à risque Faible, toute préoccupation étayée (art. 31) impose une réaction — et une seule alerte crédible d’ONG peut geler toute une filière.",
    whyGovRole: "La réputation nationale est un bien collectif : un seul scandale pénalise tous les exportateurs du pays. Seul l’État peut publier ouvertement concessions et sanctions, donner mandat aux observateurs indépendants, dialoguer avec l’UE sur le classement pays et piloter une cellule rapide de réponse aux plaintes.",
    govCanDo: {
      policyLaw: "Rendre publique la publication des concessions, permis et sanctions ; instaurer une procédure rapide d’enquête sur les préoccupations étayées.",
      publicSystems: "Alimenter des portails ouverts (ex. Open Timber Portal) et transmettre des données forestières vérifiées pour les révisions du classement pays UE.",
      institutions: "Donner un mandat formel aux observateurs indépendants, suivre le taux de réaction du ministère et mener un dialogue structuré avec l’UE.",
      supportFirms: "Co-financer la certification de groupe via des labels reconnus (sans inventer de label national) et appuyer la montée en gamme vers des produits transformés."
    },
    privateDoes: [
      "Recourir à une certification tierce crédible (dont la certification de groupe) pour appuyer l’évaluation des risques — sans jamais la substituer au GPS.",
      "Publier les cartes d’approvisionnement et répondre rapidement aux questions des acheteurs.",
      "Co-financer la promotion sectorielle et la montée en qualité."
    ],
    workingTogether: "Pactes tripartites de transparence (État, filière, société civile) adossés à une cellule capable d’enquêter sous 14 jours sur toute plainte européenne.",
    casesWorked: [
      { title: "Incitations FSC au Gabon et plans d’aménagement du Bassin du Congo", detail: "Les plans d’aménagement approuvés réduisent fortement la déforestation ; le Gabon a atteint ~2,4 M ha certifiés FSC (déc. 2024) grâce à des incitations fiscales, avec des progrès sociaux notables.", source: "Revue certification / Note §9, 2024" },
      { title: "Observation indépendante au Cameroun", detail: "Donner un mandat formel aux observateurs indépendants a nettement accru la réactivité ministérielle face aux infractions constatées.", source: "Revue des réformes de légalité" },
      { title: "Sortie du « carton jaune » pêche en Thaïlande", detail: "Meilleur précédent face à un avertissement commercial UE : des réformes légales, de suivi des navires et de contrôle ont permis de lever le carton jaune et de restaurer l’accès au marché.", source: "Cas de conformité à l’exportation" }
    ],
    casesStruggled: [
      { title: "Attendre d’un label qu’il remplace la loi ou augmente les prix", mechanism: "Les études montrent peu d’effet supplémentaire sur la déforestation lorsque des plans d’aménagement existent déjà, et aucune prime de prix fiable.", warning: "Présenter un certificat comme dispense de géolocalisation ou d’action publique." },
      { title: "Fin de l’APV FLEGT du Cameroun (2025)", mechanism: "Avec le déplacement des exportations de bois vers l’Asie, le levier européen s’est érodé et l’accord a pris fin en novembre 2025.", warning: "Essoufflement des réformes lorsque la part de marché de l’UE recule." },
      { title: "Répondre aux préoccupations étayées (art. 31)", mechanism: "Aucun pays producteur n’a encore de précédent bien documenté de réfutation rapide d’une plainte formelle en UE.", warning: "Attendre la première plainte pour décider qui mène l’enquête." }
    ],
    subPages: {
      credibility: {
        title: "5A. Crédibilité, suivi et réponse aux plaintes",
        summary: "Publier ouvertement concessions et permis, formaliser le rôle des observateurs indépendants et instaurer un protocole d’enquête sous 14 jours avant l’arrivée de la première plainte UE."
      },
      marketStrategy: {
        title: "5B. Dialogue UE et compétitivité sectorielle",
        summary: "Présenter à la Commission européenne des données forestières validées sur le terrain pour le classement pays ; faire monter la filière bois des grumes vers les sciages, placages et menuiseries conformes, en visant le maintien de l’accès au marché."
      }
    },
    costs: [
      { item: "Préparation à la certification FSC", range: "~2,01 USD / hectare (audit initial)", source: "WWF / SFM (2015–2019)" },
      { item: "Audits annuels et maintien FSC", range: "2,64 – 4,16 USD / ha / an (~3,71 USD / m³)", source: "WWF / The Borneo Initiative" },
      { item: "Certification de groupe petits producteurs", range: "240 – 290 USD / producteur (référence groupe)", source: "Senawi et al. / MPOB, Journal of Oil Palm Research (2020–2021)" }
    ],
    quickCheck: {
      prompt: "Mise en situation : des exportateurs demandent au ministère de négocier avec Bruxelles afin que les certificats FSC ou Rainforest Alliance dispensent leurs envois de géolocalisation GPS. Que répondez-vous ?",
      options: [
        { label: "Accepter — une certification tierce sert de « voie verte » légale sous le RDUE.", correct: false, feedback: "Conséquence : selon les Orientations CE C(2026) 3896 (ch. 10), la certification ne remplace JAMAIS la géolocalisation des parcelles, la légalité ni la DDR de l’opérateur — elle appuie seulement l’évaluation et l’atténuation des risques." },
        { label: "Préciser que la certification facilite la gestion du risque, mais que GPS et légalité restent obligatoires.", correct: true, feedback: "Exact. Co-financez la certification de groupe pour aider les PME face aux acheteurs tout en bâtissant la carte 2020 et la géolocalisation." }
      ]
    },
    questionsMinistry: [
      "Qui est chargé d’enquêter et de répondre publiquement sous quelques jours à une préoccupation étayée en UE ?",
      "Préparons-nous des données forestières vérifiées pour dialoguer avec la Commission sur notre niveau de risque ?"
    ],
    questionsIndustry: [
      "En combien de jours pouvons-nous isoler une parcelle signalée par une ONG ?",
      "Utilisons-nous la certification de groupe pour diviser les coûts d’audit des petits producteurs ?"
    ],
    whatWeDoNotKnow: "Le poids concret que les autorités compétentes des États membres accorderont aux réponses gouvernementales lors des premières plaintes.",
    nextBridge: "Les cinq piliers précédents s’effondrent sans coordination entre ministères, financement durable du fonctionnement et travail pragmatique avec les voisins."
  },
  {
    id: "T6",
    num: 6,
    name: "Passer à l’action",
    color: "#2F6F73",
    buyerQuestion: "Qui paie, qui coordonne et qui co-investit ?",
    regCodes: "RDUE art. 30 et Initiative Équipe Europe (Codes internes : C, E, G)",
    whatBuyerMustProve: "Les acheteurs veulent des systèmes qui fonctionnent encore l’an prochain — pas des projets pilotes éphémères. Cela exige coordination interministérielle, financement domestique permanent, crédit accessible aux PME et pilotes concrets avec les voisins.",
    whyGovRole: "Forêts, Agriculture, Foncier, Douanes et Finances doivent avancer ensemble ; les PME peinent à emprunter pour leur mise à niveau ; et l’harmonisation régionale s’enlise sans pilotes bilatéraux ciblés.",
    govCanDo: {
      policyLaw: "Créer un groupe de travail interministériel (ancré à la Primature, à la Présidence ou aux Finances/Commerce) avec des responsabilités claires par agence.",
      publicSystems: "Affecter des recettes nationales pérennes (redevances forestières retenues ou modeste contribution à la tonne exportée) aux salaires et à la maintenance.",
      institutions: "Démarrer la coopération régionale par des pilotes à deux pays et des hubs partagés plutôt que d’attendre un traité régional complet.",
      supportFirms: "Déployer des subventions à coûts partagés modulées par taille d’entreprise et des garanties de crédit bancaire pour éviter la dépendance aux dons."
    },
    privateDoes: [
      "Apporter fonds propres et prêts bancaires aux côtés des subventions publiques.",
      "Co-gérer les contributions sectorielles finançant la traçabilité et l’appui aux producteurs.",
      "Animer des guichets d’aide associatifs pour les PME exportatrices."
    ],
    workingTogether: "Fonds mixtes public–privé (subventions à coûts partagés + garanties partielles de crédit) et comités paritaires gérant les contributions sectorielles.",
    casesWorked: [
      { title: "Projet de diversification arboricole du Ghana", detail: "Subventions modulées selon la taille de l’entreprise exigeant un apport propre et un prêt bancaire couvert par une garantie de crédit.", source: "Appui public à la conformité export" },
      { title: "FOGAPE (Chili) et FAMEX (Tunisie)", detail: "Dispositifs durables de garantie de crédit (FOGAPE) et d’aide à l’export (FAMEX) ayant débloqué le prêt bancaire pour les PME.", source: "Appui public à la conformité export" },
      { title: "Contribution sectorielle en Malaisie", detail: "Une modeste redevance par tonne finance durablement recherche, vulgarisation et services de conformité.", source: "Appui public à la conformité export" }
    ],
    casesStruggled: [
      { title: "Salles régionales de suivi en Amazonie (OTCA)", detail: "Les locaux ont été construits sur dons, mais peu de chercheurs ont été recrutés et les systèmes ont divergé dès la fin des subventions.", warning: "Bâtir sur dons sans aucun budget national de fonctionnement." },
      { title: "Normes régionales sur papier (ASEAN et CEDEAO)", detail: "Normes adoptées au niveau régional mais reconnaissance mutuelle bloquée des années faute de capacités nationales alignées.", warning: "Attendre un traité à 15 pays avant de régler une frontière à deux." }
    ],
    costs: [
      { item: "Composante nationale de suivi forestier (Banque mondiale)", range: "1,54 MUSD (Éthiopie) – 2,49 MUSD (RDC)", source: "Documents projets Banque mondiale (2015–2025)" },
      { item: "Subventions à coûts partagés et garanties PME", range: "50/50 (jusqu’à 71 kUSD) + garantie bancaire moyenne de 65 %", source: "Cadot et al. (2011) ; Cowan et al. (2015)" },
      { item: "Budget national permanent de fonctionnement", range: "Redevances forestières (Ghana FC) ou redevance 16 MYR/t (Malaisie MPOB)", source: "Note forestière Banque mondiale Ghana (2023) ; WEF (2026)" }
    ],
    quickCheck: {
      prompt: "Mise en situation : une organisation régionale propose d’attendre 4 ans pour négocier un traité de traçabilité harmonisé à 15 pays avant de régler les contrôles d’origine avec votre principal voisin de transit. Que montre l’expérience ?",
      options: [
        { label: "Attendre le traité à 15 pays afin que chaque frontière utilise le même logiciel dès le jour 1.", correct: false, feedback: "Conséquence : la norme régionale bois ASEAN de 2020 manquait encore de reconnaissance mutuelle des années plus tard et les salles OTCA ont divergé après la fin du don (BNDES, 2024). Attendre fait manquer l’échéance de décembre 2026." },
        { label: "Lancer d’abord un pilote bilatéral concret avec votre voisin de transit, relié aux hubs mondiaux.", correct: true, feedback: "Exact. La SACU a réussi en connectant les douanes deux pays à la fois (d’abord Afrique du Sud–Eswatini) avant d’élargir à la région." }
      ]
    },
    questionsMinistry: [
      "Les Finances et les Douanes siègent-elles autour de la table avec les Forêts et l’Agriculture ?",
      "Si les financements extérieurs s’arrêtaient demain, quelles briques de notre dispositif continueraient de tourner ?"
    ],
    questionsIndustry: [
      "Quelle part des services partagés une modeste contribution sectorielle pourrait-elle couvrir ?",
      "Les banques locales savent-elles financer les investissements de mise en conformité RDUE ?"
    ],
    whatWeDoNotKnow: "Le niveau optimal de contribution par tonne préservant les revenus des petits producteurs lors de fortes chutes des cours.",
    nextBridge: "Transformez maintenant ces six étapes en plan d’action national — ou testez votre stratégie en République de Ndorana."
  }
];

export const EIGHT_LESSONS_FR = [
  { id: 1, title: "La conformité protège votre marché — elle apporte rarement un meilleur prix", worked: "La Thaïlande a levé son carton jaune pêche UE par des réformes de contrôle et conservé son accès au marché.", struggled: "Les sanctions UE entraînent de lourdes pertes commerciales, tandis que le système indonésien SVLK n’a généré aucune prime fiable.", themes: ["T5"] },
  { id: 2, title: "Les alertes satellites ne marchent que suivies d’actes — et faiblissent sans budget", worked: "Alertes brésiliennes des années 2000 suivies d’inspections et blocages de crédit ; patrouilles communautaires au Pérou.", struggled: "Rebond de la déforestation au Brésil après 2019 et au Guyana dès l’arrêt des paiements externes.", themes: ["T1", "T5", "T6"] },
  { id: 3, title: "Vérifiez sur le terrain — ne vous fiez jamais aux seules autodéclarations", worked: "Les audits indépendants OSINFOR au Pérou ont exposé les infractions et gagné la confiance des acheteurs.", struggled: "Le registre rural autodéclaré brésilien (CAR) s’est rempli de chevauchements faute de validation terrain.", themes: ["T1", "T2", "T3"] },
  { id: 4, title: "Financez les équipes et le fonctionnement, pas seulement le logiciel", worked: "Traçabilité bovine en Uruguay (20 ans) et bois au Ghana financées par des recettes nationales dédiées.", struggled: "Les salles régionales amazoniennes ont perdu leurs équipes dès la fin des dons.", themes: ["T3", "T4", "T6"] },
  { id: 5, title: "Branchez-vous sur les hubs existants ; avancez en région deux pays à la fois", worked: "Adhésion au hub mondial ePhyto ; liaisons douanières SACU déployées paire par paire.", struggled: "La norme régionale bois ASEAN restait sans reconnaissance mutuelle des années après son adoption.", themes: ["T4", "T6"] },
  { id: 6, title: "Regrouper les petits producteurs aide, sans garantir leur maintien à l’export", worked: "Foresterie communautaire au Mexique et Guatemala ; certification de groupe abaissant le coût d’audit.", struggled: "De nombreux petits producteurs non organisés ont tout de même été écartés des chaînes export.", themes: ["T2", "T6"] },
  { id: 7, title: "La qualité de gestion forestière compte plus que l’étiquette", worked: "Les plans d’aménagement approuvés dans le Bassin du Congo ont fortement réduit la déforestation.", struggled: "La certification a apporté peu d’effet additionnel là où des plans solides existaient déjà.", themes: ["T5"] },
  { id: 8, title: "Les unités partagées exigent approvisionnement garanti, demande et discipline fiscale", worked: "Scieries en réseau au Japon ; pôles régionaux bois co-financés en Corée.", struggled: "Des unités subventionnées ont manqué de grumes ; la zone de Nkok a subi un coût fiscal élevé et la suspension de TraCer.", themes: ["T3", "T6"] }
];

export const MARKET_FAILURES_FR = [
  { id: "MF1", name: "Fondations publiques manquantes", desc: "Aucune entreprise ne gagne d’argent en créant une carte forestière officielle 2020 ou un guide légal national — sans l’État, personne ne les produit.", themes: ["T1", "T2", "T5"] },
  { id: "MF2", name: "Chacun attend que l’autre commence", desc: "Ministères, entreprises et pays voisins bloquent parce que chacun attend que les autres investissent en premier.", themes: ["T3", "T4", "T6"] },
  { id: "MF3", name: "Les acheteurs ne peuvent vérifier les preuves", desc: "Faute de pouvoir vérifier la fiabilité d’un dossier fournisseur, l’acheteur européen préfère écarter le fournisseur.", themes: ["T3", "T5"] },
  { id: "MF4", name: "Crédit inaccessible pour les petites entreprises", desc: "PME et coopératives ne trouvent pas de prêts bancaires pour financer cartographie GPS, séparation des lots ou modernisation.", themes: ["T6"] },
  { id: "MF5", name: "Trop cher pour un petit producteur seul", desc: "Le coût de conformité à la tonne reste gérable pour un grand domaine mais écrasant pour les petits producteurs et micro-scieries.", themes: ["T2", "T3"] },
  { id: "MF6", name: "Un seul scandale pénalise tout le pays", desc: "Un acteur fautif ou une plainte restée sans réponse nuit à la réputation de tous les exportateurs nationaux.", themes: ["T5"] },
  { id: "MF7", name: "Failles dans les règles publiques", desc: "Règles floues, failles des petits permis, contrôles faibles et agences sans budget fragilisent les exportateurs sérieux.", themes: ["T2", "T6"] }
];

export const INTERVENTIONS_FR = [
  {
    id: "INT_T1_BASE", name: "Publier une carte forestière 2020 vérifiée sur le terrain", theme: "T1", topic: "Carte de référence et suivi forestier",
    marketFailure: "MF1", responseType: "Bâtir un bien public manquant", stage: "Build", actors: ["forestry_ag", "lands", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Aligner la définition nationale des forêts avec les données satellites mondiales et publier une carte 2020 ouverte et validée sur le terrain.",
    privateRole: "Vérifier les parcelles fournisseurs sur cette carte nationale et signaler les anomalies.",
    jointArrangement: "Groupe technique réunissant ministère des Forêts, cartographes UE/mondiaux et filières.",
    dependsOn: [], costRange: "1,0 M€ – 3,5 M€ / an (système et vérifications terrain)", relatedCases: "Carte nationale 2020 de Côte d’Ivoire",
    warningSigns: "Publier une carte sans contrôle terrain ni procédure de résolution des écarts."
  },
  {
    id: "INT_T1_REG", name: "Lancer la cartographie zone par zone des petits producteurs", theme: "T1", topic: "Géolocalisation et foncier",
    marketFailure: "MF5", responseType: "Moderniser et relier un système public", stage: "Build", actors: ["lands", "forestry_ag", "private"], commodities: ["Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Cartographier des zones entières (contours >4 ha, points ≤4 ha) avec garanties pour les droits fonciers des femmes.",
    privateRole: "Les coopératives mobilisent les producteurs ; les exportateurs co-financent les équipes terrain.",
    jointArrangement: "Le registre public conserve les identifiants officiels tandis que les acheteurs accèdent aux seuls contours de conformité.",
    dependsOn: ["INT_T1_BASE"], costRange: "5 USD – 25 USD / parcelle (références Rwanda, Éthiopie, Ouganda)", relatedCases: "Cartographie systématique Rwanda, Éthiopie, Ouganda",
    warningSigns: "Accepter des autodéclarations non vérifiées (leçon CAR au Brésil)."
  },
  {
    id: "INT_T2_LAW", name: "Publier les grilles légales (8 domaines) sur le répertoire UE/ITC", theme: "T2", topic: "Clarté juridique et répertoire",
    marketFailure: "MF1", responseType: "Adopter un outil existant", stage: "Build", actors: ["forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Publier des listes de contrôle claires pour les huit domaines légaux et déposer les textes officiels sur le répertoire UE/ITC.",
    privateRole: "Utiliser ces grilles pour référencer les fournisseurs et tenir des dossiers complets par lot.",
    jointArrangement: "Atelier juridique ministère–filières vérifiant l’adéquation avec les exigences des acheteurs UE.",
    dependsOn: [], costRange: "Coût faible (assistance technique)", relatedCases: "Subventions juridiques FAO-UE FLEGT",
    warningSigns: "Laisser ouvertes les failles des petits permis tout en durcissant les règles des grandes concessions."
  },
  {
    id: "INT_T2_FORM", name: "Simplifier la formalisation et acheter légal sur le marché public", theme: "T2", topic: "Formalisation et demande locale",
    marketFailure: "MF7", responseType: "Moderniser et relier un système public", stage: "Upgrade", actors: ["forestry_ag", "finance", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Créer une inscription rapide et abordable pour les petits opérateurs et exiger du bois légal vérifié dans la commande publique.",
    privateRole: "Les associations regroupent les dossiers de leurs membres et s’engagent sur un approvisionnement légal.",
    jointArrangement: "La demande publique stable compense le coût de conformité des PME formalisées.",
    dependsOn: ["INT_T2_LAW"], costRange: "Coût administratif et technique modéré", relatedCases: "Commande publique au Pérou ; foresterie communautaire au Mexique",
    warningSigns: "Durcir l’export sans demande légale locale alimente un marché intérieur informel."
  },
  {
    id: "INT_T3_TRAC", name: "Déployer une plateforme nationale de traçabilité croisée", theme: "T3", topic: "Traçabilité et ségrégation",
    marketFailure: "MF3", responseType: "Moderniser et relier un système public", stage: "Upgrade", actors: ["forestry_ag", "customs_trade", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Cattle"],
    govRole: "Opérer une plateforme publique qui croise automatiquement récoltes, transport, entrées en usine et douanes.",
    privateRole: "Enregistrer les lots séparés numériquement et connecter les logiciels d’entreprise.",
    jointArrangement: "Des redevances dédiées financent durablement équipes, maintenance et connexion terrain.",
    dependsOn: ["INT_T1_REG"], costRange: "~6 MUSD d’investissement initial (Uruguay) + budget annuel dédié", relatedCases: "Traçabilité bovine Uruguay ; bois Ghana",
    warningSigns: "Postes terrain hors ligne (SIGIF 2) ou crédits numériques d’usine non vérifiés (Brésil)."
  },
  {
    id: "INT_T3_HUB", name: "Co-financer un centre partagé de séchage et transformation", theme: "T3", topic: "Unités partagées de transformation",
    marketFailure: "MF5", responseType: "Co-investir dans une solution partagée", stage: "Connect and sustain", actors: ["finance", "forestry_ag", "private"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Co-financer des centres partagés uniquement avec des contrats d’approvisionnement légal et une discipline fiscale stricte.",
    privateRole: "Coopératives et PME apportent ~30 % du capital, exploitent l’unité et garantissent la matière première.",
    jointArrangement: "Conseil paritaire financé par des frais d’usage transparents.",
    dependsOn: ["INT_T3_TRAC"], costRange: "~3,7 MUSD au total (~70 % part publique sur 3 ans, Corée)", relatedCases: "Scieries Saiki (Japon) ; pôles bois Corée",
    warningSigns: "Construire des unités aidées avant de sécuriser l’approvisionnement légal ou la transparence fiscale (Nkok)."
  },
  {
    id: "INT_T4_HUB", name: "Relier le guichet unique douanier aux hubs ePhyto et eCITES", theme: "T4", topic: "Douanes et échanges frontaliers",
    marketFailure: "MF2", responseType: "Adopter un outil existant", stage: "Connect and sustain", actors: ["customs_trade", "forestry_ag"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Se brancher sur les hubs mondiaux ePhyto et eCITES et relier permis forestiers/agricoles au guichet unique douanier.",
    privateRole: "Transmettre avant embarquement des dossiers prêts pour les DDR des acheteurs européens.",
    jointArrangement: "Pilote conjoint douanes–exportateurs validant la fluidité jusqu’à la frontière UE.",
    dependsOn: ["INT_T3_TRAC"], costRange: "Faible à modéré (bien moins cher que des liens bilatéraux)", relatedCases: "Hub mondial ePhyto ; portail café Éthiopie",
    warningSigns: "Compter sur le lien informatique pour combler des dossiers papier incomplets en amont."
  },
  {
    id: "INT_T4_BILAT", name: "Conclure un corridor bilatéral de transit et vérification d’origine", theme: "T4", topic: "Chaîne de contrôle transfrontalière",
    marketFailure: "MF2", responseType: "Connecter et pérenniser", stage: "Connect and sustain", actors: ["customs_trade", "regional"], commodities: ["Wood", "Cocoa", "Coffee"],
    govRole: "Signer un accord pratique de vérification d’origine et d’échange de données avec un premier voisin de transit.",
    privateRole: "Transporteurs et ports utilisent des manifestes scellés et continus.",
    jointArrangement: "Pilote bilatéral de reconnaissance mutuelle douanière.",
    dependsOn: ["INT_T4_HUB"], costRange: "Coût modéré de coordination bilatérale", relatedCases: "Connexions douanières SACU paire par paire",
    warningSigns: "Attendre un traité régional complet avant de débloquer une frontière à deux pays."
  },
  {
    id: "INT_T5_MON", name: "Publier les permis, appuyer les observateurs et créer une cellule plaintes", theme: "T5", topic: "Confiance et réponse aux plaintes",
    marketFailure: "MF6", responseType: "Bâtir un bien public manquant", stage: "Build", actors: ["forestry_ag", "coordination", "private"], commodities: ["Wood", "Cocoa", "Coffee", "Oil Palm"],
    govRole: "Publier en ligne concessions et permis, formaliser l’observation indépendante et installer une cellule de réponse sous 14 jours aux préoccupations étayées.",
    privateRole: "Partager les cartes d’approvisionnement et coopérer aux vérifications indépendantes.",
    jointArrangement: "Pacte tripartite de transparence réunissant ministère, filières et société civile.",
    dependsOn: [], costRange: "Coût annuel de fonctionnement faible à modéré", relatedCases: "Observation indépendante Cameroun ; réforme pêche Thaïlande",
    warningSigns: "Attendre la première plainte UE avant de désigner qui mène l’enquête."
  },
  {
    id: "INT_T5_CERT", name: "Co-financer la certification de groupe et dialoguer avec l’UE", theme: "T5", topic: "Certification et dialogue classement pays",
    marketFailure: "MF3", responseType: "Co-investir dans un outil de marché", stage: "Upgrade", actors: ["private", "forestry_ag", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm"],
    govRole: "Co-financer la certification de groupe pour les PME via des labels existants et présenter des données forestières vérifiées à la Commission européenne.",
    privateRole: "Constituer des groupes certifiés et appliquer des plans d’aménagement approuvés.",
    jointArrangement: "Guichet de subventions lié à des engagements d’achat.",
    dependsOn: ["INT_T1_BASE"], costRange: "Subvention à coûts partagés modulée", relatedCases: "Gabon 2,4 M ha FSC ; plans d’aménagement Bassin du Congo",
    warningSigns: "Présenter la certification comme substitut au GPS ou promettre une prime de prix."
  },
  {
    id: "INT_T6_FIN", name: "Déployer subventions modulées, garanties de crédit et redevance pérenne", theme: "T6", topic: "Financement accessible et budget durable",
    marketFailure: "MF4", responseType: "Débloquer le crédit privé", stage: "Connect and sustain", actors: ["finance", "private", "coordination"], commodities: ["Wood", "Cocoa", "Coffee", "Rubber", "Oil Palm", "Soya", "Cattle"],
    govRole: "Lancer subventions à coûts partagés et garanties partielles auprès des banques locales ; dédier une modeste contribution sectorielle aux coûts de fonctionnement.",
    privateRole: "Les entreprises apportent fonds propres et prêts bancaires ; les associations co-gèrent les guichets d’appui.",
    jointArrangement: "Fonds sectoriel public–privé sous contrôle fiduciaire indépendant.",
    dependsOn: [], costRange: "Dimensionné par pays (modèles Ghana / Chili FOGAPE / Tunisie FAMEX)", relatedCases: "Projet arboricole Ghana ; contribution Malaisie",
    warningSigns: "Financer un logiciel ponctuel sans budget pour le personnel ni la maintenance (leçon OTCA)."
  }
];

export const REG_CROSSWALK_FR = [
  { code: "1", topic: "Zéro déforestation (et zéro dégradation pour le bois)", theme: "T1", articles: "Art. 2(3–7), 2(13), 3(a)" },
  { code: "2", topic: "Géolocalisation des parcelles", theme: "T1", articles: "Art. 2(28), 9(1)(d)" },
  { code: "3", topic: "Légalité nationale (huit domaines)", theme: "T2", articles: "Art. 2(40), 3(b)" },
  { code: "4", topic: "Traçabilité et ségrégation physique", theme: "T3", articles: "Art. 9, 10(2)(j)" },
  { code: "5", topic: "Évaluation et atténuation des risques", theme: "T5", articles: "Art. 10, 11, 13" },
  { code: "6", topic: "Déclaration électronique (DDR)", theme: "T4", articles: "Art. 4, 9, 33" },
  { code: "7", topic: "Classement des risques pays", theme: "T5", articles: "Art. 29, Règ. d’exéc. 2025/1093" },
  { code: "8", topic: "Plaintes formelles (préoccupations étayées)", theme: "T5", articles: "Art. 31" },
  { code: "A", topic: "Certification tierce (levier)", theme: "T5", articles: "Orientations C/2026/3896 ch. 10" },
  { code: "B", topic: "Inclusion des petits producteurs et communautés (levier)", theme: "T2", articles: "Art. 30" },
  { code: "C", topic: "Financement de la mise à niveau (levier)", theme: "T6", articles: "Art. 30 / Équipe Europe" },
  { code: "D", topic: "Services et unités partagés (levier)", theme: "T3", articles: "Art. 30" },
  { code: "E", topic: "Coordination interministérielle (levier)", theme: "T6", articles: "Art. 30" },
  { code: "F", topic: "Stratégie marché et compétitivité (levier)", theme: "T5", articles: "Art. 29, 30" },
  { code: "G", topic: "Coopération régionale (levier)", theme: "T6", articles: "Art. 30" },
  { code: "H", topic: "Chaîne de contrôle transfrontalière (levier)", theme: "T4", articles: "Art. 9, 29" },
  { code: "I", topic: "Intégration régionale de la transformation (levier)", theme: "T3", articles: "Art. 30" },
  { code: "J", topic: "Autres régimes commerciaux (CITES, FLEGT, Lacey, R.-U.)", theme: "T4", articles: "Art. 3(b), Considérants" },
  { code: "K", topic: "Formalisation et concurrence loyale locale (levier)", theme: "T2", articles: "Art. 2(40)" }
];

export const NDORANA_CONFIG_FR = {
  intro: {
    country: "République de Ndorana",
    neighbour: "Haute-Kessa (enclavé)",
    context: "Installez-vous au Conseil des ministres de Ndorana — pays côtier fictif d’Afrique centrale qui expédie la moitié de son bois transformé vers l’Europe, tandis que son voisin enclavé Haute-Kessa fait transiter ses grumes par son port. Vous disposez de 3 exercices annuels de 100 unités (les crédits non dépensés ne se reportent pas). Choisissez avec discernement : les réformes se renforcent mutuellement, les accords transfrontaliers mettent un an à porter leurs fruits et les entreprises doivent co-investir.",
    weaknesses: [
      "Aucune carte forestière officielle 2020 ; limites de concessions dépassées",
      "Failles dans les petits permis de coupe",
      "Système de traçabilité financé par dons souvent hors ligne",
      "Les PME ne peuvent financer la certification forestière",
      "Environ la moitié du bois intérieur circule dans l’informel",
      "Impossible de vérifier l’origine des grumes venues de Haute-Kessa",
      "Aucune équipe prête à répondre aux plaintes d’ONG ou d’acheteurs"
    ]
  },
  cards: [
    { id: "N_MAP", theme: "T1", title: "Publier la carte forestière 2020 et vérifier les limites", cost: 25, gov: "Vérifier les concessions sur le terrain et publier la carte 2020.", priv: "Les scieries transmettent les contours fournisseurs.", note: "Débloque toute la valeur de la Traçabilité et du Dialogue UE." },
    { id: "N_PERMIT", theme: "T2", title: "Fermer les failles des petits permis", cost: 15, gov: "Auditer et encadrer les petits permis de coupe.", priv: "Les exportateurs cessent d’acheter des grumes non vérifiées.", note: "Prudence : fragilise les petites scieries sans Commande publique légale." },
    { id: "N_PROC", theme: "T2", title: "Exiger du bois légal dans les marchés publics", cost: 15, gov: "Imposer du bois légal vérifié dans les chantiers publics.", priv: "Les petites scieries se formalisent pour accéder aux marchés d’État.", note: "Protège les PME lorsque les petits permis sont resserrés." },
    { id: "N_TRAC", theme: "T3", title: "Moderniser et croiser la plateforme de traçabilité", cost: 30, gov: "Relier récoltes, transport, entrées en usine et douanes.", priv: "Les usines déclarent les lots séparés en ligne.", note: "Plus efficace avec la Carte 2020 ; faiblit en An 3 sans Budget de fonctionnement !" },
    { id: "N_OPEX", theme: "T6", title: "Affecter des redevances forestières au fonctionnement", cost: 15, gov: "Dédier 10 % des redevances aux équipes et à la connexion terrain.", priv: "La filière règle une modeste redevance de dédouanement électronique.", note: "Maintient la traçabilité en vie quand le don expire en An 3." },
    { id: "N_HUB", theme: "T3", title: "Co-financer un centre partagé de séchage et finition", cost: 30, gov: "Apporter 50 % du capital public pour un centre PME.", priv: "Les PME investissent 30 % et s’engagent sur les grumes.", note: "Exige la Traçabilité (et idéalement l’Accord voisin) pour tourner à plein." },
    { id: "N_BORDER", theme: "T4", title: "Relier guichet unique douanier et eCITES", cost: 20, gov: "Connecter les permis forestiers au guichet unique portuaire.", priv: "Les exportateurs envoient les dossiers avant embarquement.", note: "Fluidifie le passage en Europe dès que les lots sont tracés." },
    { id: "N_NEIGH", theme: "T4", title: "Signer un pacte de transit avec Haute-Kessa", cost: 20, gov: "Vérifier l’origine des grumes de Haute-Kessa à la frontière.", priv: "Les transporteurs utilisent des manifestes d’origine scellés.", note: "Délai d’un an : les effets arrivent au tour SUIVANT la signature !" },
    { id: "N_COMP", theme: "T5", title: "Appuyer les observateurs et la cellule plaintes", cost: 15, gov: "Donner mandat aux observateurs et ouvrir une cellule 14 jours.", priv: "Les exportateurs partagent leurs cartes et coopèrent.", note: "Protège votre crédibilité face à la plainte ONG de l’An 2." },
    { id: "N_CERT", theme: "T5", title: "Subventions pour la certification de groupe", cost: 20, gov: "Couvrir 50 % des coûts d’audit FSC/PEFC en groupe.", priv: "Les PME se regroupent et paient les 50 % restants.", note: "Renforce la confiance des acheteurs et l’inclusion des PME." },
    { id: "N_EU", theme: "T6", title: "Présenter des données vérifiées à l’UE", cost: 15, gov: "Soumettre les données forestières validées à la Commission.", priv: "Les associations co-présentent la feuille de route.", note: "N’a de poids réel que si la Carte forestière 2020 est déjà publiée." }
  ],
  events: {
    1: { title: "Choc An 1 : les acheteurs UE exigent les contours GPS", desc: "Les grands importateurs européens préviennent qu’ils suspendront les commandes des scieries incapables de fournir contours >4 ha et vérification 2020." },
    2: { title: "Choc An 2 : une ONG dépose une plainte formelle en UE", desc: "Une ONG internationale transmet une préoccupation étayée accusant du bois illégal issu de petits permis de Ndorana d’avoir gagné l’Europe." },
    3: { title: "Choc An 3 : le financement extérieur de la traçabilité expire", desc: "Le don de 3 ans qui finançait les serveurs de traçabilité et les postes terrain de Ndorana prend fin aujourd’hui." }
  }
};

export const INTERVENTION_FINANCING_FR = {
  INT_T1_BASE: {
    track: "immediate_12m",
    wbComponent: "Composante 1 : Carte de référence et infrastructure spatiale",
    instrument: "Don / Assistance technique (Équipe Europe, FAO, FEM) ou prêt IPF Banque mondiale",
    budgetBand: "1,0 MUSD – 3,5 MUSD (carte 2020 + suivi forestier)",
    opexRule: "Financer le suivi satellitaire récurrent et le personnel sur le budget national des forêts."
  },
  INT_T1_REG: {
    track: "wb_investment",
    wbComponent: "Composante 1 : Carte de référence et infrastructure spatiale",
    instrument: "Prêt Banque mondiale (IPF / PforR) + co-financement coopératif",
    budgetBand: "5 USD – 25 USD / parcelle (cartographie par zone)",
    opexRule: "Privilégier la cartographie par zone — jusqu’à 30× moins chère que le titre individuel ponctuel."
  },
  INT_T2_LAW: {
    track: "immediate_12m",
    wbComponent: "Gain rapide national / Assistance technique (0–12 mois)",
    instrument: "Juristes ministériels + don d’assistance technique (FAO / ITC)",
    budgetBand: "0,1 MUSD – 0,25 MUSD (grilles légales et dépôt en ligne)",
    opexRule: "Aucun emprunt requis ; clarifie immédiatement les règles pour les acheteurs européens."
  },
  INT_T2_FORM: {
    track: "wb_investment",
    wbComponent: "Composante 4 : Gouvernance légale et demande intérieure",
    instrument: "Décret de commande publique légale + indicateur lié aux résultats Banque mondiale",
    budgetBand: "0,5 MUSD – 2,0 MUSD (registre numérique + sensibilisation)",
    opexRule: "Associer contrôle des petits permis et commande publique légale pour éviter la fuite vers l’informel."
  },
  INT_T3_TRAC: {
    track: "wb_investment",
    wbComponent: "Composante 2 : Traçabilité connectée et systèmes frontaliers",
    instrument: "Prêt Banque mondiale (investissement initial) + redevances forestières dédiées (fonctionnement)",
    budgetBand: "4,0 MUSD – 8,0 MUSD (mise en place initiale, référence Uruguay ~6 MUSD)",
    opexRule: "Ne jamais emprunter pour le fonctionnement permanent — affecter des redevances dès l’An 1."
  },
  INT_T3_HUB: {
    track: "wb_investment",
    wbComponent: "Composante 3 : Compétitivité des PME bois et centres partagés",
    instrument: "Prêt Banque mondiale / finance mixte (50 % État + 20 % local + 30 % capital PME)",
    budgetBand: "3,0 MUSD – 5,0 MUSD par pôle régional (référence Corée ~3,7 MUSD)",
    opexRule: "Exiger des contrats d’approvisionnement légal et des règles fiscales transparentes avant travaux."
  },
  INT_T4_HUB: {
    track: "wb_investment",
    wbComponent: "Composante 2 : Traçabilité connectée et systèmes frontaliers",
    instrument: "Composante facilitation des échanges Banque mondiale + hubs mondiaux ePhyto / eCITES",
    budgetBand: "0,2 MUSD – 1,0 MUSD (connexion aux hubs et guichet unique)",
    opexRule: "Se brancher sur les hubs mondiaux avant de développer des liens bilatéraux sur mesure."
  },
  INT_T4_BILAT: {
    track: "immediate_12m",
    wbComponent: "Composante 2 : Traçabilité connectée et systèmes frontaliers",
    instrument: "Protocole douanier bilatéral + appui régional (modèle SACU)",
    budgetBand: "0,2 MUSD – 0,6 MUSD (pilote bilatéral)",
    opexRule: "Démarrer avec un voisin de transit et prévoir 12 mois ou plus pour le plein effet."
  },
  INT_T5_MON: {
    track: "immediate_12m",
    wbComponent: "Gain rapide national / Assistance technique (0–12 mois)",
    instrument: "Mandat national + co-financement sur dons (Open Timber Portal / observateurs indépendants)",
    budgetBand: "0,2 MUSD – 0,8 MUSD / an",
    opexRule: "Installer la cellule de réponse sous 14 jours avant l’arrivée de la première plainte UE."
  },
  INT_T5_CERT: {
    track: "wb_investment",
    wbComponent: "Composante 3 : Compétitivité des PME bois et centres partagés",
    instrument: "Subventions à coûts partagés + fiscalité forestière allégée pour concessions certifiées (modèle Gabon)",
    budgetBand: "2,0 USD/ha préparation ; 2,6–4,2 USD/ha/an maintien (FSC)",
    opexRule: "Positionner autour de l’accès au marché et de la qualité de gestion — sans promettre de prime de prix."
  },
  INT_T6_FIN: {
    track: "wb_investment",
    wbComponent: "Composante 3 : Compétitivité des PME bois et centres partagés",
    instrument: "Garantie de crédit Banque mondiale + subventions modulées (Ghana / FOGAPE / FAMEX)",
    budgetBand: "5,0 MUSD – 25,0 MUSD (ligne de crédit / garantie selon la taille du pays)",
    opexRule: "Exiger un co-financement bancaire et un apport propre des entreprises pour éviter la dépendance aux dons."
  }
};

export const UNIT_COSTS_BENCHMARKS_FR = [
  { layer: "Cartographie foncière", scope: "Cartographie rurale par zone (Rwanda / Éthiopie / Ouganda)", range: "5–6 USD (Rwanda/Éthiopie) à 25 USD/parcelle (Ouganda)", drivers: "Imagerie aérienne par zone contre 842 USD/parcelle au cas par cas", financing: "Prêt Banque mondiale / Projet foncier", source: "Ali, Deininger & Goldstein (2014, JDE) ; ICR Banque mondiale Ouganda" },
  { layer: "GPS petits producteurs", scope: "Contours de parcelles et profilage (Indonésie)", range: "~12 € (~13 USD) / producteur (5,50–13,50 USD/parcelle)", drivers: "Regroupement coopératif et collecte GPS mobile", financing: "Don / Co-financement filière", source: "Université de Lund (2023) / CSIS–TREEO (2026)" },
  { layer: "Enregistrement producteurs", scope: "Identification numérique des planteurs (Zambie / Global)", range: "22 USD / producteur (contre 225–300 USD sur papier)", drivers: "Registres mobiles contre démarches papier isolées", financing: "Banque mondiale / Assistance technique", source: "Banque mondiale AgriBook / CGAP (2014–2018)" },
  { layer: "Suivi forestier", scope: "Outils nationaux/régionaux de veille forestière (Éthiopie, RDC)", range: "1,54 MUSD (Éthiopie) – 2,49 MUSD (RDC)", drivers: "Contrôles terrain et lien alerte–inspection ; 100–200 kUSD par plan", financing: "Banque mondiale BioCF / FAO", source: "Documents projets Banque mondiale & FAO (2015–2025)" },
  { layer: "Traçabilité nationale", scope: "Plateforme publique de chaîne de contrôle (Uruguay / Ghana)", range: "~6 MUSD investissement initial ; jusqu’à 3× moins cher que des outils séparés", drivers: "Croisements automatiques et connexion terrain ; recettes internes Forestry Commission au Ghana", financing: "Prêt BM (investissement) + Redevances (fonctionnement)", source: "Banque mondiale ICR1535 (2011) ; Note forestière Ghana (2023) ; IDH" },
  { layer: "Hubs frontaliers numériques", scope: "Modules ouverts eCITES@ASYCUDA et Hub IPPC ePhyto", range: "113 kUSD + 40 kUSD/an (eCITES) ; 1,73 MUSD (Hub ePhyto mondial)", drivers: "Hubs cloud ouverts contre passerelles bilatérales coûteuses", financing: "STDF / Facilitation des échanges BM", source: "CITES/CNUCED (2020) ; Évaluation STDF/PG/504 (2023)" },
  { layer: "Transformation bois partagée", scope: "Pôle régional co-financé de séchage et finition (Corée)", range: "~3,76 MUSD au total (~70 % part publique sur 3 ans)", drivers: "50 % État + 20 % local + 30 %+ coopératives ; exige des grumes légales garanties", financing: "Co-financement mixte public–coopératif", source: "Korea Forest Service (2024–2025)" },
  { layer: "Certification forestière (FSC)", scope: "Préparation de concession et audits annuels", range: "2,01 USD/ha préparation ; 2,64–4,16 USD/ha/an (~3,71 USD/m³)", drivers: "Taille de concession, plans d’aménagement, audit de groupe", financing: "Incitations fiscales / Subventions modulées", source: "WWF / SFM / The Borneo Initiative" },
  { layer: "Système DDR importateur UE", scope: "Mise en place informatique unique (par importateur UE)", range: "5 000 € (PME) – 90 000 € (grande entreprise)", drivers: "Complexité de la chaîne et outils de vérification GPS", financing: "Coût privé de l’importateur", source: "Commission européenne SWD(2021) 326" }
];

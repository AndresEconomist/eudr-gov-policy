// 24 Dossiers pays vérifiés (Français — France)
// Synthétisés exclusivement à partir des études primaires, rapports ICR Banque mondiale, évaluations FAO/UE et audits officiels cités dans docs/*.docx.

export const CASE_DOSSIERS_FR = [
  // THÈME 1 : LA TERRE
  {
    id: "T1_CIV_GHA", theme: "T1", country: "Côte d’Ivoire et Ghana",
    title: "Cartographie nationale forêts–cacao 2020",
    sectorYears: "Cacao et forêts · 2014–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Soumettre une carte nationale 2020 ouverte et vérifiée sur le terrain à la validation indépendante du JRC de l’UE lève les litiges satellitaires avant les contrôles douaniers.",
    challenge: "La Côte d’Ivoire et le Ghana fournissent jusqu’à 61 % du cacao mondial, mais l’expansion cacaoyère et l’orpaillage ont accéléré la perte forestière. Les cartes mondiales génériques distinguaient mal le cacao sous ombrage de la forêt naturelle.",
    govDid: "Le BNETD de Côte d’Ivoire a publié une carte nationale 2020 séparant cacao et forêt et l’a soumise à la validation indépendante du Centre commun de recherche (JRC) de l’UE. Au Ghana, la Forestry Commission et le COCOBOD se sont alignés avec l’EFI et la FAO.",
    privateDid: "Les exportateurs et réseaux de vulgarisation ont calé leurs vérifications parcellaires sur ces références nationales, avec l’appui technique du JRC, de l’EFI, de la FAO, de la GIZ et du Royaume-Uni.",
    results: "Le JRC a validé de façon indépendante la carte 2020 de Côte d’Ivoire (Copernicus4GEOGLAM). Dans 13 districts du programme FIP au Ghana, le couvert forestier vérifié a progressé de +1,2 % (de 689 116 ha à 697 585 ha) avec 3,5 MtCO2e évitées.",
    financing: "Le coût isolé des cartes 2020 n’est pas ventilé ; appui de la GIZ, du Royaume-Uni (DESNZ) et d’Équipe Europe. Le programme FIP du Ghana a décaissé 41,89 MUSD en dons SCF.",
    warning: "La couverture nuageuse persistante en zone humide ouest-africaine a faussé les capteurs optiques jusqu’aux audits terrain ; la rotation des équipes projet a aussi ralenti le suivi.",
    sources: [
      { label: "Banque mondiale (2024), ICR Projet Ghana FIP", url: "https://documents1.worldbank.org/curated/en/099122324124519549/pdf/BOSIB1fea7bdc401b1a55d1591d91f5b0a9.pdf" },
      { label: "Thünen Institute / EFI / FAO (2025), Benchmarking des cartes cacao et forêts Ghana–Côte d’Ivoire", url: "https://literatur.thuenen.de/digbib_extern/dn071126.pdf" },
      { label: "Commission européenne JRC (2025), Évaluation du suivi cacao–forêt (JRC142321)", url: "https://zerodeforestationhub.eu/wp-content/uploads/2025/11/JRC142321_01.pdf" }
    ]
  },
  {
    id: "T1_RWA_LTR", theme: "T1", country: "Rwanda",
    title: "Régularisation foncière nationale (LTR) et registre numérique (LAIS)",
    sectorYears: "Foncier rural et urbain · 2008–2021", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "La cartographie participative par zone à partir d’images aériennes a enregistré ~10 à 11,4 millions de parcelles pour moins de 6 USD/parcelle — mais des frais de transfert ruraux trop élevés ont ensuite renvoyé les transactions vers l’informel.",
    challenge: "Forte pression foncière et litiges post-conflit privaient les agriculteurs de sécurité foncière, freinant la conservation des sols et l’accès au crédit.",
    govDid: "Le Rwanda a d’abord unifié son droit foncier et successoral, puis délimité toutes les parcelles par imagerie aérienne avec délais d’opposition publique (2009–2013), délivrant des baux de 99 ans dans le registre numérique LAIS appuyé par ~400 gestionnaires fonciers de secteur.",
    privateDid: "Les communautés ont validé les limites sur le terrain ; les banques ont développé le crédit hypothécaire urbain (2,6 MdUSD) grâce aux titres numériques.",
    results: "11,4 millions sur ~11,5 millions de parcelles délimitées en moins de 3 ans selon la Banque mondiale (10,04 millions / 97 % selon la BAD). Les évaluations d’impact montrent une hausse marquée des investissements de conservation des sols, surtout chez les femmes chefs de ménage.",
    financing: "Environ 40 MUSD de partenaires dont UK DFID ; coût unitaire de ~5–6 USD/parcelle (<5 USD dans Ali et al.). Fonctionnement LAIS financé par budget public et frais d’enregistrement.",
    warning: "Les frais forfaitaires ruraux trop élevés ont poussé les ventes et partages agricoles hors registre ; les règles initiales pénalisaient aussi les femmes en union libre avant correction.",
    sources: [
      { label: "Ali, Deininger & Goldstein (2014), Journal of Development Economics, 110, 262–275", url: "https://openknowledge.worldbank.org/entities/publication/ff4d4172-79c6-5e32-8941-2c8724e4b30f" },
      { label: "Ali, Deininger, Mahofa & Nyakulama (2021), Land Use Policy, 110, 104317", url: "https://ideas.repec.org/a/eee/lauspo/v110y2021ics026483772031214x.html" }
    ]
  },
  {
    id: "T1_PER_PATROL", theme: "T1", country: "Pérou",
    title: "Alertes satellites pour patrouilles communautaires (Loreto) et audits OSINFOR",
    sectorYears: "Forêts et territoires autochtones · 2008–2025", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Fournir des alertes satellites à des gardes communautaires formés et rémunérés a réduit de 52 % la perte forestière dès l’An 1 — et l’ancrage au budget des Finances a pérennisé les audits.",
    challenge: "Le Pérou a perdu ~2,4 millions d’hectares de forêt amazonienne (2001–2019), et le blanchiment de bois illégal menaçait ses engagements commerciaux avec les États-Unis et l’UE.",
    govDid: "Le Pérou a renforcé son régulateur indépendant OSINFOR, lancé le portail national d’alertes GeoBosques et inscrit des hausses pérennes au budget du ministère de l’Économie et des Finances (programme PP0130, +17 M soles).",
    privateDid: "Des observateurs autochtones formés et rémunérés ont patrouillé 76 communautés du Loreto à partir d’alertes mensuelles, remplaçant des rondes bénévoles essoufflées.",
    results: "Un essai contrôlé randomisé (76 communautés, surface moyenne 6 493 ha) a mesuré -8,4 ha de perte forestière par communauté en An 1 (-52 % face au groupe témoin).",
    financing: "L’appui USAID/USFS a débloqué des hausses budgétaires domestiques récurrentes (PP0130, dont 17 M soles supplémentaires) finançant personnel et outils OSINFOR.",
    warning: "L’effet des patrouilles a faibli en An 2 lorsque les incitations externes ont baissé ; des amendes OSINFOR élevées (~50 000 USD) peuvent aussi frapper des communautés exploitées par des intermédiaires.",
    sources: [
      { label: "Slough, Kopas & Urpelainen (2021), PNAS, 118(29), e2015171118", url: "https://www.pnas.org/doi/10.1073/pnas.2015171118" },
      { label: "FAO (2021), Évaluation du programme FAO–UE FLEGT Phase III — Étude Pérou", url: "https://openknowledge.fao.org/server/api/core/bitstreams/0b0d78f2-2caa-40e2-a672-08e2b427fda8/content" }
    ]
  },
  {
    id: "T1_BRA_CAR", theme: "T1", country: "Brésil",
    title: "Registre rural environnemental (CAR / SICAR) : l’écart de validation",
    sectorYears: "Soja, viande bovine et bois · 2008–2025", outcome: "cautionary", evidenceLevel: "Level A",
    takeaway: "Conditionner le crédit rural a fait grimper les inscriptions à 7,65 millions de propriétés — mais avec seulement ~3,3 % validées fin 2024, l’autodéclaration n’a ni stoppé la coupe illégale ni rassuré les acheteurs UE.",
    challenge: "De 2002 à 2009, ~69 % de la déforestation amazonienne survenait sur des terres sans limites publiques enregistrées, empêchant de relier les coupes aux propriétaires.",
    govDid: "Le Brésil a imposé le dépôt de polygones autodéclarés sur la plateforme fédérale SICAR, conditionné le crédit rural subventionné à l’inscription et offert un bonus de taux de 1 % aux dossiers validés.",
    privateDid: "Les grands propriétaires ont engagé des géomètres privés ; des guichets d’aide étatiques (FaleCAR) ont accompagné les corrections tandis que les acheteurs commençaient à filtrer leurs fournisseurs.",
    results: "7,65 millions de propriétés enregistrées en novembre 2024, mais seulement ~3,3 % entièrement validées. L’économétrie spatiale montre que 18–22 % du soja et au moins 17 % du bœuf expédiés vers l’UE (jusqu’à 46 % au Mato Grosso/Pará avec fournisseurs indirects) restaient exposés à la déforestation illégale.",
    financing: "L’État a subventionné l’inscription des petits producteurs (jusqu’à 4 modules fiscaux) ; les budgets fédéraux et étatiques financent SICAR et les équipes de validation.",
    warning: "Faute de blocage automatique, des acteurs opportunistes ont déclaré des polygones sur des aires protégées ; les changements répétés de tutelle ministérielle ont ralenti les vérifications.",
    sources: [
      { label: "Azevedo et al. (2017), PNAS, 114(29), 7653–7658", url: "https://www.pnas.org/doi/10.1073/pnas.1604768114" },
      { label: "Rajão et al. (2020), Science, 369(6501), 246–248", url: "http://www.lagesa.org/wp-content/uploads/documents/Rajao_20_Rotten%20apples_w_SM.pdf" },
      { label: "Lopes et al. / CPI PUC-Rio (2024), Bilan du Code forestier brésilien", url: "https://www.climatepolicyinitiative.org/publication/where-does-brazil-stand-with-the-implementation-of-the-forest-code-2024-edition/" }
    ]
  },

  // THÈME 2 : LE PRODUCTEUR
  {
    id: "T2_IDN_SVLK", theme: "T2", country: "Indonésie",
    title: "Système obligatoire de légalité du bois (SVLK) et licences FLEGT",
    sectorYears: "Bois, contreplaqué et meubles · 2007–2026", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Rendre la vérification légale obligatoire pour toutes les exportations et intégrer des observateurs indépendants a ouvert les premières licences FLEGT au monde — mais les frais d’audit payés par l’entreprise ont exclu les PME.",
    challenge: "L’exploitation illégale exposait les exportations indonésiennes de contreplaqué, meubles et papier aux interdictions du RBUE et des lois américaine et australienne.",
    govDid: "L’Indonésie a instauré un référentiel national multi-acteurs (SVLK) obligatoire pour tout bois exporté, avec codes-barres sur grumes, auditeurs privés accrédités et suivi officiel de la société civile (JPIK).",
    privateDid: "Concessions et usines paient des organismes privés accrédités pour leurs audits de légalité et tiennent les registres de traçabilité.",
    results: "98,7 % à 99 % des surfaces en concession certifiées SVLK dès 2019 et premières licences FLEGT reconnues par l’UE en novembre 2016. Hausse modeste de la valeur des exportations de contreplaqué, mais forte exclusion des micro-entreprises.",
    financing: "19 projets FAO FLEGT-III (1,81 MUSD) complétés par l’appui britannique MFP ; les entreprises financent les audits privés récurrents.",
    warning: "Le financement intégral des audits par les entreprises a évincé de nombreux petits ateliers ; la société civile a aussi relevé un « tourisme d’auditeurs » centré sur la seule forme des permis.",
    sources: [
      { label: "Prasada, Nugroho & Lakner (2022), Forest Policy and Economics, 144", url: "https://ideas.repec.org/a/eee/forpol/v144y2022ics1389934122001617.html" },
      { label: "Maryudi et al. (2021), Forest Policy and Economics", url: "https://www.sciencedirect.com/journal/forest-policy-and-economics" }
    ]
  },
  {
    id: "T2_MEX_CFE", theme: "T2", country: "Mexique",
    title: "Entreprises forestières communautaires (CFE) et PROCYMAF",
    sectorYears: "Bois naturel et foresterie communautaire · 1997–2026", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Des droits forestiers collectifs garantis par la Constitution, associés à un appui technique public piloté par la demande, ont permis à près de 1 000 entreprises communautaires de prospérer.",
    challenge: "Environ 70 % des 55–65 millions d’hectares de forêts mexicaines appartiennent collectivement à des ejidos et communautés autochtones, qui manquaient de plans de gestion et de scieries face à 819 591 ha/an de déforestation (1994–2000).",
    govDid: "Le Mexique a promulgué la Loi forestière durable (2002), créé la Commission nationale forestière décentralisée (CONAFOR, >100 MUSD/an dès 2007) et financé l’appui technique communautaire via PROCYMAF.",
    privateDid: "Environ 992 entreprises forestières communautaires gèrent la coupe et, pour les plus avancées, leurs propres scieries afin de vendre du bois scié légal.",
    results: "Sur 30 entreprises communautaires auditées (surface moyenne 12 269 ha), 29 sur 30 étaient rentables en gestion forestière, 22 sur 30 en exploitation et 18 sur 23 en sciage (222 certificats FSC au niveau national).",
    financing: "Prêts Banque mondiale PROCYMAF I–II et Services environnementaux (dont 80,66 MUSD BIRD et 7,68 MUSD FEM) complétant les budgets pérennes de la CONAFOR (>100 MUSD/an).",
    warning: "14 des 30 entreprises étudiées ont récolté au-dessus de la croissance annuelle en 2011 (53 % à la fois durables et rentables), et leurs coûts unitaires les exposent au bois importé moins cher.",
    sources: [
      { label: "USDA Forest Service & CONAFOR (2015), Community Forestry Enterprises in Mexico", url: "https://research.fs.usda.gov/download/treesearch/48871.pdf" },
      { label: "Blackman, Goff & Rivera Planter (2018), JEEM, 89, 306–333", url: "https://ideas.repec.org/a/eee/jeeman/v89y2018icp306-333.html" },
      { label: "Banque mondiale (2004), ICR Projet PROCYMAF I (Rapport n° 29582)", url: "https://documents1.worldbank.org/curated/en/763291468761379023/pdf/29582.pdf" }
    ]
  },
  {
    id: "T2_ETH_SLLC", theme: "T2", country: "Éthiopie",
    title: "Certification foncière 1er et 2e niveau (FLLC / SLLC) et NRLAIS",
    sectorYears: "Agriculture familiale et foncier rural · 1998–2025", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Délivrer d’abord des certificats d’usage villageois à bas coût — puis ajouter la cartographie GPS (~5,10 USD/parcelle) et un registre open source — a sécurisé plus de 20 millions de parcelles sans privatiser la terre.",
    challenge: "Les redistributions foncières créaient une forte insécurité et des conflits de limites (liés par les autorités locales à 80 % de la criminalité rurale), freinant la plantation d’arbres.",
    govDid: "Des comités villageois participatifs ont délivré des certificats d’usage (FLLC), complétés ensuite par une cartographie aérienne (SLLC via LIFT et REILA) et le registre numérique open source NRLAIS.",
    privateDid: "Les comités villageois arbitrent les limites ; les ménages pauvres manquant de main-d’œuvre ont pu louer leurs terres en sécurité et accéder au microcrédit adossé au SLLC.",
    results: "Environ 20 millions de parcelles enregistrées auprès de 6 millions de ménages en cinq ans (FLLC), suivies de millions de parcelles géoréférencées SLLC avec hausse mesurée des investissements fonciers et locatifs.",
    financing: "FLLC financé localement à très faible coût ; SLLC autour de ~5,10 USD/parcelle avec UK DFID/FCDO (LIFT) et la Finlande (REILA I : 12,8 M€).",
    warning: "De nombreuses parcelles levées ont attendu longtemps leurs certificats imprimés, et l’absence de délimitation préalable des pâturages communaux a favorisé des empiètements.",
    sources: [
      { label: "Deininger, Ali, Holden & Zevenbergen (2008), World Development, 36(10), 1786–1812", url: "https://ideas.repec.org/a/eee/wdevel/v36y2008i10p1786-1812.html" },
      { label: "Deininger, Ali & Alemu (2008/2011), Document de recherche Banque mondiale 4764", url: "https://openknowledge.worldbank.org/entities/publication/6b29a2df-57d4-5b6d-85a8-59e3078986c4" },
      { label: "DFID (2019), Securing Land Rights at Scale", url: "https://www.researchgate.net/publication/333658289_Securing_land_rights_at_scale_Lessons_and_guiding_principles_from_DFID_land_tenure_regularisation_and_land_sector_support_programmes" }
    ]
  },
  {
    id: "T2_LBR_PUP", theme: "T2", country: "Liberia",
    title: "Faille des permis d’usage privé (PUP) et moratoire présidentiel",
    sectorYears: "Foresterie commerciale · 2006–2021", outcome: "cautionary", evidenceLevel: "Level C",
    takeaway: "Durcir les concessions classiques tout en laissant les permis privés sans décret d’application a permis à 63 permis de couvrir 23 % du territoire libérien en deux ans avant un moratoire présidentiel.",
    challenge: "La loi forestière de 2006 imposait des enchères pour les concessions publiques, mais son article 5.6 autorisait des permis d’usage privé (PUP) sans règlement d’application.",
    govDid: "Après le non-respect d’un premier gel par la direction de l’agence forestière (FDA), la Présidente Ellen Johnson Sirleaf a nommé une commission d’enquête indépendante (SIIB, août 2012), pris le décret n° 44 suspendant les PUP et adopté plus tard le règlement 102-21.",
    privateDid: "Un groupe forestier a multiplié les PUP tandis que le prestataire privé de traçabilité a été mis en cause par le SIIB ; la société civile a documenté les abus.",
    results: "L’audit officiel du SIIB a révélé 63 PUP couvrant 2 532 501 hectares — 23 % du pays (~30 % des forêts) — dont 1,46 M ha attribués en quatre mois autour de l’élection de 2011. Le moratoire a stoppé le blanchiment vers l’UE.",
    financing: "Le projet forestier Banque mondiale de suivi (P154114) disposait de 36,7 MUSD (14,1 MUSD / 38,4 % décaissés en avril 2020 après trois ans de retard).",
    warning: "Les premiers indicateurs APV ne vérifiaient que la présence d’un acte foncier et d’une signature, sans contrôler l’authenticité de l’acte ni la conformité environnementale.",
    sources: [
      { label: "Commission indépendante SIIB (2012), Rapport sur les Private Use Permits", url: "https://loggingoff.info/wp-content/uploads/2015/09/517-1.pdf" },
      { label: "Yiah / Chatham House (2012), Private Use Permits in Liberia", url: "https://www.chathamhouse.org/sites/default/files/public/Research/Energy,%20Environment%20and%20Development/1212yiah.pdf" }
    ]
  },

  // THÈME 3 : LA CHAÎNE D’APPROVISIONNEMENT
  {
    id: "T3_URY_SNIG", theme: "T3", country: "Uruguay",
    title: "Traçabilité bovine nationale (SNIG) et abattoirs électroniques (SEIIC)",
    sectorYears: "Viande bovine et élevage · 2001–2025", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Greffer le suivi électronique individuel sur un registre de propriétés existant — et le financer comme bien public universel — a suivi 10,4 M de bovins pendant 20 ans sans exclure les petits éleveurs.",
    challenge: "Une crise de fièvre aphteuse en 2001 a coûté ~730 MUSD et fermé à l’Uruguay (qui exporte ~80 % de sa viande) les marchés exigeants d’Europe et des États-Unis.",
    govDid: "Le ministère de l’Élevage (MGAP) a superposé le bouclage électronique (SNIG) au registre foncier obligatoire DICOSE créé en 1973, passant d’un pilote en 2001 à la couverture universelle en 2011, reliée aux balances électroniques d’abattoirs (SEIIC).",
    privateDid: "Les éleveurs posent les boucles et déclarent les mouvements ; les abattoirs exploitent le SEIIC ; l’institut paritaire INAC gère les audits et la promotion internationale.",
    results: "Couvre ~10,4 millions de bovins et 13 millions d’ovins dans ~50 000 fermes (94 % des terres agricoles), avec ~2,5 millions de boucles posées par an. La part de l’UE dans la valeur exportée est passée de 19 % (2005) à 30,6 % (2011), la BID soulignant aussi l’effet des cours mondiaux.",
    financing: "Lancement financé par prêts Banque mondiale (IBRD-70700 / 74210, 23,2 MUSD décaissés au total ; ~6 MUSD pour le volet SNIG) ; fonctionnement permanent couvert sur budget domestique (MGAP/INAC).",
    warning: "Les éleveurs n’ont pas obtenu de prime de prix automatique pour le simple bouclage, et le modèle est plus exigeant à reproduire dans de grands pays au foncier informel.",
    sources: [
      { label: "Banque mondiale (2011), ICR1535 Projet fièvre aphteuse Uruguay", url: "https://documents1.worldbank.org/curated/en/900811468314987616/pdf/ICR15350P074540e0only0900BOX361515B.pdf" },
      { label: "Banque interaméricaine de développement (2014), IDB-WP-501 Traçabilité viande Uruguay", url: "https://www.econstor.eu/bitstream/10419/115478/1/IDB-WP-501.pdf" },
      { label: "Banque mondiale (2024), Plateformes publiques de traçabilité agroalimentaire (P181430)", url: "https://documents1.worldbank.org/curated/en/099010124154533452/pdf/P1814301bcfa750919f361620f57a835ac.pdf" }
    ]
  },
  {
    id: "T3_GHA_GWTS", theme: "T3", country: "Ghana",
    title: "Système de traçabilité du bois (GWTS) et redevances forestières",
    sectorYears: "Bois et produits dérivés · 2009–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Ancrer la traçabilité au sein de la Forestry Commission — financée en partie par des redevances internes — a permis au Ghana de délivrer les premières licences FLEGT d’Afrique en 2025, au bout de 16 ans.",
    challenge: "Exploitation illégale, sciage artisanal informel et évasion fiscale réduisaient la filière bois formelle alors que l’UE — premier marché du Ghana pour le bois transformé — renforçait ses exigences.",
    govDid: "Le Ghana a maintenu l’interdiction d’exporter des grumes, préparé une politique d’achat public légal et intégré le système numérique GWTS dans la Forestry Commission pour croiser permis de coupe, usines et exportations.",
    privateDid: "525 entreprises bois enregistrées déclarent leurs flux dans GWTS ; la société civile a participé à la gouvernance APV et aux droits communautaires.",
    results: "Premières licences FLEGT d’Afrique opérationnelles en 2025, 525 entreprises enregistrées au T1 2026 et ~27,9 M€ d’exportations de bois vers l’UE en 2025 (~30 % des exportations bois).",
    financing: "Coût informatique isolé non ventilé, mais la Note forestière Banque mondiale (2023) documente un budget FC de 503,5 M GH¢ (~86,5 MUSD en 2020), dont 26,8 % de redevances internes limitant la dépendance aux bailleurs.",
    warning: "Un délai de 15–16 ans est bien trop lent pour le calendrier RDUE, et la traçabilité bois n’a pas enrayé la déforestation liée à l’orpaillage illégal (galamsey).",
    sources: [
      { label: "Parlement européen (2026), Étude sur les APV FLEGT et le RDUE (EXPO_STU(2026)783627)", url: "https://www.europarl.europa.eu/RegData/etudes/STUD/2026/783627/EXPO_STU(2026)783627_EN.pdf" },
      { label: "Banque mondiale (2023), Note forestière pays Ghana (P175989)", url: "https://documents1.worldbank.org/curated/en/099121002072329755/pdf/P1759890df863f00209c030ceea9c881108.pdf" },
      { label: "Forestry Commission of Ghana (2026), Déclaration Forum UE–Ghana", url: "https://fc.gov.gh/flegt-is-rebuilding-trust-in-timber-gyimah-presents-roadmap-for-sustainability-at-eu-ghana-forum-at-cib-nantes/" }
    ]
  },
  {
    id: "T3_KOR_HUB", theme: "T3", country: "République de Corée",
    title: "Pôles régionaux bois co-financés par les coopératives",
    sectorYears: "Transformation PME du bois · 2018–2025", outcome: "worked", evidenceLevel: "Level C",
    takeaway: "Exiger 30 %+ de capital coopératif aux côtés de 50 % de subvention nationale et 20 % locale (~3,76 MUSD par pôle) a maintenu des coûts maîtrisés et filtré les opérateurs sérieux.",
    challenge: "Les petites scieries régionales ne pouvaient financer seules séchoirs et équipements modernes pour valoriser les forêts nationales vers le bois d’œuvre.",
    govDid: "Depuis 2018, le Korea Forest Service (KFS) octroie des subventions d’équipement pour des complexes régionaux sans gérer les usines au quotidien, tout en soutenant la construction publique en bois.",
    privateDid: "Des coopératives locales (comme Hwasun) mobilisent 30 % à 41,7 % de fonds propres, installent les machines et assurent l’exploitation courante.",
    results: "Trois complexes achevés (Jecheon, Chuncheon en 2023, Hwasun en avril 2025 sur 6 600 m²) ; l’autosuffisance bois nationale est passée de 15,1 % (2022) à 17,4 % (2023).",
    financing: "Modèle de base de 5,0 Md KRW (~3,76 MUSD) sur 3 ans : 50 % État, 20 % collectivités, 30 % coopératives (Hwasun a atteint 6,0 Md KRW / ~4,62 MUSD avec capital coopératif additionnel).",
    warning: "Les pôles restent sensibles aux ralentissements du bâtiment intérieur et leur rentabilité à long terme n’est pas encore auditée de façon indépendante.",
    sources: [
      { label: "Korea Forest Service (2024–2025), Auto-évaluations des complexes bois et statistiques nationales", url: "https://english.forest.go.kr/" }
    ]
  },
  {
    id: "T3_GAB_NKOK", theme: "T3", country: "Gabon",
    title: "Zone économique spéciale de Nkok et suspension de TraCer",
    sectorYears: "Enclave de transformation bois · 2010–2025", outcome: "cautionary", evidenceLevel: "Level B",
    takeaway: "Interdiction des grumes + zone industrielle dédiée ont dopé le bois transformé — mais les exonérations sur 10 ans ont dépassé l’impôt du secteur et le contrôle TraCer a été suspendu en 2023.",
    challenge: "Avant 2010, le Gabon exportait surtout des grumes brutes avec seulement 82 unités de transformation locales.",
    govDid: "Le Gabon a interdit l’exportation de grumes (2010) et développé Nkok en PPP avec GSEZ/Arise IIP : terrains viabilisés, guichet unique douanier et larges exonérations d’IS (10 ans à l’origine, ramenées à 5 ans renouvelables en 2021).",
    privateDid: "Des investisseurs majoritairement étrangers ont implanté des usines de placage et contreplaqué ; GSEZ et FRM Gabon ont lancé TraCer Nkok (2018) avec l’ONG Brainforest.",
    results: "Forte hausse des exportations de bois transformé, mais les audits fiscaux montrent que les exonérations ont dépassé les recettes fiscales du secteur et TraCer a été suspendu en 2023 pour irrégularités.",
    financing: "Infrastructures PPP financées avec d’importantes dépenses fiscales (IS, TVA, droits) ; les micro-scieries locales manquaient de capital pour intégrer la zone.",
    warning: "Les enclaves très défiscalisées avec contrôle limité à la seule zone créent un coût budgétaire élevé et un choc de crédibilité dès que le contrôle est suspendu.",
    sources: [
      { label: "Banque mondiale (2024), Gabon Economic Update — Politiques fiscales forestières", url: "https://documents1.worldbank.org/curated/en/099092524143030496/pdf/P181230-20e78193-cbb4-473b-b7c6-2a6fccdafa23.pdf" },
      { label: "Banque mondiale (2026), Rapport de politique fiscale Gabon (P507530)", url: "https://documents1.worldbank.org/curated/en/099091526150531930/pdf/P507530-4126042d-6852-42fc-811f-acd68520ecea.pdf" },
      { label: "OCDE (2022), Dynamiques du développement en Afrique — Filière bois Afrique centrale", url: "https://www.oecd.org/en/publications/2022/05/africa-s-development-dynamics-2022_8e128a8d/full-report/component-10.html" }
    ]
  },

  // THÈME 4 : LA FRONTIÈRE
  {
    id: "T4_IPPC_EPHYTO", theme: "T4", country: "Monde (dont Ouganda, Ghana, Kenya, Maroc, Sénégal)",
    title: "Hub mondial IPPC ePhyto et application gratuite GeNS",
    sectorYears: "Exportations végétales et agricoles · 2011–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Se brancher sur un commutateur mondial partagé (bâti pour 1,73 MUSD au total) a évité à des dizaines de pays de dépenser des millions dans des passerelles bilatérales sur mesure.",
    challenge: "Les certificats phytosanitaires papier entraînaient délais postaux, erreurs, pertes et falsifications, tandis que des liaisons informatiques pays par pays coûtaient trop cher.",
    govDid: "Sous l’égide de la CIPV (IPPC), les États ont harmonisé un format unique et bâti deux biens publics hébergés par l’ONU (UNICC) : le Hub ePhyto et l’application cloud gratuite GeNS.",
    privateDid: "Les exportateurs déposent leurs demandes en ligne auprès de leur agence phytosanitaire, supprimant les envois papier et facilitant la connexion à TRACES en UE.",
    results: "127 pays connectés au Hub en juillet 2023 (75–80 échangeant activement) et 49 pays en développement adoptant GeNS ; le volume mensuel est passé de 7 983 certificats (déc. 2019) à 168 169 (juil. 2023).",
    financing: "Développement global de 1,728 MUSD (don STDF de 1,12 MUSD + 608 kUSD en nature) ; coût d’exploitation mondial passé de ~500 kUSD (2022) à ~900 kUSD (2025). Les pays ayant développé des interfaces sur mesure ont souvent dépassé le budget mondial entier.",
    warning: "Reporter le modèle de financement pérenne post-bailleurs a fragilisé l’exploitation, et les coupures internet locales freinent encore certains bureaux nationaux.",
    sources: [
      { label: "STDF (2023), Évaluation indépendante du projet IPPC ePhyto (STDF/PG/504)", url: "https://www.standardsfacility.org/sites/default/files/STDF_PG_504_Evaluation.pdf" },
      { label: "STDF (2025), Certification électronique SPS : leçons et impacts", url: "https://www.standardsfacility.org/sites/default/files/2025-04/STDF_SPS_eCertification_Web_E.pdf" },
      { label: "Global Alliance for Trade Facilitation (2023), Accélérer la e-certification", url: "https://www.tradefacilitation.org/wp-content/uploads/2024/01/2023-accelerating-ecertification-adoption.pdf" }
    ]
  },
  {
    id: "T4_SACU_CONN", theme: "T4", country: "Afrique australe (SACU — 5 pays)",
    title: "Interconnexion douanière paire par paire et opérateurs agréés (OEA)",
    sectorYears: "Douanes transfrontalières · 2014–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Relier les douanes deux pays à la fois autour d’une référence d’envoi commune a fonctionné — mais sans inclure les agences forestières et agricoles, les permis techniques restent hors ligne.",
    challenge: "Malgré une union douanière, les cinq membres de la SACU exploitaient des systèmes douaniers incompatibles, imposant une double saisie aux frontières.",
    govDid: "Avec l’OMD, la SACU a créé une référence unique d’envoi (UCR, 2015), signé un cadre légal d’échange automatique (Annexe E et déc. 2022), déployé des liens bilatéraux (à commencer par Afrique du Sud–Eswatini) et signé la reconnaissance mutuelle OEA (mai 2023).",
    privateDid: "Les opérateurs agréés bénéficient d’un passage accéléré, mais seuls 176 entreprises détenaient le statut OEA dans les cinq pays mi-2023.",
    results: "Échanges douaniers bilatéraux en temps réel opérationnels adossés à la plateforme SARS (99,76 % de disponibilité) et accord régional OEA signé.",
    financing: "Appui de la Suède (Sida) de 1,4 M€ pour les cinq États ; après le transfert de 2018, les administrations douanières financent la maintenance sur budget national.",
    warning: "Les liaisons uniquement douanières laissent les ministères des Forêts et de l’Agriculture hors circuit, et le numérique ne compense jamais des pièces justificatives manquantes.",
    sources: [
      { label: "OMC (2023), Examen des politiques commerciales SACU (WT/TPR/S/447)", url: "https://www.wto.org/english/tratop_e/tpr_e/s447-01_e.pdf" },
      { label: "SACU (2025), Rapport annuel intégré 2023/24", url: "https://www.sacu.int/uploads/documents/2024%20SACU%20Integrated%20Annual%20Report-150725-125052.pdf" },
      { label: "Eswatini Revenue Service (2018), Rapport annuel 2017/18", url: "https://ers.org.sz/publication-files/1713940123087-ERS_Annual_Report_2017_18.pdf" }
    ]
  },
  {
    id: "T4_LKA_ECITES", theme: "T4", country: "Sri Lanka (référence Afrique : Mozambique)",
    title: "Permis CITES électroniques (eCITES@ASYCUDA)",
    sectorYears: "Permis CITES bois et flore · 2018–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Un module eCITES standard ouvert (~113 kUSD de déploiement, 40 kUSD/an de support) a réduit les délais de permis de 67,5 % — de 5 jours à 39 heures — et s’intègre nativement à SYDONIA/ASYCUDA.",
    challenge: "Les permis CITES papier prenaient 5 à 20 jours, souffraient d’erreurs et de falsifications et empêchaient un suivi en temps réel des quotas d’exportation.",
    govDid: "Le Sri Lanka a déployé en premier (2020) la plateforme ouverte eCITES@ASYCUDA conçue par la CNUCED et la CITES (adoptée ensuite en Afrique par le Mozambique), automatisant demandes, paiements et contrôles douaniers.",
    privateDid: "Exportateurs et transitaires déposent leurs demandes en ligne, réduisant le risque de blocage portuaire.",
    results: "Selon CNUCED ASYCUDA, le délai moyen de délivrance a chuté de 67,5 %, passant de 120 heures (5 jours) en 2020 à 39 heures en 2022 (43 heures en 2023).",
    financing: "Coût standard publié par CNUCED/CITES (2020) : 113 000 USD de déploiement initial et 40 000 USD/an de support, le pays conservant la pleine propriété du code source.",
    warning: "Le permis numérique bloque la fraude documentaire mais ne vérifie pas l’espèce physique du bois ni sa durabilité biologique — les contrôles scientifiques restent indispensables.",
    sources: [
      { label: "CNUCED ASYCUDA (2022–2024), Rapports de déploiement eCITES@ASYCUDA", url: "https://asycuda.org/" },
      { label: "CITES / CNUCED (2020), Barème standard eCITES BaseSolution", url: "https://cites.org/" }
    ]
  },
  {
    id: "T4_VNM_VNTLAS", theme: "T4", country: "Viet Nam",
    title: "Système de légalité VNTLAS et goulot du bois importé",
    sectorYears: "Transformation et réexportation bois · 2018–2026", outcome: "cautionary", evidenceLevel: "Level B",
    takeaway: "Même un exportateur de bois de 16,3 MdUSD n’a comblé que ~40 % de ses écarts APV–VNTLAS en cinq ans — preuve de la difficulté à contrôler les bois bruts importés en transit.",
    challenge: "Cinquième exportateur mondial de produits bois (16,3 MdUSD en 2024), le Viet Nam transforme d’importants volumes de bois brut importé avec sa production locale, compliquant la preuve d’origine.",
    govDid: "Après son APV FLEGT (2018), le Viet Nam a pris les décrets 102/2020 et 120/2024 pour classer le risque des entreprises, simplifier les déclarations d’importation et publier des listes d’espèces et pays.",
    privateDid: "Importateurs, transformateurs et fabricants de meubles soumettent les déclarations d’importation consolidées et appliquent la diligence raisonnée.",
    results: "En 2025, les décrets étaient adoptés mais seuls ~40 % des écarts APV–VNTLAS étaient levés et aucune licence FLEGT n’était encore délivrée à l’approche du RDUE.",
    financing: "L’Allemagne (BMZ/GIZ) a engagé jusqu’à 4,3 M€ (2021–2025) d’appui technique ; les dépenses publiques vietnamiennes ne sont pas ventilées.",
    warning: "Les pays transformant ou faisant transiter du bois de pays voisins font face à des années de blocage sans protocoles bilatéraux d’origine conclus tôt.",
    sources: [
      { label: "USDA FAS (2024), Décret vietnamien 120/2024 sur le VNTLAS (GAIN VM2024-0036)", url: "https://apps.fas.usda.gov/" },
      { label: "OMC (2025/2026), Examen des politiques commerciales de l’UE (WT/TPR/S/492)", url: "https://www.wto.org/english/news_e/news_docs/S492.pdf" },
      { label: "FAO, Viet Nam Timber Legality Assurance System (VNTLAS)", url: "https://www.fao.org/in-action/legal-sustainable-wood-assurance-programme/publication/2/en" }
    ]
  },

  // THÈME 5 : CONFIANCE ET MARCHÉS
  {
    id: "T5_GAB_FSC", theme: "T5", country: "Gabon",
    title: "Taxe de superficie différenciée et objectif de certification FSC",
    sectorYears: "Foresterie industrielle · 2018–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Taxer davantage les concessions non certifiées (1 000 FCFA/ha proposés) tout en allégeant les concessions certifiées (300 FCFA/ha) a hissé le FSC à ~2,4 M ha — même après le report de l’obligation 2022.",
    challenge: "Avec 23,56 M ha de forêts (91,4 % du territoire, 15,68 M ha de production sur 120 concessions), le Gabon voulait rassurer les acheteurs européens tout en préservant les recettes fiscales.",
    govDid: "Le Gabon a annoncé un objectif FSC (reporté de 2022 à 2025), instauré une taxe de superficie « bonus-malus », reconnu FSC et PAFC/PEFC, et lié l’autorisation de vente de grumes au paiement fiscal.",
    privateDid: "Les concessionnaires industriels (dont les membres de l’UFIGA) ont étendu la surface certifiée et aligné PAFC sur le RDUE (sept. 2025).",
    results: "Environ 2,4 millions d’hectares certifiés FSC en décembre 2024 avec des gains de sécurité au travail, tout en restant minoritaires sur les 15,68 M ha de production.",
    financing: "Mécanisme budgétaire « bonus-malus » : les allégements fiscaux sur surfaces certifiées sont compensés par des taux majorés sur surfaces non certifiées.",
    warning: "Fixer une échéance universelle (2022) sans décrets d’application a forcé un report ; les transitions politiques (2023–2024) ont aussi perturbé certains plans d’opérations.",
    sources: [
      { label: "Banque mondiale (2024), Gabon Economic Update — Politiques fiscales forestières", url: "https://documents1.worldbank.org/curated/en/099092524143030496/pdf/P181230-20e78193-cbb4-473b-b7c6-2a6fccdafa23.pdf" },
      { label: "Banque mondiale (2026), Rapport de politique fiscale Gabon (P507530)", url: "https://documents1.worldbank.org/curated/en/099091526150531930/pdf/P507530-4126042d-6852-42fc-811f-acd68520ecea.pdf" },
      { label: "Forest Trends (2024), IDAT Risk Dashboard Gabon", url: "https://www.forest-trends.org/idat_countries/gabon/" }
    ]
  },
  {
    id: "T5_CMR_SNOIE", theme: "T5", country: "Cameroun (comparateurs Bassin du Congo)",
    title: "Observation indépendante externe normalisée (SNOIE)",
    sectorYears: "Bois et forêts · 2001–2021", outcome: "worked", evidenceLevel: "Level D",
    takeaway: "Certifier l’observation indépendante de la société civile selon ISO 9001:2015 a levé les prétextes pour rejeter les rapports de terrain et nettement accru la réactivité ministérielle.",
    challenge: "Le Cameroun a perdu plus de 2 millions d’hectares de couvert arboré (2001–2023) tandis que 55 % de ses exportations forestières visaient des marchés réglementés inquiets de la transparence.",
    govDid: "Le Cameroun a d’abord mandaté des observateurs internationaux (2007–2013, ~14 % des concessions inspectées/an), puis reçu les rapports normalisés de la société civile au MINFOF.",
    privateDid: "L’ONG nationale FODER a lancé le SNOIE (2015), obtenu la certification ISO 9001:2015 (2018) avec un comité d’éthique indépendant et publié ses constats sur l’Open Timber Portal du WRI.",
    results: "Dans le Bassin du Congo, 11 organisations ont publié 482 rapports (346 au Cameroun) ; la revue Chatham House montre une hausse marquée des suites données par le MINFOF après la certification ISO du SNOIE.",
    financing: "Dépendant de financements extérieurs (FCDO/UE) ; en RDC voisine, une mission depuis Kinshasa coûtait ~20 000 USD, conduisant au réseau provincial RENOI pour réduire les coûts.",
    warning: "Les observateurs restent tributaires de publications publiques irrégulières (listes de permis MINFOF longtemps figées), de risques d’intimidation et de la fin des subventions.",
    sources: [
      { label: "Chatham House (2020/2021), Forest Sector Accountability in Cameroon and Ghana", url: "https://www.chathamhouse.org/2020/10/forest-sector-accountability-cameroon-and-ghana" },
      { label: "World Resources Institute (2022), Independent Forest Monitoring in the Congo Basin", url: "https://publications.wri.org/forest-monitoring-congo-basin" },
      { label: "Forest Trends (2024), Tableau de bord risques légalité Cameroun", url: "https://www.forest-trends.org/wp-content/uploads/2022/01/Dashboard-Cameroon_Aug-2024-1-1.pdf" }
    ]
  },
  {
    id: "T5_THA_IUU", theme: "T5", country: "Thaïlande",
    title: "Levée du « carton jaune » pêche INN de l’UE",
    sectorYears: "Pêche maritime et produits de la mer · 2015–2019", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Un carton jaune UE réduit en moyenne les exportations bilatérales de 23 % (et un carton rouge de 83 %) ; une cellule pilotée par le Premier ministre, le suivi satellite des navires et des dialogues jalonnés ont levé l’avertissement en 4 ans.",
    challenge: "La pêche illégale et des abus de travail forcé dans un secteur de 3,56 MdUSD (650 000+ emplois) ont valu à la Thaïlande un carton jaune UE en avril 2015, faisant peser le risque d’un embargo.",
    govDid: "En quelques semaines, la Thaïlande a créé le centre interministériel CCCIF sous le Premier ministre (pêche, marine, douanes, travail), refondu la loi de 1947, généralisé le suivi VMS 24h/24 et ouvert les centres d’inspection PIPO.",
    privateDid: "Les grands transformateurs ont resserré leurs audits fournisseurs pour sauver les contrats européens tandis que des ONG (EJF, HRW) suivaient les droits des équipages.",
    results: "Levée du carton jaune en janvier 2019, évitant le carton rouge (associé à une chute de 83 % des exportations dans le modèle de gravité sur 27 pays ; -23 % en moyenne pour un carton jaune).",
    financing: "UNDP BIOFIN note une enveloppe initiale de 1 000 M THB (~30 MUSD) ; les coûts récurrents des centres PIPO et VMS ont été intégrés aux budgets permanents de l’État.",
    warning: "Les petites embarcations ont subi un choc d’ajustement fort, et des pressions post-2023 pour assouplir la loi rappellent la fragilité politique des acquis.",
    sources: [
      { label: "Étude de gravité mondiale (2024), Economic Impacts of the EU Carding System on Global Fish Trade", url: "https://www.researchgate.net/publication/381870954_Economic_impacts_of_the_European_Union_carding_system_on_global_fish_trade" },
      { label: "IUU Watch (2018), The Impact of the EU IUU Regulation on Seafood Trade", url: "https://www.iuuwatch.eu/wp-content/uploads/2018/02/TDA_report_IUUwatch_LQ.pdf" }
    ]
  },
  {
    id: "T5_GUY_MRVS", theme: "T5", country: "Guyana",
    title: "Suivi forestier national (MRVS) et rebond après l’arrêt des paiements",
    sectorYears: "Forêts et carbone souverain · 2009–2026", outcome: "cautionary", evidenceLevel: "Level A",
    takeaway: "Un suivi satellitaire audité associé à des paiements conditionnels a réduit la perte forestière de 35 % (2010–2015) — mais la déforestation a doublé en 2016–2017 dès la pause des paiements.",
    challenge: "Avec ~88 % de forêts (18–18,9 M ha) et une pression aurifère croissante, le Guyana devait produire des bilans vérifiés pour le partenariat REDD+ de 250 MUSD avec la Norvège.",
    govDid: "La Guyana Forestry Commission a bâti un MRVS annuel complet distinguant les causes (orpaillage, bois, agriculture) avec audits tiers, avant d’émettre des crédits juridictionnels ART-TREES (2022).",
    privateDid: "Des auditeurs indépendants ont vérifié les rapports annuels ; Hess Corporation a signé fin 2022 un contrat de 37,5 M de crédits carbone (15–25 USD/crédit minimum).",
    results: "L’évaluation par contrôle synthétique (Roopsind et al., 2019, PNAS) mesure une baisse de 35 % de la perte forestière en 2010–2015 (12,8 MtCO2 évitées), ouvrant les ventes carbone.",
    financing: "Jusqu’à 250 MUSD engagés par la Norvège en Phase I (>151 MUSD décaissés) ; transition vers le budget national et les revenus carbone.",
    warning: "La permanence s’est révélée fragile : la perte forestière a doublé en 2016–2017 après l’arrêt des paiements conditionnels, confirmant qu’un suivi sans contrôle domestique durable ne suffit pas.",
    sources: [
      { label: "Roopsind, Sohngen & Brandt (2019), PNAS, 116(49), 24492–24499", url: "https://www.pnas.org/doi/10.1073/pnas.1904027116" },
      { label: "Guyana Forestry Commission / GRIF (2014), Rapport final de renforcement institutionnel", url: "https://www.guyanareddfund.org/wp-content/uploads/2023/09/IS-Project-Report-Final-GFC-Component-2014.pdf" }
    ]
  },

  // THÈME 6 : PASSER À L’ACTION
  {
    id: "T6_MYS_MSPO", theme: "T6", country: "Malaisie",
    title: "MSPO obligatoire, redevance sectorielle permanente et grappes de petits producteurs",
    sectorYears: "Huile de palme et petits producteurs · 2015–2026", outcome: "worked", evidenceLevel: "Level B",
    takeaway: "Une redevance légale de 16 MYR/tonne a mis l’office du palmier à l’abri des arbitrages budgétaires annuels et financé des grappes de 1 000–2 000 planteurs, couvrant >87 % des surfaces.",
    challenge: "Le durcissement européen menaçait ~260 353 petits planteurs indépendants (0,99 M ha) incapables de financer seuls audits et cartographie GPS.",
    govDid: "La Malaisie a rendu MSPO obligatoire (2020), lancé MSPO 2.0 aligné sur la date limite 2020 et le portail GeoPalm, et regroupé les petits producteurs en grappes SPOC (1 000–2 000 planteurs) avec prise en charge publique des audits et formations.",
    privateDid: "Plantations et huileries acquittent la redevance légale de 16 MYR/tonne et mènent les audits accrédités sous l’égide du MPOCC.",
    results: "87,4 % (WEF 2026) à 94,4 % (MPOB 2021) des surfaces certifiées — plus du double de l’ISPO indonésien (~40 %) — et reconnaissance européenne du cadre MSPO (la Malaisie restant en Risque standard RDUE).",
    financing: "Recettes permanentes issues de la redevance de 16 MYR/tonne (~64 MUSD/an) complétées par des redevances technologiques.",
    warning: "Des ONG ont questionné l’indépendance d’un schéma piloté par l’État et la filière face à RSPO, et l’encadrement reste tendu (~1 agent MPOB pour 1 500 planteurs).",
    sources: [
      { label: "Forum économique mondial (2026), Institutional Lessons from the Malaysian Palm Oil Board", url: "https://reports.weforum.org/docs/WEF_Institutional_Lessons_from_the_Malaysian_Palm_Oil_Board_for_Strengthening_Indonesias_Palm_Oil_Governance_2026.pdf" },
      { label: "ISIS Malaysia (2024), Policy Brief 2 — Malaysia Data Readiness for EUDR", url: "https://www.isis.org.my/wp-content/uploads/2024/11/Policy-brief-2-Malaysia-data-readiness-for-EUDR_layout2.pdf" },
      { label: "Senawi et al. / MPOB (2020), Journal of Oil Palm Research", url: "https://jopr.mpob.gov.my/" }
    ]
  },
  {
    id: "T6_CHL_FOGAPE", theme: "T6", country: "Chili",
    title: "Fonds de garantie partielle de crédit PME (FOGAPE)",
    sectorYears: "Financement PME et agro-industrie · 2000–présent", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Mettre aux enchères les garanties auprès des banques acceptant la couverture la plus faible a laissé 20–30 % du risque aux prêteurs et généré 0,65 USD de crédit PME réellement additionnel par dollar garanti.",
    challenge: "Les PME chiliennes créaient plus de 50 % des emplois mais manquaient de garanties bancaires pour financer leur mise aux normes export.",
    govDid: "Plutôt que de prêter en direct, le Chili a capitalisé un fonds de garantie partielle (FOGAPE, géré par BancoEstado) adjugeant les quotas aux banques demandant le taux de couverture le plus bas (65 % en moyenne) et excluant celles aux défauts excessifs.",
    privateDid: "28 à 32 banques commerciales sélectionnent les emprunteurs, accordent les crédits et assurent le recouvrement en cas de défaut.",
    results: "L’étude économétrique (Cowan, Drexler & Yañez, 2015) mesure 0,65 USD de crédit net supplémentaire par dollar garanti (0,35 USD de substitution) sans dérive des défauts.",
    financing: "Capitalisé jusqu’à 130 MUSD en 2009 ; les indemnisations et frais de gestion sont couverts par une commission de 1 % à 2 % sur les prêts garantis.",
    warning: "5 à 6 grandes banques absorbent 90 % des garanties, et une garantie générique n’impose pas de mise aux normes environnementales sans critères d’éligibilité dédiés.",
    sources: [
      { label: "Cowan, Drexler & Yañez (2015), Journal of Banking & Finance, 59, 98–110", url: "https://ideas.repec.org/a/eee/jbfina/v59y2015icp98-110.html" },
      { label: "Banque mondiale (2017), Are Public Credit Guarantees Worth the Hype?", url: "https://documents1.worldbank.org/curated/en/431261511201811430/pdf/Are-public-credit-guarantees-worth-the-hype.pdf" }
    ]
  },
  {
    id: "T6_TUN_FAMEX", theme: "T6", country: "Tunisie",
    title: "Subventions à coûts partagés à l’exportation (FAMEX II)",
    sectorYears: "PME exportatrices et agroalimentaire · 2004–2012", outcome: "worked", evidenceLevel: "Level A",
    takeaway: "Rembourser 50 % des plans export validés (jusqu’à ~71 kUSD/entreprise) a accéléré la diversification et la certification des PME — grâce à l’apport préalable de 50 % par l’entreprise.",
    challenge: "Les PME tunisiennes hésitaient à payer d’avance les certifications qualité et études de marché requises pour vendre en Europe.",
    govDid: "Le ministère du Commerce et la Banque mondiale ont géré FAMEX II en remboursant 50 % des plans approuvés (plafond de 100 000 TND / ~71 000 USD) visant nouveaux exportateurs (31 %), nouveaux marchés (49 %) ou nouveaux produits (20 %).",
    privateDid: "Les PME finançaient les autres 50 % sur fonds propres, recrutaient leurs consultants et exécutaient leur plan pluriannuel.",
    results: "Les évaluations d’impact (Cadot et al., 2011) mesurent une forte croissance des exportations et de la diversification à court terme face aux entreprises témoins, l’effet se modérant après la fin du don.",
    financing: "Co-financé par l’État tunisien et la Banque mondiale (EDP II), strictement sur remboursement 50/50.",
    warning: "Exige une gestion indépendante rigoureuse pour éviter l’effet d’aubaine, et les acquis s’essoufflent sans accès au crédit commercial en relais.",
    sources: [
      { label: "Cadot, Fernandes, Gourdon & Mattoo (2011), Evidence from Tunisia's FAMEX II, Banque mondiale", url: "https://openknowledge.worldbank.org/" },
      { label: "Banque mondiale IEG (2014), Evaluation of Targeted Support to SMEs", url: "https://openknowledge.worldbank.org/server/api/core/bitstreams/fde31bad-5fd9-562d-a409-4713f4932b56/content" }
    ]
  },
  {
    id: "T6_ACTO_AMZ", theme: "T6", country: "Bassin amazonien (8 pays OTCA)",
    title: "Salles régionales de suivi forestier (OTCA / Fonds Amazonie)",
    sectorYears: "Suivi forestier régional · 2013–2018", outcome: "cautionary", evidenceLevel: "Level B",
    takeaway: "11,85 MUSD de dons régionaux ont bâti 7 salles d’observation et 7 salles de recherche — mais peu de pays ont recruté les chercheurs prévus et les méthodes ont divergé dès la fin du don.",
    challenge: "Alors que le Brésil disposait de PRODES/DETER (INPE), ses sept voisins amazoniens manquaient de capacités nationales comparables.",
    govDid: "L’OTCA s’est associée à la BNDES (Fonds Amazonie) et à l’INPE pour installer des unités nationales, équiper 7 salles d’observation et 7 salles de recherche et former des techniciens.",
    privateDid: "Ministères publics et INPE ont conduit le projet ; des réseaux indépendants (Amazon Conservation / RAISG) ont ensuite audité la compatibilité réelle des données.",
    results: "Les 14 salles ont été livrées (couvrant ~7,5 M km² sur le papier), mais le recrutement spécialisé a pris du retard et les audits indépendants ont constaté une nouvelle divergence méthodologique après la clôture.",
    financing: "Don non remboursable du Fonds Amazonie de 23,69 M BRL (~11,85 MUSD sur 27,67 M BRL totaux) couvrant matériel et formation — sans budget national contraignant pour les salaires.",
    warning: "Financer bâtiments et matériel par dons régionaux sans sécuriser les salaires nationaux condamne les systèmes à décliner après projet.",
    sources: [
      { label: "Fonds Amazonie / BNDES (2024), Résumé d’évaluation finale Projet 4319576", url: "https://www.amazonfund.gov.br/en/projeto/Monitoring-Forest-Coverage-in-the-Regional-Amazon/" },
      { label: "Fonds Amazonie / CEPALC (2019), Évaluation à mi-parcours (2008–2018)", url: "https://www.fundoamazonia.gov.br/en/" },
      { label: "André & Ramos-Tallada (2025), Document de travail Banque de France n° 998", url: "https://www.banque-france.fr/system/files/2025-07/WP998.pdf" }
    ]
  }
];

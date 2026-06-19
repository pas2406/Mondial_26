// =============================================================================
// Coupe du Monde 2026 — 48 qualifiés et phase de groupes
// -----------------------------------------------------------------------------
// Composition OFFICIELLE issue du tirage au sort final du 5 décembre 2025
// (Washington, D.C.). Les trois pays hôtes ont été pré-placés : Mexique (A),
// Canada (B) et États-Unis (D).
//
// Sources : FIFA (résultats du tirage final) et Al Jazeera (calendrier complet).
//
// Format : { name, code (ISO alpha-2 minuscule pour flagcdn), confederation, group }
// Drapeaux officiels servis par https://flagcdn.com/w80/<code>.png
// =============================================================================

export const CONFEDERATIONS = ['UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC', 'OFC']

export const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

export const teams = [
  // ---- Groupe A ----
  { name: 'Mexique', code: 'mx', confederation: 'CONCACAF', group: 'A' },
  { name: 'Afrique du Sud', code: 'za', confederation: 'CAF', group: 'A' },
  { name: 'Corée du Sud', code: 'kr', confederation: 'AFC', group: 'A' },
  { name: 'Tchéquie', code: 'cz', confederation: 'UEFA', group: 'A' },

  // ---- Groupe B ----
  { name: 'Canada', code: 'ca', confederation: 'CONCACAF', group: 'B' },
  { name: 'Bosnie-Herzégovine', code: 'ba', confederation: 'UEFA', group: 'B' },
  { name: 'Qatar', code: 'qa', confederation: 'AFC', group: 'B' },
  { name: 'Suisse', code: 'ch', confederation: 'UEFA', group: 'B' },

  // ---- Groupe C ----
  { name: 'Brésil', code: 'br', confederation: 'CONMEBOL', group: 'C' },
  { name: 'Maroc', code: 'ma', confederation: 'CAF', group: 'C' },
  { name: 'Haïti', code: 'ht', confederation: 'CONCACAF', group: 'C' },
  { name: 'Écosse', code: 'gb-sct', confederation: 'UEFA', group: 'C' },

  // ---- Groupe D ----
  { name: 'États-Unis', code: 'us', confederation: 'CONCACAF', group: 'D' },
  { name: 'Paraguay', code: 'py', confederation: 'CONMEBOL', group: 'D' },
  { name: 'Australie', code: 'au', confederation: 'AFC', group: 'D' },
  { name: 'Turquie', code: 'tr', confederation: 'UEFA', group: 'D' },

  // ---- Groupe E ----
  { name: 'Allemagne', code: 'de', confederation: 'UEFA', group: 'E' },
  { name: 'Curaçao', code: 'cw', confederation: 'CONCACAF', group: 'E' },
  { name: 'Côte d\'Ivoire', code: 'ci', confederation: 'CAF', group: 'E' },
  { name: 'Équateur', code: 'ec', confederation: 'CONMEBOL', group: 'E' },

  // ---- Groupe F ----
  { name: 'Pays-Bas', code: 'nl', confederation: 'UEFA', group: 'F' },
  { name: 'Japon', code: 'jp', confederation: 'AFC', group: 'F' },
  { name: 'Suède', code: 'se', confederation: 'UEFA', group: 'F' },
  { name: 'Tunisie', code: 'tn', confederation: 'CAF', group: 'F' },

  // ---- Groupe G ----
  { name: 'Belgique', code: 'be', confederation: 'UEFA', group: 'G' },
  { name: 'Égypte', code: 'eg', confederation: 'CAF', group: 'G' },
  { name: 'Iran', code: 'ir', confederation: 'AFC', group: 'G' },
  { name: 'Nouvelle-Zélande', code: 'nz', confederation: 'OFC', group: 'G' },

  // ---- Groupe H ----
  { name: 'Espagne', code: 'es', confederation: 'UEFA', group: 'H' },
  { name: 'Cap-Vert', code: 'cv', confederation: 'CAF', group: 'H' },
  { name: 'Arabie saoudite', code: 'sa', confederation: 'AFC', group: 'H' },
  { name: 'Uruguay', code: 'uy', confederation: 'CONMEBOL', group: 'H' },

  // ---- Groupe I ----
  { name: 'France', code: 'fr', confederation: 'UEFA', group: 'I' },
  { name: 'Sénégal', code: 'sn', confederation: 'CAF', group: 'I' },
  { name: 'Irak', code: 'iq', confederation: 'AFC', group: 'I' },
  { name: 'Norvège', code: 'no', confederation: 'UEFA', group: 'I' },

  // ---- Groupe J ----
  { name: 'Argentine', code: 'ar', confederation: 'CONMEBOL', group: 'J' },
  { name: 'Algérie', code: 'dz', confederation: 'CAF', group: 'J' },
  { name: 'Autriche', code: 'at', confederation: 'UEFA', group: 'J' },
  { name: 'Jordanie', code: 'jo', confederation: 'AFC', group: 'J' },

  // ---- Groupe K ----
  { name: 'Portugal', code: 'pt', confederation: 'UEFA', group: 'K' },
  { name: 'RD Congo', code: 'cd', confederation: 'CAF', group: 'K' },
  { name: 'Ouzbékistan', code: 'uz', confederation: 'AFC', group: 'K' },
  { name: 'Colombie', code: 'co', confederation: 'CONMEBOL', group: 'K' },

  // ---- Groupe L ----
  { name: 'Angleterre', code: 'gb-eng', confederation: 'UEFA', group: 'L' },
  { name: 'Croatie', code: 'hr', confederation: 'UEFA', group: 'L' },
  { name: 'Ghana', code: 'gh', confederation: 'CAF', group: 'L' },
  { name: 'Panama', code: 'pa', confederation: 'CONCACAF', group: 'L' },
]

// Métadonnées par nation : participations (phases finales disputées avant 2026)
// et meilleur résultat historique en Coupe du Monde.
export const teamMeta = {
  // Groupe A
  mx: { participations: 17, best: 'Quart de finale (1970, 1986)', blurb: "Pays hôte pour la troisième fois, le Mexique ouvre le tournoi et reste l'une des nations les plus régulières du Mondial." },
  za: { participations: 3, best: 'Premier tour', blurb: "Les Bafana Bafana, hôtes en 2010, retrouvent la phase finale après une longue absence." },
  kr: { participations: 11, best: 'Demi-finale (2002)', blurb: 'Demi-finaliste à domicile en 2002, la Corée du Sud demeure un poids lourd du football asiatique.' },
  cz: { participations: 1, best: 'Finaliste (1934, 1962, sous la Tchécoslovaquie)', blurb: 'La Tchéquie renoue avec le Mondial, héritière de la Tchécoslovaquie deux fois finaliste.' },

  // Groupe B
  ca: { participations: 2, best: 'Premier tour (1986, 2022)', blurb: "Co-organisateur, le Canada vit un véritable âge d'or de son football." },
  ba: { participations: 1, best: 'Premier tour (2014)', blurb: 'La Bosnie-Herzégovine revient sur la scène mondiale, portée par sa génération offensive.' },
  qa: { participations: 1, best: 'Premier tour (2022)', blurb: 'Hôte en 2022, le Qatar dispute sa première qualification sportive au Mondial.' },
  ch: { participations: 12, best: 'Quart de finale (1934, 1938, 1954)', blurb: 'La Suisse, régulière et organisée, atteint souvent les phases à élimination directe.' },

  // Groupe C
  br: { participations: 22, best: 'Vainqueur (x5)', blurb: 'Seul pays présent à toutes les éditions et recordman de titres avec cinq sacres.' },
  ma: { participations: 6, best: 'Demi-finale (2022)', blurb: 'Premier pays africain demi-finaliste, le Maroc a écrit l\'histoire au Qatar.' },
  ht: { participations: 1, best: 'Premier tour (1974)', blurb: 'Haïti retrouve la Coupe du Monde plus de cinquante ans après sa seule participation.' },
  'gb-sct': { participations: 8, best: 'Premier tour', blurb: "L'Écosse, habituée des phases finales, vise enfin un premier passage en phase à élimination directe." },

  // Groupe D
  us: { participations: 11, best: 'Troisième (1930)', blurb: "Co-organisateurs et qualifiés d'office, les États-Unis veulent confirmer leur progression à domicile." },
  py: { participations: 8, best: 'Quart de finale (2010)', blurb: 'Le Paraguay s\'appuie sur sa solidité défensive légendaire.' },
  au: { participations: 6, best: 'Huitième de finale (2006, 2022)', blurb: 'Les Socceroos, solides et disciplinés, ont franchi le premier tour récemment.' },
  tr: { participations: 2, best: 'Troisième (2002)', blurb: 'Troisième en 2002, la Turquie retrouve le Mondial avec une génération talentueuse.' },

  // Groupe E
  de: { participations: 20, best: 'Vainqueur (x4)', blurb: 'Quadruple championne du monde, l\'Allemagne reste une nation de référence.' },
  cw: { participations: 0, best: 'Première participation', blurb: 'Plus petit territoire jamais qualifié, Curaçao crée la sensation pour sa première Coupe du Monde.' },
  ci: { participations: 3, best: 'Premier tour', blurb: 'Championne d\'Afrique 2023, la Côte d\'Ivoire veut enfin briller au plus haut niveau.' },
  ec: { participations: 4, best: 'Huitième de finale (2006)', blurb: "L'Équateur s'appuie sur une génération talentueuse et athlétique." },

  // Groupe F
  nl: { participations: 11, best: 'Finaliste (1974, 1978, 2010)', blurb: "Trois fois finalistes, les Oranje cherchent toujours leur premier sacre mondial." },
  jp: { participations: 7, best: 'Huitième de finale', blurb: 'Tombeur de l\'Allemagne et de l\'Espagne en 2022, le Japon ne cesse de progresser.' },
  se: { participations: 12, best: 'Finaliste (1958)', blurb: 'Finaliste à domicile en 1958, la Suède retrouve le Mondial avec ambition.' },
  tn: { participations: 6, best: 'Premier tour', blurb: 'Les Aigles de Carthage visent à franchir enfin le premier tour.' },

  // Groupe G
  be: { participations: 14, best: 'Demi-finale (1986, 2018)', blurb: 'Les Diables Rouges, troisièmes en 2018, restent une référence européenne.' },
  eg: { participations: 3, best: 'Premier tour', blurb: 'Les Pharaons portent les espoirs d\'une riche histoire footballistique.' },
  ir: { participations: 6, best: 'Premier tour', blurb: 'L\'Iran, géant du football asiatique, cherche son premier huitième de finale.' },
  nz: { participations: 2, best: 'Premier tour (1982, 2010)', blurb: 'Invaincus en 2010, les All Whites représentent l\'Océanie.' },

  // Groupe H
  es: { participations: 16, best: 'Vainqueur (2010)', blurb: 'Championne du monde 2010, l\'Espagne mise sur la possession et la jeunesse.' },
  cv: { participations: 0, best: 'Première participation', blurb: 'Les Requins Bleus du Cap-Vert disputent leur toute première Coupe du Monde.' },
  sa: { participations: 6, best: 'Huitième de finale (1994)', blurb: 'L\'Arabie saoudite a marqué les esprits en battant l\'Argentine en 2022.' },
  uy: { participations: 14, best: 'Vainqueur (1930, 1950)', blurb: 'Double champion du monde, l\'Uruguay cultive une immense culture footballistique.' },

  // Groupe I
  fr: { participations: 16, best: 'Vainqueur (1998, 2018)', blurb: 'Double championne et finaliste 2022, la France figure parmi les grandes favorites.' },
  sn: { participations: 3, best: 'Quart de finale (2002)', blurb: 'Les Lions de la Teranga visent un nouveau parcours marquant.' },
  iq: { participations: 1, best: 'Premier tour (1986)', blurb: 'L\'Irak retrouve la scène mondiale après quatre décennies d\'attente.' },
  no: { participations: 3, best: 'Huitième de finale (1998)', blurb: 'La Norvège, emmenée par sa nouvelle génération, fait son retour au Mondial.' },

  // Groupe J
  ar: { participations: 18, best: 'Vainqueur (1978, 1986, 2022)', blurb: 'Championne du monde en titre, l\'Argentine arrive en favorite incontournable.' },
  dz: { participations: 4, best: 'Huitième de finale (2014)', blurb: 'L\'Algérie a marqué 2014 par son jeu offensif séduisant.' },
  at: { participations: 7, best: 'Troisième (1954)', blurb: 'Troisième en 1954, l\'Autriche retrouve les sommets avec une équipe ambitieuse.' },
  jo: { participations: 0, best: 'Première participation', blurb: 'La Jordanie dispute la première Coupe du Monde de son histoire.' },

  // Groupe K
  pt: { participations: 8, best: 'Troisième (1966)', blurb: 'Le Portugal aligne une génération dorée et ambitieuse.' },
  cd: { participations: 1, best: 'Premier tour (1974, sous le nom Zaïre)', blurb: 'La RD Congo retrouve le Mondial un demi-siècle après l\'épopée du Zaïre.' },
  uz: { participations: 0, best: 'Première participation', blurb: 'L\'Ouzbékistan décroche une qualification historique pour sa première Coupe du Monde.' },
  co: { participations: 6, best: 'Quart de finale (2014)', blurb: 'La Colombie séduit par son jeu offensif et sa nouvelle génération.' },

  // Groupe L
  'gb-eng': { participations: 16, best: 'Vainqueur (1966)', blurb: "Championne en 1966 et finaliste en 2021 de l'Euro, l'Angleterre vise enfin un second sacre mondial." },
  hr: { participations: 6, best: 'Finaliste (2018)', blurb: 'Finaliste en 2018 et troisième en 2022, la Croatie surperforme régulièrement.' },
  gh: { participations: 4, best: 'Quart de finale (2010)', blurb: 'Les Black Stars ont frôlé la demi-finale en 2010.' },
  pa: { participations: 1, best: 'Premier tour (2018)', blurb: 'Le Panama savoure chaque qualification historique.' },
}

// Helper : adversaires du même groupe
export function getGroupOpponents(code) {
  const team = teams.find((t) => t.code === code)
  if (!team) return []
  return teams.filter((t) => t.group === team.group && t.code !== code)
}

export function getTeamByCode(code) {
  return teams.find((t) => t.code === code)
}

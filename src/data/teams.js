// =============================================================================
// AVERTISSEMENT / DISCLAIMER
// -----------------------------------------------------------------------------
// Les données de QUALIFICATION et la composition des GROUPES ci-dessous sont
// INDICATIVES et À TITRE D'ILLUSTRATION. La phase de groupes officielle de la
// Coupe du Monde 2026 (tirage au sort) ainsi que la liste finale complète des
// 48 qualifiés ne sont pas toutes connues/figées au moment de l'écriture.
// >>> À VÉRIFIER ET METTRE À JOUR AVANT TOUTE PUBLICATION <<<
//
// Seuls les 3 pays hôtes sont qualifiés d'office : USA (us), Canada (ca),
// Mexique (mx). Les autres équipes sont des choix crédibles par confédération.
//
// Format : { name, code (ISO alpha-2 minuscule pour flagcdn), confederation, group }
// Drapeaux officiels servis par https://flagcdn.com/w80/<code>.png
// =============================================================================

export const CONFEDERATIONS = ['UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC', 'OFC']

export const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

export const teams = [
  // ---- Groupe A ----
  { name: 'États-Unis', code: 'us', confederation: 'CONCACAF', group: 'A' },
  { name: 'Pays-Bas', code: 'nl', confederation: 'UEFA', group: 'A' },
  { name: 'Sénégal', code: 'sn', confederation: 'CAF', group: 'A' },
  { name: 'Arabie saoudite', code: 'sa', confederation: 'AFC', group: 'A' },

  // ---- Groupe B ----
  { name: 'Mexique', code: 'mx', confederation: 'CONCACAF', group: 'B' },
  { name: 'Croatie', code: 'hr', confederation: 'UEFA', group: 'B' },
  { name: 'Équateur', code: 'ec', confederation: 'CONMEBOL', group: 'B' },
  { name: 'Maroc', code: 'ma', confederation: 'CAF', group: 'B' },

  // ---- Groupe C ----
  { name: 'Canada', code: 'ca', confederation: 'CONCACAF', group: 'C' },
  { name: 'Belgique', code: 'be', confederation: 'UEFA', group: 'C' },
  { name: 'Uruguay', code: 'uy', confederation: 'CONMEBOL', group: 'C' },
  { name: 'Corée du Sud', code: 'kr', confederation: 'AFC', group: 'C' },

  // ---- Groupe D ----
  { name: 'Argentine', code: 'ar', confederation: 'CONMEBOL', group: 'D' },
  { name: 'Pologne', code: 'pl', confederation: 'UEFA', group: 'D' },
  { name: 'Tunisie', code: 'tn', confederation: 'CAF', group: 'D' },
  { name: 'Australie', code: 'au', confederation: 'AFC', group: 'D' },

  // ---- Groupe E ----
  { name: 'France', code: 'fr', confederation: 'UEFA', group: 'E' },
  { name: 'Colombie', code: 'co', confederation: 'CONMEBOL', group: 'E' },
  { name: 'Nigeria', code: 'ng', confederation: 'CAF', group: 'E' },
  { name: 'Nouvelle-Zélande', code: 'nz', confederation: 'OFC', group: 'E' },

  // ---- Groupe F ----
  { name: 'Brésil', code: 'br', confederation: 'CONMEBOL', group: 'F' },
  { name: 'Suisse', code: 'ch', confederation: 'UEFA', group: 'F' },
  { name: 'Cameroun', code: 'cm', confederation: 'CAF', group: 'F' },
  { name: 'Japon', code: 'jp', confederation: 'AFC', group: 'F' },

  // ---- Groupe G ----
  { name: 'Espagne', code: 'es', confederation: 'UEFA', group: 'G' },
  { name: 'Pérou', code: 'pe', confederation: 'CONMEBOL', group: 'G' },
  { name: 'Côte d\'Ivoire', code: 'ci', confederation: 'CAF', group: 'G' },
  { name: 'Costa Rica', code: 'cr', confederation: 'CONCACAF', group: 'G' },

  // ---- Groupe H ----
  { name: 'Angleterre', code: 'gb-eng', confederation: 'UEFA', group: 'H' },
  { name: 'Chili', code: 'cl', confederation: 'CONMEBOL', group: 'H' },
  { name: 'Ghana', code: 'gh', confederation: 'CAF', group: 'H' },
  { name: 'Iran', code: 'ir', confederation: 'AFC', group: 'H' },

  // ---- Groupe I ----
  { name: 'Allemagne', code: 'de', confederation: 'UEFA', group: 'I' },
  { name: 'Paraguay', code: 'py', confederation: 'CONMEBOL', group: 'I' },
  { name: 'Égypte', code: 'eg', confederation: 'CAF', group: 'I' },
  { name: 'Qatar', code: 'qa', confederation: 'AFC', group: 'I' },

  // ---- Groupe J ----
  { name: 'Portugal', code: 'pt', confederation: 'UEFA', group: 'J' },
  { name: 'Venezuela', code: 've', confederation: 'CONMEBOL', group: 'J' },
  { name: 'Algérie', code: 'dz', confederation: 'CAF', group: 'J' },
  { name: 'Panama', code: 'pa', confederation: 'CONCACAF', group: 'J' },

  // ---- Groupe K ----
  { name: 'Italie', code: 'it', confederation: 'UEFA', group: 'K' },
  { name: 'Bolivie', code: 'bo', confederation: 'CONMEBOL', group: 'K' },
  { name: 'Mali', code: 'ml', confederation: 'CAF', group: 'K' },
  { name: 'Jamaïque', code: 'jm', confederation: 'CONCACAF', group: 'K' },

  // ---- Groupe L ----
  { name: 'Danemark', code: 'dk', confederation: 'UEFA', group: 'L' },
  { name: 'Serbie', code: 'rs', confederation: 'UEFA', group: 'L' },
  { name: 'Afrique du Sud', code: 'za', confederation: 'CAF', group: 'L' },
  { name: 'Irak', code: 'iq', confederation: 'AFC', group: 'L' },
]

// Quelques métadonnées par nation : participations & meilleur résultat (plausibles)
// >>> Valeurs indicatives à vérifier <<<
export const teamMeta = {
  us: { participations: 12, best: 'Demi-finale (1930)', blurb: "Co-organisateurs et qualifiés d'office, les États-Unis veulent confirmer leur progression à domicile." },
  nl: { participations: 11, best: 'Finaliste (1974, 1978, 2010)', blurb: "Trois fois finalistes, les Oranje cherchent toujours leur premier sacre mondial." },
  sn: { participations: 4, best: 'Quart de finale (2002)', blurb: 'Champions d\'Afrique en titre, les Lions de la Teranga visent un nouveau parcours marquant.' },
  sa: { participations: 7, best: 'Huitième de finale (1994)', blurb: 'Habituée des phases finales, l\'Arabie saoudite a marqué les esprits en battant l\'Argentine en 2022.' },
  mx: { participations: 18, best: 'Quart de finale (1970, 1986)', blurb: "Pays hôte historique, le Mexique reste l'une des nations les plus régulières du tournoi." },
  hr: { participations: 7, best: 'Finaliste (2018)', blurb: 'Finaliste en 2018 et troisième en 2022, la Croatie surperforme régulièrement.' },
  ec: { participations: 5, best: 'Huitième de finale (2006)', blurb: "L'Équateur s'appuie sur une génération talentueuse et athlétique." },
  ma: { participations: 7, best: 'Demi-finale (2022)', blurb: 'Premier pays africain demi-finaliste, le Maroc a écrit l\'histoire au Qatar.' },
  ca: { participations: 3, best: 'Phase de groupes (1986, 2022)', blurb: "Co-organisateur, le Canada vit un véritable âge d'or de son football." },
  be: { participations: 14, best: 'Demi-finale (1986, 2018)', blurb: 'Les Diables Rouges, troisièmes en 2018, restent une référence européenne.' },
  uy: { participations: 14, best: 'Vainqueur (1930, 1950)', blurb: 'Double champion du monde, l\'Uruguay cultive une immense culture footballistique.' },
  kr: { participations: 11, best: 'Demi-finale (2002)', blurb: 'Demi-finaliste à domicile en 2002, la Corée du Sud reste un poids lourd asiatique.' },
  ar: { participations: 18, best: 'Vainqueur (1978, 1986, 2022)', blurb: 'Championne du monde en titre, l\'Argentine arrive en favorite incontournable.' },
  pl: { participations: 9, best: 'Troisième (1974, 1982)', blurb: 'La Pologne s\'appuie sur l\'expérience de ses cadres offensifs.' },
  tn: { participations: 6, best: 'Phase de groupes', blurb: 'Les Aigles de Carthage visent à franchir enfin le premier tour.' },
  au: { participations: 6, best: 'Huitième de finale (2006, 2022)', blurb: 'Les Socceroos, solides et disciplinés, ont franchi le premier tour récemment.' },
  fr: { participations: 16, best: 'Vainqueur (1998, 2018)', blurb: 'Double championne et finaliste 2022, la France figure parmi les grandes favorites.' },
  co: { participations: 6, best: 'Quart de finale (2014)', blurb: 'La Colombie séduit par son jeu offensif et sa nouvelle génération.' },
  ng: { participations: 6, best: 'Huitième de finale', blurb: 'Les Super Eagles disposent d\'un réservoir de talents impressionnant.' },
  nz: { participations: 2, best: 'Phase de groupes (1982, 2010)', blurb: 'Invaincus en 2010, les All Whites représentent l\'Océanie.' },
  br: { participations: 22, best: 'Vainqueur (x5)', blurb: 'Seul pays présent à toutes les éditions et recordman de titres avec cinq sacres.' },
  ch: { participations: 12, best: 'Quart de finale (1934, 1938, 1954)', blurb: 'La Suisse, régulière et organisée, atteint souvent les phases à élimination.' },
  cm: { participations: 8, best: 'Quart de finale (1990)', blurb: 'Les Lions Indomptables ont ouvert la voie aux exploits africains en 1990.' },
  jp: { participations: 7, best: 'Huitième de finale', blurb: 'Tombeur de l\'Allemagne et de l\'Espagne en 2022, le Japon ne cesse de progresser.' },
  es: { participations: 16, best: 'Vainqueur (2010)', blurb: 'Championne du monde 2010, l\'Espagne mise sur la possession et la jeunesse.' },
  pe: { participations: 5, best: 'Quart de finale (1970)', blurb: 'Le Pérou s\'appuie sur une ferveur populaire intacte.' },
  ci: { participations: 3, best: 'Phase de groupes', blurb: 'Championne d\'Afrique 2023, la Côte d\'Ivoire veut briller au plus haut niveau.' },
  cr: { participations: 6, best: 'Quart de finale (2014)', blurb: 'Le Costa Rica a créé la sensation en 2014 en atteignant les quarts.' },
  'gb-eng': { participations: 16, best: 'Vainqueur (1966)', blurb: "Championne en 1966 et demi-finaliste en 2018, l'Angleterre vise enfin un second titre." },
  cl: { participations: 9, best: 'Finaliste (1962)', blurb: 'Le Chili, troisième en 1962 à domicile, cherche à retrouver les sommets.' },
  gh: { participations: 4, best: 'Quart de finale (2010)', blurb: 'Les Black Stars ont frôlé la demi-finale en 2010.' },
  ir: { participations: 6, best: 'Phase de groupes', blurb: 'L\'Iran, géant du football asiatique, cherche son premier huitième de finale.' },
  de: { participations: 20, best: 'Vainqueur (x4)', blurb: 'Quadruple championne du monde, l\'Allemagne reste une nation de référence.' },
  py: { participations: 8, best: 'Quart de finale (2010)', blurb: 'Le Paraguay s\'appuie sur sa solidité défensive légendaire.' },
  eg: { participations: 3, best: 'Phase de groupes', blurb: 'Les Pharaons portent les espoirs d\'une riche histoire footballistique.' },
  qa: { participations: 2, best: 'Phase de groupes (2022)', blurb: 'Hôte en 2022, le Qatar poursuit son développement footballistique.' },
  pt: { participations: 9, best: 'Troisième (1966)', blurb: 'Le Portugal aligne une génération dorée et ambitieuse.' },
  ve: { participations: 1, best: 'Première participation', blurb: 'La Vinotinto disputerait sa toute première phase finale de Coupe du Monde.' },
  dz: { participations: 5, best: 'Huitième de finale (2014)', blurb: 'L\'Algérie a marqué 2014 par son jeu offensif séduisant.' },
  pa: { participations: 2, best: 'Phase de groupes (2018)', blurb: 'Le Panama savoure chaque qualification historique.' },
  it: { participations: 19, best: 'Vainqueur (x4)', blurb: 'Quadruple championne du monde, l\'Italie veut renouer avec les phases finales.' },
  bo: { participations: 4, best: 'Phase de groupes', blurb: 'La Bolivie compte sur l\'altitude et sa ferveur pour surprendre.' },
  ml: { participations: 1, best: 'Première participation', blurb: 'Les Aigles du Mali disputeraient leur première Coupe du Monde.' },
  jm: { participations: 2, best: 'Phase de groupes (1998)', blurb: 'Les Reggae Boyz visent une seconde qualification marquante.' },
  dk: { participations: 7, best: 'Quart de finale (1998)', blurb: 'Le Danemark, solide collectivement, vise les phases finales.' },
  rs: { participations: 13, best: 'Quatrième (1930, 1962)', blurb: 'La Serbie (héritière de la Yougoslavie) possède une belle tradition technique.' },
  za: { participations: 4, best: 'Phase de groupes', blurb: 'Les Bafana Bafana renouent avec les grands rendez-vous.' },
  iq: { participations: 2, best: 'Phase de groupes (1986)', blurb: 'L\'Irak veut retrouver la scène mondiale après des décennies.' },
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

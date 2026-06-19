// Palmarès de la Coupe du Monde de la FIFA — 22 finales de 1930 à 2022.
// Données réelles et historiques.
// Champions multiples : Brésil (5), Allemagne (4), Italie (4), Argentine (3),
// Uruguay (2), France (2), Espagne (1), Angleterre (1).

export const palmares = [
  { year: 1930, host: 'Uruguay', winner: 'Uruguay', winnerCode: 'uy', runnerUp: 'Argentine', runnerUpCode: 'ar', score: '4–2' },
  { year: 1934, host: 'Italie', winner: 'Italie', winnerCode: 'it', runnerUp: 'Tchécoslovaquie', runnerUpCode: 'cz', score: '2–1 a.p.' },
  { year: 1938, host: 'France', winner: 'Italie', winnerCode: 'it', runnerUp: 'Hongrie', runnerUpCode: 'hu', score: '4–2' },
  { year: 1950, host: 'Brésil', winner: 'Uruguay', winnerCode: 'uy', runnerUp: 'Brésil', runnerUpCode: 'br', score: '2–1' },
  { year: 1954, host: 'Suisse', winner: 'Allemagne de l\'Ouest', winnerCode: 'de', runnerUp: 'Hongrie', runnerUpCode: 'hu', score: '3–2' },
  { year: 1958, host: 'Suède', winner: 'Brésil', winnerCode: 'br', runnerUp: 'Suède', runnerUpCode: 'se', score: '5–2' },
  { year: 1962, host: 'Chili', winner: 'Brésil', winnerCode: 'br', runnerUp: 'Tchécoslovaquie', runnerUpCode: 'cz', score: '3–1' },
  { year: 1966, host: 'Angleterre', winner: 'Angleterre', winnerCode: 'gb-eng', runnerUp: 'Allemagne de l\'Ouest', runnerUpCode: 'de', score: '4–2 a.p.' },
  { year: 1970, host: 'Mexique', winner: 'Brésil', winnerCode: 'br', runnerUp: 'Italie', runnerUpCode: 'it', score: '4–1' },
  { year: 1974, host: 'Allemagne de l\'Ouest', winner: 'Allemagne de l\'Ouest', winnerCode: 'de', runnerUp: 'Pays-Bas', runnerUpCode: 'nl', score: '2–1' },
  { year: 1978, host: 'Argentine', winner: 'Argentine', winnerCode: 'ar', runnerUp: 'Pays-Bas', runnerUpCode: 'nl', score: '3–1 a.p.' },
  { year: 1982, host: 'Espagne', winner: 'Italie', winnerCode: 'it', runnerUp: 'Allemagne de l\'Ouest', runnerUpCode: 'de', score: '3–1' },
  { year: 1986, host: 'Mexique', winner: 'Argentine', winnerCode: 'ar', runnerUp: 'Allemagne de l\'Ouest', runnerUpCode: 'de', score: '3–2' },
  { year: 1990, host: 'Italie', winner: 'Allemagne de l\'Ouest', winnerCode: 'de', runnerUp: 'Argentine', runnerUpCode: 'ar', score: '1–0' },
  { year: 1994, host: 'États-Unis', winner: 'Brésil', winnerCode: 'br', runnerUp: 'Italie', runnerUpCode: 'it', score: '0–0 (3–2 t.a.b.)' },
  { year: 1998, host: 'France', winner: 'France', winnerCode: 'fr', runnerUp: 'Brésil', runnerUpCode: 'br', score: '3–0' },
  { year: 2002, host: 'Corée du Sud / Japon', winner: 'Brésil', winnerCode: 'br', runnerUp: 'Allemagne', runnerUpCode: 'de', score: '2–0' },
  { year: 2006, host: 'Allemagne', winner: 'Italie', winnerCode: 'it', runnerUp: 'France', runnerUpCode: 'fr', score: '1–1 (5–3 t.a.b.)' },
  { year: 2010, host: 'Afrique du Sud', winner: 'Espagne', winnerCode: 'es', runnerUp: 'Pays-Bas', runnerUpCode: 'nl', score: '1–0 a.p.' },
  { year: 2014, host: 'Brésil', winner: 'Allemagne', winnerCode: 'de', runnerUp: 'Argentine', runnerUpCode: 'ar', score: '1–0 a.p.' },
  { year: 2018, host: 'Russie', winner: 'France', winnerCode: 'fr', runnerUp: 'Croatie', runnerUpCode: 'hr', score: '4–2' },
  { year: 2022, host: 'Qatar', winner: 'Argentine', winnerCode: 'ar', runnerUp: 'France', runnerUpCode: 'fr', score: '3–3 (4–2 t.a.b.)' },
]

// Pays organisateurs ayant accueilli plusieurs éditions (récapitulatif).
export const hostsCount = [
  { country: 'Mexique', code: 'mx', times: 3, years: '1970, 1986, 2026' },
  { country: 'Italie', code: 'it', times: 2, years: '1934, 1990' },
  { country: 'France', code: 'fr', times: 2, years: '1938, 1998' },
  { country: 'Brésil', code: 'br', times: 2, years: '1950, 2014' },
  { country: 'Allemagne', code: 'de', times: 2, years: '1974, 2006' },
  { country: 'États-Unis', code: 'us', times: 2, years: '1994, 2026' },
]

// Quelques faits marquants sur l'histoire de la compétition.
export const keyFacts = [
  { label: 'Première édition', value: '1930 en Uruguay — 13 équipes participantes' },
  { label: 'Édition 2026', value: '23ᵉ édition — 1ʳᵉ à 48 équipes et à 3 pays hôtes (Canada, Mexique, USA)' },
  { label: 'Pays le plus titré', value: 'Brésil — 5 sacres et seule nation présente à toutes les éditions' },
  { label: 'Pays le plus organisateur', value: 'Mexique — 3 éditions accueillies (1970, 1986, 2026)' },
  { label: 'Plus large victoire en finale', value: 'Brésil 5–2 Suède (1958)' },
  { label: 'Tenant du titre', value: 'Argentine — championne en 2022 au Qatar' },
]

// Nombre de titres par nation (pour le récapitulatif)
export const titlesCount = [
  { country: 'Brésil', code: 'br', titles: 5, years: '1958, 1962, 1970, 1994, 2002' },
  { country: 'Allemagne', code: 'de', titles: 4, years: '1954, 1974, 1990, 2014' },
  { country: 'Italie', code: 'it', titles: 4, years: '1934, 1938, 1982, 2006' },
  { country: 'Argentine', code: 'ar', titles: 3, years: '1978, 1986, 2022' },
  { country: 'France', code: 'fr', titles: 2, years: '1998, 2018' },
  { country: 'Uruguay', code: 'uy', titles: 2, years: '1930, 1950' },
  { country: 'Angleterre', code: 'gb-eng', titles: 1, years: '1966' },
  { country: 'Espagne', code: 'es', titles: 1, years: '2010' },
]

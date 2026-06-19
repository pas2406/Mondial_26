// Récompenses par édition de la Coupe du Monde.
// - goldenBall : Ballon d'Or adidas (meilleur joueur du tournoi), officiel depuis 1982.
// - topAssist  : meilleur(s) passeur(s) de l'édition.
//   La FIFA ne fournit pas de récompense officielle du meilleur passeur ; les
//   décomptes de passes décisives ne sont fiables qu'à partir de 2006 et varient
//   selon les fournisseurs (source utilisée ici : besoccer.com). Avant 2006 :
//   non comptabilisé. Lorsque plusieurs joueurs sont à égalité, ils sont tous listés.
//
// Sources : FIFA (Golden Ball) ; besoccer.com (classements de passes par édition).

export const awards = [
  { year: 1982, host: 'Espagne', goldenBall: 'paolo-rossi', topAssist: null },
  { year: 1986, host: 'Mexique', goldenBall: 'diego-maradona', topAssist: null },
  { year: 1990, host: 'Italie', goldenBall: 'salvatore-schillaci', topAssist: null },
  { year: 1994, host: 'États-Unis', goldenBall: 'romario', topAssist: null },
  { year: 1998, host: 'France', goldenBall: 'ronaldo', topAssist: null },
  { year: 2002, host: 'Corée du Sud / Japon', goldenBall: 'oliver-kahn', topAssist: null },
  {
    year: 2006, host: 'Allemagne', goldenBall: 'zinedine-zidane',
    topAssist: { count: 4, players: ['francesco-totti'] },
  },
  {
    year: 2010, host: 'Afrique du Sud', goldenBall: 'diego-forlan',
    topAssist: { count: 3, players: ['kaka', 'thomas-muller', 'dirk-kuyt', 'mesut-ozil', 'bastian-schweinsteiger'] },
  },
  {
    year: 2014, host: 'Brésil', goldenBall: 'lionel-messi',
    topAssist: { count: 4, players: ['juan-cuadrado'] },
  },
  {
    year: 2018, host: 'Russie', goldenBall: 'luka-modric',
    topAssist: { count: 2, players: [], note: '16 joueurs à égalité (2 passes) — aucun leader détaché' },
  },
  {
    year: 2022, host: 'Qatar', goldenBall: 'lionel-messi',
    topAssist: { count: 3, players: ['bruno-fernandes', 'harry-kane', 'ivan-perisic', 'lionel-messi', 'antoine-griezmann'] },
  },
]

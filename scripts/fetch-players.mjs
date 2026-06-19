// Récupère photo + bio (Wikipédia FR) pour chaque joueur récompensé.
// Source : API REST de Wikipédia (résumés), https://fr.wikipedia.org/api/rest_v1/
// Exécuté ponctuellement pour générer src/data/players.js — pas au runtime.

const PLAYERS = [
  // Ballons d'Or
  { id: 'paolo-rossi', country: 'Italie', code: 'it', titles: ['Paolo Rossi (football)'] },
  { id: 'diego-maradona', country: 'Argentine', code: 'ar', titles: ['Diego Maradona'] },
  { id: 'salvatore-schillaci', country: 'Italie', code: 'it', titles: ['Salvatore Schillaci'] },
  { id: 'romario', country: 'Brésil', code: 'br', titles: ['Romário'] },
  { id: 'ronaldo', country: 'Brésil', code: 'br', titles: ['Ronaldo (football, 1976)', 'Ronaldo (football)'] },
  { id: 'oliver-kahn', country: 'Allemagne', code: 'de', titles: ['Oliver Kahn'] },
  { id: 'zinedine-zidane', country: 'France', code: 'fr', titles: ['Zinedine Zidane'] },
  { id: 'diego-forlan', country: 'Uruguay', code: 'uy', titles: ['Diego Forlán', 'Diego Forlan'] },
  { id: 'lionel-messi', country: 'Argentine', code: 'ar', titles: ['Lionel Messi'] },
  { id: 'luka-modric', country: 'Croatie', code: 'hr', titles: ['Luka Modrić', 'Luka Modric'] },
  // Meilleurs passeurs
  { id: 'francesco-totti', country: 'Italie', code: 'it', titles: ['Francesco Totti'] },
  { id: 'kaka', country: 'Brésil', code: 'br', titles: ['Kaká', 'Kaká (football, 1982)'] },
  { id: 'thomas-muller', country: 'Allemagne', code: 'de', titles: ['Thomas Müller'] },
  { id: 'dirk-kuyt', country: 'Pays-Bas', code: 'nl', titles: ['Dirk Kuyt'] },
  { id: 'mesut-ozil', country: 'Allemagne', code: 'de', titles: ['Mesut Özil'] },
  { id: 'bastian-schweinsteiger', country: 'Allemagne', code: 'de', titles: ['Bastian Schweinsteiger'] },
  { id: 'juan-cuadrado', country: 'Colombie', code: 'co', titles: ['Juan Cuadrado'] },
  { id: 'bruno-fernandes', country: 'Portugal', code: 'pt', titles: ['Bruno Fernandes (football, 1994)', 'Bruno Fernandes'] },
  { id: 'harry-kane', country: 'Angleterre', code: 'gb-eng', titles: ['Harry Kane'] },
  { id: 'ivan-perisic', country: 'Croatie', code: 'hr', titles: ['Ivan Perišić', 'Ivan Perisic'] },
  { id: 'antoine-griezmann', country: 'France', code: 'fr', titles: ['Antoine Griezmann'] },
]

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function fetchSummary(lang, title) {
  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/` + encodeURIComponent(title)
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mondial26/1.0 (educational project)' } })
      if (res.status === 429) { await sleep(800 * (attempt + 1)); continue }
      if (!res.ok) return null
      const data = await res.json()
      if (data.type === 'disambiguation') return null
      return data
    } catch {
      await sleep(500)
    }
  }
  return null
}

const out = []
for (const p of PLAYERS) {
  let data = null
  // 1) Wikipédia FR (bios en français), 2) repli EN
  for (const lang of ['fr', 'en']) {
    for (const t of p.titles) {
      data = await fetchSummary(lang, t)
      await sleep(450)
      if (data && (data.thumbnail || data.extract)) break
    }
    if (data && (data.thumbnail || data.extract)) break
  }
  if (!data) {
    console.error('!! Introuvable :', p.id)
    continue
  }
  out.push({
    id: p.id,
    name: data.title,
    country: p.country,
    code: p.code,
    description: data.description || '',
    bio: data.extract || '',
    photo: data.originalimage?.source || data.thumbnail?.source || '',
    thumb: data.thumbnail?.source || '',
    wiki: data.content_urls?.desktop?.page || '',
  })
  console.error('ok :', p.id, '->', data.title, data.thumbnail ? '(photo)' : '(SANS PHOTO)')
}

process.stdout.write(JSON.stringify(out, null, 2))

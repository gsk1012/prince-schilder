export const photos = {
  binnen: '/photos/binnenschilderwerk.webp',
  hero: '/photos/hero-kamer.webp',
  indoor: '/photos/indoor.webp',
  canal: '/photos/grachtenpanden.webp',
  paper: '/photos/paper.webp',
  plaster: '/photos/plaster.webp',
  details: '/photos/kleine-klussen.webp',
}

// Breedte van het grote bestand; van elke foto staat er ook een 800px-versie naast (naam-800.webp).
const widths = { '/photos/hero-kamer.webp': 1800, '/photos/grachtenpanden.webp': 1800 }
export function srcSet(src) {
  if (!src?.startsWith('/photos/')) return undefined
  return `${src.replace('.webp', '-800.webp')} 800w, ${src} ${widths[src] || 1200}w`
}

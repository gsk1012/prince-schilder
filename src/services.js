import { photos } from './photos'

export const services = [
  ['binnenschilderwerk', 'Binnenschilderwerk', 'Van een matte woonkamerwand tot de glans op een trapleuning. We herstellen de ondergrond en schilderen muren, plafonds, deuren en kozijnen.', photos.binnen],
  ['buitenschilderwerk', 'Buitenschilderwerk', 'Regen en zon laten hun sporen na op het houtwerk van Amsterdamse panden. We bekijken de staat van uw gevel, ramen en deuren en adviseren over herstel en de juiste verflaag.', photos.canal],
  ['behangen', 'Behangen', 'Van vliesbehang tot patroonbehang: we maken de wand glad, lijnen het patroon uit en werken de randen bij kozijnen en stopcontacten zorgvuldig af.', photos.paper],
  ['stucwerk', 'Stucwerk & afwerking', 'Een vlakke muur vormt de basis voor verf of behang. We bespreken met u of een gladde wand of een subtiele structuur beter bij de ruimte past.', photos.plaster],
  ['kleine-klussen', 'Kleine klussen', 'Een deur bijwerken, plinten plaatsen of een kitrand vernieuwen. Geef bij uw aanvraag aan wat u graag wilt laten aanpakken.', photos.details],
]

// De stalen op de muur en op de werkbon horen bij elkaar.
export const coats = {
  binnenschilderwerk: '#c9d3c4',
  buitenschilderwerk: '#355343',
  behangen: '#d3b37e',
  stucwerk: '#e8e1d2',
  'kleine-klussen': '#a7b3b0',
  anders: '#fffcf6',
}

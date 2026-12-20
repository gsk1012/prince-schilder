import { Signature } from './Navbar'
import { links } from './links'

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div className="foot-brand">
          <Signature />
          <p>Schildersbedrijf voor binnen- en buitenschilderwerk, behangen en stucwerk. Voor particulieren, VvE’s en bedrijven in Amsterdam en Noord-Holland.</p>
        </div>
        <div className="foot-col">
          <h2>Contact</h2>
          <a href="tel:+31638138585">06 38 13 85 85</a>
          <a href="mailto:gsinghkaur1012@gmail.com">gsinghkaur1012@gmail.com</a>
          <a className="foot-cta" href="#offerte">Offerte aanvragen</a>
        </div>
        <div className="foot-col">
          <h2>Werkgebied</h2>
          <p>Amsterdam</p>
          <p>Noord-Holland</p>
          <p>Advies aan huis op afspraak</p>
        </div>
        <nav className="foot-col" aria-label="Voettekst">
          <h2>Navigatie</h2>
          {links.map(([id, label]) => <a key={id} href={'#'+id}>{label}</a>)}
        </nav>
      </div>
      <div className="wrap foot-base">
        <span>© {new Date().getFullYear()} Prince Schilder en Klusbedrijf · KvK 92911056 · <a href="/privacy.html">Privacybeleid</a></span>
        <a href="https://bluestardevelopment.nl" target="_blank" rel="noopener noreferrer">Gebouwd door BlueStar Development</a>
      </div>
    </footer>
  )
}

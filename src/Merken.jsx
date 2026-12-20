import './merken.css'

const brands = [['Gamma', '/logos/gamma.svg'], ['Praxis', '/logos/praxis.png'], ['Engelsverf', '/logos/engels.png'], ['ProCoatings', '/logos/procoatings.png']]

// De leveranciers als stukjes afplaktape op de muur, met het logo erop gedrukt.
export default function Merken() {
  return (
    <section className="brands" aria-label="Materialen van onder andere Gamma, Praxis, Engelsverf en ProCoatings">
      <ul className="brands-tape">
        {brands.map(([name, logo]) => (
          <li key={name}><img src={logo} alt={name} loading="lazy" /></li>
        ))}
      </ul>
    </section>
  )
}

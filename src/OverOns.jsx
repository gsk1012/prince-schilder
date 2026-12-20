import Verfstreek from './Verfstreek'
import { Photo } from './Hero'
import { photos } from './photos'

export default function OverOns() {
  return (
    <section id="over-ons" className="about">
      <div className="wrap space">
        <div className="craft">
          <h2>De hand van <span>de <Verfstreek>schilder</Verfstreek></span></h2>
          <p>Gurdeep Singh werkt al ruim twintig jaar als schilder. In 2021 begon hij Prince Schilder in Amsterdam. Inmiddels hebben we meer dan vijftig woningen opgeleverd.</p>
          <p>Bij een oude paneeldeur kijken we eerst waar de lak nog goed hecht. We halen losse lagen weg, vullen beschadigingen en schuren de profielen met de hand. Zo blijven ook de fijne randen van het hout zichtbaar.</p>
          <a className="action donker" href="#hoe-het-werkt">Onze werkwijze</a>
        </div>
        <figure className="review">
          <div className="werkfoto">
            <Photo src={photos.details} alt="Een schilder lakt de plint langs een paneeldeur" />
          </div>
          <figcaption>
            <blockquote>“Gurdeep heeft onze woonkamer perfect geschilderd. Strak werk, op tijd opgeleverd en echt een vakman.”</blockquote>
            <p>Layla Bouabid <span>Amsterdam-Oost</span></p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

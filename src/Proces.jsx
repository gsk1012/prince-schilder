import Verfstreek from './Verfstreek'
import './process-layers.css'

const coats = ['Kale muur', 'Grondverf', 'Eindlaag']

const steps = [
  ['De aanvraag', 'Laat ons weten waar u woont en wat u wilt laten schilderen. We reageren binnen één werkdag.',
    'Wat vermeld ik bij mijn aanvraag?', 'Bij binnenwerk helpt het als u het aantal kamers en de geschatte afmetingen noemt. Voor buitenwerk horen we graag om welke verdieping en hoeveel kozijnen het gaat.'],
  ['Advies bij u thuis', 'We bekijken het houtwerk en de muren, bespreken de afwerking en de planning en maken een vrijblijvende offerte.',
    'Moet ik al een kleur hebben gekozen?', 'Dat hoeft niet. We kunnen samen bekijken hoe de kleur past bij de vloer, het houtwerk en het daglicht in de ruimte. Het advies aan huis is gratis.'],
  ['Aan de slag', 'We bereiden de ondergrond voor, schilderen en lopen bij de oplevering samen met u het werk na.',
    'Wat doe ik met mijn meubels?', 'Bespreek tijdens het huisbezoek welke meubels kunnen blijven staan en wat er verplaatst moet worden. Zo weet u vooraf welke ruimte we nodig hebben.'],
]

export default function Proces() {
  return (
    <section id="hoe-het-werkt" className="wrap space process layers">
      <div className="process-head">
        <h2>Zo <Verfstreek>werken</Verfstreek> we</h2>
        <a className="action" href="#offerte">Offerte aanvragen</a>
      </div>
      <ol>
        {steps.map(([title, text, question, answer], i) => (
          <li key={title}>
            <div className="layer">
              <span className="layer-name">{coats[i]}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
            <div className="process-faq">
              <h4>{question}</h4>
              <p>{answer}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

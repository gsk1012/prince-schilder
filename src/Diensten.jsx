import { useRef, useState } from 'react'
import { Photo } from './Hero'
import Gereedschap from './Gereedschap'
import Verfstreek from './Verfstreek'
import { coats, services } from './services'
import './verfstalen.css'

export default function Diensten({ choose }) {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(0)
  const loaded = useRef(new Set())

  function photoLoaded(index) {
    loaded.current.add(index)
    if (active === index) setVisible(index)
  }

  function show(index, button) {
    setActive(index)
    if (loaded.current.has(index)) setVisible(index)
    // Op een telefoon kan het dichtklappende staal de nieuwe kop omhoog duwen.
    requestAnimationFrame(() => {
      if (button.getBoundingClientRect().top < document.querySelector('.mast').offsetHeight) {
        button.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
    })
  }

  return (
    <section id="diensten" className="services" aria-labelledby="werkzaamheden">
      <div className="wrap">
        <h2 id="werkzaamheden">Onze <Verfstreek>diensten</Verfstreek></h2>
        <div className="stalenboek" style={{ '--open-rij': active + 1 }}>
          <ul>
            {services.map(([id, title, text], index) => {
              const open = active === index
              const dark = id === 'buitenschilderwerk'
              return (
                <li key={id} className="dienst" style={{ '--coat': coats[id], '--inkt': dark ? 'var(--cream)' : 'var(--ink)' }}>
                  <h3>
                    <button type="button" aria-expanded={open} aria-disabled={open}
                      aria-controls={id} onClick={e => !open && show(index, e.currentTarget)}>
                      <Gereedschap id={id} />
                      {title}
                      <svg className="dienst-pijl" viewBox="0 0 32 26" aria-hidden="true">
                        <path d="M2 14Q13 12 29 13M19 3Q24 9 29 13L18 23"
                          stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </button>
                  </h3>
                  <div id={id} hidden={!open} className="dienst-info dienst-tekst">
                    <p>{text}</p>
                    <a className={dark ? 'action' : 'action donker'} href="#offerte"
                      aria-label={`Offerte aanvragen voor ${title.toLowerCase()}`} onClick={() => choose(id)}>
                      Offerte aanvragen
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
          <figure className="dienst-foto" style={{ '--coat': coats[services[visible][0]] }}>
            <div className="afdruk">
              {services.map(([id, title, , photo], index) =>
                <Photo key={id} src={photo} alt={`${title} door Prince Schilder in Amsterdam`} aria-hidden={index !== visible}
                  onLoad={() => photoLoaded(index)} />
              )}
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}

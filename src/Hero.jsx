import Verfstreek from './Verfstreek'
import { useState } from 'react'
import { photos, srcSet } from './photos'
import './kamer.css'

export function Photo({ src, alt = '', sizes = '(max-width: 820px) 100vw, 50vw', ...props }) {
  return <img {...props} src={src} srcSet={srcSet(src)} sizes={sizes} alt={alt} loading="lazy"
    onError={e => {
      const fallback = new URL(photos.hero, document.baseURI).href
      if (e.currentTarget.src !== fallback) {
        e.currentTarget.alt = ''
        e.currentTarget.removeAttribute('srcset')
        e.currentTarget.src = fallback
      }
    }} />
}

const paints = [
  { name: 'Saliegroen', sample: '#99a68e', ink: '#203d33', light: .07 },
  { name: 'Zandsteen', sample: '#e5cda9', ink: '#51402f', light: .36 },
  { name: 'Delftsblauw', sample: '#86a4bc', ink: '#203849', light: .14 },
  { name: 'Terracotta', sample: '#ce805f', ink: '#623426', light: .18 },
  { name: 'Oudroze', sample: '#d3a1a0', ink: '#513038', light: .3 },
]

function Room({ paint }) {
  return (
    <div className="kamer">
      <div className="kamer-beeld">
        <img src={photos.hero} srcSet={srcSet(photos.hero)} sizes="(max-width: 820px) 100vw, 60vw" fetchPriority="high" width="1800" height="1013"
          alt={`Amsterdamse kamer met hoge ramen en een houten schilderstrap. Muurkleur ${paint.name.toLowerCase()}.`} />
      </div>
    </div>
  )
}

export default function Hero() {
  const [paint, setPaint] = useState(paints[0])

  return (
    <section className="hero" aria-labelledby="main-title"
      style={{ '--pigment': paint.sample, '--verf': paint.ink, '--licht': paint.light }}>
      <Room paint={paint} />
      <div className="hero-copy">
        <h1 id="main-title">Uw schilder <span>in <Verfstreek>Amsterdam</Verfstreek></span></h1>
        <p>Gurdeep Singh schildert al ruim 20 jaar binnen en buiten voor particulieren, VvE’s en bedrijven in Amsterdam en Noord-Holland.</p>
        <div className="hero-actions">
          <a className="action" href="#offerte">
            <span>Gratis offerte<span> aanvragen</span></span>
          </a>
          <a className="under" href="#diensten">Onze diensten</a>
        </div>
      </div>
      <fieldset className="stalen">
        <legend>Probeer een muurkleur</legend>
        <div className="stalen-rij">
          {paints.map(option =>
            <label key={option.name} title={option.name} style={{ '--staal': option.sample }}>
              <input type="radio" name="muurkleur" value={option.name} aria-label={option.name}
                checked={paint === option} onChange={() => setPaint(option)} />
            </label>
          )}
          <span aria-hidden="true">{paint.name}</span>
        </div>
      </fieldset>
    </section>
  )
}

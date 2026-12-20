import Verfstreek from './Verfstreek'
import { useState } from 'react'
import { coats, services } from './services'
import bus from './assets/verf/schildersbus.svg'
import './contact-werkbon.css'

const hints = {
  binnenschilderwerk: 'Bijvoorbeeld de muren en plafonds van twee slaapkamers van 12 m² in Amsterdam.',
  buitenschilderwerk: 'Bijvoorbeeld vier houten kozijnen op de eerste verdieping in Haarlem.',
  behangen: 'Bijvoorbeeld één wand van vier meter breed met patroonbehang.',
  stucwerk: 'Bijvoorbeeld het glad maken van de muren in de woonkamer.',
  'kleine-klussen': 'Bijvoorbeeld plinten plaatsen en de kitranden in de keuken vervangen.',
}

export default function Contact({ service, choose }) {
  const [status, setStatus] = useState('idle')

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const form = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      const response = await fetch('https://formspree.io/f/xwvjqdrn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact contact-wall" id="contact">
      <header className="contact-head">
        <h2>Vertel ons over <span>uw <Verfstreek>klus</Verfstreek></span></h2>
        <address className="contact-direct">
          <p>Bel Gurdeep Singh rechtstreeks.</p>
          <a className="action contact-phone" href="tel:+31638138585" aria-label="Bel Gurdeep Singh op 06 38 13 85 85">
            <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 4l4-1q2-.4 3 2l2 5q.7 2-1 3l-2 2q2 4 7 7l2-3q1-1 3 0l5 2q2 1 1 3l-1 3q-1 3-5 2C14 27 5 18 3 9Q2 5 5 4Z" />
              <path d="M20 5q7 1 8 8M20 10q3 0 3 3" />
            </svg>
            06 38 13 85 85
          </a>
        </address>
        <figure className="contact-bus">
          <img src={bus} width="590" height="255" alt="" loading="lazy" />
          <figcaption>Amsterdam en heel Noord-Holland</figcaption>
        </figure>
      </header>
      <div className="request" id="offerte">
        <div className="werkbon">
        <h3>Vrijblijvende offerte</h3>
        {status === 'sent' ? (
          <p role="status">Bedankt voor uw aanvraag. We nemen binnen één werkdag contact met u op.</p>
        ) : (
          <form onSubmit={submit}>
            <p>We reageren binnen één werkdag.</p>
            <div className="contact-fields">
              <label>Uw naam<input name="naam" required autoComplete="name" /></label>
              <label>E-mailadres<input type="email" name="email" required autoComplete="email" /></label>
            </div>
            <fieldset className="swatches">
              <legend>Waarmee kunnen we u helpen?</legend>
              {[...services.map(([id, title]) => [id, title]), ['anders', 'Anders']].map(([id, title]) => (
                <label key={id} className="swatch" style={{ '--coat': coats[id] }}>
                  <input type="radio" name="dienst" value={id} checked={service === id} onChange={() => choose(id)} />
                  <span className="swatch-color" aria-hidden="true" />
                  <span className="swatch-name">{title}</span>
                </label>
              ))}
            </fieldset>
            <label>Uw klus en woonplaats
              <textarea name="bericht" rows="4" placeholder={hints[service] || 'Wat mogen we voor u doen en waar is de klus?'} />
            </label>
            {status === 'error' && <p role="alert">Versturen is niet gelukt. Probeer het opnieuw of neem telefonisch contact op.</p>}
            <button type="submit" className="action" disabled={status === 'sending'}>
              {status === 'sending' ? 'Versturen…' : 'Aanvraag versturen'}
            </button>
          </form>
        )}
        </div>
      </div>
    </section>
  )
}

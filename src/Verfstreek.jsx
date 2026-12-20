import { useEffect, useRef } from 'react'
import './verfstreek.css'

// De tekst zelf is altijd zichtbaar. Alleen de verfstreek beweegt.
export default function Verfstreek({ children }) {
  const word = useRef(null)
  useEffect(() => {
    const el = word.current
    if (!window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.classList.add('gerold')
      observer.disconnect()
    }, { threshold: .55 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={word} className="streek">
      {children}
      <span className="baan" aria-hidden="true" />
    </span>
  )
}

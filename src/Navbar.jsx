import { useEffect, useRef, useState } from 'react'

import { links } from './links'
import './mobile-menu.css'

export function Signature() {
  return <a className="signature" href="#top">Prince<span>Schilder &amp; klusbedrijf</span></a>
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    // pagina vastzetten zolang het zijmenu open is
    if (open) window.lenis?.stop(); else window.lenis?.start()
    document.documentElement.classList.toggle('menu-open', open)
  }, [open])
  useEffect(() => {
    if (!open) return
    const dismiss = e => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [open])
  return (
    <header className={scrolled ? 'mast solid' : 'mast'} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap mast-content">
        <Signature />
        <button ref={toggle} className="menu" aria-controls="navigation" aria-expanded={open} aria-label={open ? 'Menu sluiten' : 'Menu openen'} onClick={() => setOpen(!open)}>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav id="navigation" className={open ? 'open' : ''} aria-label="Hoofdnavigatie">
          <p className="drawer-label" aria-hidden="true">Menu</p>
          {links.map(([id, label], i) => <a key={id} href={'#'+id} style={{ '--i': i }} onClick={() => setOpen(false)}>{label}</a>)}
          <div className="drawer-foot">
            <a className="action" href="#offerte" onClick={() => setOpen(false)}>Gratis offerte</a>
            <a className="call" href="tel:+31638138585">06 38 13 85 85</a>
            <a className="call" href="mailto:gsinghkaur1012@gmail.com">gsinghkaur1012@gmail.com</a>
          </div>
        </nav>
        <div className={open ? 'drawer-backdrop show' : 'drawer-backdrop'} aria-hidden="true" onClick={() => setOpen(false)} />
        <a className="action" href="#offerte" onClick={() => setOpen(false)}>Gratis offerte</a>
      </div>
    </header>
  )
}

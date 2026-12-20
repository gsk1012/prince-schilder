import './parallax-band.css'

// Lege beeldstrook als venster: de foto staat stil en de pagina schuift eroverheen.
export default function Parallax() {
  return (
    <div className="parallax">
      <img src="/photos/grachtenpanden.webp" alt="Pas geschilderde grachtenpanden in Amsterdam bij avondlicht" loading="lazy" />
    </div>
  )
}

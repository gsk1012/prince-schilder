import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Rendert de pagina tijdens de build naar HTML, zodat zoekmachines en
// AI-crawlers de tekst direct zien zonder JavaScript uit te voeren.
export function render() {
  return renderToString(<App />)
}

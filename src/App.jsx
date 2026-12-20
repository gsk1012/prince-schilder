import { useState } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Diensten from './Diensten'
import Merken from './Merken'
import OverOns from './OverOns'
import Proces from './Proces'
import Contact from './Contact'
import Footer from './Footer'

export default function App() {
  const [service, choose] = useState('')
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <Diensten choose={choose} />
        <OverOns />
        <Proces />
        <Merken />
        <Contact service={service} choose={choose} />
      </main>
      <Footer />
    </div>
  )
}

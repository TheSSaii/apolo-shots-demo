import { useEffect, useState } from 'react'
import { AgeGate } from './components/AgeGate'
import { Band } from './components/Band'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Locations } from './components/Locations'
import { MenuSection } from './components/Menu'
import { MobileBar } from './components/MobileBar'
import { OrderCta } from './components/OrderCta'
import { Reviews } from './components/Reviews'

function hasConsent() {
  try {
    return sessionStorage.getItem('apolo-age') === 'ok'
  } catch {
    return false
  }
}

function App() {
  const [allowed, setAllowed] = useState(hasConsent)

  useEffect(() => {
    document.documentElement.lang = 'es'
  }, [])

  const accept = () => {
    try {
      sessionStorage.setItem('apolo-age', 'ok')
    } catch {
      /* almacenamiento no disponible */
    }
    setAllowed(true)
  }

  if (!allowed) {
    return <AgeGate onAccept={accept} />
  }

  return (
    <div className="grain min-h-svh pb-20 md:pb-0">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-porcelain focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido">
        <Hero />
        <MenuSection />
        <Band />
        <Locations />
        <Reviews />
        <OrderCta />
      </main>

      <Footer />
      <MobileBar />
    </div>
  )
}

export default App

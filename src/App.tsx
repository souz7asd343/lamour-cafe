import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Story } from './components/Story'
import { Ambientes } from './components/Ambientes'
import { Menu } from './components/Menu'
import { Viewer } from './components/Viewer'
import { Numbers } from './components/Numbers'
import { Reviews } from './components/Reviews'
import { Gallery } from './components/Gallery'
import { Reservations } from './components/Reservations'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { Cursor } from './components/Cursor'
import { Preloader } from './components/Preloader'
import { useLenis } from './hooks/useLenis'
import { useScrollLock, useWebGLSupport } from './hooks/useEnvironment'
import { MARQUEE_ITEMS } from './data/site'
import { useUIStore } from './store/ui'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [revealed, setRevealed] = useState(false)
  const reduce = useReducedMotion()
  const webglSupported = useWebGLSupport()
  const lightMode = useUIStore((state) => state.lightMode)
  const setLightMode = useUIStore((state) => state.setLightMode)
  const setPreloaderDone = useUIStore((state) => state.setPreloaderDone)

  useLenis()
  useScrollLock(loading)

  useEffect(() => {
    const timer = window.setTimeout(() => setRevealed(true), reduce ? 250 : 1500)
    return () => window.clearTimeout(timer)
  }, [reduce])

  useEffect(() => {
    if (loading) return
    setPreloaderDone(true)
  }, [loading, setPreloaderDone])

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Cursor />
      <div className="grain-overlay" aria-hidden="true" />

      {loading && <Preloader onDone={() => setLoading(false)} />}

      <Header />

      <main id="conteudo">
        <Hero revealed={revealed} webglSupported={webglSupported} lightMode={lightMode} />
        <Marquee items={MARQUEE_ITEMS} />
        <Story />
        <Ambientes />
        <Menu />
        <Viewer webglSupported={webglSupported} lightMode={lightMode} setLightMode={setLightMode} />
        <Numbers />
        <Reviews />
        <Gallery />
        <Reservations />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}

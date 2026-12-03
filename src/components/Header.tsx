import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Logo } from './Logo'
import { Magnetic } from './Magnetic'
import { ArrowUpRight, WhatsApp } from './Icons'
import { SITE, whatsappLink, DEFAULT_RESERVATION_MESSAGE } from '../data/site'
import { scrollToTarget } from '../lib/smoothScroll'
import { useScrollLock } from '../hooks/useEnvironment'
import { useFocusTrap } from '../hooks/useFocusTrap'

const NAV = [
  { href: '#historia', label: 'História', id: 'historia' },
  { href: '#ambientes', label: 'Ambientes', id: 'ambientes' },
  { href: '#cardapio', label: 'Cardápio', id: 'cardapio' },
  { href: '#experiencia', label: '3D', id: 'experiencia' },
  { href: '#galeria', label: 'Galeria', id: 'galeria' },
  { href: '#reservas', label: 'Contato', id: 'reservas' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const navRef = useRef<HTMLDivElement>(null)
  const closeNav = useCallback(() => setOpen(false), [])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 34, restDelta: 0.001 })
  useScrollLock(open)
  useFocusTrap(open, navRef, closeNav)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['inicio', ...NAV.map((item) => item.id), 'avaliacoes']
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-22% 0px -60% 0px', threshold: [0.05, 0.2, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const go = (href: string) => {
    setOpen(false)
    window.setTimeout(() => scrollToTarget(href), 40)
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className={`site-header ${scrolled || open ? 'is-scrolled' : ''}`}>
        <div className="container-lux site-header__inner">
          <a href="#inicio" className="brand" aria-label="L'amour Café — início" onClick={(event) => { event.preventDefault(); go('#inicio') }}>
            <Logo className="brand__mark" />
            <span className="brand__word">
              <span className="brand__name">L&apos;AMOUR</span>
              <span className="brand__sub">Café &amp; Culture</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Navegação principal">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.href)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <Magnetic className="hidden sm:inline-flex">
              <a
                className="btn btn-primary header-cta"
                href={whatsappLink(DEFAULT_RESERVATION_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor=""
              >
                <span>Reservar mesa</span>
                <ArrowUpRight className="icon-arrow" />
              </a>
            </Magnetic>
            <button
              type="button"
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="menu-toggle__lines">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={navRef}
            id="mobile-nav"
            className="mobile-nav"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
          >
            <div className="flex items-center justify-between">
              <span className="eyebrow">Menu</span>
            </div>
            <nav className="mobile-nav__links mt-10" aria-label="Navegação mobile">
              {NAV.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault()
                    go(item.href)
                  }}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-4">
              <a
                className="btn btn-primary"
                href={whatsappLink(DEFAULT_RESERVATION_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp className="btn-icon" />
                <span>Reservar pelo WhatsApp</span>
              </a>
              <a className="btn btn-ghost" href={SITE.phoneHref}>
                <span>{SITE.phoneDisplay}</span>
              </a>
            </div>
            <div className="mobile-nav__footer">
              <span>{SITE.addressShort}</span>
              <span>Ter–Dom · Seg fechado</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

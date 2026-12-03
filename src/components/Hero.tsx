import { lazy, Suspense, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Monogram } from './Monogram'
import { Magnetic } from './Magnetic'
import { ErrorBoundary } from './ErrorBoundary'
import { ArrowUpRight, ArrowRight, Parking, Paw, Star, WhatsApp } from './Icons'
import { HERO_BADGES, SITE, whatsappLink, DEFAULT_RESERVATION_MESSAGE } from '../data/site'
import { scrollToTarget } from '../lib/smoothScroll'
import { useMediaQuery } from '../hooks/useEnvironment'

const HeroCanvas = lazy(() => import('../three/HeroCanvas'))

type HeroProps = {
  revealed: boolean
  webglSupported: boolean | null
  lightMode: boolean
}

const badgeIcons = {
  paw: Paw,
  star: Star,
  parking: Parking,
} as const

const badgeClasses = {
  'Pet Friendly': 'float-badge--pet',
  '4,9 ★ no Google': 'float-badge--rating',
  'Estacionamento gratuito': 'float-badge--parking',
} as const

export function Hero({ revealed, webglSupported, lightMode }: HeroProps) {
  const reduce = useReducedMotion()
  const [canvasReady, setCanvasReady] = useState(false)
  const isMobile = useMediaQuery('(max-width: 767px)')

  const heroVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
  }

  const item = {
    hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] as const } },
  }

  return (
    <section className="hero" id="inicio" aria-label="L'amour Café — abertura">
      <img
        className="hero-photo"
        src="/images/hero-bg.webp"
        alt=""
        aria-hidden="true"
        width="800"
        height="1201"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container-lux hero-inner">
        <motion.div
          className="hero-copy"
          variants={heroVariants}
          initial="hidden"
          animate={revealed ? 'visible' : 'hidden'}
        >
          <motion.div
            className="hero-monogram"
            variants={{
              hidden: { clipPath: 'inset(100% 0 0 0)', y: 18, opacity: 0 },
              visible: {
                clipPath: 'inset(0% 0 0 0)',
                y: 0,
                opacity: 1,
                transition: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            <Monogram />
          </motion.div>

          <motion.p className="eyebrow" variants={item}>
            Café &amp; Culture · Fortaleza
          </motion.p>

          <h1 className="hero-title">
            <span className="sr-only">L&apos;amour Café</span>
            <span aria-hidden="true">
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '112%' }}
                  animate={revealed ? { y: '0%' } : { y: '112%' }}
                  transition={{ duration: 1.15, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  L&apos;amour
                </motion.span>
              </span>
              <span className="hero-title__cafe inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '112%' }}
                  animate={revealed ? { y: '0%' } : { y: '112%' }}
                  transition={{ duration: 1.15, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                >
                  Café
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.p className="hero-tagline" variants={item}>
            Um cantinho francês no coração do Meireles.
          </motion.p>

          <motion.p className="hero-sub" variants={item}>
            Café especial, brunch e confeitaria francesa a 450 m da Beira-Mar. Uma pausa com técnica, servida com alma.
          </motion.p>

          <motion.div className="hero-actions" variants={item}>
            <Magnetic>
              <a
                className="btn btn-primary"
                href={whatsappLink(DEFAULT_RESERVATION_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor=""
              >
                <span>Reservar mesa</span>
                <ArrowUpRight className="icon-arrow" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn btn-ghost"
                href="#cardapio"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToTarget('#cardapio')
                }}
                data-cursor=""
              >
                <span>Ver cardápio</span>
                <ArrowRight className="icon-arrow" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn btn-ghost"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chamar diretamente no WhatsApp"
                data-cursor=""
              >
                <WhatsApp className="icon-arrow" />
                <span>Falar no WhatsApp</span>
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero-meta" variants={item}>
            <span>
              <strong>4,9 ★</strong> no Google · 1.026+ avaliações
            </span>
            <span className="hero-meta-divider" aria-hidden="true" />
            <span>
              <strong>450 m</strong> da Beira-Mar
            </span>
            <span className="hero-meta-divider" aria-hidden="true" />
            <span>Ter–Dom · Seg fechado</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-stage"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 1.3, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Xícara de café da L'amour Café em 3D"
        >
          <div className="hero-stage__ring" aria-hidden="true" />
          <div className="hero-stage__halo" aria-hidden="true" />
          <div className="hero-canvas-wrap">
            <div
              className="hero-canvas-fallback transition-opacity duration-1000"
              style={{ opacity: webglSupported && canvasReady ? 0 : 1 }}
              aria-hidden={webglSupported && canvasReady ? true : undefined}
            >
              <img
                src="/images/cappuccino.webp"
                alt="Cappuccinos servidos na L'amour Café"
                width="800"
                height="1201"
                loading="eager"
                decoding="async"
              />
            </div>
            {webglSupported && !isMobile && revealed && (
              <div
                className="absolute inset-0 transition-opacity duration-1000"
                style={{ opacity: canvasReady ? 1 : 0 }}
                data-cursor="XO"
              >
                <ErrorBoundary
                  fallback={<div className="sr-only">Visualização 3D indisponível. Use a foto da xícara ao lado.</div>}
                >
                  <Suspense fallback={null}>
                    <HeroCanvas reduced={Boolean(reduce)} lightMode={lightMode} onReady={() => setCanvasReady(true)} />
                  </Suspense>
                </ErrorBoundary>
              </div>
            )}
          </div>
          <span className="hero-stage__caption">Porcelana, ouro &amp; café</span>

          {HERO_BADGES.map((badge, index) => {
            const Icon = badgeIcons[badge.icon]
            return (
              <motion.span
                key={badge.label}
                className={`float-badge ${badgeClasses[badge.label]}`}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.14 }}
              >
                <Icon />
                {badge.label}
              </motion.span>
            )
          })}
        </motion.div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span className="scroll-cue__line" />
        <span>Role para entrar</span>
      </div>

      <div className="absolute bottom-7 right-[var(--gutter)] z-[4] hidden items-center gap-3 text-[8px] uppercase tracking-[0.22em] text-cream/40 md:flex">
        <span>{SITE.addressShort}</span>
        <span className="h-px w-8 bg-gold/50" />
        <span>Fortaleza · CE</span>
      </div>
    </section>
  )
}

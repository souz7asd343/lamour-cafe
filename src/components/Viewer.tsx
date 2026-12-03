import { lazy, Suspense, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useUIStore, type ViewerVariant } from '../store/ui'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { ErrorBoundary } from './ErrorBoundary'
import { DustField } from './DustField'
import { ArrowUpRight, Drag, Layers, Minus, Plus, Reset, Sparkle } from './Icons'
import { whatsappLink } from '../data/site'
import { Ornament } from './Monogram'

const ViewerCanvas = lazy(() => import('../three/ViewerCanvas'))

const VARIANTS: { id: ViewerVariant; label: string; price: string; name: string; description: string }[] = [
  {
    id: 'cup',
    label: 'Xícara',
    price: 'R$ 13',
    name: 'Espresso Simples',
    description: '35 ml de café especial, acompanhado de água com gás.',
  },
  {
    id: 'cappuccino',
    label: 'Cappuccino',
    price: 'R$ 18',
    name: 'Cappuccino Italiano',
    description: 'Espresso, leite vaporizado, cacau e canela.',
  },
  {
    id: 'affogato',
    label: 'Affogato',
    price: 'R$ 27',
    name: 'Affogato de Chocolate',
    description: 'Sorvete, chocolate quente, chantilly e cobertura premium.',
  },
  {
    id: 'pao',
    label: 'Pão de queijo',
    price: 'R$ 12',
    name: 'Pão de Queijo Tradicional',
    description: 'Receita mineira, recheado com provolone e queijo minas.',
  },
]

type ViewerProps = {
  webglSupported: boolean | null
  lightMode: boolean
  setLightMode: (light: boolean) => void
}

export function Viewer({ webglSupported, lightMode, setLightMode }: ViewerProps) {
  const reduce = useReducedMotion()
  const shellRef = useRef<HTMLDivElement>(null)
  const inView = useInView(shellRef, { once: true, margin: '240px' })
  const [canvasReady, setCanvasReady] = useState(false)
  const [zoomCommand, setZoomCommand] = useState<{ delta: number; nonce: number } | null>(null)
  const [resetCommand, setResetCommand] = useState(0)
  const { viewerVariant, setViewerVariant, exploded, toggleExploded, lifted, setLifted } = useUIStore()
  const info = VARIANTS.find((variant) => variant.id === viewerVariant) ?? VARIANTS[0]

  const zoom = (delta: number) => {
    setZoomCommand((previous) => ({ delta, nonce: (previous?.nonce ?? 0) + 1 }))
  }

  return (
    <section className="section section-dark viewer-section" id="experiencia" aria-labelledby="viewer-title">
      <DustField className="pointer-events-none absolute inset-0 z-[1] opacity-40" count={30} />
      <div className="container-lux viewer-inner">
        <div className="viewer-copy">
          <Reveal>
            <span className="eyebrow">04 — A experiência</span>
            <h2 className="display-title viewer-title" id="viewer-title">
              <SplitText text="Café" /> <em><SplitText text="em 3D." delay={0.08} /></em>
            </h2>
            <p className="lead viewer-description">
              Gire, aproxime e desmonte a xícara. Uma forma de olhar para os detalhes que normalmente passam
              despercebidos: a porcelana, o aro dourado, o café.
            </p>
            <div className="viewer-features">
              <span className="viewer-feature">Arraste para girar com inércia</span>
              <span className="viewer-feature">Scroll ou botões para aproximar</span>
              <span className="viewer-feature">Clique na peça para levantá-la</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                className="btn btn-primary"
                href={whatsappLink("Olá! Quero conhecer a L'amour Café e reservar uma mesa.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Reservar uma mesa</span>
                <ArrowUpRight className="icon-arrow" />
              </a>
              <button
                type="button"
                className="viewer-explode"
                onClick={() => setLightMode(!lightMode)}
                aria-pressed={lightMode}
              >
                <Sparkle />
                <span>Modo leve</span>
              </button>
            </div>
            <p className="mt-4 text-[9px] uppercase tracking-[0.14em] text-cream/35">
              Ativado automaticamente em aparelhos com pouca memória ou movimento reduzido.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="viewer-shell" ref={shellRef} data-cursor="XO">
            <div className="viewer-shell__top">
              <span className="viewer-shell__label">WebGL · peça interativa</span>
              <span className="viewer-shell__hint">
                <Drag /> Arraste · scroll para zoom
              </span>
            </div>

            <div className="viewer-canvas-wrap absolute inset-0">
              <div
                className="viewer-fallback transition-opacity duration-700"
                style={{ opacity: webglSupported && canvasReady ? 0 : 1 }}
                aria-hidden={webglSupported && canvasReady ? true : undefined}
              >
                <div className="viewer-fallback__image">
                  <img
                    src="/images/cappuccino.webp"
                    alt="Cappuccino da L'amour Café em uma xícara branca"
                    width="800"
                    height="1201"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p>
                  {webglSupported === false
                    ? 'Seu navegador não oferece WebGL. A experiência segue em modo fotográfico — o café, claro, continua igual.'
                    : 'Preparando a xícara em 3D...'}
                </p>
              </div>

              {webglSupported && inView && (
                <ErrorBoundary
                  fallback={
                    <div className="viewer-fallback">
                      <div className="viewer-fallback__image">
                        <img src="/images/cappuccino.webp" alt="Cappuccino da L'amour Café" loading="lazy" />
                      </div>
                      <p>Não foi possível carregar o 3D agora. Tente recarregar a página ou fale com a gente.</p>
                    </div>
                  }
                >
                  <Suspense fallback={null}>
                    <ViewerCanvas
                      variant={viewerVariant}
                      exploded={exploded}
                      lifted={lifted}
                      reduced={Boolean(reduce)}
                      lightMode={lightMode}
                      autoRotate={!reduce}
                      onLift={() => setLifted(!lifted)}
                      zoomCommand={zoomCommand}
                      resetCommand={resetCommand}
                      onReady={() => setCanvasReady(true)}
                    />
                  </Suspense>
                </ErrorBoundary>
              )}

              {webglSupported && (
                <div className="viewer-controls">
                  <div className="viewer-zoom">
                    <button type="button" onClick={() => zoom(-0.45)} aria-label="Aproximar a xícara">
                      <Plus />
                    </button>
                    <button type="button" onClick={() => zoom(0.45)} aria-label="Afastar a xícara">
                      <Minus />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="viewer-reset"
                    onClick={() => setResetCommand((value) => value + 1)}
                    aria-label="Restaurar o ângulo da câmera"
                  >
                    <Reset />
                  </button>
                </div>
              )}

              <div className="viewer-tooltip" aria-live="polite">
                <span className="viewer-tooltip__eyebrow">Na xícara</span>
                <div className="viewer-tooltip__name">{info.name}</div>
                <div className="viewer-tooltip__row">
                  <span className="viewer-tooltip__price">{info.price}</span>
                  <span className="viewer-tooltip__desc">{info.description}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="viewer-bottom">
            <div className="variant-tabs" role="tablist" aria-label="Escolher peça 3D">
              {VARIANTS.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  role="tab"
                  aria-selected={viewerVariant === variant.id}
                  className={`variant-tab ${viewerVariant === variant.id ? 'is-active' : ''}`}
                  onClick={() => setViewerVariant(variant.id)}
                >
                  {viewerVariant === variant.id && (
                    <motion.span
                      layoutId="viewer-tab-pill"
                      className="variant-tab__pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    />
                  )}
                  {variant.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`viewer-explode ${exploded ? 'is-active' : ''}`}
              onClick={toggleExploded}
              aria-pressed={exploded}
            >
              <Layers />
              <span>{exploded ? 'Juntar as peças' : 'Explodir as peças'}</span>
            </button>
          </div>
          <AnimatePresence>
            {exploded && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-3 text-[9px] uppercase tracking-[0.18em] text-cream/40"
              >
                Xícara · pires · café — cada parte no seu lugar.
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
      <Ornament light className="relative z-[2] mt-16 opacity-70" />
    </section>
  )
}

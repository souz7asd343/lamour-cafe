import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { Ornament } from './Monogram'
import { ArrowLeft, ArrowRight, ArrowUpRight, Close, Expand, Instagram, Zoom } from './Icons'
import { GALLERY, SITE } from '../data/site'
import { useScrollLock } from '../hooks/useEnvironment'
import { useFocusTrap } from '../hooks/useFocusTrap'

const DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/facade.webp': { width: 800, height: 1200 },
  '/images/salon.webp': { width: 800, height: 1067 },
  '/images/cappuccino.webp': { width: 800, height: 1201 },
  '/images/croissant.webp': { width: 385, height: 645 },
  '/images/vitrine.webp': { width: 550, height: 478 },
  '/images/milkshake.webp': { width: 800, height: 1067 },
  '/images/cheesecake.webp': { width: 430, height: 448 },
  '/images/brunch.webp': { width: 385, height: 645 },
}

export function Gallery() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const open = active !== null
  const current = active !== null ? GALLERY[active] : null

  const close = useCallback(() => {
    setActive(null)
    setZoomed(false)
  }, [])

  useScrollLock(open)
  useFocusTrap(open, dialogRef, close)

  const go = useCallback(
    (direction: number) => {
      setActive((value) => {
        if (value === null) return value
        return (value + direction + GALLERY.length) % GALLERY.length
      })
      setZoomed(false)
    },
    [],
  )

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(-1)
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        go(1)
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        setZoomed(true)
      }
      if (event.key === '-') {
        event.preventDefault()
        setZoomed(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [go, open])

  return (
    <section className="section section-dark gallery-section" id="galeria" aria-labelledby="galeria-title">
      <div className="container-lux">
        <div className="gallery-layout">
          <div className="gallery-sticky">
            <Reveal>
              <span className="eyebrow">07 — O olhar</span>
              <h2 className="display-title section-heading mt-6" id="galeria-title">
                <SplitText text="A casa" />
                <br />
                <em><SplitText text="em imagens." delay={0.1} /></em>
              </h2>
              <p className="lead mt-7">
                Fotos reais do acervo público da casa. Sem banco de imagens, sem encenação: o que você vê é o que
                espera por você no Meireles.
              </p>
              <div className="gallery-sticky__counter">
                {GALLERY.length.toString().padStart(2, '0')} imagens · acervo da casa
              </div>
              <div className="gallery-sticky__actions">
                <button type="button" className="btn btn-primary btn-small" onClick={() => setActive(0)}>
                  <Expand className="btn-icon" />
                  <span>Abrir galeria</span>
                </button>
                <a
                  className="circle-btn"
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da L'amour Café"
                >
                  <Instagram />
                </a>
              </div>
              <p className="mt-8 max-w-[30ch] text-[9px] uppercase leading-relaxed tracking-[0.14em] text-cream/35">
                Clique em qualquer foto para ampliar. Use ← → para navegar e +/- para aproximar.
              </p>
            </Reveal>
          </div>

          <div className="gallery-masonry">
            {GALLERY.map((photo, index) => {
              const size = DIMENSIONS[photo.src] ?? { width: 800, height: 1000 }
              return (
                <Reveal key={photo.src} delay={Math.min(index, 4) * 0.04} className="break-inside-avoid">
                  <button
                    type="button"
                    className="gallery-item"
                    onClick={() => setActive(index)}
                    aria-label={`Ampliar foto: ${photo.caption}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={size.width}
                      height={size.height}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <span className="gallery-item__caption">
                      <strong>{photo.caption}</strong>
                      <span>{photo.meta}</span>
                    </span>
                    <span className="gallery-item__icon" aria-hidden="true">
                      <Expand />
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-6">
          <p className="max-w-[62ch] text-[9px] leading-relaxed tracking-[0.06em] text-cream/35">
            Fotos do acervo público da L&apos;amour Café (Google Maps / Restaurant Guru), usadas para apresentação.
            Pessoas retratadas aparecem em contexto público; para remoção, fale com a casa.
          </p>
          <a
            className="link-underline text-[9px] uppercase tracking-[0.16em] text-cream/60"
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver mais no Instagram
            <ArrowUpRight className="icon-arrow" />
          </a>
        </div>

        <Ornament light className="mt-10 opacity-50" />
      </div>

      <AnimatePresence>
        {open && current && active !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.3 }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-lightbox-title"
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="lightbox__top">
                <div className="lightbox__title">
                  <strong id="gallery-lightbox-title">{current.caption}</strong>
                  <span>{current.meta}</span>
                </div>
                <div className="lightbox__controls">
                  <span className="lightbox__hint hidden md:inline">← → navegar · +/- zoom · Esc fechar</span>
                  <button
                    type="button"
                    className="circle-btn hidden sm:flex"
                    onClick={() => setZoomed((value) => !value)}
                    aria-label={zoomed ? 'Reduzir a foto' : 'Ampliar a foto'}
                    aria-pressed={zoomed}
                  >
                    <Zoom />
                  </button>
                  <button type="button" className="modal-close" onClick={close} aria-label="Fechar galeria">
                    <Close />
                  </button>
                </div>
              </div>

              <div className="lightbox__body">
                <button
                  type="button"
                  className="circle-btn lightbox__nav lightbox__nav--prev"
                  onClick={() => go(-1)}
                  aria-label="Foto anterior"
                >
                  <ArrowLeft />
                </button>

                <button
                  type="button"
                  className={`lightbox__image-wrap ${zoomed ? 'is-zoomed' : ''}`}
                  onClick={() => setZoomed((value) => !value)}
                  aria-label={zoomed ? 'Reduzir a foto' : 'Ampliar a foto'}
                  style={{ background: 'transparent', border: 0, padding: 0 }}
                >
                  <motion.img
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    width={DIMENSIONS[current.src]?.width ?? 800}
                    height={DIMENSIONS[current.src]?.height ?? 1000}
                    initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </button>

                <button
                  type="button"
                  className="circle-btn lightbox__nav lightbox__nav--next"
                  onClick={() => go(1)}
                  aria-label="Próxima foto"
                >
                  <ArrowRight />
                </button>

                <span className="lightbox__counter" aria-live="polite">
                  {(active + 1).toString().padStart(2, '0')} / {GALLERY.length.toString().padStart(2, '0')} ·{' '}
                  {current.caption}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

import { useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AMBIENTES, whatsappLink } from '../data/site'
import { ArrowLeft, ArrowRight, ArrowUpRight, Drag } from './Icons'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { DustField } from './DustField'

export function Ambientes() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const current = AMBIENTES[active]

  const go = (direction: number) => {
    setActive((value) => (value + direction + AMBIENTES.length) % AMBIENTES.length)
  }

  return (
    <section
      className="section section-dark ambientes-section"
      id="ambientes"
      aria-labelledby="ambientes-title"
      style={{ '--ambient-glow': current.glow } as CSSProperties}
    >
      <div className="ambientes-bg" aria-hidden="true" />
      <DustField className="pointer-events-none absolute inset-0 z-[1] opacity-50" count={38} />
      <div className="container-lux ambientes-inner">
        <div className="ambientes-head">
          <div className="ambientes-head__copy">
            <Reveal>
              <span className="eyebrow">02 — Os espaços</span>
              <h2 className="display-title section-heading mt-6" id="ambientes-title">
                <SplitText text="Três" /> <em><SplitText text="ambientes." delay={0.08} /></em>
              </h2>
              <p className="lead mt-7">
                Cada canto tem uma luz, um ritmo e um jeito de receber. Escolha o seu — e deixe a casa cuidar do resto.
              </p>
            </Reveal>
          </div>
          <Reveal className="ambientes-head__aside">
            <Drag />
            <span>Arraste para explorar</span>
          </Reveal>
        </div>

        <div
          className="ambientes-stage"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Os três ambientes da L'amour Café"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              go(-1)
            }
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              go(1)
            }
          }}
        >
          {AMBIENTES.map((ambiente, index) => {
            const offset = index - active
            const absolute = Math.abs(offset)
            const isActive = offset === 0
            return (
              <motion.div
                key={ambiente.id}
                className={`ambiente-card ${isActive ? 'is-active' : ''}`}
                style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                initial={false}
                animate={{
                  x: `${-50 + offset * 100}%`,
                  scale: 1 - Math.min(absolute, 2) * 0.08,
                  rotateY: offset * -13,
                  opacity: absolute > 1 ? 0 : 1 - absolute * 0.22,
                  zIndex: 10 - absolute,
                }}
                transition={{ duration: reduce ? 0.01 : 0.75, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden={!isActive}
              >
                <motion.div
                  className="ambiente-card__drag"
                  drag={isActive ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.16}
                  dragMomentum={false}
                  dragSnapToOrigin
                  onDragEnd={(_event, info) => {
                    if (info.offset.x < -60) go(1)
                    if (info.offset.x > 60) go(-1)
                  }}
                >
                  <div className="ambiente-card__inner">
                    <div className="ambiente-card__media">
                      <img
                        src={ambiente.image}
                        alt={ambiente.alt}
                        width="900"
                        height="1200"
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                      <span className="ambiente-card__media-label">{ambiente.tag}</span>
                    </div>
                    <div className="ambiente-card__body">
                      <div>
                        <span className="ambiente-card__number">{ambiente.number} / 03</span>
                        <h3 className="ambiente-card__name">{ambiente.name}</h3>
                        <span className="ambiente-card__tag">{ambiente.tag}</span>
                        <p className="ambiente-card__desc">{ambiente.description}</p>
                      </div>
                      <div className="ambiente-card__footer">
                        <a
                          className="btn btn-primary"
                          href={whatsappLink(ambiente.message)}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor=""
                        >
                          <span>Reservar {ambiente.name}</span>
                          <ArrowUpRight className="icon-arrow" />
                        </a>
                        <span className="ambiente-card__index">{ambiente.number} — L&apos;amour</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        <div className="ambientes-controls">
          <div className="ambientes-dots" role="tablist" aria-label="Selecionar ambiente">
            {AMBIENTES.map((ambiente, index) => (
              <button
                key={ambiente.id}
                type="button"
                className={`ambientes-dot ${index === active ? 'is-active' : ''}`}
                aria-label={`Ver ${ambiente.name}`}
                aria-selected={index === active}
                role="tab"
                onClick={() => setActive(index)}
              />
            ))}
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden text-[9px] uppercase tracking-[0.2em] text-cream/40 sm:block">
              {current.name}
            </span>
            <div className="ambientes-arrows">
              <button type="button" className="circle-btn" onClick={() => go(-1)} aria-label="Ambiente anterior">
                <ArrowLeft />
              </button>
              <button type="button" className="circle-btn" onClick={() => go(1)} aria-label="Próximo ambiente">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
        <span className="sr-only" aria-live="polite">
          {current.name} selecionado
        </span>
      </div>
      <AnimatePresence>
        <motion.div
          key={current.id}
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gold/50"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          exit={{ width: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        />
      </AnimatePresence>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Ornament } from './Monogram'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { TIMELINE } from '../data/site'
import { Sparkle } from './Icons'

const VALUES = [
  {
    label: 'Propósito',
    text: 'Criar experiências que conectem pessoas através do café, transformando cada visita em um momento de prazer, pausa e afeto.',
    image: '/images/story-purpose.webp',
  },
  {
    label: 'Missão',
    text: 'Oferecer cafés especiais e produtos de alta qualidade, unindo técnica, cuidado e acolhimento em cada detalhe.',
    image: '/images/story-mission.webp',
  },
  {
    label: 'Visão',
    text: 'Ser referência em cafeterias no Brasil, expandindo por franquias sem perder a essência e o amor pelo café.',
    image: '/images/story-vision.webp',
  },
  {
    label: 'Valores',
    text: 'Amor pelo café, excelência, experiência, autenticidade, acolhimento e evolução constante.',
    image: '/images/story-values.webp',
  },
]

export function Story() {
  const reduce = useReducedMotion()
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 28, restDelta: 0.001 })

  return (
    <section className="section story-section" id="historia" aria-labelledby="historia-title">
      <div className="container-lux">
        <div className="story-grid">
          <div className="story-sticky">
            <Reveal>
              <span className="eyebrow">01 — A maison</span>
              <h2 className="display-title section-heading mt-6" id="historia-title">
                <SplitText text="Nossa" />
                <br />
                <em>
                  <SplitText text="História" delay={0.1} />
                </em>
              </h2>
            </Reveal>
            <div className="story-outline" aria-hidden="true">
              A
            </div>
            <div className="story-sticky__note">
              <span>Desde dezembro de 2023</span>
              <span className="h-px w-6 bg-gold/60" />
              <span>Meireles, Fortaleza</span>
            </div>
          </div>

          <div className="story-copy">
            <Reveal>
              <p className="story-intro">
                Um refúgio urbano onde <em>qualidade, estética e afeto</em> caminham juntos. O café como ritual. A casa
                como memória.
              </p>
            </Reveal>

            <div className="story-paragraphs">
              <Reveal delay={0.05}>
                <p>
                  O L&apos;amour Café nasceu do encontro entre paixão, propósito e visão empreendedora. Desde cedo, Lucas
                  Braga enxergou no café mais do que uma bebida: um convite à pausa e à conexão.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Embora tenha seguido a formação em Direito, o desejo de empreender sempre esteve presente. Foram meses
                  de estudo, cursos e capacitação — do grão à experiência. Em dezembro de 2023, o sonho ganhou forma e
                  abriu suas portas.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  Mais do que uma cafeteria, o L&apos;amour foi idealizado como um refúgio urbano. Cada produto é pensado,
                  cada detalhe escolhido para despertar sensações e criar memórias. O futuro aponta para novos endereços,
                  sem abrir mão da essência que trouxe a casa até aqui.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="story-signature">
              <Sparkle className="story-signature__monogram" />
              <p>
                “Aqui, o café é feito com técnica. O ambiente, com alma. E cada cliente, recebido com amor.”
              </p>
            </Reveal>

            <div className="values-grid">
              {VALUES.map((value, index) => (
                <Reveal key={value.label} delay={index * 0.06} className="value-item">
                  <div className="value-item__image">
                    {value.image && (
                      <img
                        src={value.image}
                        alt={`${value.label} da L'amour Café`}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                  <div>
                    <h3>{value.label}</h3>
                    <p>{value.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Ornament className="my-10" align="left" />

            <div className="timeline" ref={timelineRef}>
              <motion.div
                className="timeline__progress"
                style={{ height: '100%', scaleY: reduce ? 1 : progress }}
                aria-hidden="true"
              />
              {TIMELINE.map((item, index) => (
                <div className="timeline-item" key={item.date}>
                  <span className="timeline__node" style={{ top: 27 }} aria-hidden="true" />
                  <Reveal delay={index * 0.05} className="timeline-item__card">
                    <div className="timeline-item__top">
                      <span className="timeline-item__date">{item.date}</span>
                      <span className="timeline-item__tag">{item.tag}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Counter } from './Counter'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { Ornament } from './Monogram'
import { NUMBERS } from '../data/site'

export function Numbers() {
  return (
    <section className="section section-terracotta numbers-section" id="numeros" aria-labelledby="numeros-title">
      <div className="container-lux relative z-[1]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="eyebrow eyebrow--plain">05 — Em números</span>
            <h2 className="display-title mt-5 max-w-[16ch] text-[clamp(2.8rem,5vw,5.4rem)]" id="numeros-title">
              <SplitText text="Uma casa" /> <em><SplitText text="medida em afeto." delay={0.08} /></em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="max-w-[34ch] text-[0.82rem] leading-relaxed text-cream/55">
            Números públicos, atualizados até a última visita. O resto — o cheiro do croissant, a luz da tarde, o
            barulho bom de uma casa cheia — não cabe em gráfico.
          </Reveal>
        </div>

        <div className="numbers-grid mt-12 md:mt-16">
          {NUMBERS.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05} className="number-item">
              <div className="number-item__value">
                <Counter
                  value={item.value}
                  decimals={'decimals' in item ? item.decimals : 0}
                  prefix={'prefix' in item ? item.prefix : ''}
                  suffix={item.suffix}
                  label={item.label}
                />
              </div>
              <div className="number-item__label">{item.label}</div>
              <div className="number-item__detail">{item.detail}</div>
            </Reveal>
          ))}
        </div>

        <Ornament light className="mt-12 opacity-60" />
      </div>
    </section>
  )
}

import { useId } from 'react'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { Star, ArrowUpRight } from './Icons'
import { Ornament } from './Monogram'
import { REVIEWS, SITE } from '../data/site'

export function Reviews() {
  const sealId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pathId = `seal-path-${sealId}`

  return (
    <section className="section reviews-section" id="avaliacoes" aria-labelledby="avaliacoes-title">
      <div className="container-lux">
        <div className="reviews-head">
          <Reveal>
            <span className="eyebrow">06 — Quem já veio</span>
            <h2 className="display-title section-heading mt-6" id="avaliacoes-title">
              <SplitText text="Avaliações" />
              <br />
              <em><SplitText text="com carinho." delay={0.1} /></em>
            </h2>
            <p className="lead mt-7 max-w-[52ch]">
              Um resumo transparente do que o público comenta no Google — sem inventar citações, sem maquiar o que a
              casa é.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="review-seal" aria-label={`Nota ${SITE.rating} de 5 no Google, com ${SITE.reviewCount} avaliações`}>
              <div className="review-seal__spin" aria-hidden="true">
                <svg viewBox="0 0 200 200" className="h-full w-full">
                  <defs>
                    <path id={pathId} d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                  </defs>
                  <text className="fill-current" fill="currentColor" style={{ fontSize: 8.4, letterSpacing: 3.2 }}>
                    <textPath href={`#${pathId}`} startOffset="0%">
                      L&apos;AMOUR CAFÉ · GOOGLE · {SITE.reviewCount}+ AVALIAÇÕES · 4,9 ★ · FORTALEZA ·
                    </textPath>
                  </text>
                </svg>
              </div>
              <div className="review-seal__center">
                <strong>{SITE.rating.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}</strong>
                <div className="flex gap-[2px] text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} className="h-[11px] w-[11px]" />
                  ))}
                </div>
                <span>no Google</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.title} delay={index * 0.08} className="review-card">
              <div className="review-card__top">
                <div className="review-card__stars" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <Star key={starIndex} />
                  ))}
                </div>
                <span className="review-card__tag">{review.tag}</span>
                <h3>{review.title}</h3>
                <p>{review.text}</p>
              </div>
              <div className="review-card__footer">
                <span className="inline-flex items-center gap-2">
                  <Star />
                  {review.highlight}
                </span>
                <span>Google · resumo público</span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="reviews-footer">
          <p className="reviews-disclaimer">
            As avaliações acima são sínteses editoriais de comentários públicos do Google, não citações literais. A
            nota e o volume de avaliações são os exibidos publicamente na última atualização. Pequenos detalhes podem
            variar — a experiência é melhor conferida ao vivo.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              className="btn btn-outline-dark btn-small"
              href={SITE.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Ler no Google</span>
              <ArrowUpRight className="icon-arrow" />
            </a>
            <span className="text-[8px] uppercase tracking-[0.16em] text-muted/70">
              {SITE.rank}º de {SITE.rankTotal.toLocaleString('pt-BR')} cafés
            </span>
          </div>
        </div>

        <Ornament className="mt-14" />
      </div>
    </section>
  )
}

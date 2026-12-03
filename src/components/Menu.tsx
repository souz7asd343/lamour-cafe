import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MENU, MENU_CATEGORIES, SITE, whatsappLink, type MenuItem } from '../data/site'
import { useUIStore } from '../store/ui'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { TiltCard } from './TiltCard'
import { ArrowUpRight, Close, Download, WhatsApp } from './Icons'
import { useScrollLock } from '../hooks/useEnvironment'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { Ornament } from './Monogram'

const badgeLabels: Record<string, string> = {
  nv: 'Novidade no cardápio',
  Favorito: 'Favorito da casa',
  Assinatura: 'Assinatura da casa',
  aveia: 'Opção com leite de aveia',
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
      transition={{ duration: 0.55, delay: index * 0.035, ease: [0.16, 1, 0.3, 1] }}
    >
      <TiltCard className="menu-card">
        <div className="menu-card__media">
          {item.image ? (
            <img
              src={item.image}
              alt={item.imageAlt ?? item.name}
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="menu-card__fallback" aria-hidden="true">
              <span>L</span>
            </div>
          )}
          {item.badge && (
            <span className="menu-card__badge" title={badgeLabels[item.badge] ?? item.badge}>
              {item.badge}
            </span>
          )}
        </div>
        <div className="menu-card__body">
          <div className="menu-card__top">
            <h3 className="menu-card__title">{item.name}</h3>
            <span className="menu-card__price price">R$ {item.price}</span>
          </div>
          <p className="menu-card__desc">{item.description}</p>
          <div className="menu-card__footer">
            <span>{item.featured ? 'Destaque da casa' : 'Feito na casa'}</span>
            <a
              className="menu-card__link"
              href={whatsappLink(`Olá! Gostaria de pedir ${item.name} na L'amour Café.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir ${item.name} pelo WhatsApp`}
              data-cursor=""
            >
              Pedir
              <ArrowUpRight />
            </a>
          </div>
        </div>
        <span className="menu-card__sheen" aria-hidden="true" />
      </TiltCard>
    </motion.div>
  )
}

export function Menu() {
  const reduce = useReducedMotion()
  const { menuCategory, setMenuCategory, menuPdfOpen, setMenuPdfOpen } = useUIStore()
  const activeCategory = MENU_CATEGORIES.find((category) => category.id === menuCategory) ?? MENU_CATEGORIES[0]
  const items = MENU[menuCategory]
  const dialogRef = useRef<HTMLDivElement>(null)
  useScrollLock(menuPdfOpen)
  useFocusTrap(menuPdfOpen, dialogRef, () => setMenuPdfOpen(false))

  return (
    <section className="section menu-section" id="cardapio" aria-labelledby="cardapio-title">
      <div className="container-lux">
        <div className="menu-head">
          <div>
            <Reveal>
              <span className="eyebrow">03 — À mesa</span>
              <h2 className="display-title section-heading mt-6" id="cardapio-title">
                <SplitText text="Cardápio" />
                <br />
                <em><SplitText text="de afeto" delay={0.1} /></em>
              </h2>
              <p className="lead mt-7">
                Receitas francesas com alma brasileira. Do espresso ao croissant de carne do sol, tudo é feito para
                acompanhar uma boa conversa.
              </p>
            </Reveal>
          </div>
          <Reveal className="menu-head__aside">
            <a
              className="btn btn-outline-dark btn-small"
              href="/images/cardapio-lamour.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => {
                event.preventDefault()
                setMenuPdfOpen(true)
              }}
            >
              <span>Cardápio completo</span>
              <span className="text-[8px] opacity-50">PDF</span>
            </a>
          </Reveal>
        </div>

        <div className="menu-tabs-wrap">
          <div className="menu-tabs" role="tablist" aria-label="Categorias do cardápio">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`menu-tab ${menuCategory === category.id ? 'is-active' : ''}`}
                role="tab"
                aria-selected={menuCategory === category.id}
                aria-controls="menu-panel"
                id={`tab-${category.id}`}
                onClick={() => setMenuCategory(category.id)}
              >
                {menuCategory === category.id && (
                  <motion.span
                    layoutId="menu-tab-pill"
                    className="menu-tab__pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                  />
                )}
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-category-note" aria-live="polite">
          <strong>{activeCategory.label}</strong>
          <span className="h-px w-8 bg-line" />
          <span>{activeCategory.short}</span>
        </div>

        <div
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`tab-${menuCategory}`}
          tabIndex={0}
          className="focus:outline-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={menuCategory} className="menu-grid" layout>
              {items.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="menu-footer">
          <p className="menu-footer__note">
            Preços do cardápio oficial da casa. Podem sofrer alteração — confirme pelo WhatsApp. Ticket médio:{' '}
            <strong className="font-medium text-terracotta">{SITE.ticket}</strong> por pessoa. Opções com leite de aveia
            disponíveis.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              className="btn btn-terracotta btn-small"
              href={whatsappLink("Olá! Gostaria de saber mais sobre o cardápio da L'amour Café.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp className="btn-icon" />
              <span>Tirar uma dúvida</span>
            </a>
            <button type="button" className="link-underline" onClick={() => setMenuPdfOpen(true)}>
              Ver PDF oficial
              <ArrowUpRight className="icon-arrow" />
            </button>
          </div>
        </div>

        <Ornament className="mt-14" />
      </div>

      <AnimatePresence>
        {menuPdfOpen && (
          <motion.div
            className="pdf-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.35 }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="pdf-title"
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="lightbox__top">
                <div className="lightbox__title">
                  <strong id="pdf-title">Cardápio L&apos;amour</strong>
                  <span>Cardápio oficial · Since 2023</span>
                </div>
                <div className="lightbox__controls">
                  <a
                    className="circle-btn hidden sm:flex"
                    href="/images/cardapio-lamour.pdf"
                    download="cardapio-lamour-cafe.pdf"
                    aria-label="Baixar cardápio em PDF"
                  >
                    <Download />
                  </a>
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setMenuPdfOpen(false)}
                    aria-label="Fechar cardápio"
                  >
                    <Close />
                  </button>
                </div>
              </div>
              <div className="pdf-modal__body">
                <div className="pdf-pages">
                  {Array.from({ length: 9 }, (_, index) => (
                    <div className="pdf-page" key={index}>
                      <img
                        src={`/images/menu/pagina-${index + 1}.webp`}
                        alt={`Página ${index + 1} do cardápio oficial da L'amour Café`}
                        width="804"
                        height="1137"
                        loading={index < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

import { SITE, whatsappLink, DEFAULT_RESERVATION_MESSAGE } from '../data/site'
import { ArrowUpRight, Facebook, Globe, Instagram, Spotify, WhatsApp } from './Icons'
import { Ornament } from './Monogram'
import { Logo } from './Logo'
import { Magnetic } from './Magnetic'
import { scrollToTarget } from '../lib/smoothScroll'

const FOOTER_LINKS = [
  { href: '#historia', label: 'Nossa história' },
  { href: '#ambientes', label: 'Os três ambientes' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#experiencia', label: 'Experiência 3D' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#reservas', label: 'Reservas' },
]

export function Footer() {
  return (
    <footer className="site-footer" id="contato">
      <div className="container-lux">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo className="footer-logo" />
            <div className="footer-brand__text">
              <h2>L&apos;amour Café</h2>
              <p>Um cantinho francês no Meireles · Since 2023</p>
            </div>
          </div>
          <div className="footer-cta">
            <span className="footer-cta__label">Sua mesa está esperando</span>
            <Magnetic>
              <a
                className="btn btn-primary"
                href={whatsappLink(DEFAULT_RESERVATION_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp className="btn-icon" />
                <span>Falar no WhatsApp</span>
                <ArrowUpRight className="icon-arrow" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <h3>A casa</h3>
            <p>
              Café especial, brunch e confeitaria francesa. Três ambientes, um só jeito de receber: com amor.
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-cream/35">
              Cafeteria L&apos;amour LTDA · ME
              <br />
              Simples Nacional · Desde 15/01/2024
            </p>
          </div>
          <div className="footer-col">
            <h3>Navegue</h3>
            <div className="footer-links">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToTarget(link.href)
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h3>Horários</h3>
            <div className="footer-hours">
              {SITE.hours.map((item) => (
                <div key={item.days}>
                  <span>{item.days}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-cream/35">
              Horários sujeitos a alteração. Confirme pelo WhatsApp antes de ir.
            </p>
          </div>
          <div className="footer-col">
            <h3>Encontre a gente</h3>
            <p>
              Rua Silva Jatahy, 935
              <br />
              Meireles · Fortaleza/CE
              <br />
              CEP 60165-070
            </p>
            <p className="mt-3">
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              <br />
              <a href={whatsappLink(DEFAULT_RESERVATION_MESSAGE)} target="_blank" rel="noopener noreferrer">
                {SITE.whatsappDisplay}
              </a>
            </p>
            <div className="footer-links mt-4 flex-row flex-wrap gap-x-4 gap-y-2">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da L'amour Café">
                <Instagram /> Instagram
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook da L'amour Café">
                <Facebook /> Facebook
              </a>
              <a href={SITE.linktree} target="_blank" rel="noopener noreferrer" aria-label="Linktree da L'amour Café">
                <Globe /> Linktree
              </a>
              <a href={SITE.linktree} target="_blank" rel="noopener noreferrer" aria-label="Playlist da casa no Spotify, via Linktree">
                <Spotify /> Spotify
              </a>
            </div>
          </div>
        </div>

        <Ornament light className="pb-8" />

        <div className="footer-bottom">
          <p>
            CNPJ {SITE.cnpj} — Rua Silva Jatahy, 935, Meireles, Fortaleza/CE
          </p>
          <p className="footer-credits">
            Fotos reais do acervo público da casa (Google Maps / Restaurant Guru), usadas para apresentação.
            Desenvolvido com amor em Fortaleza.
          </p>
          <button
            type="button"
            className="link-underline"
            onClick={() => scrollToTarget('#inicio')}
          >
            Voltar ao topo
            <ArrowUpRight className="icon-arrow" />
          </button>
        </div>
      </div>
    </footer>
  )
}

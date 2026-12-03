import { useMemo, useState, type FormEvent } from 'react'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import { Ornament } from './Monogram'
import { Magnetic } from './Magnetic'
import {
  ArrowUpRight,
  Calendar,
  Facebook,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Users,
  WhatsApp,
} from './Icons'
import { SITE, whatsappLink } from '../data/site'

type FormState = {
  name: string
  date: string
  time: string
  guests: string
  occasion: string
  notes: string
}

const INITIAL: FormState = {
  name: '',
  date: '',
  time: '',
  guests: '2',
  occasion: '',
  notes: '',
}

const OCCASIONS = ['Café da tarde', 'Brunch', 'Aniversário', 'Encontro', 'Outro']

function formatDate(value: string) {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${day}/${month}/${year}`
}

export function Reservations() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [sent, setSent] = useState(false)
  const minDate = useMemo(() => {
    const now = new Date()
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    return local.toISOString().slice(0, 10)
  }, [])

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setSent(false)
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const lines = [
      "Olá, L'amour Café! Gostaria de reservar uma mesa.",
      '',
      `Nome: ${form.name.trim()}`,
      `Data: ${formatDate(form.date)}`,
      `Horário: ${form.time}`,
      `Pessoas: ${form.guests}`,
      form.occasion ? `Ocasião: ${form.occasion}` : '',
      form.notes.trim() ? `Observações: ${form.notes.trim()}` : '',
      '',
      'Aguardo a confirmação de disponibilidade. Obrigado(a)!',
    ].filter(Boolean)

    const link = whatsappLink(lines.join('\n'))
    const anchor = document.createElement('a')
    anchor.href = link
    anchor.target = '_blank'
    anchor.rel = 'noopener noreferrer'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    setSent(true)
  }

  return (
    <section className="section section-dark reservation-section" id="reservas" aria-labelledby="reservas-title">
      <div className="container-lux">
        <div className="reservation-grid">
          <div className="reservation-copy">
            <Reveal>
              <span className="eyebrow">08 — Reservas</span>
              <h2 className="display-title reservation-title" id="reservas-title">
                <SplitText text="Sua mesa," />
                <br />
                <em><SplitText text="à sua espera." delay={0.1} /></em>
              </h2>
              <p className="lead mt-7">
                Conte quando, quantos e para quê. A gente confirma pelo WhatsApp — com o cuidado de sempre, do jeito
                que a casa gosta de receber.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <form className="reservation-form" onSubmit={onSubmit} noValidate={false}>
                <div className="form-grid">
                  <div className="form-field form-field--full">
                    <label className="form-label" htmlFor="res-name">
                      Seu nome
                    </label>
                    <input
                      id="res-name"
                      name="name"
                      className="form-input"
                      type="text"
                      autoComplete="name"
                      placeholder="Como podemos te chamar?"
                      value={form.name}
                      onChange={(event) => update('name', event.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="res-date">
                      Data
                    </label>
                    <input
                      id="res-date"
                      name="date"
                      className="form-input"
                      type="date"
                      min={minDate}
                      value={form.date}
                      onChange={(event) => update('date', event.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="res-time">
                      Horário
                    </label>
                    <input
                      id="res-time"
                      name="time"
                      className="form-input"
                      type="time"
                      min="08:00"
                      max="20:00"
                      step="900"
                      value={form.time}
                      onChange={(event) => update('time', event.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="res-guests">
                      Pessoas
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      className="form-input"
                      value={form.guests}
                      onChange={(event) => update('guests', event.target.value)}
                      required
                    >
                      {Array.from({ length: 12 }, (_, index) => index + 1).map((number) => (
                        <option key={number} value={String(number)}>
                          {number} {number === 1 ? 'pessoa' : 'pessoas'}
                        </option>
                      ))}
                      <option value="13+">Mais de 12 (evento)</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="res-occasion">
                      Ocasião
                    </label>
                    <select
                      id="res-occasion"
                      name="occasion"
                      className="form-input"
                      value={form.occasion}
                      onChange={(event) => update('occasion', event.target.value)}
                    >
                      <option value="">Opcional</option>
                      {OCCASIONS.map((occasion) => (
                        <option key={occasion} value={occasion}>
                          {occasion}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field form-field--full">
                    <label className="form-label" htmlFor="res-notes">
                      Algum detalhe?
                    </label>
                    <input
                      id="res-notes"
                      name="notes"
                      className="form-input"
                      type="text"
                      placeholder="Mesa na varanda, restrição alimentar, surpresa..."
                      value={form.notes}
                      onChange={(event) => update('notes', event.target.value)}
                    />
                  </div>
                </div>

                <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <Magnetic>
                    <button type="submit" className="btn btn-primary">
                      <WhatsApp className="btn-icon" />
                      <span>Enviar pelo WhatsApp</span>
                      <ArrowUpRight className="icon-arrow" />
                    </button>
                  </Magnetic>
                  <span className="text-[8px] uppercase tracking-[0.16em] text-cream/35">
                    Sem cadastro · direto com a casa
                  </span>
                </div>

                <p className="form-note">
                  Ao enviar, abrimos o WhatsApp com sua mensagem pronta. A reserva só é confirmada após a resposta da
                  equipe. Para grupos grandes, conte os detalhes no campo de observações.
                </p>
                <p className="sr-only" role="status" aria-live="polite">
                  {sent ? 'Mensagem preparada. O WhatsApp foi aberto em outra aba.' : ''}
                </p>
                {sent && (
                  <p className="mt-3 text-[11px] text-gold-light">
                    Mensagem preparada. Se o WhatsApp não abriu,{' '}
                    <a className="underline" href={whatsappLink("Olá! Gostaria de reservar uma mesa na L'amour Café.")} target="_blank" rel="noopener noreferrer">
                      toque aqui para falar com a casa
                    </a>
                    .
                  </p>
                )}
              </form>
            </Reveal>
          </div>

          <div className="reservation-side">
            <Reveal delay={0.06}>
              <div className="info-card">
                <div className="info-card__body">
                  <h3 className="info-card__title">
                    Onde &amp; quando
                    <span>Meireles · Fortaleza</span>
                  </h3>

                  <div className="contact-list">
                    <a className="contact-row" href={SITE.phoneHref}>
                      <span className="contact-row__icon">
                        <Phone />
                      </span>
                      <span className="contact-row__content">
                        <span className="contact-row__label">Telefone</span>
                        <span className="contact-row__value">{SITE.phoneDisplay}</span>
                      </span>
                    </a>
                    <a
                      className="contact-row"
                      href={whatsappLink("Olá! Gostaria de falar com a L'amour Café.")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="contact-row__icon">
                        <WhatsApp />
                      </span>
                      <span className="contact-row__content">
                        <span className="contact-row__label">WhatsApp</span>
                        <span className="contact-row__value">{SITE.whatsappDisplay}</span>
                      </span>
                    </a>
                    <a className="contact-row" href={`mailto:${SITE.email}`}>
                      <span className="contact-row__icon">
                        <Mail />
                      </span>
                      <span className="contact-row__content">
                        <span className="contact-row__label">E-mail</span>
                        <span className="contact-row__value">{SITE.email}</span>
                      </span>
                    </a>
                    <a
                      className="contact-row"
                      href={SITE.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="contact-row__icon">
                        <MapPin />
                      </span>
                      <span className="contact-row__content">
                        <span className="contact-row__label">Endereço</span>
                        <span className="contact-row__value">
                          {SITE.address}
                          <br />
                          CEP {SITE.cep}
                        </span>
                      </span>
                    </a>
                  </div>

                  <div className="hours-table mt-7">
                    {SITE.hours.map((item) => (
                      <div key={item.days} className={`hours-row ${item.time === 'Fechado' ? 'is-closed' : ''}`}>
                        <span>{item.days}</span>
                        <span>{item.time}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[9px] leading-relaxed text-cream/35">
                    Horários sujeitos a alteração. Confirme pelo WhatsApp antes de ir — especialmente em feriados.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      className="btn btn-ghost btn-small"
                      href={SITE.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin className="btn-icon" />
                      <span>Traçar rota</span>
                    </a>
                    <a
                      className="btn btn-ghost btn-small"
                      href={SITE.phoneHref}
                    >
                      <Phone className="btn-icon" />
                      <span>Ligar</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="map-card">
                <div className="map-card__fallback" aria-hidden="true">
                  <svg viewBox="0 0 600 380" preserveAspectRatio="none">
                    <rect width="600" height="380" fill="#e8ddca" />
                    <path d="M-20 120 L620 90" stroke="#cbb99c" strokeWidth="22" />
                    <path d="M-20 120 L620 90" stroke="#f6efe2" strokeWidth="12" />
                    <path d="M120 -20 L190 400" stroke="#cbb99c" strokeWidth="16" />
                    <path d="M120 -20 L190 400" stroke="#f6efe2" strokeWidth="8" />
                    <path d="M340 -20 L300 400" stroke="#cbb99c" strokeWidth="12" />
                    <path d="M340 -20 L300 400" stroke="#f6efe2" strokeWidth="6" />
                    <path d="M-20 250 L620 300" stroke="#d6c7ac" strokeWidth="9" />
                    <path d="M0 20 L600 40" stroke="#d6c7ac" strokeWidth="7" />
                    <circle cx="330" cy="215" r="9" fill="#8b3a1b" />
                    <circle cx="330" cy="215" r="19" fill="none" stroke="#8b3a1b" strokeWidth="2" opacity="0.4" />
                  </svg>
                  <span className="map-card__pin">
                    <MapPin />
                    Rua Silva Jatahy, 935
                  </span>
                </div>
                <iframe
                  title="Mapa da L'amour Café — Rua Silva Jatahy, 935, Meireles, Fortaleza"
                  src="https://www.google.com/maps?q=Rua%20Silva%20Jatahy%2C%20935%2C%20Meireles%2C%20Fortaleza%2FCE&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a
                  className="map-card__link"
                  href={SITE.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir no Maps
                  <ArrowUpRight />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="company-card">
                <h3 className="info-card__title !mb-3 !pb-3">
                  A empresa
                  <span>Dados públicos</span>
                </h3>
                <div className="company-card__row">
                  <span>Razão social</span>
                  <span>{SITE.legalName}</span>
                </div>
                <div className="company-card__row">
                  <span>CNPJ</span>
                  <span>{SITE.cnpj}</span>
                </div>
                <div className="company-card__row">
                  <span>Porte</span>
                  <span>Microempresa · Simples Nacional</span>
                </div>
                <div className="company-card__row">
                  <span>Abertura</span>
                  <span>15/01/2024</span>
                </div>
                <div className="company-card__row">
                  <span>Endereço</span>
                  <span>R. Silva Jatahy, 935 — Meireles</span>
                </div>
                <div className="company-socials">
                  <a className="social-chip" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram /> Instagram
                  </a>
                  <a className="social-chip" href={SITE.facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook /> Facebook
                  </a>
                  <a className="social-chip" href={SITE.linktree} target="_blank" rel="noopener noreferrer">
                    <Globe /> Linktree
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-2xl border border-cream/12 bg-cream/[0.035] px-4 py-3">
                <Calendar className="h-4 w-4 shrink-0 text-gold" />
                <span className="text-[9px] uppercase leading-relaxed tracking-[0.12em] text-cream/55">
                  Reservas
                  <br />
                  pelo WhatsApp
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-cream/12 bg-cream/[0.035] px-4 py-3">
                <Users className="h-4 w-4 shrink-0 text-gold" />
                <span className="text-[9px] uppercase leading-relaxed tracking-[0.12em] text-cream/55">
                  Grupos
                  <br />
                  e eventos
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <Ornament light className="mt-16 opacity-60" />
      </div>
    </section>
  )
}

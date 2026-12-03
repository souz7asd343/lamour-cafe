# QA Checklist — L'amour Café

Checklist de qualidade funcional, visual, acessibilidade, performance e conteúdo para a landing page.

## Ambiente

- [ ] Node em PATH: `export PATH="$HOME/.local/node/bin:$PATH"`
- [ ] `npm run dev` em `http://localhost:5173`
- [ ] Build: `npm run build && npm run preview` → `http://127.0.0.1:4173`
- [ ] Playwright disponível via `npx playwright`; Chromium em `~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`

## Preloader

- [ ] Boot layer (`#boot` com imagem de café) aparece antes do React montar.
- [ ] Preloader com barra/percentual/monograma/xícara/liquid fill/wipe dourado.
- [ ] Progressão 0→100 com easing.
- [ ] Transição cover → exit → unmount.
- [ ] Botão **Pular** remove o preloader sem travar o fluxo normal (progressão não é sobrescrita).
- [ ] Modo `prefers-reduced-motion: reduce`: preloader curto, cursor custom off, Lenis off, animações 0s.

## Hero

- [ ] 100vh com foto de café, overlay terracota, grão, monograma split reveal, CTAs, badges, scroll cue.
- [ ] Canvas 3D desktop: cupa com café visível, reframing corrigido (câmera `[0,2.25,5.1]`, lookAt `[0,0.82,0]`).
- [ ] Fallback 3D quando WebGL falha ou viewport ≤ 767px.
- [ ] Meta hero legível; sem overflow horizontal; sem overlap em 390×844 / 768×900.

## Marquee / Story / Ambientes

- [ ] Marquee infinita dupla, scroll-reactive.
- [ ] Story sticky com linha dourada + timeline.

## Menu

- [ ] 6 tabs: Cafés, Gelados & Milkshakes, Salgados, Sanduíches & Brunch, Doces, Bebidas.
- [ ] Cards com preço real e imagem correta (V60, Flat White, Mocha, Chocolate Quente, Croque Madame/Monsieur, American Toast, Empada, Pão de queijo, Bolo Chocolatudo…).
- [ ] Tilt card + sheen.
- [ ] Lightbox PDF: 9 páginas, focus dentro do modal, Escape fecha, foco devolvido.
- [ ] Sem imagens quebradas (`complete && naturalWidth === 0` → 0).

## Viewer 3D

- [ ] Canvas presente; variantes Xícara/Cappuccino/Affogato/Pão de queijo trocam nome/price.
- [ ] Explode/join; lift; zoom; light mode; auto-rotate.
- [ ] Tooltip com nome e preço.
- [ ] Mobile: câmera portrait, sem clipping.

## Reviews / Números / Galeria / Reservas / Footer / WhatsApp

- [ ] Números count-up + lining numerals.
- [ ] Reviews: SVG stars, selo rotativo, resumos editoriais.
- [ ] Galeria: masonry, lightbox, teclado, zoom, counter, focus trap.
- [ ] Reservas: WhatsApp deep link, form, mapa/hours, company card.
- [ ] Footer: monogram, sitemap, CNPJ, WhatsApp float.

## Acessibilidade

- [ ] Skip link para `#conteudo`.
- [ ] Focus trap em menu mobile, PDF modal, lightbox.
- [ ] Escape fecha modal.
- [ ] Foco devolvido ao elemento de origem após fechamento.
- [ ] Sem botões/links sem nome acessível.
- [ ] Alt text em todas as imagens; aria-labels em controles.

## Performance (medições)

- [ ] LCP < 2.5s (desktop ~0.55s, mobile ~0.37s, slow 4G ~2.6s stress).
- [ ] CLS < 0.05 (~0.001).
- [ ] Chunk 3D lazy; `modulePreload` respeita a exclusão de três.
- [ ] Fonts locais; WebP; noise WebP.

## Conteúdo

- [ ] Preços consistentes entre cards e viewer/tooltip.
- [ ] `nv` = novidade.
- [ ] Horários WhatsApp com “confirme pelo WhatsApp”.
- Botão direto para o WhatsApp adicionado no hero (reserva mesa + falar no WhatsApp) ✅
- Logo real integrada no header e footer via componente `Logo.tsx` ✅
- Salão Rouge removido (marquee, ambientes, galeria, formulário de reservas, meta keywords/JSON-LD)
- Imagens adicionadas às seções de Propósito, Missão, Visão e Valores ✅
- Reviews removidos (array vazio para evitar conteúdo fictício)

## Resultados da última rodada

- `npm run typecheck` ✅
- `npm run build` ✅
- QA desktop produção ✅ (tabs, PDF, gallery, viewer, reservas, zero erros)
- QA mobile produção ✅ (nav, menu, gallery, reservas, overflow 0, zero erros)
- Performance ✅

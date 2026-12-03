# L'amour Café — Landing Page Premium

Uma experiência one-page, cinematográfica e imersiva para o **L'amour Café**, cafeteria francesa no bairro do Meireles, Fortaleza/CE.

## Conceito

A marca foi traduzida em um site de bebidas e memória: cada seção traduz um sentimento — o café como refúgio, a porcelana como instrumento, o ambiente como território — usando a identidade visual da casa (terracota, creme, dourado, hortelã) e a tipografia editorial (Cormorant Garamond + Inter).

## Stack

- **React 19 + Vite 8** + TypeScript (estrito)
- **Tailwind CSS 4** (via `@tailwindcss/vite`) + design tokens CSS custom properties
- **Framer Motion** (motion) — animações, masks, counters, modais, tilt
- **Lenis** — smooth scroll
- **React Three Fiber + drei + postprocessing** — ambientes 3D
- **Zustand** — estado global (abertura do PDF, categoria do cardápio, variante do viewer, light mode 3D)
- **Web Speech/Cursor** custom — cursor com “XO”, grão, partículas

## Script principal

```bash
export PATH="$HOME/.local/node/bin:$PATH"   # Node não está no PATH por padrão
cd /home/souza/lamour-cafe
npm install
npm run dev        # http://localhost:5173
npm run build      # build de produção em dist/
npm run preview    # serve o build de produção (dist)
npm run typecheck
```

## Seções

Ordem da landing (todas com âncora): preloader → hero → marquee → história → ambientes → cardápio → experiência 3D → números → reviews → galeria → reservas → footer.

1. **Preloader** — barra de progresso com xícara SVG preenchida, percentual, monograma, wipe dourado.
2. **Hero** — 100vh, fundo de café, overlay terracota, grão, monograma “A” com split reveal, CTAs com magnetic, badges flutuantes, scroll cue. **3D opcional** (WebGL + viewport > 767px); fallback circular com foto da xícara no mobile.
3. **Marquee** — faixa infinita (duas linhas), scroll-reactive.
4. **Nossa História** — sticky com linha dourada + timeline.
5. **Ambientes** — carrossel 3D com snap/inertia, mudança de luz ambiente, foto dos ambientes, cup ghost 3D.
6. **Cardápio** — tabs (6 categorias) com tilt cards + preços reais + lightbox do PDF (9 páginas renderizadas como WebP) + link do PDF oficial.
7. **Experiência 3D** — viewer canvas com variantes (Xícara, Cappuccino, Affogato, Pão de queijo) + explode + lift + zoom + light mode + tooltip com preço.
8. **Números** — count-up (easeOutExpo), números com numeração tabular (lining nums).
9. **Reviews** — resumos editoriais com SVG stars + selo rotativo + nota 4,9 / 1.026+ avaliações.
10. **Galeria** — masonry real, lightbox com teclado, zoom, counter, focus trap.
11. **Reservas** — form → deep link WhatsApp, map/hours, company card.
12. **Footer / WhatsApp float**.

## Design tokens

- **Terracota**: `#8B3A1B` (deep `#6E2B12`, dark `#3B1A0F`)
- **Creme**: `#F4E8D8` (ivory `#FBF4EA`, sand `#EFE4D5`)
- **Dourado**: `#C08B2C` (light `#E0B65A`)
- **Hortelã**: `#6E7C5B`
- **Tipografia**: Cormorant Garamond (display) + Inter (UI), via @fontsource (latin subset).
- **Layout**: container 1440px, gutter clamp, header 88px (72px mobile).
- **Easings**: luxe `cubic-bezier(0.16,1,0.3,1)`, soft.

## Conteúdo

Tudo que não é visual fica em `src/data/site.ts`:

- `SITE` — nome, CNPJ (`53.500.379/0001-65`), telefone, WhatsApp, e-mail, endereço, geolocalização, Instagram/Facebook/Linktree, Google Maps, Google reviews, ticket, hours.
- `TIMELINE`, `AMBIENTES`, `NUMBERS`, `REVIEWS`, `GALLERY`, `MENU_*`, `MARQUEE_ITEMS`.

## Assets e substituição

- **Fotos reais**: `public/images/*.webp`, `og-cover.jpg`, `hero-bg.webp`, etc. Para trocar, substitua os arquivos e atualize os caminhos em `src/data/site.ts` e `src/components/*` + `public/index.html`.
- **Menu**: PDF oficial em `public/images/cardapio-lamour.pdf`; páginas renderizadas em `public/images/menu/pagina-1..9.webp` (lightbox). Para trocar o PDF, mantenha 9 páginas e renomeie as imagens `pagina-N.webp`.
- **Logo**: `public/images/logo-lamour.svg` (idêntico a `lamour_cafe_fotos/logo-aproximado.svg`) — usado no header (`<Logo className="brand__mark" />`) e no footer (`<Logo className="footer-logo" />`), com o SVG completo (ornamento + monograma A + wordmark) em `src/components/Logo.tsx`.
- **Fontes**: `@fontsource/*` (latin subsets) em `src/main.tsx` — não usar Google Fonts remotas.
- **Domain/SEO**: canonical, OG e JSON-LD (`CafeOrCoffeeShop`) em `index.html`; **substituir `https://lamourcafe.com.br/`** pelo domínio real.

## 3D

- Procedural em `src/three/CupModel.tsx` (LatheGeometry, shader coffee/foam, steam, saucer, table).
- Cenas: `src/three/HeroCanvas.tsx`, `src/three/ViewerCanvas.tsx`, rig em `src/three/CupScene.tsx`.
- Lazy loading + `Suspense` + `ErrorBoundary`; DPR limitado; fallback fotográfico; light mode; mobile sem canvas no hero.
- Para trocar o modelo: substitua a geometria dentro de `CupModel` mantendo os refs (`cupRef`, `liquidRef`, `saucerRef`, `tiltRef`) usados no rig.

## Performance

- WebP para fotos; local fonts; noise via WebP 96px; LCP < 2.5s; CLS < 0.05.
- Mídias do 3D em chunk próprio (lazy) com `modulePreload` resolvendo dependências que não sejam três.
- 3D: DPR limitado, `shadows="percentage"`, bloom, contact shadow.

## Acessibilidade & motion

- Reduced motion: preloader curto, cursor custom off, Lenis off, animações 0s.
- Skip link, focus traps (menu, PDF, lightbox), Escape, foco devolvido.
- Alt text em todas as imagens, aria-labels em controles.

## Caveats conhecidos

- `THREE.Clock` deprecation (upstream three/drei).
- GPU ReadPixels warning (headless).
- Horários Google podem conflitar — site usa horários informados + “confirme pelo WhatsApp”.
- `nv` = novidade (label usado).
- - Botão direto para o WhatsApp adicionado no hero (reserva mesa + falar no WhatsApp) ✅
- Logo real integrada no header e footer via componente `Logo.tsx` ✅
- Salão Rouge removido (marquee, ambientes, galeria, formulário de reservas, meta keywords/JSON-LD)
- Imagens adicionadas às seções de Propósito, Missão, Visão e Valores ✅
- Reviews removidos (array vazio para evitar conteúdo fictício)
- Botão direto para o WhatsApp adicionado no hero (reserva mesa + falar no WhatsApp) ✅
- Logo real integrada no header e footer via componente `Logo.tsx` ✅
- Salão Rouge removido (marquee, ambientes, galeria, formulário de reservas, meta keywords/JSON-LD)
- Imagens adicionadas às seções de Propósito, Missão, Visão e Valores ✅
- Reviews removidos (array vazio para evitar conteúdo fictício)

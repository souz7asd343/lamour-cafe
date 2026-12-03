export const SITE = {
  name: "L'amour Café",
  legalName: "Cafeteria L'amour LTDA",
  cnpj: '53.500.379/0001-65',
  since: '2023',
  tagline: 'Um cantinho francês no coração do Meireles',
  phoneDisplay: '(85) 99413-6562',
  phoneHref: 'tel:+5585994136562',
  whatsappDisplay: '(85) 99159-2711',
  whatsappNumber: '5585991592711',
  email: 'lucasbraga_@hotmail.com',
  address: 'Rua Silva Jatahy, 935 — Meireles, Fortaleza/CE',
  cep: '60165-070',
  geo: { lat: -3.7280018, lng: -38.4961818 },
  instagram: 'https://www.instagram.com/lamourcafeoficial',
  facebook: 'https://www.facebook.com/p/Lamourcafeoficial-61559189976934',
  linktree: 'https://linktr.ee/lamourcafefortaleza',
  googleMaps:
    "https://www.google.com/maps/search/?api=1&query=L'Amour%20Caf%C3%A9%2C%20R.%20Silva%20Jatahy%2C%20935%2C%20Fortaleza",
  googleReviews:
    "https://www.google.com/maps/search/?api=1&query=L'Amour%20Caf%C3%A9%2C%20R.%20Silva%20Jatahy%2C%20935%2C%20Fortaleza",
  rating: 4.9,
  reviewCount: 1026,
  rank: 7,
  rankTotal: 1129,
  distance: '450 m',
  ticket: 'R$ 40–60',
  hours: [
    { days: 'Terça a sexta', time: '13h — 20h30' },
    { days: 'Sábado e domingo', time: '8h30 — 20h30' },
    { days: 'Segunda-feira', time: 'Fechado' },
  ],
  addressShort: 'Rua Silva Jatahy, 935 · Meireles',
} as const

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const DEFAULT_RESERVATION_MESSAGE =
  "Olá, L'amour Café! Gostaria de reservar uma mesa. Poderiam me contar sobre a disponibilidade?"

export const HERO_BADGES = [
  { label: 'Pet Friendly', icon: 'paw' },
  { label: '4,9 ★ no Google', icon: 'star' },
  { label: 'Estacionamento gratuito', icon: 'parking' },
] as const

export const MARQUEE_ITEMS = [
  'Since 2023',
  'Café especial',
  'Brunch',
  'Pet friendly',
  'Feira da Beira-Mar',
  '3 ambientes',
  '4,9 ★',
] as const

export const TIMELINE = [
  {
    date: 'Dezembro de 2023',
    title: 'As portas se abrem',
    text: 'O sonho ganha forma no Meireles e nasce como um refúgio urbano onde qualidade, estética e afeto caminham juntos.',
    tag: 'O começo',
  },
  {
    date: '15 de janeiro de 2024',
    title: 'A casa ganha CNPJ',
    text: "Cafeteria L'amour LTDA, microempresa do Simples Nacional. Uma estrutura pequena para um cuidado grande.",
    tag: 'CNPJ 53.500.379/0001-65',
  },
  {
    date: 'Hoje',
    title: '4,9 no Google',
    text: 'Mais de mil avaliações, #7 entre 1.129 cafés de Fortaleza e a sensação de que o café virou ponto de encontro.',
    tag: '1.026+ avaliações',
  },
  {
    date: 'O futuro',
    title: 'Levar o amor a novos endereços',
    text: 'A visão é clara: ser referência em cafeterias no Brasil e expandir por franquias, sem abrir mão da essência.',
    tag: 'Franquias',
  },
] as const

export const AMBIENTES = [
  {
    id: 'principal',
    number: '01',
    name: 'Salão Principal',
    tag: 'Encontros & café da tarde',
    description:
      'Mesas redondas, teto treliçado e a vitrine de doces no centro da cena. O coração da casa, onde o café encontra a conversa.',
    image: '/images/salon.webp',
    alt: 'Salão principal da L\'amour Café com teto treliçado, cadeiras pretas e vitrine de doces',
    accent: '#8B3A1B',
    glow: 'rgba(192, 139, 44, 0.32)',
    message: "Olá! Gostaria de reservar uma mesa no Salão Principal da L'amour Café.",
  },
  {
    id: 'garden',
    number: '02',
    name: 'Sala Garden',
    tag: 'Brunch & dias claros',
    description:
      'Luz natural, plantas e um ritmo mais lento. Para brunches demorados, café da manhã sem pressa e conversas que não têm hora.',
    image: '/images/garden.webp',
    alt: 'Sala Garden da L\'amour Café com plantas, vitrine e luz natural',
    accent: '#6E7C5B',
    glow: 'rgba(142, 158, 116, 0.34)',
    message: "Olá! Gostaria de reservar uma mesa na Sala Garden da L'amour Café.",
  },
] as const

export const NUMBERS = [
  { value: 4.9, decimals: 1, suffix: '', label: 'nota no Google', detail: 'de 5 estrelas' },
  { value: 1026, suffix: '+', label: 'avaliações', detail: 'de quem já passou por aqui' },
  { value: 7, prefix: '#', suffix: '', label: 'entre cafés', detail: 'de 1.129 em Fortaleza' },
  { value: 450, suffix: ' m', label: 'da Beira-Mar', detail: 'um passeio a pé' },
  { value: 3, suffix: '', label: 'ambientes', detail: 'para cada tipo de encontro' },
  { value: 2023, suffix: '', label: 'desde', detail: 'com amor, no Meireles' },
] as const

export const REVIEWS: {
  title: string
  text: string
  tag: string
  highlight: string
}[] = []

export const GALLERY = [
  {
    src: '/images/facade.webp',
    alt: 'Fachada da L\'amour Café com marquise vermelha, letreiro iluminado e mesas na calçada',
    caption: 'A fachada',
    meta: 'Marquise vermelha, no Meireles',
    size: 'tall',
  },
  {
    src: '/images/salon.webp',
    alt: 'Interior do salão com teto treliçado, mesas redondas e vitrine de confeitaria',
    caption: 'Salão Principal',
    meta: 'Teto treliçado e luz quente',
    size: 'tall',
  },
  {
    src: '/images/cappuccino.webp',
    alt: 'Três pessoas brindando com cappuccinos e espresso sobre a mesa',
    caption: 'Cappuccinos',
    meta: 'Feitos com técnica',
    size: 'medium',
  },
  {
    src: '/images/croissant.webp',
    alt: 'Croissant folhado servido com café em uma mesa clara',
    caption: 'Croissant',
    meta: 'Massa folhada, recém-assada',
    size: 'medium',
  },
  {
    src: '/images/vitrine.webp',
    alt: 'Vitrine de confeitaria com bolos, pães de queijo e folhados',
    caption: 'A vitrine',
    meta: 'A confeitaria do dia',
    size: 'medium',
  },
  {
    src: '/images/milkshake.webp',
    alt: 'Milkshake com chantilly e calda de chocolate ao lado de um folhado com morangos',
    caption: 'Milkshakes',
    meta: 'Camadas de sorvete e afeto',
    size: 'tall',
  },
  {
    src: '/images/cheesecake.webp',
    alt: 'Cheesecake de frutas vermelhas com morango fresco',
    caption: 'Cheesecake',
    meta: 'Frutas vermelhas e geleia',
    size: 'small',
  },
  {
    src: '/images/brunch.webp',
    alt: 'Cappuccino com arte em cacau e folhado servido no brunch',
    caption: 'Brunch',
    meta: 'Manhãs que viram tarde',
    size: 'small',
  },
] as const

export const MENU_CATEGORIES = [
  { id: 'cafes', label: 'Cafés', short: 'Do espresso ao V60' },
  { id: 'gelados', label: 'Gelados & Milkshakes', short: 'Para os dias quentes' },
  { id: 'salgados', label: 'Salgados', short: 'Folhados e massas' },
  { id: 'brunch', label: 'Sanduíches & Brunch', short: 'A mesa completa' },
  { id: 'doces', label: 'Doces', short: 'Da vitrine à mesa' },
  { id: 'bebidas', label: 'Bebidas', short: 'Sucos, sodas e mais' },
] as const

export type MenuCategoryId = (typeof MENU_CATEGORIES)[number]['id']

export type MenuItem = {
  id: string
  name: string
  description: string
  price: string
  image?: string
  imageAlt?: string
  badge?: string
  featured?: boolean
}

export const MENU: Record<MenuCategoryId, MenuItem[]> = {
  cafes: [
    {
      id: 'espresso',
      name: 'Espresso Simples',
      description: '35 ml de café especial. Acompanha água com gás (20 ml).',
      price: '13',
      image: '/images/espresso-cup.webp',
      imageAlt: 'Xícara de café da casa',
    },
    {
      id: 'v60',
      name: 'Café Coado V60',
      description: '150 ml (serve 1) ou 300 ml (serve 2). Um café para desacelerar.',
      price: '13–16',
      image: '/images/v60.webp',
      imageAlt: 'Café coado sendo servido na xícara',
      badge: 'Assinatura',
    },
    {
      id: 'cappuccino',
      name: 'Cappuccino Italiano',
      description: 'Espresso, leite vaporizado, cacau e canela.',
      price: '18',
      image: '/images/cappuccino.webp',
      imageAlt: 'Cappuccinos italianos com cacau sobre a mesa',
      featured: true,
    },
    {
      id: 'flat-white',
      name: 'Flat White',
      description: 'Espresso duplo e leite vaporizado. Para quem gosta do café à frente.',
      price: '18',
      image: '/images/latte.webp',
      imageAlt: 'Flat white em copo de vidro com leite vaporizado',
      badge: 'nv',
    },
    {
      id: 'mocha',
      name: 'Café Mocha Chocolate',
      description: 'Espresso, leite vaporizado e calda de chocolate 50% cacau.',
      price: '20',
      image: '/images/cappuccino.webp',
      imageAlt: 'Café com leite e cacau da casa',
    },
    {
      id: 'quente',
      name: 'Chocolate Quente Cremoso',
      description: 'Chocolate encorpado com leite vaporizado. Um abraço em forma de xícara.',
      price: '20',
      image: '/images/brunch.webp',
      imageAlt: 'Bebida quente com latte art da casa',
    },
  ],
  gelados: [
    {
      id: 'affogato',
      name: 'Affogato de Chocolate',
      description: 'Sorvete 105 g, leite 55 ml, chocolate quente, chantilly e cobertura premium.',
      price: '27',
      image: '/images/affogato.webp',
      imageAlt: 'Affogato servido em taça',
      featured: true,
    },
    {
      id: 'iced-latte',
      name: 'Iced Latte Caramelo',
      description: 'Xarope de caramelo, leite vaporizado e espresso.',
      price: '25',
      image: '/images/cappuccino.webp',
      imageAlt: 'Café da L\'amour',
    },
    {
      id: 'milkshake-oreo',
      name: 'Milkshake Oreo',
      description: 'Leite, Oreo, sorvete e chantilly.',
      price: '32',
      image: '/images/milkshake-caramel.webp',
      imageAlt: 'Milkshake com chantilly e calda',
      badge: 'nv',
    },
    {
      id: 'milkshake-morango',
      name: 'Milkshake Morango',
      description: 'Leite, morango, sorvete e chantilly.',
      price: '28',
      image: '/images/milkshake-berry.webp',
      imageAlt: 'Milkshake cremoso com chantilly',
      badge: 'nv',
    },
    {
      id: 'frappe-pistache',
      name: 'Frappê de Pistache',
      description: 'Sorvete, leite, pistache premium, espresso opcional e chantilly.',
      price: '33',
      image: '/images/milkshake.webp',
      imageAlt: 'Bebida cremosa com chantilly',
    },
  ],
  salgados: [
    {
      id: 'croissant-tradicional',
      name: 'Croissant Tradicional',
      description: 'O clássico francês, crocante por fora e macio por dentro.',
      price: '24',
      image: '/images/croissant.webp',
      imageAlt: 'Croissant folhado dourado da L\'amour Café',
      featured: true,
    },
    {
      id: 'croissant-carne-sol',
      name: 'Croissant de Carne do Sol',
      description: 'Carne do sol, queijo coalho e requeijão cremoso. Um dos mais pedidos da casa.',
      price: '35',
      image: '/images/table-spread.webp',
      imageAlt: 'Mesa de brunch com croissant e café',
      badge: 'Favorito',
    },
    {
      id: 'pao-queijo',
      name: 'Pão de Queijo Tradicional',
      description: 'Receita mineira, recheado com provolone e queijo minas.',
      price: '12',
      image: '/images/pao-de-queijo.webp',
      imageAlt: 'Cesta de pão de queijo da casa',
    },
    {
      id: 'quiche',
      name: 'Quiche Quatro Queijos',
      description: 'Blend de queijos com geleia de pimenta artesanal.',
      price: '21',
      image: '/images/quiche.webp',
      imageAlt: 'Quiche dourada servida em prato branco',
    },
    {
      id: 'empada',
      name: 'Empada de Camarão',
      description: 'Massa amanteigada com camarão e requeijão.',
      price: '22',
      image: '/images/empada.webp',
      imageAlt: 'Empada de camarão cortada ao meio',
    },
  ],
  brunch: [
    {
      id: 'croque-madame',
      name: 'Croque Madame',
      description: 'Brioche crocante com peru, molho branco e ovo.',
      price: '36',
      image: '/images/croque-madame.webp',
      imageAlt: 'Croque sendo cortado no prato',
      featured: true,
    },
    {
      id: 'croque-monsieur',
      name: 'Croque Monsieur',
      description: 'Brioche com presunto, mussarela e molho branco.',
      price: '35',
      image: '/images/croque-monsieur.webp',
      imageAlt: 'Sanduíche tostado servido na tábua com café',
    },
    {
      id: 'croque-carne-sol',
      name: 'Croque Carne do Sol',
      description: 'Brioche, carne do sol e queijo. O Nordeste encontra a França.',
      price: '38',
      image: '/images/croissant.webp',
      imageAlt: 'Croissant e café da casa',
      badge: 'nv',
    },
    {
      id: 'american-toast',
      name: 'American Toast',
      description: 'Pão italiano, ovos, bacon e queijo mussarela.',
      price: '35',
      image: '/images/table-spread.webp',
      imageAlt: 'Mesa de brunch com café e torradas',
    },
    {
      id: 'toast-caprese',
      name: 'Toast Caprese di Bufalá',
      description: 'Pão italiano com pesto artesanal, búfala e tomate.',
      price: '38',
      image: '/images/tomato-tart.webp',
      imageAlt: 'Torta salgada com tomate e queijo',
    },
  ],
  doces: [
    {
      id: 'cheesecake-frutas',
      name: 'Cheesecake Frutas Vermelhas',
      description: 'Cream cheese e geleia artesanal. O doce que fecha a tarde.',
      price: '26',
      image: '/images/cheesecake.webp',
      imageAlt: 'Cheesecake de frutas vermelhas com morango',
      featured: true,
    },
    {
      id: 'cheesecake-pistache',
      name: 'Cheesecake Pistache',
      description: 'Cream cheese, pistache e castanhas.',
      price: '29',
      image: '/images/cheesecake.webp',
      imageAlt: 'Fatia de cheesecake da casa',
    },
    {
      id: 'pavlova',
      name: 'Pavlova',
      description: 'Merengue suíço, brigadeiro branco e geleia artesanal.',
      price: '25',
      image: '/images/pastry.webp',
      imageAlt: 'Doce da vitrine da L\'amour',
    },
    {
      id: 'chocolatudo',
      name: 'Bolo Chocolatudo',
      description: 'Chocolate meio amargo premium, ganache e calda de chocolate.',
      price: '30',
      image: '/images/bolo-chocolatudo.webp',
      imageAlt: 'Fatia de bolo de chocolate com morangos',
      badge: 'Favorito',
    },
    {
      id: 'brownie',
      name: 'Brownie c/ Sorvete',
      description: 'Chocolate nobre com sorvete.',
      price: '26',
      image: '/images/brownie-single.webp',
      imageAlt: 'Brownie com sorvete e calda de chocolate',
    },
    {
      id: 'brigadeiro',
      name: 'Brigadeiro Nobre',
      description: 'Chocolate 50% cacau. Para quem quer só um beijinho.',
      price: '6',
      image: '/images/chocolate.webp',
      imageAlt: 'Chocolate da casa',
    },
  ],
  bebidas: [
    {
      id: 'sucos',
      name: 'Sucos Naturais',
      description: 'Laranja, maracujá, abacaxi com hortelã. R$ 16.',
      price: '16',
    },
    {
      id: 'soda',
      name: 'Soda Italiana',
      description: 'Maçã verde ou tangerina.',
      price: '20',
    },
    {
      id: 'matte',
      name: 'Matte Gelado',
      description: 'Refrescante, servido bem gelado.',
      price: '20',
    },
    {
      id: 'coca',
      name: 'Coca-Cola',
      description: 'Lata 350 ml. Original ou zero.',
      price: '10',
    },
    {
      id: 'agua',
      name: 'Água',
      description: 'Sem gás (510 ml) R$ 7 · Com gás (510 ml) R$ 8.',
      price: '7–8',
    },
    {
      id: 'aveia',
      name: 'Leite Vegetal de Aveia',
      description: 'Adicional para o seu café. R$ 6.',
      price: '6',
      badge: 'aveia',
    },
  ],
}

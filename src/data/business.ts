export type MenuItem = {
  name: string
  description: string
  price: number | null
  priceNote?: string
}

export type MenuCategory = {
  id: string
  label: string
  intro: string
  footnote?: string
  items: MenuItem[]
  tags?: string[]
}

export type ScheduleDay = { open: number; close: number } | null

export type Location = {
  id: string
  name: string
  city: string
  address: string
  reference: string
  schedule: Record<number, ScheduleDay>
  hours: { days: string; hours: string; closed?: boolean }[]
  mapsUrl: string
}

export const business = {
  name: 'Apolo Shots',
  shortName: 'Apolo',
  tagline: 'Granizados, micheladas y shots',
  claim: 'La noche se sirve fría.',
  phone: {
    raw: '573006676405',
    display: '+57 300 667 6405',
    tel: '+573006676405',
  },
  instagram: {
    handle: '@apolo_shots',
    url: 'https://instagram.com/apolo_shots',
  },
  google: {
    rating: 4.6,
    reviewCount: 7,
    reviewsUrl:
      'https://search.google.com/local/reviews?placeid=ChIJ8f_qVuwvRI4RLWyOX8FAcjY&q=Apolo+shots',
    listingUrl:
      'https://www.google.com/maps/place/?q=place_id:ChIJ8f_qVuwvRI4RLWyOX8FAcjY',
  },
  minimumAge: 18,
  currency: 'COP',
  hoursNote: 'Última atención hasta la hora de cierre o hasta agotar existencias.',
  priceNote: 'Precios en pesos colombianos. Pueden variar sin previo aviso.',
  legal:
    'El exceso de alcohol es perjudicial para la salud. Prohibido el expendio de bebidas embriagantes a menores de 18 años.',
}

export const locations: Location[] = [
  {
    id: 'bello',
    name: 'Bello',
    city: 'Bello, Antioquia',
    address: 'Av. 45b #67c-2',
    reference: 'Punto de venta Apolo Shots',
    schedule: {
      0: { open: 16 * 60, close: 24 * 60 },
      1: null,
      2: null,
      3: { open: 16 * 60, close: 24 * 60 },
      4: { open: 16 * 60, close: 24 * 60 },
      5: { open: 16 * 60, close: 26 * 60 },
      6: { open: 16 * 60, close: 26 * 60 },
    },
    hours: [
      { days: 'Lunes y martes', hours: 'Cerrado', closed: true },
      { days: 'Miércoles y jueves', hours: '4:00 p. m. – 12:00 a. m.' },
      { days: 'Viernes y sábado', hours: '4:00 p. m. – 2:00 a. m.' },
      { days: 'Domingo', hours: '4:00 p. m. – 12:00 a. m.' },
    ],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Apolo+shots+Av.+45b+%2367c-2+Bello+Antioquia',
  },
  {
    id: 'popular',
    name: 'Popular',
    city: 'Medellín, Antioquia',
    address: 'Cra. 42b #107a-2',
    reference: 'Frente a la estación Popular del metrocable',
    schedule: {
      0: { open: 16 * 60, close: 24 * 60 + 10 },
      1: { open: 16 * 60, close: 24 * 60 + 10 },
      2: { open: 16 * 60, close: 24 * 60 + 10 },
      3: { open: 16 * 60, close: 24 * 60 + 10 },
      4: { open: 16 * 60, close: 24 * 60 + 10 },
      5: { open: 16 * 60, close: 24 * 60 + 10 },
      6: { open: 16 * 60, close: 24 * 60 + 10 },
    },
    hours: [{ days: 'Todos los días', hours: '4:00 p. m. – 12:10 a. m.' }],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Apolo+shots+Cra.+42b+%23107a-2+Medell%C3%ADn',
  },
]

export const menu: MenuCategory[] = [
  {
    id: 'granizados',
    label: 'Granizados',
    intro:
      'Hielo raspado, sabores de la casa, dulces y el licor que elijas. Cuatro tamaños para una noche larga.',
    items: [
      {
        name: 'Granizado 8 oz',
        description:
          'Tamaño pequeño. Sabores de la casa con los dulces y el licor de tu preferencia.',
        price: 6000,
      },
      {
        name: 'Granizado 12 oz',
        description:
          'Tamaño mediano. El punto justo entre sabor, dulces y licor para empezar la noche.',
        price: 8000,
      },
      {
        name: 'Granizado 16 oz',
        description:
          'Tamaño grande. Más hielo, más sabor, más dulces y el licor que elijas.',
        price: 10000,
      },
      {
        name: 'Granizado 24 oz',
        description:
          'Tamaño extra grande para compartir o para una noche sin afán. Incluye dos jeringas con el licor de tu preferencia.',
        price: 14000,
      },
    ],
  },
  {
    id: 'micheladas',
    label: 'Micheladas',
    intro:
      'Cerveza, soda y fruta tropical. Pregunta por los sabores y las cervezas disponibles del día.',
    items: [
      {
        name: 'Michelada sencilla',
        description:
          'Michelada clásica con la cerveza de tu preferencia. Pregunta cuáles hay disponibles.',
        price: 4000,
      },
      {
        name: 'Saborizada en cerveza',
        description:
          'Cerveza con sabores a frutas tropicales y trozos de fruta. Pregunta disponibilidad de sabores.',
        price: 6000,
      },
      {
        name: 'Saborizada en soda',
        description:
          'Versión sin cerveza, en soda, con sabores de frutas tropicales y trozos de fruta.',
        price: 5000,
      },
      {
        name: 'Michelada envenenada',
        description:
          'Michelada saborizada con frutos tropicales, fruta picada y un golpe de tu licor favorito. Pregunta por los licores disponibles.',
        price: 8000,
      },
    ],
  },
  {
    id: 'shots',
    label: 'Shots',
    intro:
      'Jeringas servidas al momento. Elige el licor y nosotros ponemos el resto de la fiesta.',
    footnote: 'Precio y disponibilidad de licores en el punto de venta.',
    tags: ['Jägermeister', 'Vodka', 'Whisky', 'Tequila', 'Ginebra', 'Malibú'],
    items: [
      {
        name: 'Jeringa de licor',
        description:
          'Shot servido en jeringa con el licor que elijas: Jägermeister, vodka, whisky, tequila, ginebra o Malibú.',
        price: null,
        priceNote: 'Precio en tienda',
      },
    ],
  },
  {
    id: 'cocteles',
    label: 'Cócteles',
    intro:
      'Preparados al momento, con hielo, fruta y licor de calidad. Pregunta por la disponibilidad de cada uno.',
    footnote: 'Precios y disponibilidad en el punto de venta.',
    items: [
      {
        name: 'Peseras de Smirnoff',
        description: 'Cóctel de la casa con Smirnoff.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Peseras de Coronita',
        description: 'Cóctel de la casa con Coronita.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Malibú Sea Blue',
        description: 'Malibú, blue curaçao y el toque cítrico de la casa.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Gin Fizz Blue',
        description: 'Ginebra, limón y blue curaçao.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Margarita Blue',
        description: 'Tequila, lima y blue curaçao.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Mojito',
        description: 'Ron, menta, lima y soda.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Jäger Tres Dioces',
        description: 'Jägermeister, tres licores y el secreto de la casa.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Margarita Jäger',
        description: 'Margarita con Jägermeister.',
        price: null,
        priceNote: 'Consultar',
      },
      {
        name: 'Malibú Red',
        description: 'Malibú, frutos rojos y el toque de la casa.',
        price: null,
        priceNote: 'Consultar',
      },
    ],
  },
  {
    id: 'four-loko',
    label: 'Four Loko',
    intro:
      'La bebida mexicana que convirtió la previa en fiesta. Varios sabores, 12 grados de alcohol.',
    items: [
      {
        name: 'Four Loko',
        description:
          'Bebida mexicana con 12 grados de alcohol y varios sabores. Doce por ciento Four Loko, ochenta y ocho por ciento fiesta.',
        price: 15000,
      },
    ],
  },
]

export const reviews = [
  {
    name: 'Jhonatan Vargas',
    text: 'Exelente',
    rating: 5,
    meta: 'Google · hace 4 años',
  },
  {
    name: 'José Carlos Córdoba',
    text: '👌',
    rating: 5,
    meta: 'Google · hace 4 años',
  },
  {
    name: 'Harold Mesa',
    text: 'De todo mi gusto',
    rating: 4,
    meta: 'Google · hace 4 años',
  },
]

export const steps = [
  {
    title: 'Elige tu sede',
    text: 'Bello o Popular. La carta es la misma en las dos.',
  },
  {
    title: 'Pídelo por WhatsApp',
    text: 'Dinos el tamaño, los sabores, los dulces y el licor que quieres.',
  },
  {
    title: 'Pásalo a recoger',
    text: 'Te confirmamos disponibilidad y lo dejamos listo en el punto.',
  },
]

export const whatsappMessages = {
  general: 'Hola Apolo Shots 👋 Quiero hacer un pedido.',
  menu: (category: string) =>
    `Hola Apolo Shots 👋 Quiero pedir de la carta: ${category}.`,
  product: (name: string, price?: string | null) =>
    price
      ? `Hola Apolo Shots 👋 Quiero pedir: ${name} (${price}).`
      : `Hola Apolo Shots 👋 Quiero pedir: ${name}. ¿Está disponible?`,
  location: (name: string) =>
    `Hola Apolo Shots 👋 Quiero pedir en la sede de ${name}.`,
}

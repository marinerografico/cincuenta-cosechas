/** Textos de la narrativa; sustituye imágenes por material propio en `galleryItems` y `bottle`. */

export const site = {
  cooperative: 'Cooperativa Ntra. Sra. de la Soledad',
  /** Marca en botella / línea de vinos */
  wineBrand: 'Viña Aceuchal',
  /** Texto corto para la cabecera fija */
  navLabel: 'Ntra. Sra. de la Soledad',
  place: 'Aceuchal',
  years: '1976 — 2026',
  editionName: 'edición conmemorativa',
} as const

/** Tipografía display tipo editorial (sans en bloque + serif) */
export const heroDisplay = {
  sansLines: ['La soledad.'],
  serifLines: ['Cincuenta', 'años.'],
  story:
    'Una celebración que une historia y futuro: renovar la identidad sin perder el legado — la calidad humana sigue siendo el corazón de la cooperativa.',
} as const

export const heroLabels = [
  { id: 'l1', text: '1976 — 2026', className: 'hero-label--tl' },
  { id: 'l2', text: 'Viña Aceuchal', className: 'hero-label--tr' },
  { id: 'l3', text: '50 · ed. limitada', className: 'hero-label--bl hero-label--accent' },
  { id: 'l4', text: 'Extremadura', className: 'hero-label--br' },
] as const

/** Palabras grandes detrás de la botella (cierre) */
export const finaleBackdrop = ['Edición', 'limitada'] as const

export type JourneyBlock = {
  id: string
  phase: string
  title: string
  brief: string
  image: string
  imageAlt: string
}

/** Bloques compactos para evitar secciones largas y repetitivas. */
export const journeyBlocks: JourneyBlock[] = [
  {
    id: 'j1',
    phase: '01',
    title: 'Viña',
    brief: 'La tierra, las raíces y el origen de la cooperativa.',
    image: '/journey-vina-suelo.png',
    imageAlt: 'Suelo de viña en primer plano',
  },
  {
    id: 'j2',
    phase: '02',
    title: 'Manos',
    brief: 'Personas que sostienen calidad humana generación tras generación.',
    image: '/journey-manos-uvas.png',
    imageAlt: 'Mano sosteniendo un racimo de uvas',
  },
  {
    id: 'j3',
    phase: '03',
    title: 'Selección',
    brief: 'Rigor y criterio para elegir lo que representa a La Soledad.',
    image: '/journey-seleccion-fermentacion.png',
    imageAlt: 'Depósito de fermentación en bodega',
  },
  {
    id: 'j4',
    phase: '04',
    title: 'Elaboración',
    brief: 'Tradición y técnica trabajando en equilibrio.',
    image: '/journey-elaboracion-bodega-aerea.png',
    imageAlt: 'Vista aérea de la bodega en Aceuchal',
  },
  {
    id: 'j5',
    phase: '05',
    title: 'Proyecto',
    brief: `La ${site.editionName} que da nombre al aniversario.`,
    image: '/journey-proyecto-manos-racimos.png',
    imageAlt: 'Manos con racimos durante vendimia',
  },
  {
    id: 'j6',
    phase: '06',
    title: 'Embotellado',
    brief: 'El cierre de ciclo: legado, presente y futuro en una botella.',
    image: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Línea de embotellado',
  },
]

export type ImpactMetric = {
  id: string
  value: string
  label: string
}

export const impactMetrics: ImpactMetric[] = [
  { id: 'm1', value: '50', label: 'años de historia cooperativa' },
  { id: 'm2', value: '+300', label: 'familias vinculadas al proyecto' },
  { id: 'm3', value: '1', label: 'edición limitada conmemorativa' },
  { id: 'm4', value: '100%', label: 'compromiso con el origen' },
]

export type Testimonial = {
  id: string
  quote: string
  author: string
  role: string
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'No hemos cambiado lo que somos. Hemos aprendido a contarlo mejor para que el legado llegue más lejos.',
    author: 'María G.',
    role: 'Cooperativista',
  },
  {
    id: 't2',
    quote: 'La nueva marca transmite modernidad, pero al probarlo reconoces la misma honestidad de siempre.',
    author: 'Antonio R.',
    role: 'Cliente y hostelero',
  },
  {
    id: 't3',
    quote: 'Esta botella de 50 aniversario resume años de trabajo compartido en el campo y en bodega.',
    author: 'José M.',
    role: 'Equipo técnico',
  },
]

export type GalleryItem = {
  id: string
  src: string
  alt: string
  caption: string
  meta?: string
  /** Clases para posicionamiento asimétrico en la parrilla */
  layoutClass?: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1506377295352-b31509d2667c?auto=format&fit=crop&w=900&q=80',
    alt: 'Viñedo al atardecer',
    caption: 'Paisaje y viña',
    meta: 'Origen',
    layoutClass: 'gallery-cell--tall gallery-cell--left',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=80',
    alt: 'Racimo de uva',
    caption: 'Selección',
    meta: 'Calidad',
    layoutClass: 'gallery-cell--wide',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=700&q=80',
    alt: 'Botella de vino en composición',
    caption: 'Presentación',
    meta: 'Edición',
    layoutClass: 'gallery-cell--hero',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1474722883778-792831799714?auto=format&fit=crop&w=800&q=80',
    alt: 'Viñedo en filas',
    caption: 'Cuidado del terruño',
    meta: 'Aceuchal',
    layoutClass: 'gallery-cell--sq',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80',
    alt: 'Copa y botella en mesa',
    caption: 'Compartir',
    meta: '50 años',
    layoutClass: 'gallery-cell--wide gallery-cell--offset',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1506377585622-bedcbbfd1f1c?auto=format&fit=crop&w=800&q=80',
    alt: 'Detalle de elaboración',
    caption: 'Oficio',
    meta: 'Cooperativa',
    layoutClass: 'gallery-cell--tall gallery-cell--right',
  },
]

/** Fotografía oficial de la botella conmemorativa Viña Aceuchal (50 años). Cierre de página. */
export const bottleImage = '/botella-vina-aceuchal-50.png'

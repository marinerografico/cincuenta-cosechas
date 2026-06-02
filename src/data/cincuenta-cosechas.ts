export type ArchivePanel = {
  year: string
  ghost: string
  frame: string
  cap: string
  codeLeft: string
  codeRight: string
  title: string
  anada: { label: string; value: string }[]
  body: string
  note: string
}

export const archivePanels: ArchivePanel[] = [
  {
    year: '1976',
    ghost: '76',
    frame: 'A—001',
    cap: 'Foto · Primera vendimia',
    codeLeft: 'Exp. A-001 · 1976',
    codeRight: 'Fundación',
    title: 'La primera prensa',
    anada: [
      { label: 'Uva', value: 'Pardina autóctona' },
      { label: 'Suelo', value: 'Barro · 600 m' },
      { label: 'Añada', value: 'Cálida, irregular' },
    ],
    body: 'Viticultores de Aceuchal firman el acta y comparten la primera prensa. El objetivo, desde el primer día: hacer vino de calidad con lo que da esta tierra. La cosecha fue modesta. Pero salió.',
    note: '"Poco vino, pero nuestro."',
  },
  {
    year: '1981',
    ghost: '81',
    frame: 'A—008',
    cap: 'Foto · La bodega',
    codeLeft: 'Exp. A-008 · 1981',
    codeRight: 'Sede propia',
    title: 'La bodega primera',
    anada: [
      { label: 'Barricas', value: 'Primeras propias' },
      { label: 'Socios', value: '34' },
      { label: 'Añada', value: 'Equilibrada' },
    ],
    body: 'Se levanta la bodega común. El vino deja de repartirse por las casas y empieza a tener un nombre y un lugar. La cooperativa ya es algo que se puede señalar con el dedo.',
    note: '"Aquí cabrá todo el pueblo."',
  },
  {
    year: '1989',
    ghost: '89',
    frame: 'A—016',
    cap: 'Foto · La gran añada',
    codeLeft: 'Exp. A-016 · 1989',
    codeRight: 'Gran añada',
    title: 'El año que todo salió',
    anada: [
      { label: 'Añada', value: 'Excepcional' },
      { label: 'Vendimia', value: 'Tardía' },
      { label: 'Carácter', value: 'Concentrado' },
    ],
    body: 'Verano largo y seco, vendimia tardía. La mejor añada de la primera generación. Aún se guardan botellas de aquel año, que solo se abren en bodas y entierros.',
    note: '"Guardad seis cajas. No se venden."',
  },
  {
    year: '1995',
    ghost: '95',
    frame: 'A—022',
    cap: 'Foto · Acero inoxidable',
    codeLeft: 'Exp. A-022 · 1995',
    codeRight: 'Modernización',
    title: 'El depósito de acero',
    anada: [
      { label: 'Avance', value: 'Control de Tª' },
      { label: 'Socios', value: '97' },
      { label: 'Añada', value: 'Fresca' },
    ],
    body: 'Llega el acero inoxidable y el control de temperatura. Los viejos desconfían; los jóvenes empujan. Aprenden que modernizarse no es traicionar la memoria, sino cuidarla mejor.',
    note: '"Lo de siempre, pero más limpio."',
  },
  {
    year: '2005',
    ghost: '05',
    frame: 'A—032',
    cap: 'Foto · El relevo',
    codeLeft: 'Exp. A-032 · 2005',
    codeRight: 'Relevo',
    title: 'El relevo generacional',
    anada: [
      { label: 'Uvas', value: '+ Tempranillo' },
      { label: 'Socios', value: '186' },
      { label: 'Añada', value: 'Madura' },
    ],
    body: 'Los hijos de los fundadores toman las riendas. Traen ideas nuevas, pero la primera vendimia que dirigen la hacen con las manos de sus padres encima de las suyas. El saber se pasa tocando.',
    note: '"Hazlo tú, que yo miro."',
  },
  {
    year: '2016',
    ghost: '16',
    frame: 'A—043',
    cap: 'Foto · El premio',
    codeLeft: 'Exp. A-043 · 2016',
    codeRight: 'Reconocimiento',
    title: 'El vino que salió del pueblo',
    anada: [
      { label: 'Sello', value: 'DO R. del Guadiana' },
      { label: 'Socios', value: '271' },
      { label: 'Añada', value: 'Fina' },
    ],
    body: 'Un jurado de fuera prueba el vino y le da un premio. Lo que se hacía por costumbre se reconoce como excelencia. Nada cambió en la bodega; cambió cómo el mundo los miraba.',
    note: '"No hicimos nada distinto."',
  },
]

export const marqueeItems = [
  '50 COSECHAS',
  '·',
  '1976 — 2026',
  '·',
  'ACEUCHAL',
  '·',
  'TIERRA DE BARROS',
  '·',
  'PARDINA AUTÓCTONA',
  '·',
  'DO RIBERA DEL GUADIANA',
  '·',
]

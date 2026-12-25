/**
 * Fuente única de contenido del sitio.
 *
 * Hoy son constantes en TypeScript. Cuando entre MySQL, estas mismas formas
 * se llenarán desde PHP (o desde un fetch en build) sin tocar los componentes:
 * los tipos de aquí abajo son el contrato.
 */

export interface Profile {
  name: string;
  place: string;
  tagline: string;
  lead: string;
  bio: string[];
}

/** Una fila de la ficha técnica: familia de herramientas y sus miembros. */
export interface StackGroup {
  label: string;
  items: string[];
}

export interface Award {
  medal: string;
  place: string;
  /** Metal de la medalla: decide el color de la palabra y de la placa. */
  tone: 'silver' | 'bronze';
  /** Color del listón: distingue un certamen de otro. */
  ribbon: string;
}

/** El premio mayor lleva pieza propia, no una fila en la lista. */
export interface TopAward {
  medal: string;
  /** Siglas grabadas en la medalla. */
  short: string;
  year: string;
  place: string;
  detail: string;
}

/** Un paso del diagrama: el dibujo que lo acompaña y su explicación. */
export interface FlowStep {
  art: 'agents' | 'api' | 'panel';
  title: string;
  copy: string;
}

export interface FeaturedProject {
  title: string;
  statement: string;
  summary: string;
  steps: FlowStep[];
  topAward: TopAward;
  awards: Award[];
  links: { label: string; href: string; variant: 'solid' | 'line' }[];
}

export interface WorkItem {
  title: string;
  summary: string;
  meta: string;
  href?: string;
}

export interface ContactLink {
  kind: string;
  value: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const profile: Profile = {
  name: 'Jose Carlos Castillo Padilla',
  place: 'Mazatlán, Sinaloa · Facultad de Informática UAS',
  tagline: 'Redes, sistemas y automatización en práctica.',
  lead: 'Me interesa cómo viaja la información y qué se rompe en el camino.',
  bio: [
    'Estoy en último año en la Facultad de Informática Mazatlán (UAS) y mis áreas de mayor interés son: redes, sistemas y seguridad.',
    'Aprendo construyendo. Casi todo lo que sé salió de proyectos propios: monitoreo de protocolos, agentes de escritorio, automatizaciones que me quitan trabajo repetitivo. Uso herramientas de IA como copiloto para avanzar más rápido y meterme en terreno nuevo sin miedo.',
    'Fuera del código: café, netflix y desarmar cosas para ver cómo funcionan.',
  ],
};

export const nav: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

/** Tecnologías resumidas desde el README público de GitHub. */
export const stackGroups: StackGroup[] = [
  { label: 'Lenguajes', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Dart'] },
  { label: 'Herramientas', items: ['Apache', 'Git', 'MySQL', 'Debian'] },
];

export const featured: FeaturedProject = {
  title: 'FlowTrix',
  statement: 'Ver lo que de verdad pasa en la red.',
  summary:
    'Una plataforma que observa la actividad de red de cada equipo y la convierte en información clara: qué está conectado, qué cambió y qué necesita atención. Es un proyecto de equipo de la Facultad de Informática Mazatlán, UAS.',
  steps: [
    {
      art: 'agents',
      title: 'Observa',
      copy: 'Un agente en cada equipo Windows registra conexiones, puertos y procesos desde el arranque.',
    },
    {
      art: 'api',
      title: 'Reúne',
      copy: 'La API valida lo que envía cada agente y lo guarda en un solo lugar.',
    },
    {
      art: 'panel',
      title: 'Muestra',
      copy: 'El panel presenta equipos, alertas e histórico para saber qué pasa y dónde mirar.',
    },
  ],
  topAward: {
    medal: 'Medalla de oro',
    short: 'WYIIA',
    year: '2026',
    place: 'World Youth Invention and Innovation Award 2026',
    detail: 'Categoría Tecnología, Indonesia',
  },
  awards: [
    { medal: 'Plata', place: 'Infomatrix Regional Pacífico 2026', tone: 'silver', ribbon: '#1e9d57' },
    { medal: 'Bronce', place: 'Infomatrix Nacional México 2026', tone: 'bronze', ribbon: '#c0392b' },
    {
      medal: 'Bronce',
      place: 'Emprenday 2026, Reto Iberoamericano de Proyectos Educativos',
      tone: 'bronze',
      ribbon: '#6b3fa0',
    },
  ],
  links: [
    {
      label: 'Visitar FlowTrix',
      href: 'https://flowtrix.fimaz.uas.edu.mx/',
      variant: 'solid',
    },
  ],
};

export const work: WorkItem[] = [
  {
    title: 'Automatizaciones internas',
    summary:
      'Scripts que ordenan tareas repetitivas: respaldos, reportes y revisiones de equipos en lote.',
    meta: 'Python',
    href: '#',
  },
  {
    title: 'Generador de códigos QR',
    summary:
      'Aplicación web que transforma texto y enlaces en códigos QR listos para descargar directamente desde el navegador.',
    meta: 'TypeScript · Web',
  },
];

export const contactIntro = 'Abierto a prácticas, proyectos y charlas sobre redes.';

export const email = 'joosec29@gmail.com';

export const socials: ContactLink[] = [
  {
    kind: 'GitHub',
    value: '@JCastilloPadilla',
    href: 'https://github.com/JCastilloPadilla',
  },
  {
    kind: 'X',
    value: '@JoS3C4a',
    href: 'https://x.com/JoS3C4a',
  },
  {
    kind: 'LinkedIn',
    value: '/in/jose-carlos-castillo-padilla-9a46423bb',
    href: 'https://www.linkedin.com/in/jose-carlos-castillo-padilla-9a46423bb/',
  },
];

/** Esquinas del pie: procedencia a la izquierda, apunte personal a la derecha. */
export const origin = 'Hecho en Mazatlán, Sinaloa';
export const footerNote = 'Café, netflix y cosas por armar';

export const site = {
  domain: 'ccastillo.me',
  /** Firma corta del encabezado. */
  shortName: 'Jose Castillo',
  title: 'Jose Carlos Castillo Padilla — redes y automatización',
  description:
    'Portafolio de Jose Carlos Castillo Padilla: monitoreo de redes, sistemas y automatización desde Mazatlán, Sinaloa.',
  year: 2026,
};

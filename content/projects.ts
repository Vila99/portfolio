import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'espai-lila',
    name: 'Espai Lila',
    image: { src: '/projects/espai-lila.png', width: 1427, height: 772, alt: { es: 'Portada de Espai Lila con los accesos para profesionales del ICS, juegos interactivos y ciudadanía', en: 'Espai Lila home page with entry points for ICS professionals, interactive games and citizens' } },
    client: { es: 'INSTITUT CATALÀ DE LA SALUT', en: 'CATALAN HEALTH INSTITUTE' },
    description: {
      es: 'Plataforma de apoyo a los hospitales de Catalunya para formar y sensibilizar sobre la inclusión LGTBI: área para profesionales, juegos interactivos y espacio para la ciudadanía.',
      en: 'A platform supporting Catalan hospitals in training and raising awareness about LGBTI inclusion: a professionals area, interactive games and a space for citizens.',
    },
    stack: ['html', 'css', 'javascript'],
    link: { href: 'https://wsm.ics.gencat.cat/elila/', kind: 'site' },
    variant: 'featured',
  },
  {
    slug: 'taina',
    name: 'TAINA',
    image: { src: '/projects/taina.png', alt: { es: 'Portada de TAINA: «El talent que es crea a les aules», con un grupo de estudiantes trabajando', en: 'TAINA home page: “El talent que es crea a les aules”, with a group of students working' } },
    status: 'in-progress',
    description: {
      es: 'Plataforma para que los centros educativos publiquen y den visibilidad a los proyectos de su alumnado, con retos abiertos de empresas.',
      en: "A platform for schools to publish and showcase their students' projects, with open challenges from companies.",
    },
    stack: ['nextjs'],
    link: { href: 'https://taina.es', kind: 'site' },
    variant: 'card',
  },
  {
    slug: 'mtg-analyzer',
    name: 'MTG Analyzer',
    image: { src: '/projects/mtg-analyzer.png', alt: { es: 'Portada de MTG Analyzer con un análisis de ejemplo del mazo Tom Bombadil', en: 'MTG Analyzer home page showing a sample analysis of a Tom Bombadil deck' } },
    description: {
      es: 'Analizador de mazos Commander: curva de maná, combos, simulación de 10.000 partidas y estrategia generada con IA.',
      en: 'Commander deck analyzer: mana curve, combos, 10,000-game simulation and AI-generated strategy.',
    },
    stack: ['python', 'claude', 'vercel'],
    link: { href: 'https://mtg-analyzer.vercel.app', kind: 'demo' },
    repo: 'https://github.com/Vila99/MTG-ANALYZER',
    variant: 'card',
  },
  {
    slug: 'pescii',
    name: 'PESCII ><(((°>',
    monoTitle: true,
    description: {
      es: 'Pecera ASCII: un pequeño juego de cuidado en el navegador, con diario, bestiario y guardado exportable.',
      en: 'ASCII fish tank: a small browser care game with a diary, a bestiary and exportable saves.',
    },
    stack: ['typescript'],
    link: { href: 'https://pescii.vercel.app', kind: 'play' },
    repo: 'https://github.com/Vila99/PESCII',
    variant: 'compact',
  },
];

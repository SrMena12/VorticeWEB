export const SITE = {
  name: 'Vórtice Eventos',
  url: 'https://www.eventosvortice.com',
  phone: '696 035 857',
  phoneHref: 'tel:+34696035857',
  email: 'info@eventosvortice.com',
  instagram: 'https://www.instagram.com/vortice_eventos/',
  facebook: 'https://www.facebook.com/profile.php?id=100076174573601',
  adventrix: 'https://www.adventrix.es/',
  // PENDIENTE: web de Nueva Dehesa (la pasa el cliente)
  nuevaDehesa: '#',
};

export type Service = {
  slug: string;
  group: 'empresas';
  title: string;
  short: string;
  color: string;
  points: string[];
};

export const ACCENT: Record<string, [string, string]> = {
  'team-building-toledo': ['#0a7bb0', '#2f6fe0'],
  'fiestas-de-empresa-toledo': ['#e08a00', '#ffc933'],
  'formacion-empresas-toledo': ['#0f9f93', '#3ee0d0'],
};

export const SERVICES: Service[] = [
  {
    slug: 'team-building-toledo', group: 'empresas', title: 'Team building', color: 'bg-volt text-white',
    short: 'Equipos motivados y cohesionados. La mejor inversión: el capital humano.',
    points: ['Gymkhanas y retos por equipos', 'Dinámicas de comunicación y liderazgo', 'En tu oficina, en exterior o en espacios singulares', 'Monitores propios y material incluido'],
  },
  {
    slug: 'fiestas-de-empresa-toledo', group: 'empresas', title: 'Fiestas de empresa', color: 'bg-pop text-white',
    short: 'Fiesta «todo incluido» para empleados y familias, en tus instalaciones o en nuestros espacios.',
    points: ['Todo incluido: espacio, catering, animación y ambientación', 'Para empleados y familiares', 'En tus instalaciones o en espacios privilegiados', 'Presupuesto sin compromiso'],
  },
  {
    slug: 'formacion-empresas-toledo', group: 'empresas', title: 'Formación', color: 'bg-mint text-ink',
    short: 'Gestión del estrés, inteligencia emocional y motivación con formadores expertos.',
    points: ['Gestión del estrés', 'Inteligencia emocional', 'Motivación y trabajo en equipo', 'Formato a medida, presencial en tu empresa'],
  },
];

export const PHOTO: Record<string, { src: string; alt: string; pos?: string }> = {
  'team-building-toledo': { src: '/img/serv-team-building-toledo.webp', alt: 'Compañeros de trabajo jugando en equipo al aire libre en una actividad de team building' },
  'fiestas-de-empresa-toledo': { src: '/img/serv-fiestas-de-empresa-toledo.webp', alt: 'Empleados brindando en una fiesta de empresa', pos: 'center 30%' },
  'formacion-empresas-toledo': { src: '/img/serv-formacion-empresas-toledo.webp', alt: 'Grupo de profesionales participando en una sesión de formación' },
};

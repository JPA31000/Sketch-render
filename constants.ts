import { RenderStyle } from './types';

export const RENDER_STYLES_2D: RenderStyle[] = [
  {
    id: 'wireframe',
    name: 'Rendu filaire',
    description: 'Représentation simple en traits, sans remplissage ni texture.',
    prompt: "Transforme cette esquisse en un rendu filaire schématique et épuré. Le résultat doit être composé uniquement de lignes simples, sans aucun remplissage, texture ou ombrage. Le style doit être adapté pour un document technique ou une étude préliminaire.",
  },
  {
    id: 'flat_color',
    name: 'Rendu en aplats de couleurs',
    description: 'Surfaces colorées selon leur fonction (bâtiment, voirie, etc.).',
    prompt: "Convertis cette esquisse en un rendu avec des aplats de couleurs vives et distinctes. Chaque surface doit être colorée uniformément selon sa fonction : une couleur pour les bâtiments, une pour la voirie, une pour les espaces verts, etc. Le rendu doit être clair, lisible et pédagogique.",
  },
  {
    id: 'hatched',
    name: 'Rendu hachuré ou texturé',
    description: 'Utilisation de hachures ou motifs pour différencier les matériaux.',
    prompt: "Applique à cette esquisse des hachures et des motifs pour différencier les matériaux et les affectations. Utilise des textures distinctes pour des éléments comme le gazon, l'eau, le béton, les toitures en tuiles, et le bois. Le style doit être technique mais visuellement riche.",
  },
  {
    id: 'grayscale',
    name: 'Rendu en niveaux de gris',
    description: 'Lecture hiérarchisée par intensité de gris.',
    prompt: "Crée un rendu de cette esquisse entièrement en niveaux de gris. Utilise l'intensité du gris pour établir une hiérarchie visuelle claire : les gris foncés pour le bâti, des gris moyens pour les surfaces minérales, et des gris clairs pour les espaces libres ou végétalisés. Le style doit être sobre et élégant.",
  },
  {
    id: 'photorealistic',
    name: 'Rendu photoréaliste',
    description: 'Intégration de textures, ombres portées, et végétation réaliste.',
    prompt: "Transforme cette esquisse en un rendu photoréaliste. Intègre des textures de haute qualité (verre, métal, pierre), des ombres portées précises en fonction d'une source de lumière naturelle, et une végétation réaliste (arbres, pelouses). Le but est de donner une vision la plus proche possible de la réalité.",
  },
  {
    id: 'artistic',
    name: 'Rendu semi-réaliste / artistique',
    description: 'Mélange entre le technique et l’illustratif (effet aquarelle, crayonné).',
    prompt: "Génère un rendu artistique et semi-réaliste de cette esquisse. Le style doit mélanger la précision technique du dessin avec une touche illustrative, comme un effet d'aquarelle, de crayon de couleur, ou d'esquisse à main levée. Le résultat doit être expressif et communicatif.",
  },
  {
    id: 'landscape_integration',
    name: 'Rendu avec intégration paysagère',
    description: 'Insertion du projet dans une photo aérienne ou une orthophoto.',
    prompt: "Intègre le projet de cette esquisse dans un environnement paysager réaliste, comme une photo aérienne ou une vue prise par un drone. Assure-toi que l'éclairage, les ombres et la perspective du projet correspondent parfaitement à l'environnement pour un rendu crédible et contextuel.",
  },
  {
    id: 'hand_drawn_pencil',
    name: 'Rendu trait tremblant crayon',
    description: 'Style crayonné à la main, avec traits imparfaits et nuances de gris.',
    prompt: "Réinterprète cette esquisse avec un style de dessin à la main, au crayon gris. Le trait doit être légèrement tremblant et imparfait, comme une véritable esquisse manuelle. Utilise des nuances de gris pour les ombres et les textures, donnant de la profondeur et du caractère au dessin. Le rendu final doit avoir un aspect authentique et artistique.",
  },
];

export const RENDER_STYLES_3D: RenderStyle[] = [
    {
    id: 'isometric',
    name: 'Rendu isométrie semi-réaliste',
    description: 'Vue axonométrique à 45° avec textures et éclairages simples.',
    prompt: "À partir de ce plan 2D, génère une vue en perspective axonométrique semi-réaliste avec des angles de fuite à 45 degrés. Extrude les volumes pour créer un modèle 3D simple, avec des textures de base et un éclairage d'ambiance doux pour mettre en valeur les volumes. Le style doit être propre et schématique.",
  },
  {
    id: 'perspective_2_point_semi_realistic',
    name: 'Perspective 2 points semi-réaliste',
    description: "Crée une vue 3D architecturale avec des textures et ombres simples.",
    prompt: "À partir de cette esquisse 2D (qui peut être un plan ou une élévation simple), génère une vue 3D en perspective à deux points de fuite avec un style semi-réaliste. Extrude les volumes, ajoute des textures de base (béton, bois, verre) et des ombres douces pour créer une représentation tridimensionnelle crédible et esthétique. L'angle de vue doit être choisi pour bien mettre en valeur le projet.",
  },
  {
    id: 'perspective_2_point_realistic',
    name: 'Perspective 2 points réaliste',
    description: "Génère une vue 3D photoréaliste avec textures et éclairage avancés.",
    prompt: "À partir de cette esquisse 2D (plan ou élévation), génère une vue 3D photoréaliste en perspective à deux points de fuite. Extrude les volumes et intègre des textures de haute qualité, un éclairage naturel avec des ombres portées précises, des reflets sur les surfaces vitrées, et un environnement crédible. Le but est d'obtenir une image proche d'une photographie.",
  },
  {
    id: 'perspective_2_point_line',
    name: 'Perspective 2 points au trait',
    description: "Crée une vue 3D filaire ou esquissée du projet.",
    prompt: "À partir de cette esquisse 2D (plan ou élévation), génère une vue 3D en perspective à deux points de fuite en utilisant un style 'au trait' uniquement. Le résultat doit être une représentation filaire (type 'wireframe') ou une esquisse au crayon, sans couleurs ni textures, mettant en évidence les volumes et les arêtes du projet de manière claire et technique.",
  }
];

/** Tout ce qui est propre à l'entreprise se règle ici. */
export const site = {
  name: '[À COMPLÉTER : nom]',
  /** Tant que l'adresse est vide, le formulaire signale qu'il n'est pas encore relié. */
  email: '',
  phone: '',
}

export type Decor = { title: string; text: string; alt: string }
export type EventType = {
  /** Sert d'adresse (/decors/mariage) et de préfixe aux photos (mariage-1.webp, mariage-1-mini.webp). */
  slug: string
  name: string
  /** Couleur de fond de la page. Garder une teinte sombre : le texte est blanc. */
  color: string
  intro: string
  decors: Decor[]
}

export const events: EventType[] = [
  {
    slug: 'mariage',
    name: 'Mariage',
    color: '#123a2c',
    intro: "De la cérémonie au dîner, un seul décor qui se suit du premier regard à la dernière danse.",
    decors: [
      {
        title: 'Table jardin blanc',
        text: 'Un chemin de fleurs blanches et de feuillage court sur toute la table, avec des chaises cannées et des bougies fines.',
        alt: 'Longue table vert sombre couverte de fleurs blanches et de feuillage',
      },
      {
        title: 'Arche en fleurs',
        text: "Des fleurs blanches et roses montent le long de l'arche, avec quelques pétales au sol pour la cérémonie en plein air.",
        alt: 'Arche de cérémonie extérieure garnie de fleurs blanches et roses',
      },
      {
        title: 'Dîner au candélabre',
        text: 'Un haut candélabre au centre, une nappe sombre et des tentures : une table faite pour la nuit.',
        alt: 'Table ronde sombre avec un grand candélabre et des chaises cannées',
      },
      {
        title: 'Table des mariés',
        text: "Bois brut, lanternes et guirlande de feuillage suspendue au-dessus des deux places d'honneur.",
        alt: 'Table des mariés en bois sous une guirlande de feuillage, avec des lanternes',
      },
    ],
  },
  {
    slug: 'anniversaire',
    name: 'Anniversaire',
    color: '#7d1b45',
    intro: "On part d'un âge, d'une couleur ou d'une passion, et la pièce entière suit.",
    decors: [
      {
        title: 'Pêche et rose poudré',
        text: 'Un nuage de ballons, des rubans qui tombent du plafond et des podiums ronds pour présenter les douceurs.',
        alt: 'Coin gâteaux rose avec ballons pêche et rideaux de rubans',
      },
      {
        title: 'Arche argentée',
        text: 'Ballons chromés et roses autour du gâteau, posé sur une table ronde entourée de bouquets.',
        alt: 'Arche de ballons argentés et roses autour d’une table à gâteau fleurie',
      },
      {
        title: 'Goûter pastel',
        text: 'Lettres en ballons, fanions et pompons : un décor léger qui transforme une pièce de la maison.',
        alt: 'Salle claire décorée de lettres Happy Birthday multicolores et de fanions',
      },
      {
        title: 'Premier anniversaire',
        text: 'Grandes lettres blanches, ballons roses et dorés : le décor pose le cadre de la photo de famille.',
        alt: 'Grandes lettres ONE devant une arche de ballons roses et dorés',
      },
    ],
  },
  {
    slug: 'naissance',
    name: 'Naissance et baptême',
    color: '#1f4468',
    intro: "Des tons doux, des matières naturelles et une table de douceurs autour de l'enfant.",
    decors: [
      {
        title: 'Bleu et rose',
        text: 'Guirlande de ballons, bouquets bleus et table de douceurs assortie, pour ne pas choisir entre les deux couleurs.',
        alt: 'Table de desserts bleue et rose sous une guirlande de ballons',
      },
      {
        title: 'Sous les arbres',
        text: 'Une table nappée de rose, un voilage et des ballons, dressés dehors à l’ombre.',
        alt: 'Table de desserts en extérieur avec voilage gris et ballons pêche et dorés',
      },
      {
        title: 'Vichy et petits moutons',
        text: 'Nappe à carreaux, vert tendre et bois clair, avec des douceurs présentées une à une.',
        alt: 'Coupe de douceurs blanches sur une nappe vichy vert tendre',
      },
      {
        title: 'Gâteau de l’ourson',
        text: 'Un gâteau de couches noué de rubans bleus et surmonté d’un ourson, au milieu des cupcakes.',
        alt: 'Gâteau de couches à rubans bleus surmonté d’un ours en peluche',
      },
    ],
  },
  {
    slug: 'fete-privee',
    name: 'Fête privée',
    color: '#54204f',
    intro: 'Un dîner entre amis ou une grande soirée : la salle change, votre style reste.',
    decors: [
      {
        title: 'Plafond de fleurs',
        text: 'Fleurs fuchsia et lustres suspendus au-dessus de la piste, avec un coin salon tout autour.',
        alt: 'Salle avec fleurs fuchsia et lustres suspendus au-dessus d’une piste brillante',
      },
      {
        title: 'Orange et terre cuite',
        text: 'Lys orange, pots en terre cuite et bougies sur une longue table en bois.',
        alt: 'Table en bois couverte de lys orange, de pots en terre cuite et de bougies',
      },
      {
        title: 'Verre et lumière',
        text: 'Assiettes en verre, bougies hautes et fleurs suspendues : la table brille sans être chargée.',
        alt: 'Longue table avec assiettes en verre, bougies et fleurs suspendues',
      },
      {
        title: 'Buffet sous la tente',
        text: 'Tentures abricot et grands bouquets rouges pour faire du buffet le centre de la fête.',
        alt: 'Buffet entouré de grands bouquets rouges sous des tentures abricot',
      },
    ],
  },
  {
    slug: 'entreprise',
    name: 'Entreprise',
    color: '#2c2f6b',
    intro: "Galas, lancements et dîners d'équipe décorés à vos couleurs, sans transformer la salle en stand.",
    decors: [
      {
        title: 'Soirée de gala',
        text: 'Lumières violettes sur scène, chandeliers de cristal et tables rondes fleuries.',
        alt: 'Salle de gala avec scène éclairée en violet et tables fleuries',
      },
      {
        title: 'Dîner sous les lustres',
        text: 'Nappes blanches et bouquets clairs, pour laisser parler un lieu qui a déjà du caractère.',
        alt: 'Salle classique avec lustres, parquet et tables rondes nappées de blanc',
      },
      {
        title: 'Noir et blanc',
        text: 'Table laquée, fleurs blanches et ciel de petites lumières, pour une remise de prix ou un lancement.',
        alt: 'Table noire avec fleurs blanches sous un plafond de petites lumières',
      },
      {
        title: 'Grandes tablées',
        text: 'Des rangées de tables nappées sous une verrière, pour réunir toute une équipe au même repas.',
        alt: 'Longues rangées de tables nappées sous une grande verrière',
      },
    ],
  },
]

export const photo = (slug: string, index: number, mini = false) =>
  `/images/decors/${slug}-${index + 1}${mini ? '-mini' : ''}.webp`

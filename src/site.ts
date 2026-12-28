/** Tout ce qui est propre à l’entreprise se règle ici. */
export const site = {
  name: 'Nom à compléter',
  /** Tant que l’adresse est vide, le formulaire signale qu’il n’est pas encore relié. */
  email: '',
  phone: '',
}

export type Decor = {
  /** Nom des photos : mariage-1.webp et mariage-1-720.webp */
  photo: string
  width: number
  height: number
  title: string
  text: string
  alt: string
}
export type EventType = {
  /** Adresse de la page : /decors/mariage */
  slug: string
  name: string
  intro: string
  decors: Decor[]
}

export const events: EventType[] = [
  {
    slug: 'mariage',
    name: 'Mariage',
    intro: "De la cérémonie au dîner, un seul décor qui se suit du premier regard à la dernière danse.",
    decors: [
      {
        photo: 'mariage-1',
        width: 1500,
        height: 998,
        title: 'Table jardin blanc',
        text: 'Un chemin de fleurs blanches et de feuillage court sur toute la table, avec des chaises cannées et des bougies fines.',
        alt: 'Longue table vert sombre couverte de fleurs blanches et de feuillage',
      },
      {
        photo: 'mariage-2',
        width: 1500,
        height: 2247,
        title: 'Arche en fleurs',
        text: "Des fleurs blanches et roses montent le long de l’arche, avec quelques pétales au sol pour la cérémonie en plein air.",
        alt: 'Arche de cérémonie extérieure garnie de fleurs blanches et roses',
      },
      {
        photo: 'mariage-3',
        width: 1500,
        height: 2247,
        title: 'Dîner au candélabre',
        text: 'Un haut candélabre au centre, une nappe sombre et des tentures : une table faite pour la nuit.',
        alt: 'Table ronde sombre avec un grand candélabre et des chaises cannées',
      },
      {
        photo: 'mariage-4',
        width: 1500,
        height: 1000,
        title: 'Table des mariés',
        text: "Bois brut, lanternes et guirlande de feuillage suspendue au-dessus des deux places d’honneur.",
        alt: 'Table des mariés en bois sous une guirlande de feuillage, avec des lanternes',
      },
      {
        photo: 'mariage-5',
        width: 1500,
        height: 1000,
        title: 'Bougies vert sapin',
        text: 'Eucalyptus, rondins et bougies sombres : une table champêtre qui reste élégante.',
        alt: 'Table de mariage avec bougies vert sapin, eucalyptus et rondins de bois',
      },
      {
        photo: 'mariage-6',
        width: 1500,
        height: 1001,
        title: 'Bouquet bas',
        text: 'Un centre de table rond et blanc, assez bas pour que les invités se voient et se parlent.',
        alt: 'Centre de table rond en fleurs blanches avec des bougies',
      },
    ],
  },
  {
    slug: 'anniversaire',
    name: 'Anniversaire',
    intro: "On part d’un âge, d’une couleur ou d’une passion, et la pièce entière suit.",
    decors: [
      {
        photo: 'anniversaire-1',
        width: 1500,
        height: 1000,
        title: 'Pêche et rose poudré',
        text: 'Un nuage de ballons, des rubans qui tombent du plafond et des podiums ronds pour présenter les douceurs.',
        alt: 'Coin gâteaux rose avec ballons pêche et rideaux de rubans',
      },
      {
        photo: 'anniversaire-2',
        width: 1500,
        height: 1000,
        title: 'Arche argentée',
        text: 'Ballons chromés et roses autour du gâteau, posé sur une table ronde entourée de bouquets.',
        alt: 'Arche de ballons argentés et roses autour d’une table à gâteau fleurie',
      },
      {
        photo: 'anniversaire-3',
        width: 1500,
        height: 1001,
        title: 'Goûter pastel',
        text: 'Lettres en ballons, fanions et pompons : un décor léger qui transforme une pièce de la maison.',
        alt: 'Salle claire décorée de lettres Happy Birthday multicolores et de fanions',
      },
      {
        photo: 'anniversaire-4',
        width: 1500,
        height: 1000,
        title: 'Premier anniversaire',
        text: 'Grandes lettres blanches, ballons roses et dorés : le décor pose le cadre de la photo de famille.',
        alt: 'Grandes lettres ONE devant une arche de ballons roses et dorés',
      },
      {
        photo: 'anniversaire-5',
        width: 1500,
        height: 2250,
        title: 'Framboise et or',
        text: 'Un gâteau, une guirlande de ballons, des confettis dorés : un petit décor pensé pour la photo.',
        alt: 'Gâteau rose devant une guirlande de ballons roses et dorés',
      },
      {
        photo: 'anniversaire-6',
        width: 1500,
        height: 2247,
        title: 'Goûter à la maison',
        text: 'Un ballon doré, de la vaisselle rose et un gâteau : la table du salon suffit.',
        alt: 'Table de goûter avec gâteau rose et ballon doré en forme de 2',
      },
    ],
  },
  {
    slug: 'naissance',
    name: 'Naissance et baptême',
    intro: "Des tons doux, des matières naturelles et une table de douceurs autour de l’enfant.",
    decors: [
      {
        photo: 'naissance-1',
        width: 1500,
        height: 1000,
        title: 'Bleu et rose',
        text: 'Guirlande de ballons, bouquets bleus et table de douceurs assortie, pour ne pas choisir entre les deux couleurs.',
        alt: 'Table de desserts bleue et rose sous une guirlande de ballons',
      },
      {
        photo: 'naissance-2',
        width: 1500,
        height: 1000,
        title: 'Sous les arbres',
        text: 'Une table nappée de rose, un voilage et des ballons, dressés dehors à l’ombre.',
        alt: 'Table de desserts en extérieur avec voilage gris et ballons pêche et dorés',
      },
      {
        photo: 'naissance-3',
        width: 1500,
        height: 1000,
        title: 'Vichy et petits moutons',
        text: 'Nappe à carreaux, vert tendre et bois clair, avec des douceurs présentées une à une.',
        alt: 'Coupe de douceurs blanches sur une nappe vichy vert tendre',
      },
      {
        photo: 'naissance-4',
        width: 1500,
        height: 1000,
        title: 'Gâteau de l’ourson',
        text: 'Un gâteau de couches noué de rubans bleus et surmonté d’un ourson, au milieu des cupcakes.',
        alt: 'Gâteau de couches à rubans bleus surmonté d’un ours en peluche',
      },
    ],
  },
  {
    slug: 'fete-privee',
    name: 'Fête privée',
    intro: 'Un dîner entre amis ou une grande soirée : la salle change, votre style reste.',
    decors: [
      {
        photo: 'fete-privee-1',
        width: 1500,
        height: 978,
        title: 'Plafond de fleurs',
        text: 'Fleurs fuchsia et lustres suspendus au-dessus de la piste, avec un coin salon tout autour.',
        alt: 'Salle avec fleurs fuchsia et lustres suspendus au-dessus d’une piste brillante',
      },
      {
        photo: 'fete-privee-2',
        width: 1500,
        height: 2249,
        title: 'Orange et terre cuite',
        text: 'Lys orange, pots en terre cuite et bougies sur une longue table en bois.',
        alt: 'Table en bois couverte de lys orange, de pots en terre cuite et de bougies',
      },
      {
        photo: 'fete-privee-3',
        width: 1500,
        height: 1000,
        title: 'Verre et lumière',
        text: 'Assiettes en verre, bougies hautes et fleurs suspendues : la table brille sans être chargée.',
        alt: 'Longue table avec assiettes en verre, bougies et fleurs suspendues',
      },
      {
        photo: 'fete-privee-4',
        width: 1500,
        height: 1000,
        title: 'Buffet sous la tente',
        text: 'Tentures abricot et grands bouquets rouges pour faire du buffet le centre de la fête.',
        alt: 'Buffet entouré de grands bouquets rouges sous des tentures abricot',
      },
      {
        photo: 'fete-privee-5',
        width: 1500,
        height: 2250,
        title: 'Ciel de guirlandes',
        text: 'Des rideaux de lumière au-dessus des tables, et des fleurs roses qui ressortent dans la nuit.',
        alt: 'Bouquet rose sous un plafond de guirlandes lumineuses, le soir',
      },
    ],
  },
  {
    slug: 'entreprise',
    name: 'Entreprise',
    intro: "Galas, lancements et dîners d’équipe décorés à vos couleurs, sans transformer la salle en stand.",
    decors: [
      {
        photo: 'entreprise-1',
        width: 1500,
        height: 1000,
        title: 'Soirée de gala',
        text: 'Lumières violettes sur scène, chandeliers de cristal et tables rondes fleuries.',
        alt: 'Salle de gala avec scène éclairée en violet et tables fleuries',
      },
      {
        photo: 'entreprise-2',
        width: 1500,
        height: 1000,
        title: 'Dîner sous les lustres',
        text: 'Nappes blanches et bouquets clairs, pour laisser parler un lieu qui a déjà du caractère.',
        alt: 'Salle classique avec lustres, parquet et tables rondes nappées de blanc',
      },
      {
        photo: 'entreprise-3',
        width: 1500,
        height: 2250,
        title: 'Noir et blanc',
        text: 'Table laquée, fleurs blanches et ciel de petites lumières, pour une remise de prix ou un lancement.',
        alt: 'Table noire avec fleurs blanches sous un plafond de petites lumières',
      },
      {
        photo: 'entreprise-4',
        width: 1500,
        height: 998,
        title: 'Grandes tablées',
        text: 'Des rangées de tables nappées sous une verrière, pour réunir toute une équipe au même repas.',
        alt: 'Longues rangées de tables nappées sous une grande verrière',
      },
      {
        photo: 'entreprise-5',
        width: 1500,
        height: 2250,
        title: 'Cuivre et tulipes',
        text: 'Assiettes cuivrées, lanternes et fleurs vives, pour réchauffer un dîner professionnel.',
        alt: 'Table avec assiettes cuivrées, lanterne et tulipes sous une lumière violette',
      },
    ],
  },
]

/** Les échantillons de l’accueil. La couleur choisie repeint le site : garder des teintes claires, le texte est sombre. */
export const swatches = [
  { slug: 'abricot', name: 'Abricot', hex: '#ffc48f', alt: 'Longue table fleurie sous des lustres et un plafond de fleurs orangées' },
  { slug: 'rose', name: 'Rose', hex: '#fbcbd6', alt: 'Coin gâteaux rose avec ballons pêche et rideaux de rubans' },
  { slug: 'fuchsia', name: 'Fuchsia', hex: '#f77fb0', alt: 'Salle de fête avec fleurs fuchsia et lustres suspendus' },
  { slug: 'vert', name: 'Vert', hex: '#bcd6a8', alt: 'Longue table garnie de feuillage et de fleurs blanches' },
  { slug: 'bleu', name: 'Bleu', hex: '#a9cdeb', alt: 'Table de douceurs entourée de ballons et de bouquets bleus' },
  { slug: 'violet', name: 'Violet', hex: '#c5b0f7', alt: 'Salle de gala éclairée en violet, tables rondes fleuries' },
]
export type Swatch = (typeof swatches)[number]

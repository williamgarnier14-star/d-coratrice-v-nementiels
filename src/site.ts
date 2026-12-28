/** Tout ce qui est propre à l'entreprise se règle ici. */
/**
 * Copie de VIDEO_ORIGIN réencodée avec une image clé toutes les 6 images :
 * l'original n'en a qu'une, ce qui rend le défilement saccadé.
 */
export const VIDEO_SRC = '/video/villa.mp4'
/** Utilisée si la copie locale est absente. */
export const VIDEO_ORIGIN =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260703_055342_32b0f5da-a9f6-4e7b-82b2-891b700fa6d9.mp4'

export const site = {
  name: '[À COMPLÉTER : nom]',
  /** Tant que l'adresse est vide, le formulaire signale qu'il n'est pas encore relié. */
  email: '',
  phone: '',
}

export const services = [
  {
    title: 'Mariages',
    text: "De l'allée de la cérémonie aux centres de table du dîner, un seul décor qui se suit du premier regard à la dernière danse.",
    image: '/images/mariage.webp',
    alt: 'Allée de cérémonie en extérieur, bordée de bouquets blancs et roses et de chaises dorées',
    width: 1200,
    height: 800,
  },
  {
    title: 'Fêtes privées',
    text: "Anniversaires, baptêmes, retrouvailles : on part d'une couleur, d'un souvenir ou d'un lieu, et on construit autour.",
    image: '/images/fete-privee.webp',
    alt: 'Plafond de ballons nacrés multicolores avec leurs rubans',
    width: 1200,
    height: 800,
  },
  {
    title: 'Entreprises',
    text: "Dîners, lancements et séminaires décorés aux couleurs de votre marque, sans transformer la salle en stand.",
    image: '/images/entreprise.webp',
    alt: 'Longue table dressée avec un bouquet de fleurs rouges et orange',
    width: 1200,
    height: 800,
  },
]

export const occasions = ['Mariages', 'Baptêmes', 'Anniversaires', 'Galas', 'Séminaires']

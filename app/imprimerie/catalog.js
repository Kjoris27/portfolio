export const products = {
  flyers: {
    name: "Flyers",
    unit: "flyers",
    sizes: ["A5", "A6", "A4", "À conseiller"],
    finish: "Impression",
    options: ["Recto verso", "Recto seul", "À conseiller"],
    quantity: 500,
    color: "orange",
  },
  carnets: {
    name: "Carnets",
    unit: "carnets",
    sizes: ["A5", "A4", "A6", "À conseiller"],
    finish: "Feuillets par liasse",
    options: [
      "Duplicata · 2 feuillets",
      "Triplicata · 3 feuillets",
      "Simple · 1 feuillet",
      "À conseiller",
    ],
    quantity: 100,
    color: "violet",
  },
  cartes: {
    name: "Cartes de visite",
    unit: "cartes de visite",
    sizes: ["85 × 55 mm", "90 × 50 mm", "À conseiller"],
    finish: "Impression",
    options: ["Recto verso", "Recto seul", "À conseiller"],
    quantity: 250,
    color: "green",
  },
  brochures: {
    name: "Brochures",
    unit: "brochures",
    sizes: ["A4", "A5", "Carré 21 cm", "À conseiller"],
    finish: "Reliure",
    options: ["Agrafée", "Dos collé", "À conseiller"],
    quantity: 100,
    color: "blue",
  },
};
export const studios = {
  "la-bonne-semence": {
    name: "La Bonne Semence",
    product: "carnets",
    place: "Lomé",
    note: "Carnets de reçus pour une boutique",
    quantity: 100,
    source: "https://labonnesemence.net/contact/",
    observation:
      "Votre page Contact prévoit un sujet et un message. Cet exemple permet de préciser le format du carnet, les feuillets et le tirage dès la première demande.",
  },
  "international-images": {
    name: "International Image’s",
    product: "flyers",
    place: "Lomé",
    note: "Flyers pour l’ouverture d’un magasin",
    quantity: 500,
    source: "https://int-images.com/contact.html",
    observation:
      "Votre formulaire distingue déjà l’offset, la sérigraphie et la broderie. Ici, le client précise aussi le format, le tirage et la date souhaitée.",
  },
  "labeur-plus": {
    name: "Labeur Plus Com",
    product: "carnets",
    place: "Lomé",
    note: "Réassort de carnets pour une entreprise",
    quantity: 250,
  },
  "ct-copy": {
    name: "CT Copy",
    product: "brochures",
    place: "Livry-Gargan",
    note: "Brochures de présentation pour une entreprise",
    quantity: 100,
    source: "https://www.imprimerie-vaujours-ctcopy.fr/contact",
    observation:
      "Votre page Contact & Devis recueille les coordonnées et un message. Cet exemple ajoute le nombre de pages, la reliure et le tirage d’une brochure.",
  },
};

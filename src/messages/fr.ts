export const fr = {
  nav: {
    home: "Accueil",
    spaces: "Nos espaces",
    pricing: "Tarifs",
    gallery: "Galerie",
    contact: "Contact",
    book: "Réserver",
  },
  hero: {
    badge: "Coworking space · Djerba",
    title: "Votre espace de travail à Djerba",
    subtitle:
      "Open space lumineux, salle de réunion, patio sous le citronnier : Space 3 réunit le confort d'un bureau moderne et la douceur de vivre djerbienne.",
    ctaBook: "Réserver une place",
    ctaSpaces: "Découvrir les espaces",
    stats: [
      { value: "30+", label: "postes de travail" },
      { value: "100 Mb/s", label: "fibre optique" },
      { value: "6j/7", label: "ouvert de 8h à 20h" },
    ],
  },
  about: {
    title: "Un lieu pensé pour travailler, créer et se rencontrer",
    text: "Installé dans une maison djerbienne typique entièrement réaménagée, Space 3 accueille freelances, étudiants, startups et télétravailleurs de passage. Café à volonté, communauté conviviale et calme absolu : tout est réuni pour avancer sur vos projets.",
    points: [
      "Internet fibre haut débit et onduleur",
      "Café, thé et boissons fraîches",
      "Casiers et espace détente",
      "Patio extérieur et terrasse",
    ],
  },
  spaces: {
    title: "Nos espaces",
    subtitle: "Choisissez l'ambiance qui correspond à votre journée.",
    items: [
      {
        name: "Open Space",
        desc: "Grandes tables partagées et postes individuels le long des murs, dans une salle climatisée et lumineuse.",
        capacity: "20 postes",
      },
      {
        name: "Salle de réunion",
        desc: "Salle privative équipée d'un écran et d'un tableau blanc, idéale pour vos workshops et appels clients.",
        capacity: "8 personnes",
      },
      {
        name: "Bureau privé",
        desc: "Un espace fermé et calme pour les équipes qui ont besoin de concentration et de confidentialité.",
        capacity: "2–4 personnes",
      },
      {
        name: "Patio & terrasse",
        desc: "Travaillez à l'ombre du citronnier ou faites une pause au coin salon extérieur.",
        capacity: "Espace détente",
      },
    ],
  },
  gallery: {
    title: "La vie chez Space 3",
    subtitle: "Un aperçu de nos espaces — venez les découvrir autour d'un café.",
  },
  pricing: {
    title: "Tarifs simples et flexibles",
    subtitle: "Sans engagement. Café et internet inclus dans toutes les formules.",
    perDay: "/ jour",
    perWeek: "/ semaine",
    perMonth: "/ mois",
    popular: "Le plus choisi",
    book: "Réserver",
    plans: [
      {
        name: "Pass Journée",
        price: "15 DT",
        period: "day",
        features: ["Accès open space 8h–20h", "Café & thé inclus", "Fibre haut débit", "Patio & terrasse"],
      },
      {
        name: "Pass Semaine",
        price: "60 DT",
        period: "week",
        features: ["Tout le Pass Journée", "Casier personnel", "1h de salle de réunion offerte", "Place garantie"],
      },
      {
        name: "Résident",
        price: "180 DT",
        period: "month",
        features: ["Accès illimité 6j/7", "4h de salle de réunion / mois", "Adresse professionnelle", "Événements communauté"],
      },
    ],
  },
  booking: {
    title: "Réserver votre place",
    subtitle:
      "Remplissez le formulaire : votre demande part directement sur notre WhatsApp et nous confirmons dans l'heure (8h–20h).",
    name: "Nom complet",
    phone: "Téléphone",
    date: "Date souhaitée",
    space: "Espace",
    formula: "Formule",
    people: "Nombre de personnes",
    note: "Message (optionnel)",
    notePlaceholder: "Précisez vos besoins...",
    sendWhatsapp: "Envoyer la demande via WhatsApp",
    sendEmail: "ou envoyer par e-mail",
    waIntro: "Bonjour Space 3, je souhaite réserver :",
    spaces: ["Open Space", "Salle de réunion", "Bureau privé"],
    formulas: ["Journée", "Semaine", "Mois"],
  },
  contact: {
    title: "Nous trouver",
    subtitle: "Au cœur de Djerba, facilement accessible.",
    address: "Adresse",
    phone: "Téléphone",
    email: "E-mail",
    hours: "Horaires",
  },
  footer: {
    tagline:
      "Le coworking space de Djerba : un lieu inspirant pour freelances, startups et télétravailleurs.",
    quickLinks: "Liens rapides",
    contact: "Contact",
    rights: "Tous droits réservés.",
  },
};

export type Dict = typeof fr;

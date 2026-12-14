export const BRAND = {
  name: 'Piscinas Wilde',
  shortName: 'PW',
  slogan: 'Tu piscina, nuestro compromiso.',
  secondarySlogan: 'Tu lugar de verano, todo el año.',
  tagline: 'Construcción, remodelación y mantenimiento de piscinas',
  location: 'Wilde, Buenos Aires',
  coverageAreas: [
    'Wilde',
    'Avellaneda',
    'Quilmes',
    'Lanús',
    'Berazategui',
    'Zona Sur y alrededores',
  ],
  whatsappDisplay: '11 6976-4506',
  whatsappNumber: '5491169764506',
  email: 'piscinaswilde@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/piscinaswilde/',
    instagramHandle: '@piscinaswilde',
    facebook: 'https://www.facebook.com/PiscinasenWilde/',
    facebookHandle: 'Piscinas Wilde',
    tiktok: 'https://www.tiktok.com/@piscinas.wilde?lang=es',
    tiktokHandle: '@piscinas.wilde',
  },
};

export function getWhatsAppUrl(
  message = 'Hola Piscinas Wilde! Quiero pedir un presupuesto sin cargo para mi piscina.'
) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

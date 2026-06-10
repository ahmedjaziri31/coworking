/**
 * Central place for client-specific settings.
 * Replace placeholder contact details before going live.
 */
export const site = {
  name: "Space 3 Coworking",
  phone: "+216 20 000 000",
  whatsapp: "21620000000", // international format, digits only
  email: "contact@space3.tn",
  address: {
    fr: "Houmt Souk, Djerba, Tunisie",
    ar: "حومة السوق، جربة، تونس",
  },
  hours: {
    fr: "Lun – Sam : 8h00 – 20h00",
    ar: "الإثنين – السبت: 8:00 – 20:00",
  },
  social: {
    facebook: "https://facebook.com/space3coworking",
    instagram: "https://instagram.com/space3coworking",
  },
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

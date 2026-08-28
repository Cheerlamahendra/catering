export const business = {
  name: "Sri Lakshmi Catering Services",
  shortName: "Sri Lakshmi Catering",
  tagline: "Traditional Taste • Quality Food • Memorable Events",
  phone: "+91 98765 43210",
  whatsapp: "918247329044",
  location: "kurnool, Andhra Pradesh",
  hours: "Mon–Sun · 7:00 AM – 9:00 PM",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kakinada%2C%20Andhra%20Pradesh",
  social: { instagram: "#", facebook: "#", youtube: "#" },
  mission: "Helping local businesses grow through digital solutions.",
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  general: `Hi ${business.name}, I would like to enquire about your catering services.`,
  wedding: `Hi ${business.name}, I am interested in wedding catering. Please share the available packages.`,
  birthday: `Hi ${business.name}, I need catering for a birthday event. Please share the available options.`,
  custom: `Hi ${business.name}, I would like to create a customized menu for my event.`,
};

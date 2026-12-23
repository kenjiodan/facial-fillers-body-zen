export const site = {
  name: "Corpo Esbelta",
  tagline: "Clínica de Estética",
  email: "clinicacorpoesbelta@hotmail.com",
  phoneDisplay: "(92) 98131-2715",
  phoneE164: "5592981312715",
  address: "Rua São Luiz, 313B - Flores",
  city: "Manaus – AM",
} as const;

/** WhatsApp chat link, optionally mentioning the treatment the visitor is interested in. */
export function whatsappLink(treatment?: string): string {
  const text = treatment
    ? `Olá! Gostaria de agendar uma avaliação para ${treatment}.`
    : "Olá! Gostaria de agendar uma consulta na Clínica Corpo Esbelta.";
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(text)}`;
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address}, ${site.city}`,
)}`;

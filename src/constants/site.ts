import type { SectionId } from "@/types/content";

export const SITE = {
  name: "Andrés Quirós Rojas",
  shortName: "Andrés Quirós",
  url: "https://anquiro20.github.io/Mi_portafolio",
  /** CV en PDF (solo existe en español). Ruta dentro de /public. */
  cvPath: "Archivos/CV.pdf",
  ogImage: "og-image.jpg",
} as const;

export const CONTACT = {
  email: "quirosandres230@gmail.com",
  linkedin: "https://www.linkedin.com/in/andres-quir%C3%B3s-rojas-b769a0366",
  github: "https://github.com/AnQuiro20",
  githubLabel: "github.com/AnQuiro20",
} as const;

/** Orden de las secciones en la página y en el menú. */
export const SECTION_ORDER: SectionId[] = ["work", "skills", "about", "certifications", "github", "contact"];

/** Configuración pública de EmailJS (estas claves están pensadas para usarse en el navegador). */
export const EMAILJS_CONFIG = {
  publicKey: "TlQcVJCASzY4OdLnY",
  serviceId: "service_qn7fozh",
  templateId: "template_hr3gb07",
  recipientName: "Andrés",
} as const;

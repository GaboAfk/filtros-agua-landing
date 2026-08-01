export const siteConfig = {
  name: "HidroPura",
  legalName: "HidroPura Water Systems",
  tagline: "Agua pura en cada gota de tu hogar",
  description:
    "Venta e instalación de pre-filtros de sedimentos y sistemas de ósmosis inversa ONEMI con esterilización UVC. Asesoría, instalación profesional y mantenimiento.",
  url: "https://hidropura.example.com",
  email: "ventas@hidropura.com",
  phone: "+58 412 000 0000",
  whatsapp: "584120000000",
  whatsappMessage:
    "Hola, quiero información sobre los filtros de agua y la instalación.",
  address: "Av. Principal, Caracas, Venezuela",
  schedule: "Lunes a sábado · 8:00 a 18:00",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
} as const;

export const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`;

export const navLinks = [
  { href: "#productos", label: "Productos" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#microplasticos", label: "Microplásticos" },
  { href: "#tecnologia", label: "Tecnología" },
  { href: "#proceso", label: "Instalación" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

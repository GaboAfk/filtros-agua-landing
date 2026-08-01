export type Spec = { label: string; value: string };

export type Stage = {
  code: string;
  name: string;
  description: string;
  replacement: string;
};

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  highlights: string[];
  specs: Spec[];
  bestFor: string;
  featured?: boolean;
};

/** Equipos destacados: el sistema completo casa + cocina. */
export const products: Product[] = [
  {
    slug: "pre-filtro-sedimentos-40um",
    name: "Pre-filtro central de sedimentos 40 µm",
    shortName: "Pre-filtro 40 µm",
    category: "Punto de entrada",
    tagline: "La primera barrera de toda la casa",
    description:
      "Se instala en la tubería principal, antes del tanque y de los equipos. Su malla de acero inoxidable de 40 micras retiene arena, óxido, lodo y partículas que dañan tuberías, calentadores, lavadoras y grifería. Es lavable: con la válvula de purga se limpia en segundos, sin cambiar cartuchos.",
    image: "/products/prefiltro-40um-producto.jpg",
    imageWidth: 660,
    imageHeight: 1310,
    imageAlt:
      "Pre-filtro de sedimentos de latón con manómetro, vaso transparente y válvula de purga",
    highlights: [
      "Malla lavable de acero inoxidable: sin repuestos periódicos",
      "Manómetro integrado para vigilar la presión de la red",
      "Cuerpo de latón y vaso transparente para inspección visual",
      "Válvula de retrolavado: mantenimiento en menos de 1 minuto",
    ],
    specs: [
      { label: "Caudal", value: "4.000 L/h" },
      { label: "Presión de trabajo", value: "0,1 – 0,4 MPa" },
      { label: "Temperatura", value: "0 – 50 °C" },
      { label: "Precisión de filtración", value: "40 µm" },
      { label: "Alto", value: "260 mm" },
      { label: "Ancho", value: "150 mm" },
    ],
    bestFor:
      "Casas, apartamentos y locales con agua turbia, tuberías viejas o suministro por cisterna.",
  },
  {
    slug: "osmosis-inversa-uvc",
    name: "Sistema de ósmosis inversa 5 etapas + UVC",
    shortName: "Ósmosis inversa + UVC",
    category: "Punto de consumo",
    tagline: "Agua de mesa directa del grifo",
    description:
      "Equipo bajo el fregadero con filtración multietapa PPF + GAC + CTO, membrana de ósmosis inversa, filtro mineral alcalino MIC y lámpara UVC final. Pantalla digital con TDS en tiempo real y doble manómetro para controlar el estado de los filtros y la presión del sistema.",
    image: "/products/sistema-ro-uvc.jpg",
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt:
      "Sistema de ósmosis inversa ONEMI con filtros PPF, GAC y CTO, membrana RO, filtro MIC y lámpara UVC",
    highlights: [
      "Membrana RO: elimina hasta el 99 % de sólidos disueltos",
      "Lámpara UVC con 99,98 % de tasa de esterilización de E. coli",
      "Filtro MIC alcalino: reequilibra el pH y devuelve minerales",
      "Display TDS y doble manómetro para monitoreo en vivo",
      "Cambio de cartuchos rápido, sin herramientas",
    ],
    specs: [
      { label: "Etapas", value: "5 + esterilización UVC" },
      { label: "Filtración previa", value: "PPF · GAC · CTO" },
      { label: "Membrana", value: "Ósmosis inversa" },
      { label: "Post-tratamiento", value: "MIC alcalino +pH 1.050 mg/L · 1 µm" },
      { label: "Monitoreo", value: "TDS digital + 2 manómetros" },
      { label: "Instalación", value: "Bajo fregadero" },
    ],
    bestFor:
      "Cocinas de hogares, oficinas y cafeterías que quieren agua potable sin comprar botellones.",
    featured: true,
  },
];

export type CatalogItem = {
  slug: string;
  series: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  price: string;
  badge?: string;
  specs: Spec[];
  highlights: string[];
  url: string;
};

/**
 * Catálogo de sistemas RO bajo encimera de ONEMI.
 * Precios MSRP de referencia publicados por el fabricante; el precio final
 * depende de configuración, mercado e impuestos.
 */
export const catalog: CatalogItem[] = [
  {
    slug: "x3-series",
    series: "Serie X3",
    name: "Ósmosis inversa de doble salida serie X3",
    tagline: "Panel táctil inteligente y filtros compuestos de 3 en 1",
    image: "/products/x3-series.jpg",
    imageAlt: "Purificador ONEMI serie X3 con filtros FSA, RO y ACM",
    price: "Desde 621 €",
    badge: "Tope de gama",
    specs: [
      { label: "Modelo", value: "X3" },
      { label: "Filtros", value: "FSA 3 en 1 + membrana RO + ACM 2 en 1" },
      { label: "Caudal", value: "100 GPD (≈16 L/h)" },
      { label: "Precisión", value: "0,0001 µm" },
      { label: "Medidas", value: "435 × 125 × 390 mm" },
      { label: "Tanque", value: "3,2 G · 240 × 350 mm" },
    ],
    highlights: [
      "Solo 125 mm de ancho: cabe en muebles estrechos",
      "Doble salida: agua purificada y agua filtrada",
      "Jarra opcional de autollenado de 2,5 L",
    ],
    url: "https://www.onemiro.com/es/products/x3-series/",
  },
  {
    slug: "h-series",
    series: "Serie H",
    name: "Ósmosis inversa de doble salida serie H",
    tagline: "Fiable y estable, purificación integral",
    image: "/products/h-series.jpg",
    imageAlt: "Purificador de ósmosis inversa ONEMI serie H",
    price: "Desde 573 €",
    specs: [
      { label: "Modelo", value: "H5-75" },
      { label: "Filtros", value: "PPF + CTO + PPB + RO + T33" },
      { label: "Caudal", value: "75 GPD (≈11,8 L/h)" },
      { label: "Precisión", value: "0,0001 µm" },
      { label: "Medidas", value: "380 × 210 × 410 mm" },
      { label: "Alimentación", value: "110–220 V · 42 W" },
    ],
    highlights: [
      "Cinco etapas con post-filtro T33 de sabor",
      "Tanque de reserva de 3,2 galones",
      "Presión de entrada 0,1–0,4 MPa",
    ],
    url: "https://www.onemiro.com/es/products/h-series/",
  },
  {
    slug: "a8-series",
    series: "Serie A8",
    name: "Ósmosis inversa de doble salida serie A8",
    tagline: "Filtración clásica con visibilidad cristalina",
    image: "/products/a8-series.jpg",
    imageAlt: "Purificador de ósmosis inversa ONEMI serie A8",
    price: "Desde 431 €",
    specs: [
      { label: "Modelo", value: "A8" },
      { label: "Filtros", value: "PPF + CTO + PPB + RO + T33" },
      { label: "Caudal", value: "75 GPD (≈11,8 L/h)" },
      { label: "Precisión", value: "0,0001 µm" },
      { label: "Medidas", value: "420 × 180 × 445 mm" },
      { label: "Temperatura", value: "5 – 38 °C" },
    ],
    highlights: [
      "Vasos transparentes para revisar los cartuchos de un vistazo",
      "Cambio de filtros sencillo y económico",
      "Ideal para familias que priorizan mantenimiento simple",
    ],
    url: "https://www.onemiro.com/es/products/a8-series/",
  },
  {
    slug: "e-series",
    series: "Serie E",
    name: "Ósmosis inversa de doble salida serie E",
    tagline: "Económica y práctica, la opción de calidad",
    image: "/products/e-series.jpg",
    imageAlt: "Purificador de ósmosis inversa ONEMI serie E",
    price: "Desde 404 €",
    specs: [
      { label: "Modelo", value: "E5-75" },
      { label: "Filtros", value: "PPF + CTO + PPB + RO + T33" },
      { label: "Caudal", value: "75 GPD (≈11,8 L/h)" },
      { label: "Precisión", value: "0,0001 µm" },
      { label: "Medidas", value: "380 × 208 × 430 mm" },
      { label: "Alimentación", value: "110–220 V · 42 W" },
    ],
    highlights: [
      "La mejor relación precio/prestaciones del catálogo",
      "Cinco etapas completas con tanque de 3,2 G",
      "Repuestos estándar y fáciles de conseguir",
    ],
    url: "https://www.onemiro.com/es/products/e-series/",
  },
  {
    slug: "f-series",
    series: "Serie F",
    name: "Ósmosis inversa de doble salida serie F",
    tagline: "Filtración de precisión con esterilización UV",
    image: "/products/f-series.jpg",
    imageAlt: "Purificador de ósmosis inversa ONEMI serie F",
    price: "Desde 359 €",
    specs: [
      { label: "Modelo", value: "F5-75" },
      { label: "Filtros", value: "PPF + CTO + PPB + RO + T33" },
      { label: "Caudal", value: "75 GPD (≈11,8 L/h)" },
      { label: "Precisión", value: "0,0001 µm" },
      { label: "Medidas", value: "395 × 185 × 450 mm" },
      { label: "Extra", value: "Esterilización UV disponible" },
    ],
    highlights: [
      "Opción de lámpara UV en la salida",
      "Cuerpo compacto para muebles de cocina estándar",
      "Cartuchos de cambio rápido",
    ],
    url: "https://www.onemiro.com/es/products/f-series/",
  },
  {
    slug: "v-series",
    series: "Serie V",
    name: "Ósmosis inversa de doble salida serie V",
    tagline: "Filtración eficiente, inteligente y práctica",
    image: "/products/v-series.jpg",
    imageAlt: "Purificador de ósmosis inversa ONEMI serie V",
    price: "Desde 334 €",
    specs: [
      { label: "Modelo", value: "V5-75" },
      { label: "Filtros", value: "PPF + CTO + PPB + RO + T33" },
      { label: "Caudal", value: "75 GPD (≈11,8 L/h)" },
      { label: "Precisión", value: "0,0001 µm" },
      { label: "Medidas", value: "395 × 178 × 450 mm" },
      { label: "Extra", value: "Esterilización UV disponible" },
    ],
    highlights: [
      "Perfil de 178 mm: uno de los más estrechos",
      "Cinco etapas con post-filtro de sabor",
      "Buen equilibrio entre precio y prestaciones",
    ],
    url: "https://www.onemiro.com/es/products/v-series/",
  },
  {
    slug: "w-series",
    series: "Serie W",
    name: "Purificador RO sin bomba serie W",
    tagline: "Silencioso y potente: funciona con la presión de la red",
    image: "/products/w-series.jpg",
    imageAlt: "Purificador de ósmosis inversa ONEMI serie W sin bomba",
    price: "Desde 236 €",
    badge: "Sin electricidad",
    specs: [
      { label: "Modelo", value: "W5-400" },
      { label: "Filtros", value: "PPF + CTO + PPB + RO + T33" },
      { label: "Caudal", value: "156 – 269 GPD según presión" },
      { label: "Precisión", value: "0,0001 µm" },
      { label: "Medidas", value: "385 × 140 × 390 mm" },
      { label: "Presión", value: "0,2 – 0,4 MPa" },
    ],
    highlights: [
      "Sin bomba ni consumo eléctrico: funciona por presión de red",
      "Totalmente silencioso, ideal para cocinas abiertas",
      "El más económico del catálogo",
    ],
    url: "https://www.onemiro.com/es/products/w-series/",
  },
];

export const stages: Stage[] = [
  {
    code: "PPF",
    name: "Polipropileno · sedimentos",
    description:
      "Retiene lodo, arena, óxido y partículas suspendidas. Protege a las etapas siguientes de obstruirse antes de tiempo.",
    replacement: "Cambio cada 6 meses",
  },
  {
    code: "GAC",
    name: "Carbón activado granular",
    description:
      "Absorbe cloro, pesticidas, trihalometanos y compuestos orgánicos. Decolora y desodoriza el agua.",
    replacement: "Cambio cada 6–12 meses",
  },
  {
    code: "CTO",
    name: "Carbón activado en bloque",
    description:
      "Pulido final antes de la membrana: mejora sabor, olor y turbidez, y retiene el cloro residual que dañaría el RO.",
    replacement: "Cambio cada 6–12 meses",
  },
  {
    code: "RO",
    name: "Membrana de ósmosis inversa",
    description:
      "Poros de 0,0001 µm que rechazan metales pesados, nitratos, microplásticos, bacterias y hasta el 99 % de sólidos disueltos.",
    replacement: "Cambio cada 24–36 meses",
  },
  {
    code: "MIC",
    name: "Mineral alcalino +pH",
    description:
      "Reincorpora minerales y eleva el pH del permeado para un agua equilibrada y de mejor sabor.",
    replacement: "Cambio cada 12 meses",
  },
  {
    code: "UVC",
    name: "Esterilización ultravioleta",
    description:
      "Lámpara UVC en la salida: inactiva bacterias y virus con una tasa de esterilización de E. coli del 99,98 %.",
    replacement: "Sin consumibles de uso diario",
  },
];

/** Datos publicados por ONEMI sobre filtración de microplásticos. */
export const microplastics = {
  facts: [
    {
      value: "99,9 %",
      label: "de microplásticos y nanoplásticos retenidos por la membrana RO",
    },
    {
      value: "240.000",
      label: "partículas de plástico por litro detectadas en agua embotellada",
    },
    {
      value: "90 %",
      label: "de esas partículas son nanoplásticos, invisibles al ojo humano",
    },
    {
      value: "0,1 – 1 nm",
      label: "tamaño de poro de la membrana semipermeable TFC",
    },
  ],
  comparison: [
    { tech: "Filtro de arena o malla", retains: "Arena, limo y partículas grandes", plastics: "No" },
    { tech: "Carbón activado", retains: "Cloro, olores y compuestos orgánicos", plastics: "Parcial" },
    { tech: "Ultrafiltración", retains: "Bacterias y sólidos en suspensión", plastics: "Parcial" },
    { tech: "Ósmosis inversa", retains: "Sales, metales pesados, virus y nanoplásticos", plastics: "Sí, 99,9 %" },
  ],
};

export const faqs = [
  {
    q: "¿Cuál de los dos equipos necesito?",
    a: "Lo ideal es combinarlos. El pre-filtro de 40 µm protege toda la instalación de la casa (tuberías, calentador, lavadora, grifería) y el sistema de ósmosis inversa se encarga del agua que bebes y cocinas. Si tu agua llega turbia o con arenilla, empieza por el pre-filtro.",
  },
  {
    q: "¿La ósmosis inversa realmente elimina los microplásticos?",
    a: "Sí. Es la única tecnología doméstica que retiene el 99,9 % de microplásticos y nanoplásticos, porque su membrana tiene poros de entre 0,1 y 1 nanómetros: separa por tamaño y por carga electrostática, sin reacciones químicas. Los filtros de arena o malla no los retienen.",
  },
  {
    q: "¿Puedo instalarlos yo mismo?",
    a: "El fabricante recomienda instalación por un plomero profesional. Además, si la presión de tu red supera la presión nominal del equipo (0,4 MPa), debe instalarse una válvula reductora de presión antes del producto. Nuestro servicio de instalación incluye ambas verificaciones.",
  },
  {
    q: "¿Cada cuánto se hace mantenimiento?",
    a: "El pre-filtro se purga con su válvula de retrolavado una o dos veces al mes, según la calidad del agua, y no requiere repuestos. En la ósmosis inversa, los cartuchos PPF, GAC y CTO se cambian cada 6 a 12 meses y la membrana cada 2 a 3 años.",
  },
  {
    q: "¿La ósmosis inversa deja el agua sin minerales?",
    a: "La membrana sí retira los minerales junto con los contaminantes; por eso los equipos incluyen una etapa mineral alcalina (MIC o T33) que los reincorpora y ajusta el pH antes de que el agua salga por el grifo.",
  },
  {
    q: "¿Los precios del catálogo son finales?",
    a: "No. Son precios de referencia (MSRP) publicados por el fabricante: el precio final depende de la configuración, el mercado, los impuestos y la instalación. Escríbenos y te pasamos la cotización cerrada.",
  },
  {
    q: "¿Ofrecen garantía y servicio posventa?",
    a: "Sí. Todos los equipos incluyen garantía del fabricante, instalación certificada y un plan de mantenimiento con recordatorio de cambio de filtros.",
  },
];

export const benefits = [
  {
    title: "Agua sin sedimentos ni óxido",
    description:
      "Adiós a la arenilla en la grifería, las manchas en la ropa y los depósitos en el calentador.",
  },
  {
    title: "Sin microplásticos ni metales pesados",
    description:
      "La membrana RO retiene el 99,9 % de micro y nanoplásticos, además de plomo, nitratos y virus.",
  },
  {
    title: "Mejor sabor y sin olor a cloro",
    description:
      "El carbón activado elimina cloro y compuestos orgánicos que alteran el sabor del café, el té y la comida.",
  },
  {
    title: "Protege tus electrodomésticos",
    description:
      "Menos sólidos en el agua significa más vida útil para calentadores, lavadoras y máquinas de café.",
  },
  {
    title: "Ahorro frente al botellón",
    description:
      "Un equipo de ósmosis produce agua potable a una fracción del costo del agua embotellada.",
  },
  {
    title: "Control a la vista",
    description:
      "Manómetros y display de TDS te dicen cuándo purgar el pre-filtro o cambiar un cartucho.",
  },
];

export const steps = [
  {
    title: "Diagnóstico del agua",
    description:
      "Medimos TDS, presión y estado de la instalación para recomendar el equipo correcto.",
  },
  {
    title: "Propuesta a medida",
    description:
      "Te enviamos la cotización con equipos, accesorios e instalación, sin sorpresas.",
  },
  {
    title: "Instalación profesional",
    description:
      "Plomeros certificados, válvula reductora si hace falta y pruebas de fugas y caudal.",
  },
  {
    title: "Mantenimiento programado",
    description:
      "Te avisamos cuándo purgar y cuándo cambiar cada filtro, con repuestos originales.",
  },
];

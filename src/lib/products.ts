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

export const faqs = [
  {
    q: "¿Cuál de los dos equipos necesito?",
    a: "Lo ideal es combinarlos. El pre-filtro de 40 µm protege toda la instalación de la casa (tuberías, calentador, lavadora, grifería) y el sistema de ósmosis inversa se encarga del agua que bebes y cocinas. Si tu agua llega turbia o con arenilla, empieza por el pre-filtro.",
  },
  {
    q: "¿Puedo instalarlos yo mismo?",
    a: "El fabricante recomienda instalación por un plomero profesional. Además, si la presión de tu red supera la presión nominal del equipo (0,4 MPa en el pre-filtro), debe instalarse una válvula reductora de presión antes del producto. Nuestro servicio de instalación incluye ambas verificaciones.",
  },
  {
    q: "¿Cada cuánto se hace mantenimiento?",
    a: "El pre-filtro se purga con su válvula de retrolavado una o dos veces al mes, según la calidad del agua, y no requiere repuestos. En la ósmosis inversa, los cartuchos PPF, GAC y CTO se cambian cada 6 a 12 meses y la membrana cada 2 a 3 años.",
  },
  {
    q: "¿La ósmosis inversa deja el agua sin minerales?",
    a: "La membrana sí retira los minerales junto con los contaminantes; por eso el equipo incluye una etapa MIC alcalina que los reincorpora y ajusta el pH antes de que el agua salga por el grifo.",
  },
  {
    q: "¿Qué caudal soporta el pre-filtro?",
    a: "Hasta 4.000 litros por hora, con presión de trabajo de 0,1 a 0,4 MPa y agua entre 0 y 50 °C. Es suficiente para una vivienda familiar completa.",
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
    title: "Menos plástico en casa",
    description:
      "Deja de comprar botellas: el mismo grifo entrega agua lista para beber todos los días.",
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

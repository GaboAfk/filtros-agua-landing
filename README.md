# Filtros de Agua — Landing

Landing page profesional (Next.js 16 + TypeScript + Tailwind CSS 4) para la venta e
instalación de dos equipos de filtración:

- **Pre-filtro central de sedimentos 40 µm** — punto de entrada, 4.000 L/h, 0,1–0,4 MPa,
  0–50 °C, malla lavable con válvula de retrolavado y manómetro.
- **Sistema de ósmosis inversa 5 etapas + UVC** — punto de consumo: PPF, GAC, CTO,
  membrana RO, filtro mineral alcalino MIC (+pH) y esterilización ultravioleta.

Además incluye un catálogo con las siete series de purificadores RO bajo encimera de
ONEMI (X3, H, A8, E, F, V y W) con fotos, fichas y precios de referencia del fabricante,
y una sección sobre filtración de microplásticos.

Diseño en tema claro (blancos y azules) para transmitir pureza, con video de fondo en el
hero (`public/video/hero-agua-loop.mp4`) y animaciones de aparición al hacer scroll con
[`motion`](https://motion.dev) (componente `src/components/reveal.tsx`, respeta
`prefers-reduced-motion`).

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Personalización

Todo el contenido editable vive en dos archivos:

- `src/lib/site.ts` — marca, teléfono, WhatsApp, correo, dirección, horario y navegación.
  El número de WhatsApp (`whatsapp`) va en formato internacional sin `+` ni espacios.
- `src/lib/products.ts` — productos destacados, catálogo de series (`catalog`), etapas de
  filtración, datos de microplásticos, beneficios, pasos de instalación y FAQ.

Las imágenes de producto están en `public/products/`, las fotos ambiente en
`public/images/` y el video del hero en `public/video/`. Al reemplazarlas, mantén los
mismos nombres de archivo o actualiza las rutas correspondientes.

El formulario de contacto no usa backend: arma el mensaje y abre WhatsApp con los datos
del interesado. Para enviarlo a un CRM o correo, sustituye `handleSubmit` en
`src/components/contact-section.tsx`.

## Estructura

```
src/
  app/          layout, page, sitemap.ts, robots.ts, globals.css
  components/   secciones de la landing (hero, productos, tecnología, FAQ, contacto…)
  lib/          site.ts (configuración) y products.ts (contenido)
```

Las fotos y las especificaciones del catálogo provienen de las fichas públicas de
[onemiro.com](https://www.onemiro.com/es/product-classic/).

SEO incluido: metadata Open Graph/Twitter, `sitemap.xml`, `robots.txt` y datos
estructurados JSON-LD (`LocalBusiness`, `Product`, `FAQPage`).

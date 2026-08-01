import Image from "next/image";
import { products, type Product } from "@/lib/products";
import { whatsappUrl } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";
import { CheckIcon, WhatsAppIcon } from "@/components/icons";

function ProductCard({ product }: { product: Product }) {
  return (
    <article
      id={product.slug}
      className="flex flex-col overflow-hidden rounded-3xl border border-line bg-ink-soft transition-colors hover:border-aqua/40"
    >
      <div className="relative border-b border-line bg-black/40 p-6">
        {product.featured && (
          <span className="absolute top-5 right-5 z-10 rounded-full bg-aqua px-3 py-1 text-xs font-semibold text-ink">
            Más vendido
          </span>
        )}
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={product.imageWidth}
          height={product.imageHeight}
          sizes="(max-width: 768px) 90vw, 560px"
          className="mx-auto h-72 w-auto object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-semibold tracking-[0.16em] text-aqua uppercase">
          {product.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">{product.name}</h3>
        <p className="mt-1 text-sm text-slate-400">{product.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{product.description}</p>

        <ul className="mt-6 space-y-2.5">
          {product.highlights.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-slate-300">
              <CheckIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-aqua" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {product.specs.map((spec) => (
            <div key={spec.label} className="bg-ink px-4 py-3">
              <dt className="text-xs text-slate-500">{spec.label}</dt>
              <dd className="mt-0.5 text-sm font-medium text-white">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 rounded-2xl border border-line/70 bg-ink/60 px-4 py-3 text-sm text-slate-400">
          <span className="font-medium text-slate-200">Ideal para: </span>
          {product.bestFor}
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/95 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-aqua"
        >
          <WhatsAppIcon />
          Consultar precio e instalación
        </a>
      </div>
    </article>
  );
}

export function ProductsSection() {
  return (
    <section id="productos" className="border-t border-line/60 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Productos"
          title="Dos equipos que trabajan en conjunto"
          description="El pre-filtro cuida la instalación completa de la vivienda; la ósmosis inversa se encarga del agua de beber y cocinar. Puedes empezar por uno y sumar el otro después."
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <p className="mt-8 rounded-2xl border border-amber-400/25 bg-amber-400/5 px-5 py-4 text-sm text-amber-200/90">
          <span className="font-semibold">Importante:</span> la instalación debe
          realizarla un plomero profesional. Si la presión de la red supera la
          presión nominal del equipo, es obligatorio instalar una válvula
          reductora de presión aguas arriba.
        </p>
      </div>
    </section>
  );
}

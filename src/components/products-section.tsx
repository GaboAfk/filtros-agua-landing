import Image from "next/image";
import type { Product } from "@/lib/products";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { CheckIcon, WhatsAppIcon } from "@/components/icons";

function ProductCard({ product }: { product: Product }) {
  const quoteUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hola, quiero cotizar el ${product.name}.`,
  )}`;

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_24px_60px_-45px_rgba(2,132,199,0.8)] transition-shadow hover:shadow-[0_30px_70px_-40px_rgba(2,132,199,0.7)]">
      <div className="relative surface-mist border-b border-sky-100 p-6">
        {product.featured && (
          <span className="absolute top-5 right-5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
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

      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">
            {product.category}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{product.tagline}</p>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>

        <ul className="grid gap-2.5">
          {product.highlights.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-slate-700">
              <CheckIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" />
              {item}
            </li>
          ))}
        </ul>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sky-100 bg-sky-100">
          {product.specs.map((spec) => (
            <div key={spec.label} className="bg-white px-4 py-3">
              <dt className="text-xs text-slate-500">{spec.label}</dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-900">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="rounded-2xl bg-sky-50 px-4 py-3 text-sm text-slate-600">
          <span className="font-medium text-slate-900">Ideal para:</span>{" "}
          {product.bestFor}
        </p>

        <a
          href={quoteUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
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
    <section id="productos" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Productos"
          title="Dos equipos que trabajan en conjunto"
          description="El pre-filtro cuida la instalación completa de la vivienda; la ósmosis inversa se encarga del agua de beber y cocinar. Puedes empezar por uno y sumar el otro después."
          align="center"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.12} className="flex">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
            <span className="font-semibold">Importante:</span> la instalación
            debe realizarla un plomero profesional. Si la presión de la red
            supera la presión nominal del equipo, es obligatorio instalar una
            válvula reductora de presión aguas arriba.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

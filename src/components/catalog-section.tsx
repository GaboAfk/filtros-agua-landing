import Image from "next/image";
import { catalog } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";

export function CatalogSection() {
  return (
    <section
      id="catalogo"
      className="surface-mist scroll-mt-24 border-y border-sky-100 py-20 md:py-28"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Catálogo"
          title="Purificadores de ósmosis inversa bajo encimera"
          description="Siete series para distintos presupuestos y espacios de cocina, todas con membrana de 0,0001 µm y doble salida de agua. Precios de referencia del fabricante: te cotizamos el equipo instalado."
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((item, index) => {
            const quoteUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
              `Hola, quiero cotizar el purificador ${item.series} (${item.specs[0].value}).`,
            )}`;

            return (
              <Reveal
                key={item.slug}
                delay={(index % 3) * 0.1}
                className="flex"
              >
                <article className="group flex w-full flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_20px_50px_-45px_rgba(2,132,199,0.9)] transition-all hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_28px_60px_-40px_rgba(2,132,199,0.75)]">
                  <div className="relative border-b border-sky-50 bg-white p-4">
                    {item.badge && (
                      <span className="absolute top-4 left-4 z-10 rounded-full bg-sky-100 px-3 py-1 text-[11px] font-semibold text-brand-dark">
                        {item.badge}
                      </span>
                    )}
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={800}
                      height={800}
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
                      className="mx-auto h-56 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-semibold text-slate-900">
                          {item.series}
                        </h3>
                        <span className="text-sm font-semibold text-brand">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.tagline}
                      </p>
                    </div>

                    <dl className="grid gap-1.5 text-sm">
                      {item.specs.slice(0, 4).map((spec) => (
                        <div
                          key={spec.label}
                          className="flex justify-between gap-3 border-b border-sky-50 pb-1.5 last:border-0"
                        >
                          <dt className="text-slate-500">{spec.label}</dt>
                          <dd className="text-right font-medium text-slate-800">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="grid gap-1.5 text-sm text-slate-600">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua"
                          />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-col gap-2 pt-2">
                      <a
                        href={quoteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                      >
                        <WhatsAppIcon />
                        Cotizar {item.series}
                      </a>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-brand"
                      >
                        Ficha técnica del fabricante
                        <ArrowIcon />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          Precios MSRP publicados por el fabricante, solo como referencia. El
          precio final depende de la configuración, el mercado, los impuestos y
          la instalación.
        </p>
      </div>
    </section>
  );
}

import { whatsappUrl } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";

export function CtaBand() {
  return (
    <section className="border-t border-line/60 py-16 md:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-aqua/25 bg-gradient-to-br from-aqua/15 via-ink-soft to-ink-soft px-7 py-12 md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-aqua/25 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
                ¿Listo para dejar de comprar botellones?
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Te hacemos un diagnóstico gratuito del agua de tu casa y te
                pasamos la cotización con instalación incluida.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-aqua px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
              >
                <WhatsAppIcon />
                Hablar con un asesor
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-aqua/50"
              >
                Dejar mis datos
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

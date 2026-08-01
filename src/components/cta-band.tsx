import Image from "next/image";
import { whatsappUrl } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";

export function CtaBand() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-sky-500 to-cyan-400 px-7 py-12 shadow-[0_30px_70px_-40px_rgba(2,132,199,0.9)] md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-white/25 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <Image
              src="/images/vaso-agua-servida.jpg"
              alt="Jarra sirviendo agua filtrada en un vaso sobre la encimera de una cocina"
              width={682}
              height={1024}
              sizes="(max-width: 1024px) 0px, 260px"
              className="hidden h-48 w-44 shrink-0 rounded-2xl object-cover shadow-[0_20px_50px_-25px_rgba(3,44,71,0.8)] lg:block"
            />
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
                ¿Listo para dejar de comprar botellones?
              </h2>
              <p className="mt-3 text-base text-sky-50">
                Te hacemos un diagnóstico gratuito del agua de tu casa y te
                pasamos la cotización con instalación incluida.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-brand-dark transition-transform hover:scale-[1.02]"
              >
                <WhatsAppIcon />
                Hablar con un asesor
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-white/10"
              >
                Dejar mis datos
                <ArrowIcon />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

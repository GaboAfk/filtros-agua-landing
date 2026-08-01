import Image from "next/image";
import { whatsappUrl } from "@/lib/site";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";

const stats = [
  { value: "99 %", label: "de sólidos disueltos removidos" },
  { value: "4.000 L/h", label: "de caudal en el pre-filtro" },
  { value: "40 µm", label: "de precisión de filtración" },
  { value: "6 etapas", label: "hasta el vaso, con UVC final" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_15%_0%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(45%_45%_at_85%_15%,rgba(34,211,238,0.12),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-aqua/40 to-transparent"
      />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-soft px-3.5 py-1.5 text-xs font-medium tracking-wide text-aqua uppercase">
            Filtración residencial y comercial
          </span>

          <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Agua <span className="text-gradient">limpia y segura</span> desde la
            acometida hasta el vaso
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Dos equipos, un sistema completo: un pre-filtro central de 40 µm que
            protege toda la casa y una ósmosis inversa de 5 etapas con
            esterilización UVC para el agua que bebes. Instalación profesional y
            mantenimiento incluido.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              "Instalación certificada",
              "Repuestos originales",
              "Garantía de fábrica",
              "Asesoría sin costo",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                <CheckIcon className="h-5 w-5 shrink-0 text-aqua" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-aqua px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_10px_40px_-12px_rgba(56,189,248,0.8)] transition-transform hover:scale-[1.02]"
            >
              <WhatsAppIcon />
              Pedir cotización
            </a>
            <a
              href="#productos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-ink-soft px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-aqua/50"
            >
              Ver los equipos
              <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-6 -z-10 rounded-[3rem] bg-aqua/20 blur-3xl"
          />
          <div className="animate-float relative overflow-hidden rounded-3xl border border-line bg-ink-soft p-3">
            <Image
              src="/products/sistema-ro-uvc.jpg"
              alt="Sistema de ósmosis inversa de 5 etapas con lámpara UVC instalado en cocina"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 1024px) 90vw, 520px"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 rounded-2xl border border-line bg-ink/95 px-4 py-3 shadow-xl backdrop-blur sm:left-8">
            <p className="text-xs text-slate-400">Esterilización UVC</p>
            <p className="text-lg font-semibold text-white">99,98 % de E. coli</p>
          </div>
        </div>
      </div>

      <div className="container-page mt-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-ink-soft px-5 py-6">
              <dt className="text-2xl font-semibold text-white sm:text-3xl">{stat.value}</dt>
              <dd className="mt-1 text-sm text-slate-400">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import Image from "next/image";
import { whatsappUrl } from "@/lib/site";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";

const stats = [
  { value: "99,9 %", label: "de microplásticos retenidos por la membrana RO" },
  { value: "4.000 L/h", label: "de caudal en el pre-filtro de entrada" },
  { value: "0,0001 µm", label: "de precisión en la ósmosis inversa" },
  { value: "7 modelos", label: "de purificadores bajo encimera" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 overflow-hidden"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/video/hero-agua-poster.jpg"
          className="h-full w-full object-cover"
        >
          <source src="/video/hero-agua-loop.mp4" type="video/mp4" />
        </video>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white/82 backdrop-blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.75)_0%,rgba(242,249,255,0.55)_45%,#ffffff_100%)]"
      />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-medium tracking-wide text-brand uppercase">
            Filtración residencial y comercial
          </span>

          <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-6xl">
            Agua <span className="text-gradient">pura y transparente</span>{" "}
            desde la acometida hasta el vaso
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Un pre-filtro central de 40 µm que protege toda la casa y
            purificadores de ósmosis inversa que retienen hasta nanoplásticos.
            Instalación profesional, repuestos originales y mantenimiento
            programado.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              "Instalación certificada",
              "Repuestos originales",
              "Garantía de fábrica",
              "Asesoría sin costo",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm text-slate-700"
              >
                <CheckIcon className="h-5 w-5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(2,132,199,0.9)] transition-transform hover:scale-[1.02]"
            >
              <WhatsAppIcon />
              Pedir cotización
            </a>
            <a
              href="#catalogo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-brand hover:text-brand"
            >
              Ver el catálogo
              <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-6 -z-10 rounded-[3rem] bg-sky-200/50 blur-3xl"
          />
          <div className="animate-float relative overflow-hidden rounded-3xl border border-sky-100 bg-white p-3 shadow-[0_30px_80px_-40px_rgba(2,132,199,0.55)]">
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
          <div className="absolute -bottom-6 left-4 rounded-2xl border border-sky-100 bg-white px-4 py-3 shadow-lg sm:left-8">
            <p className="text-xs text-slate-500">Esterilización UVC</p>
            <p className="text-lg font-semibold text-slate-900">
              99,98 % de E. coli
            </p>
          </div>
        </div>
      </div>

      <div className="container-page mt-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sky-100 bg-sky-100 shadow-sm lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white px-5 py-6">
              <dt className="text-2xl font-semibold text-brand sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-slate-500">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

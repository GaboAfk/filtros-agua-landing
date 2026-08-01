import Image from "next/image";
import { benefits } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import {
  DropIcon,
  GaugeIcon,
  LeafIcon,
  ShieldIcon,
  SparkIcon,
  WrenchIcon,
} from "@/components/icons";

const icons = [
  ShieldIcon,
  SparkIcon,
  WrenchIcon,
  DropIcon,
  LeafIcon,
  GaugeIcon,
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-8 -z-10 rounded-full bg-sky-200/50 blur-3xl"
          />
          <div className="surface-mist overflow-hidden rounded-3xl border border-sky-100 p-4 shadow-[0_24px_60px_-45px_rgba(2,132,199,0.8)]">
            <Image
              src="/products/prefiltro-40um-producto.jpg"
              alt="Pre-filtro central de sedimentos de 40 micras con manómetro y válvula de purga"
              width={660}
              height={1310}
              sizes="(max-width: 1024px) 85vw, 460px"
              className="mx-auto h-[26rem] w-auto rounded-2xl object-contain"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Beneficios"
            title="Lo que cambia en tu casa desde el primer día"
            description="Filtrar el agua no es solo salud: también es ahorro, menos averías y menos plástico."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = icons[index % icons.length];
              return (
                <Reveal
                  key={benefit.title}
                  delay={(index % 2) * 0.1}
                  className="flex gap-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-brand ring-1 ring-sky-200">
                    <Icon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

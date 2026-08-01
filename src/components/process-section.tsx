import { steps } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="surface-mist scroll-mt-24 border-y border-sky-100 py-20 md:py-28"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="De la primera llamada al agua filtrada en 48 horas"
          description="Un proceso corto, con instalación certificada y seguimiento del mantenimiento."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.1}>
              <li className="relative h-full rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_20px_50px_-45px_rgba(2,132,199,0.9)]">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-11 -right-3 hidden h-px w-6 bg-sky-200 lg:block"
                  />
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

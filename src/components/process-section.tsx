import { steps } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";

export function ProcessSection() {
  return (
    <section id="proceso" className="border-t border-line/60 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="De la primera llamada al agua filtrada en 48 horas"
          description="Un proceso corto, con instalación certificada y seguimiento del mantenimiento."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-line bg-ink-soft p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-aqua text-sm font-bold text-ink">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-11 -right-3 hidden h-px w-6 bg-line lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

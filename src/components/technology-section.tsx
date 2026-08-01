import { stages } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function TechnologySection() {
  return (
    <section
      id="tecnologia"
      className="surface-mist relative scroll-mt-24 border-y border-sky-100 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_50%_0%,rgba(14,165,233,0.10),transparent_70%)]"
      />
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Tecnología"
          title="El recorrido del agua, etapa por etapa"
          description="Cada cartucho hace un trabajo distinto y protege al siguiente. Así se llega de agua de red a agua de mesa."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage, index) => (
            <Reveal key={stage.code} delay={(index % 3) * 0.1} className="flex">
              <li className="group relative flex w-full flex-col rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_20px_50px_-45px_rgba(2,132,199,0.9)] transition-colors hover:border-sky-300">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-sky-50 px-3 py-1.5 font-mono text-sm font-semibold text-brand ring-1 ring-sky-200">
                    {stage.code}
                  </span>
                  <span className="text-4xl font-semibold text-sky-100 transition-colors group-hover:text-sky-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {stage.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {stage.description}
                </p>
                <p className="mt-5 border-t border-sky-50 pt-4 text-xs tracking-wide text-slate-500 uppercase">
                  {stage.replacement}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

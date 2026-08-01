import { stages } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";

export function TechnologySection() {
  return (
    <section id="tecnologia" className="relative border-t border-line/60 py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_50%_0%,rgba(14,165,233,0.12),transparent_70%)]"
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
            <li
              key={stage.code}
              className="group relative flex flex-col rounded-2xl border border-line bg-ink-soft p-6 transition-colors hover:border-aqua/40"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-aqua/10 px-3 py-1.5 font-mono text-sm font-semibold text-aqua ring-1 ring-aqua/25">
                  {stage.code}
                </span>
                <span className="text-4xl font-semibold text-white/5 transition-colors group-hover:text-aqua/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{stage.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                {stage.description}
              </p>
              <p className="mt-5 border-t border-line pt-4 text-xs tracking-wide text-slate-500 uppercase">
                {stage.replacement}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

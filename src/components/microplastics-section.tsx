import { microplastics } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";

export function MicroplasticsSection() {
  return (
    <section id="microplasticos" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Microplásticos"
          title="El contaminante que los filtros comunes no ven"
          description="Un litro de agua embotellada contiene unas 240.000 partículas de plástico y el 90 % son nanoplásticos. Solo una membrana de ósmosis inversa los retiene: sus poros miden entre 0,1 y 1 nanómetros y separan por tamaño y carga electrostática."
          align="center"
        />

        <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {microplastics.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-3xl border border-sky-100 bg-white p-6 shadow-[0_20px_50px_-45px_rgba(2,132,199,0.9)]"
            >
              <dt className="text-3xl font-semibold text-gradient">{fact.value}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-600">{fact.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 overflow-hidden rounded-3xl border border-sky-100">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparativa de tecnologías de filtración frente a los microplásticos
            </caption>
            <thead className="surface-mist text-slate-900">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Tecnología</th>
                <th scope="col" className="px-5 py-4 font-semibold">Qué retiene</th>
                <th scope="col" className="px-5 py-4 font-semibold">¿Microplásticos?</th>
              </tr>
            </thead>
            <tbody>
              {microplastics.comparison.map((row) => (
                <tr key={row.tech} className="border-t border-sky-100 bg-white">
                  <th scope="row" className="px-5 py-4 font-medium text-slate-900">
                    {row.tech}
                  </th>
                  <td className="px-5 py-4 text-slate-600">{row.retains}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        row.plastics.startsWith("Sí")
                          ? "bg-sky-100 text-brand-dark"
                          : row.plastics === "Parcial"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {row.plastics}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Datos publicados por ONEMI en su informe sobre filtración de
          microplásticos. La Directiva (UE) 2020/2184 y el Real Decreto 3/2023
          introducen la vigilancia de microplásticos en el agua de consumo
          humano.
        </p>
      </div>
    </section>
  );
}

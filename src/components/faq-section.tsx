import { faqs } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-line/60 py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Todo lo que suelen preguntarnos antes de comprar"
          description="¿Falta algo? Escríbenos por WhatsApp y te respondemos el mismo día."
        />

        <div className="divide-y divide-line rounded-2xl border border-line bg-ink-soft">
          {faqs.map((faq) => (
            <details key={faq.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-white">
                {faq.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-aqua transition-transform group-open:rotate-45">
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

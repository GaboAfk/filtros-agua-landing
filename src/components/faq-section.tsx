import { faqs } from "@/lib/products";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Todo lo que suelen preguntarnos antes de comprar"
          description="¿Falta algo? Escríbenos por WhatsApp y te respondemos el mismo día."
        />

        <Reveal className="divide-y divide-sky-100 rounded-2xl border border-sky-100 bg-white shadow-[0_24px_60px_-50px_rgba(2,132,199,0.9)]">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-slate-900">
                {faq.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-sky-200 text-brand transition-transform group-open:rotate-45">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { catalog, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";

const inputClass =
  "w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-sky-200 focus:outline-none";

export function ContactSection() {
  const [interest, setInterest] = useState(products[1].shortName);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Hola ${siteConfig.name}, soy ${data.get("name")}.`,
      `Me interesa: ${data.get("interest")}.`,
      `Ciudad/zona: ${data.get("city") || "no indicada"}.`,
      data.get("message") ? `Comentario: ${data.get("message")}` : "",
      `Mi teléfono: ${data.get("phone")}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section id="contacto" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Cuéntanos cómo es tu agua y te decimos qué necesitas"
            description="Respondemos con una recomendación concreta y el precio con instalación incluida. Sin compromiso."
          />

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-4 text-sm">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white px-5 py-4 text-slate-700 shadow-sm transition-colors hover:border-brand"
                >
                  <WhatsAppIcon className="h-5 w-5 text-brand" />
                  WhatsApp {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white px-5 py-4 text-slate-700 shadow-sm transition-colors hover:border-brand"
                >
                  <MailIcon className="h-5 w-5 text-brand" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white px-5 py-4 text-slate-700 shadow-sm">
                <PinIcon className="h-5 w-5 text-brand" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white px-5 py-4 text-slate-700 shadow-sm">
                <PhoneIcon className="h-5 w-5 text-brand" />
                {siteConfig.schedule}
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="surface-mist rounded-3xl border border-sky-100 p-7 shadow-[0_24px_60px_-45px_rgba(2,132,199,0.8)] md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className={inputClass}
                  placeholder="Tu nombre"
                />
              </div>
              <div className="sm:col-span-1">
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Teléfono
                </label>
                <input
                  id="phone"
                  name="phone"
                  required
                  inputMode="tel"
                  className={inputClass}
                  placeholder="+58 412 000 0000"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Ciudad o zona
                </label>
                <input
                  id="city"
                  name="city"
                  className={inputClass}
                  placeholder="Dónde se instalaría"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="interest"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Me interesa
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  className={inputClass}
                >
                  {products.map((product) => (
                    <option key={product.slug} value={product.shortName}>
                      {product.name}
                    </option>
                  ))}
                  {catalog.map((item) => (
                    <option key={item.slug} value={item.series}>
                      {item.name}
                    </option>
                  ))}
                  <option value="Ambos equipos (sistema completo)">
                    Ambos equipos (sistema completo)
                  </option>
                  <option value="Mantenimiento o cambio de filtros">
                    Mantenimiento o cambio de filtros
                  </option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Cuéntanos sobre tu agua (opcional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={inputClass}
                  placeholder="Ej.: el agua llega turbia y con sabor a cloro, tenemos tanque en la azotea."
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
            >
              <WhatsAppIcon />
              Enviar por WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              Al enviar se abre WhatsApp con tu mensaje listo. No guardamos tus
              datos.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

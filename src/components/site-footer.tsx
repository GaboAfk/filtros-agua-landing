import { navLinks, siteConfig } from "@/lib/site";
import { products } from "@/lib/products";
import { DropIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="surface-mist border-t border-sky-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-100 text-brand ring-1 ring-sky-200">
              <DropIcon className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold text-slate-900">{siteConfig.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Equipos</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {products.map((product) => (
              <li key={product.slug}>
                <a href="#productos" className="transition-colors hover:text-brand">
                  {product.shortName}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Navegación</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-brand">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-sky-100">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {`© ${new Date().getFullYear()} ${siteConfig.legalName}. Todos los derechos reservados.`}
          </p>
          <p>
            Las especificaciones técnicas corresponden a la ficha del fabricante y
            pueden variar según el lote.
          </p>
        </div>
      </div>
    </footer>
  );
}

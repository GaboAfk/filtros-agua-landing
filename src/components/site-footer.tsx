import { navLinks, siteConfig } from "@/lib/site";
import { products } from "@/lib/products";
import { DropIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-soft/60">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-aqua/15 text-aqua ring-1 ring-aqua/30">
              <DropIcon className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold text-white">{siteConfig.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Equipos</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            {products.map((product) => (
              <li key={product.slug}>
                <a href={`#${product.slug}`} className="transition-colors hover:text-aqua">
                  {product.shortName}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Navegación</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-aqua">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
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

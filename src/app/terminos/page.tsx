import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso — ${SITE_DOMAIN}`,
  description: `Condiciones de uso, propiedad intelectual y descargo técnico de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos/` },
};

export default function TerminosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-8 sm:p-12">
        <span className="font-mono text-xs font-bold uppercase text-[#c8101a]">
          Documentación Legal · {SITE_DOMAIN}
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-5xl">
          Términos y Condiciones
        </h1>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          El acceso y uso del portal <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.address}, correo{" "}
          {LEGAL_OWNER.email}), implica la aceptación de las presentes condiciones generales de uso.
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          1. Carácter informativo y seguridad alimentaria
        </h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          Las guías, recetas, cálculos de rendimiento lácteo, estimaciones de costos y comparativas
          de productos publicadas en {SITE_DOMAIN} tienen finalidad estrictamente educativa y
          orientativa. El usuario es responsable de cumplir las normativas sanitarias locales de
          higiene, pasteurización, etiquetado y venta de productos lácteos aplicables en su país.
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          2. Precios y disponibilidad en tiendas externas
        </h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          {SITE_DOMAIN} no comercializa directamente equipamiento ni insumos; los precios, stock,
          envíos y garantías corresponden exclusivamente a Amazon o al vendedor final en el momento
          de la compra.
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">3. Propiedad intelectual</h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          Todos los textos, código de la calculadora, gráficos editoriales y comparativas originales
          de {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Queda prohibida su reproducción masiva
          sin autorización previa por escrito.
        </p>
      </div>
    </section>
  );
}

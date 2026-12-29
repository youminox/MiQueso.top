import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Divulgación oficial del Programa de Afiliados de Amazon para ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-8 sm:p-12">
        <span className="font-mono text-xs font-bold uppercase text-[#c8101a]">
          Transparencia Comercial · {SITE_DOMAIN}
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-5xl">
          Aviso de Afiliados de Amazon
        </h1>
        <p className="rounded-2xl border-l-4 border-[#c8101a] bg-[#f6eee9] p-5 text-base font-bold text-[#100d0c]">
          En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas
          que cumplen los requisitos aplicables.
        </p>
        <p className="text-sm leading-relaxed text-[#100d0c]/82">
          <strong>{SITE_DOMAIN}</strong>, propiedad de <strong>{LEGAL_OWNER.name}</strong> (
          {LEGAL_OWNER.address}, contacto:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el Programa de Afiliados de Amazon EU (Amazon.es) y en Amazon Services
          LLC Associates Program (Amazon.com), programas de publicidad diseñados para ofrecer a los
          sitios web un modo de obtener comisiones mediante enlaces directos hacia productos reales.
        </p>
        <p className="text-sm leading-relaxed text-[#100d0c]/82">
          Comprar a través de nuestros enlaces no supone ningún sobrecoste ni altera el precio que
          usted paga en Amazon. Todos los enlaces comerciales incluyen los atributos{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> siguiendo las directrices oficiales de
          Google y Amazon.
        </p>
      </div>
    </section>
  );
}

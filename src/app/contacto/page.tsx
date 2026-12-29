import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular legal ${LEGAL_OWNER.name} y vías de contacto directo para ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contacto/` },
};

export default function ContactoPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-8 sm:p-12">
        <span className="font-mono text-xs font-bold uppercase text-[#c8101a]">
          Aviso Legal y Contacto · {SITE_DOMAIN}
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-5xl">
          Aviso Legal y Contacto Directo
        </h1>
        <div className="rounded-2xl bg-[#f6eee9] p-6 text-sm leading-relaxed text-[#100d0c]/85">
          <p>
            <strong>Titular y Propietario Legal:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
          </p>
          <p className="mt-1.5">
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </p>
          <p className="mt-1.5">
            <strong>Sitio Web:</strong> {SITE_DOMAIN} ({SITE_URL})
          </p>
          <p className="mt-1.5">
            <strong>Correo Electrónico:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          Para sugerir análisis de prensas, moldes, medidores de pH o kits de quesería, reportar
          alguna actualización técnica o realizar consultas editoriales y legales sobre{" "}
          {SITE_DOMAIN}, escríbenos directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

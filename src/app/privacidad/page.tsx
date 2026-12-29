import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad, cookies, Google AdSense y protección de datos de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-8 sm:p-12">
        <span className="font-mono text-xs font-bold uppercase text-[#c8101a]">
          Documentación Legal · {SITE_DOMAIN}
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-5xl">
          Política de Privacidad
        </h1>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo
          electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          1. Datos que recopilamos y finalidad
        </h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          La navegación general por {SITE_DOMAIN} y el uso de la Calculadora de Rendimiento y Costos
          no requieren registro ni envío de datos personales identificativos. Únicamente almacenamos
          preferencias técnicas locales en su navegador (como la tienda Amazon preferida: España o
          USA/Latam) y, si decide utilizar voluntariamente nuestro chat de asistencia técnica, los
          mensajes enviados durante la sesión para poder responder a sus consultas sobre quesería.
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          2. Publicidad (Google AdSense) y Enlaces de Afiliados
        </h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          Este sitio muestra anuncios gestionados por Google AdSense y enlaces hacia Amazon España y
          Amazon Estados Unidos. Proveedores externos, incluido Google, utilizan cookies para
          mostrar anuncios relevantes basados en visitas previas del usuario. Puede gestionar o
          desactivar la publicidad personalizada en la configuración de anuncios de Google.
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          3. Derechos del usuario y contacto
        </h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/80">
          Puede ejercer sus derechos de acceso, rectificación, supresión u oposición escribiendo en
          cualquier momento a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          . Más información sobre el titular en{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

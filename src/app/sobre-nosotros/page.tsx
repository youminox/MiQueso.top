import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description: `Conoce la misión editorial de ${SITE_DOMAIN}, cómo investigamos y evaluamos prensas, moldes, pH-metros, termómetros y kits de quesería artesanal.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-white">
            Sobre Nosotros · E-E-A-T
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Rigor técnico para queseros artesanales y emprendedores
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#ece0d8]/82">
            <strong>{SITE_DOMAIN}</strong> es una guía independiente en español propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-black text-white underline decoration-[#c8101a]"
            >
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicada a divulgar técnicas reales de elaboración láctea,
            control de pH y maduración, cálculo de costos y comparativas honestas de equipos.
          </p>
        </header>

        <article className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c] sm:text-3xl">
            Cómo Investigamos y Evaluamos los Productos
          </h2>
          <p className="text-base leading-relaxed text-[#100d0c]/82">
            En quesería artesanal, un material poroso mal elegido, un termómetro con 2 °C de desvío
            o un pH-metro de agua usado sobre cuajada grasa arruinan lotes enteros de leche. Por eso
            evaluamos cada equipo disponible en Amazon España y Amazon USA/Latinoamérica bajo cinco
            criterios estrictos:
          </p>
          <ul className="space-y-3 rounded-2xl bg-[#f6eee9] p-6 text-sm leading-relaxed text-[#100d0c]/88">
            <li>
              <strong>1. Seguridad alimentaria real:</strong> Acero inoxidable 18/10 o 304,
              polipropileno virgen libre de BPA, maderas tratadas aptas para contacto alimentario y
              algodón sin blanquear Grado 90 en gasas.
            </li>
            <li>
              <strong>2. Precisión instrumental contrastada:</strong> En pH-metros priorizamos
              electrodos de lanza o unión abierta (Apera PH60S, Hanna HI98165, Testo 205, Milwaukee
              MW102-FOOD) y en termómetros validamos tiempo de respuesta y resistencia al vapor.
            </li>
            <li>
              <strong>3. Disponibilidad de recambios y consumibles:</strong> Verificamos acceso a
              electrodos de repuesto, soluciones buffer/KCl, membranas, juntas y telas en Amazon.
            </li>
            <li>
              <strong>4. Escalabilidad para hogar y micro-obrador:</strong> Diferenciamos claramente
              qué equipo sirve para lotes domésticos de 4–10 litros y cuál soporta producción
              artesanal continua de 30–100 litros.
            </li>
            <li>
              <strong>5. Transparencia total de pros y contras:</strong> Ninguna marca paga por
              aparecer en nuestros rankings; señalamos limitaciones reales de cada modelo.
            </li>
          </ul>
          <p className="text-sm text-[#100d0c]/75">
            Consultas editoriales o correcciones técnicas:{" "}
            <a
              href={`mailto:${LEGAL_OWNER.email}`}
              className="font-bold text-[#c8101a] underline"
            >
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </article>
      </div>
    </section>
  );
}

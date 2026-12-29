import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (Charlie Lingan) — Propietario y Fundador de ${SITE_DOMAIN}`,
  description: `Conoce a ${LEGAL_OWNER.name} (Charlie Lingan), propietario legal, fundador y responsable editorial de ${SITE_DOMAIN}. Propósito editorial, contacto directo y trayectoria empresarial.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: `${LEGAL_OWNER.name} — Fundador y Propietario de ${SITE_DOMAIN}`,
    description: `Responsable editorial y propietario legal de ${SITE_DOMAIN}. Contacto: ${LEGAL_OWNER.email}.`,
  },
};

export default function OwnerProfilePage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#profilepage`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        name: `${LEGAL_OWNER.name} — Propietario de ${SITE_DOMAIN}`,
        inLanguage: "es",
        mainEntity: {
          "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        email: `mailto:${LEGAL_OWNER.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lima",
          addressCountry: "PE",
        },
        jobTitle: `Fundador y Responsable Editorial de ${SITE_NAME}`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        sameAs: [LEGAL_OWNER.officialUrl],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <section className="pb-24 pt-28 sm:pt-32">
        <div className="wrap max-w-5xl space-y-10">
          {/* Hero Editorial Card */}
          <header className="relative overflow-hidden rounded-[2.5rem] border border-[#100d0c]/15 bg-[#100d0c] p-8 text-[#ece0d8] shadow-2xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#c8101a]/25 blur-3xl"
            />
            <div className="relative z-10 max-w-3xl space-y-5">
              <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                Propietario Legal · Fundador y Responsable Editorial
              </span>
              <h1 className="text-4xl font-black leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl">
                {LEGAL_OWNER.name}
              </h1>
              <p className="text-base leading-relaxed text-[#ece0d8]/85 sm:text-lg">
                Soy el propietario legal, fundador y responsable editorial de{" "}
                <strong>{SITE_DOMAIN}</strong>, domiciliado en{" "}
                <strong>{LEGAL_OWNER.address}</strong>. Esta página acredita con total claridad y
                transparencia quién respalda este proyecto, por qué creamos nuestras guías sobre
                quesería artesanal y cómo puedes comunicarte directamente conmigo.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href={`mailto:${LEGAL_OWNER.email}`} className="btn text-base">
                  Escribir a {LEGAL_OWNER.email}
                </a>
                <Link href="/calculadora-rendimiento/" className="more text-white">
                  Probar la calculadora quesera
                </Link>
              </div>
            </div>
          </header>

          {/* Editorial Purpose + Direct Contact */}
          <div className="grid gap-6 md:grid-cols-12">
            <article className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm md:col-span-7 sm:p-9">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Propósito Editorial de {SITE_DOMAIN}
              </span>
              <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                Por qué creamos esta guía especializada sobre elaboración de quesos artesanales
              </h2>
              <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
                Cuando un aficionado a la gastronomía o un emprendedor quiere elaborar sus primeros
                quesos artesanales en casa o escalar a un micro-obrador, suele encontrarse con
                información dispersa y contradictoria: dudas sobre cuántos litros de leche hacen
                falta para obtener un kilo tras la merma, cómo calcular un precio de venta rentable
                y qué prensas, moldes, termómetros o medidores de pH de lanza realmente funcionan
                sin desperdiciar dinero.
              </p>
              <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
                Creamos <strong>{SITE_DOMAIN}</strong> con el propósito real de ayudar a los
                lectores de España y Latinoamérica a resolver esas dudas técnicas desde el primer
                día y tomar mejores decisiones de compra mediante nuestra calculadora de rendimiento
                y costos, manuales claros paso a paso y comparativas honestas de equipamiento
                disponible en Amazon.
              </p>
            </article>

            <aside className="flex flex-col justify-between space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-[#f6eee9] p-7 md:col-span-5 sm:p-9">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  Transparencia y Contacto Directo
                </span>
                <h3 className="text-2xl font-black tracking-tight text-[#100d0c]">
                  ¿Tienes dudas o consultas?
                </h3>
                <p className="text-sm leading-relaxed text-[#100d0c]/82">
                  Si tienes dudas sobre alguna receta, cálculo de rendimiento, elección de equipo
                  quesero o cualquier consulta editorial o comercial sobre {SITE_DOMAIN}, puedes
                  escribirme directamente al correo electrónico:
                </p>
                <p className="pt-1">
                  <a
                    href={`mailto:${LEGAL_OWNER.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
                  >
                    {LEGAL_OWNER.email}
                  </a>
                </p>
              </div>

              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-4 text-xs leading-relaxed text-[#100d0c]/75">
                <strong>Compromiso AdSense y Amazon Afiliados:</strong> Todas nuestras guías y
                comparativas cumplen con las políticas de Google AdSense y el Acuerdo Operativo del
                Programa de Afiliados de Amazon, informando con claridad sobre nuestros enlaces de
                afiliación.
              </div>
            </aside>
          </div>

          {/* Trajectory & Official Website (H2 with Charlie Lingan + Single External Dofollow Link) */}
          <article className="space-y-5 rounded-[2.25rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
              Trayectoria Empresarial y Respaldo
            </span>
            <h2 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
              Trayectoria de Charlie Lingan y proyectos que respaldan esta publicación
            </h2>
            <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
              Detrás de cada publicación, herramienta de cálculo y guía de compra que construimos
              hay una trayectoria empresarial real desde Lima, Peru. Mi experiencia operativa y
              comercial incluye proyectos como <strong>You Minox</strong>, <strong>Venzzio</strong>{" "}
              y <strong>Proflimsa</strong>, que aportan criterio práctico en evaluación de
              productos, estándares técnicos y orientación transparente al cliente.
            </p>
            <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
              Si deseas conocer más sobre mi recorrido emprendedor, mis proyectos digitales y otras
              iniciativas editoriales, puedes visitar mi web oficial en{" "}
              <a
                href="https://charlielingan.com"
                className="font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
              >
                charlielingan.com
              </a>
              .
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">Referencia 01</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">You Minox</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Proyecto enfocado en comercio electrónico y cuidado personal con estándares
                  estrictos de calidad verificada y soporte cercano.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#0a2a9c]">Referencia 02</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">Venzzio</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Iniciativa de marca propia y venta digital centrada en diseño funcional,
                  experiencia de usuario cuidada y logística eficiente.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#7a4a00]">Referencia 03</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">Proflimsa</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Respaldo empresarial dedicado a soluciones profesionales, rigor técnico en higiene
                  y mejora continua de procesos productivos.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

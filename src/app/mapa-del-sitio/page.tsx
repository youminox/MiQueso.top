import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description: `Índice HTML completo de las secciones, categorías y guías activas publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();
  const byCluster = new Map<string, typeof published>();
  for (const c of CLUSTERS) byCluster.set(c.id, []);
  for (const a of published) {
    const arr = byCluster.get(a.cluster) || [];
    arr.push(a);
    byCluster.set(a.cluster, arr);
  }

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-10">
          <span className="font-mono text-xs font-bold uppercase text-[#c8101a]">
            Rastreo HTML · {published.length} artículos activos
          </span>
          <h1 className="mt-3 text-3xl font-black text-white sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/78">
            Acceso directo a la portada, la calculadora de rendimiento lácteo y costos, páginas
            legales y todas las publicaciones indexables activas organizadas por especialidad.
          </p>
        </header>

        <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-black text-[#100d0c]">Secciones Principales y Legales</h2>
          <ul className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/", label: "Portada MiQueso.top" },
              { href: "/calculadora-rendimiento/", label: "Calculadora de Rendimiento y Costos" },
              { href: "/guias/", label: "Catálogo de Guías y Comparativas" },
              { href: "/carlos-eden-lingan-borja/", label: "Propietario: CARLOS EDEN LINGAN BORJA" },
              { href: "/sobre-nosotros/", label: "Sobre Nosotros y Metodología" },
              { href: "/aviso-afiliados/", label: "Aviso de Afiliados de Amazon" },
              { href: "/privacidad/", label: "Política de Privacidad" },
              { href: "/terminos/", label: "Términos y Condiciones" },
              { href: "/contacto/", label: "Aviso Legal y Contacto" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-bold text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((cluster) => {
            const list = byCluster.get(cluster.id) || [];
            return (
              <div
                key={cluster.id}
                className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#100d0c]/10 pb-3">
                  <h2 className="text-xl font-black text-[#100d0c]">
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="hover:text-[#c8101a] hover:underline"
                    >
                      {cluster.icon} {cluster.name}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#c8101a]">
                    {list.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="text-[#100d0c]/82 hover:text-[#c8101a] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

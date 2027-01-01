import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelCheeseScrollFilm from "@/components/home/RavelCheeseScrollFilm";
import RavelCheeseShowcaseSection from "@/components/home/RavelCheeseShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import CheeseYieldCostCalculator from "@/components/CheeseYieldCostCalculator";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Quesos Artesanales, Calculadora de Rendimiento y Comparativas`,
  description:
    "Guía especializada en español sobre elaboración de quesos artesanales para aficionados y emprendedores. Calcula el rendimiento de tu leche, costos de producción y precio de venta, y compara prensas, moldes, termómetros, medidores de pH y kits en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Quesería Artesanal, Calculadora de Rendimiento y Comparativas Amazon`,
    description:
      "Calcula rendimiento lácteo, costos por kg y PVP sugerido y descubre comparativas verificadas de prensas, moldes, pH-metros y kits en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cuántos litros de leche se necesitan para hacer 1 kilo de queso artesanal?",
    a: "Depende del tipo de leche y del contenido de humedad del queso. Con leche de vaca estándar, 1 kg de queso fresco requiere unos 6 a 7 litros, mientras que 1 kg de queso semicurado o curado (tipo Gouda o Cheddar) necesita entre 9 y 11 litros. Con leche de oveja, mucho más rica en grasa y caseína, bastan entre 5 y 6 litros para 1 kg de queso curado.",
  },
  {
    q: "¿Por qué la leche UHT de supermercado no sirve para hacer quesos prensados o curados?",
    a: "El tratamiento térmico UHT (>135 °C) desnaturaliza las proteínas del suero y altera el equilibrio del calcio soluble, impidiendo que el cuajo forme un gel elástico. Usa siempre leche fresca pasteurizada refrigerada (añadiendo cloruro de calcio) o leche cruda de ganadería controlada.",
  },
  {
    q: "¿Qué equipo mínimo necesito para empezar a hacer quesos en casa sin gastar de más?",
    a: "Una olla de acero inoxidable 18/10 de fondo grueso, un termómetro digital de sonda rápido (como ThermoPro TP03H o TP17), cuajo líquido o microbiano, cloruro de calcio, tela de quesería Grado 90 y un juego de moldes perforados o un kit inicial como Lékué Cheese Maker o Mad Millie.",
  },
  {
    q: "¿Por qué un medidor de pH de lanza cambia la calidad de mis quesos artesanales?",
    a: "El pH marca el momento exacto en que la cuajada debe cortarse, salarse, prensarse o hilarse (por ejemplo, mozzarella y Oaxaca solo estiran limpiamente entre pH 5,15 y 5,30). Un pH-metro de punta de lanza como Apera PH60S o Testo 205 evita errores de acidez y resultados inconsistentes.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Artisanal Cheesemaking Film (700svh) + Wax Wheel Rail */}
      <RavelCheeseScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Thread */}
      <RavelCheeseShowcaseSection />

      {/* 3. Interactive Milk Yield, Production Cost & Sale Price Calculator */}
      <CheeseYieldCostCalculator publishedSlugs={publishedSlugs} />

      {/* 3b. Live Amazon ES / Hybrid Star Equipment Showcase */}
      <AmazonHomeShowcase />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de los kits, prensas, moldes con pleita, medidores de pH de lanza,
                  termómetros, cuajos, controladores Inkbird, envasadoras y cuchillos más vendidos
                  en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Cheesemaking Silos / Categories */}
      <section
        id="categorias"
        className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura de Silos · 8 Especialidades Queseras
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora el obrador artesanal.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Cada especialidad reúne sus rankings pilares, reseñas de modelos concretos en Amazon,
              guías de marca, comparativas cara a cara y manuales técnicos de elaboración, afinado
              en cava y rentabilidad.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{cluster.icon}</span>
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {cluster.description}
                  </p>
                </div>
                <p className="mt-5 text-xs font-black text-[#c8101a]">Entrar al hub →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Tendencias de Quesería y Ciencia Láctea
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Manuales técnicos paso a paso.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Recetas en tendencia en España y Latinoamérica, curvas de pH y floculación,
                  montaje de cava casera, diagnóstico de defectos y cálculo de costos para
                  emprendedores.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0a2a9c] hover:shadow-lg"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#0a2a9c]">
                      {info.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#0a2a9c]">
                      {info.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/72">
                      {info.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#c8101a]">Leer guía →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Cheesemaking FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24">
        <div className="wrap max-w-4xl">
          <span className="inline-flex rounded-full bg-[#7a4a00] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Dudas Frecuentes del Obrador
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">
            Preguntas clave antes de cuajar.
          </h2>
          <div className="mt-8 space-y-3.5">
            {HOME_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-[#100d0c]/12 bg-[#f6eee9] p-5 open:border-[#c8101a]/50 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c]">
                  <span>{item.q}</span>
                  <span className="text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#100d0c]/10 pt-3 text-sm leading-relaxed text-[#100d0c]/82">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

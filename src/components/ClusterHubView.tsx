import Link from "next/link";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";
import type { ClusterMeta } from "@/lib/site";

export const PAGE_SIZE = 24;

export default function ClusterHubView({
  title,
  eyebrow,
  description,
  intro,
  articles,
  currentPage,
  totalPages,
  basePath,
  cluster,
}: {
  title: string;
  eyebrow: string;
  description: string;
  intro?: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  totalPages: number;
  basePath: string;
  cluster?: ClusterMeta;
}) {
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = articles.slice(start, start + PAGE_SIZE);

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap space-y-10">
        <nav
          aria-label="Migas de pan"
          className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#100d0c]/65"
        >
          <Link href="/" className="hover:text-[#c8101a]">
            Inicio
          </Link>
          <span>/</span>
          {cluster ? (
            <>
              <Link href="/guias/" className="hover:text-[#c8101a]">
                Guías
              </Link>
              <span>/</span>
              <span className="text-[#100d0c]">{cluster.shortName}</span>
            </>
          ) : (
            <span className="text-[#100d0c]">Guías y Comparativas</span>
          )}
        </nav>

        <header className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            {eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-black leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#ece0d8]/82">
            {description}
          </p>
          {intro && (
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#ece0d8]/65">{intro}</p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="rounded-full bg-white/10 px-4 py-1.5 font-mono text-xs font-bold text-white">
              {articles.length} publicaciones activas
            </span>
            <Link href="/calculadora-rendimiento/" className="btn text-sm min-h-[44px] px-5">
              Calculadora de Rendimiento y Costos →
            </Link>
          </div>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => {
            const hasPhoto = Boolean(item.type === "transactional" && item.requiresImage && item.image);
            return (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                data-reveal=""
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
              >
                {hasPhoto && item.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          item.type === "transactional"
                            ? "bg-[#c8101a]/10 text-[#c8101a]"
                            : "bg-[#0a2a9c]/10 text-[#0a2a9c]"
                        }`}
                      >
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Guía Quesera"}
                      </span>
                      <span className="font-mono text-[10px] text-[#100d0c]/55">
                        {item.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#100d0c]/75">
                      {item.metaDescription}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#100d0c]/8 pt-3 text-xs font-black">
                    <span className="font-mono text-[11px] font-semibold text-[#100d0c]/50">
                      {item.releaseAt}
                    </span>
                    <span className="text-[#c8101a]">Leer guía →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Clean Crawl-Friendly HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación de guías"
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            {currentPage > 1 && (
              <Link
                href={
                  currentPage === 2 ? `${basePath}/` : `${basePath}/page/${currentPage - 1}/`
                }
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-sm font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                ← Anterior
              </Link>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? `${basePath}/` : `${basePath}/page/${p}/`}
                aria-current={p === currentPage ? "page" : undefined}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-black transition-colors ${
                  p === currentPage
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "border border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                }`}
              >
                {p}
              </Link>
            ))}

            {currentPage < totalPages && (
              <Link
                href={`${basePath}/page/${currentPage + 1}/`}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-sm font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}

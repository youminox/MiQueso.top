import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { PAGE_SIZE } from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 2) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }
  return {
    title: `Guías de Quesería Artesanal — Página ${pageNum} | ${SITE_DOMAIN}`,
    description:
      "Catálogo paginado de artículos informativos y comparativas de herramientas para elaborar quesos artesanales.",
    alternates: { canonical: `${SITE_URL}/guias/page/${pageNum}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 2) notFound();

  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title={`Guías y Comparativas (Página ${pageNum})`}
      eyebrow="Catálogo Activo · MiQueso.top"
      description="Explora todas las comparativas verificadas en Amazon y manuales técnicos de quesería artesanal."
      articles={articles}
      currentPage={pageNum}
      totalPages={totalPages}
      basePath="/guias"
    />
  );
}

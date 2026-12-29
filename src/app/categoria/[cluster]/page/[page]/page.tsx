import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { PAGE_SIZE } from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTER_MAP, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = CLUSTER_MAP.get(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }
  return {
    title: `${meta.name} — Página ${pageNum}`,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/page/${pageNum}/` },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = CLUSTER_MAP.get(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const articles = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title={`${meta.name} (Página ${pageNum})`}
      eyebrow={`Especialidad · ${meta.shortName}`}
      description={meta.description}
      articles={articles}
      currentPage={pageNum}
      totalPages={totalPages}
      basePath={`/categoria/${meta.id}`}
      cluster={meta}
    />
  );
}

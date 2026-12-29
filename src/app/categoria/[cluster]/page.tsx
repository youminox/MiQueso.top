import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { PAGE_SIZE } from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, CLUSTER_MAP, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTER_MAP.get(cluster);
  if (!meta) return { title: "Categoría no encontrada" };
  return {
    title: `${meta.name} — Guías y Comparativas`,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTER_MAP.get(cluster);
  if (!meta) notFound();

  const articles = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));

  return (
    <ClusterHubView
      title={meta.name}
      eyebrow={`Especialidad · ${meta.shortName}`}
      description={meta.description}
      intro={meta.seoIntro}
      articles={articles}
      currentPage={1}
      totalPages={totalPages}
      basePath={`/categoria/${meta.id}`}
      cluster={meta}
    />
  );
}

import type { Metadata } from "next";
import ClusterHubView, { PAGE_SIZE } from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Quesería Artesanal | ${SITE_DOMAIN}`,
  description:
    "Explora todas las guías paso a paso sobre elaboración de quesos artesanales, conservación, maduración y comparativas de prensas, moldes, pH-metros y kits en Amazon.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));

  return (
    <ClusterHubView
      title="Guías y Comparativas de Quesería Artesanal"
      eyebrow="Catálogo Activo · MiQueso.top"
      description="Todas las publicaciones activas de nuestra biblioteca técnica: rankings y análisis de equipos reales en Amazon junto a manuales detallados de elaboración, afinado y rentabilidad."
      articles={articles}
      currentPage={1}
      totalPages={totalPages}
      basePath="/guias"
    />
  );
}

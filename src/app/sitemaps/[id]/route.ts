import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function renderUrlSet(entries: { loc: string; lastmod: string }[]): string {
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map(
        (e) =>
          `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`
  );
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.xml$/i, "");
  const published = getPublishedArticleIndex();

  let entries: { loc: string; lastmod: string }[] = [];

  if (cleanId === "pages") {
    const latestOverall =
      published
        .map((a) => a.updatedAt || a.releaseAt)
        .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
        .sort()
        .pop() || LAUNCH_DATE_ISO;

    const staticPaths = [
      "/",
      "/calculadora-rendimiento/",
      "/guias/",
      "/carlos-eden-lingan-borja/",
      "/sobre-nosotros/",
      "/aviso-afiliados/",
      "/privacidad/",
      "/terminos/",
      "/contacto/",
      "/mapa-del-sitio/",
      ...CLUSTERS.map((c) => `/categoria/${c.id}/`),
    ];

    entries = staticPaths.map((p) => ({
      loc: `${SITE_URL}${p}`,
      lastmod: latestOverall,
    }));
  } else if (cleanId === "transactional") {
    entries = published
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || a.releaseAt || LAUNCH_DATE_ISO,
      }));
  } else if (cleanId === "informational") {
    entries = published
      .filter((a) => a.type === "informational")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || a.releaseAt || LAUNCH_DATE_ISO,
      }));
  } else {
    return new Response("Not found", { status: 404 });
  }

  return new Response(renderUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}

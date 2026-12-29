import { getPublishedArticleIndex } from "@/lib/articles";
import { LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function maxDate(dates: string[]): string {
  const valid = dates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  return valid[valid.length - 1] || LAUNCH_DATE_ISO;
}

export async function GET() {
  const published = getPublishedArticleIndex();
  const transDates = published
    .filter((a) => a.type === "transactional")
    .map((a) => a.updatedAt || a.releaseAt);
  const infoDates = published
    .filter((a) => a.type === "informational")
    .map((a) => a.updatedAt || a.releaseAt);

  const items = [
    { loc: `${SITE_URL}/sitemaps/pages.xml`, lastmod: maxDate([...transDates, ...infoDates]) },
    { loc: `${SITE_URL}/sitemaps/transactional.xml`, lastmod: maxDate(transDates) },
    { loc: `${SITE_URL}/sitemaps/informational.xml`, lastmod: maxDate(infoDates) },
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    items
      .map(
        (it) =>
          `  <sitemap>\n    <loc>${it.loc}</loc>\n    <lastmod>${it.lastmod}</lastmod>\n  </sitemap>`
      )
      .join("\n") +
    `\n</sitemapindex>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}

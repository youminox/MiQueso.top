#!/usr/bin/env node
/**
 * Builds lightweight data/article-index.json from src/content/articles/*.json
 * so server components never need to scan all 300 full JSON bodies on every render.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_FILE = path.join(ROOT, "data", "article-index.json");

if (!fs.existsSync(ARTICLES_DIR)) {
  fs.writeFileSync(OUT_FILE, "[]\n", "utf8");
  process.exit(0);
}

const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const index = [];
for (const f of files) {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  index.push({
    slug: a.slug,
    type: a.type,
    transactionalSubtype: a.transactionalSubtype ?? null,
    cluster: a.cluster,
    title: a.title,
    metaDescription: a.metaDescription,
    primaryKeyword: a.primaryKeyword,
    wordCount: a.wordCount || 0,
    requiresImage: Boolean(a.requiresImage),
    image: a.image || null,
    imageWidth: a.image ? a.imageWidth || 840 : null,
    imageHeight: a.image ? a.imageHeight || 560 : null,
    imageAlt: a.image ? a.imageAlt || a.title : null,
    readTime: a.readTime || `${Math.max(4, Math.ceil((a.wordCount || 1100) / 210))} min de lectura`,
    seoStatus: a.seoStatus === "vault" ? "vault" : "indexed",
    releaseAt: a.releaseAt || "2026-12-28",
    publishedAt: a.publishedAt || a.releaseAt || "2026-12-28",
    updatedAt: a.updatedAt || a.releaseAt || "2026-12-28",
  });
}

fs.writeFileSync(OUT_FILE, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} entries.`);

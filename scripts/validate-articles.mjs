#!/usr/bin/env node
/**
 * Validates generated articles against MiQueso.top SEO, word-count, anti-cliché,
 * Amazon product, HTML table, and vault-link rules.
 * Usage:
 *   node scripts/validate-articles.mjs
 *   node scripts/validate-articles.mjs --require-all
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PUBLIC_DIR = path.join(ROOT, "public");

const BANNED_CLICHES = [
  "en el mundo actual",
  "en la era digital actual",
  "sumérgete en",
  "sumergete en",
  "ya seas un experto o un principiante",
  "en conclusión",
  "en conclusion",
  "es crucial destacar que",
];

function countWordsInArticle(art) {
  const parts = [art.title || "", art.metaDescription || "", art.directAnswer || ""];
  if (art.comparisonTable) {
    parts.push(...(art.comparisonTable.headers || []));
    for (const r of art.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of art.products || []) {
    parts.push(
      p.name || "",
      p.bestFor || "",
      p.analysis || "",
      ...(p.keySpecs || []),
      ...(p.pros || []),
      ...(p.cons || [])
    );
  }
  for (const s of art.sections || []) {
    parts.push(s.heading || "", ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label || "", s.callout.text || "");
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (art.buyersGuide) {
    parts.push(art.buyersGuide.heading || "", ...(art.buyersGuide.paragraphs || []));
  }
  for (const f of art.faqs || []) {
    parts.push(f.question || "", f.answer || "");
  }
  const text = parts.join(" ").replace(/\s+/g, " ").trim();
  return {
    words: text ? text.split(" ").length : 0,
    lowerText: text.toLowerCase(),
  };
}

const requireAll = process.argv.includes("--require-all");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planBySlug = new Map(plan.map((x) => [x.slug, x]));

const errors = [];
let checked = 0;

if (!fs.existsSync(ARTICLES_DIR)) fs.mkdirSync(ARTICLES_DIR, { recursive: true });

for (const item of plan) {
  const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(fp)) {
    if (requireAll) errors.push(`MISSING article file: ${item.slug}.json`);
    continue;
  }

  checked++;
  let art;
  try {
    art = JSON.parse(fs.readFileSync(fp, "utf8"));
  } catch (e) {
    errors.push(`INVALID JSON in ${item.slug}.json: ${e.message}`);
    continue;
  }

  const { words, lowerText } = countWordsInArticle(art);
  const minRequired = item.type === "transactional" ? 1100 : 850;
  if (words < minRequired) {
    errors.push(`UNDER WORD COUNT: ${item.slug} has ${words} words (min ${minRequired})`);
  }

  for (const cliche of BANNED_CLICHES) {
    if (lowerText.includes(cliche)) {
      errors.push(`BANNED CLICHE "${cliche}" found in ${item.slug}`);
    }
  }

  if (!art.directAnswer || art.directAnswer.split(/\s+/).length < 20) {
    errors.push(`Short/missing directAnswer in ${item.slug}`);
  }
  if (!Array.isArray(art.sections) || art.sections.length < 4) {
    errors.push(`Too few sections (<4) in ${item.slug}`);
  }
  if (!Array.isArray(art.products) || art.products.length < 1) {
    errors.push(`Missing Amazon products (>=1) in ${item.slug}`);
  }
  if (item.type === "transactional" && (!art.comparisonTable || !art.comparisonTable.rows?.length)) {
    errors.push(`Transactional missing comparisonTable in ${item.slug}`);
  }
  if (item.type === "informational") {
    const hasTable =
      Boolean(art.comparisonTable?.rows?.length) ||
      (art.sections || []).some((s) => s.table?.rows?.length);
    if (!hasTable) errors.push(`Informational missing HTML table in ${item.slug}`);
    if (art.image) errors.push(`Informational article must NOT have image: ${item.slug}`);
  }
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
    errors.push(`Missing >=3 FAQs in ${item.slug}`);
  }

  if (item.requiresImage) {
    if (!art.image) {
      errors.push(`requiresImage=true missing image field in ${item.slug}`);
    } else {
      const imgAbs = path.join(PUBLIC_DIR, art.image.replace(/^\/+/, ""));
      if (!fs.existsSync(imgAbs)) errors.push(`Missing WebP file ${art.image} for ${item.slug}`);
    }
  } else if (art.image) {
    errors.push(`Article with requiresImage=false must not set image: ${item.slug}`);
  }

  for (const rel of art.relatedSlugs || []) {
    const target = planBySlug.get(rel);
    if (!target) {
      errors.push(`Invalid relatedSlug "${rel}" in ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(
        `FUTURE-VAULT LINK in ${item.slug} (${item.releaseAt}) -> ${rel} (${target.releaseAt})`
      );
    }
  }
}

console.log(`=== ARTICLE VALIDATION (MiQueso.top) ===`);
console.log(`Checked: ${checked}/${plan.length} | Require All: ${requireAll}`);
if (errors.length > 0) {
  console.error(`\nVALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 50)) console.error("  -", e);
  process.exit(1);
}
console.log("ARTICLE VALIDATION PASSED (0 errors).");

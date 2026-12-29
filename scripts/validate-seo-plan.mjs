#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & Vault Calendar Audit for MiQueso.top (300 Approved Entries)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

const EXPECTED_TOTAL = 300;
const EXPECTED_TRANS = 150;
const EXPECTED_INFO = 150;
const EXPECTED_IMAGES = 20;
const EXPECTED_DAY1 = 60;
const EXPECTED_VAULT = 240;

const VALID_CLUSTERS = new Set([
  "kits-hacer-queso",
  "prensas-moldes-queso",
  "termometros-medidores-ph",
  "cuajos-fermentos-cultivos",
  "ollas-telas-utensilios-cuajada",
  "maduracion-cavas-conservacion",
  "corte-cuchillos-servicio-queso",
  "higiene-limpieza-emprendimiento-quesero",
]);

const VALID_SUBTYPES = new Set([
  "top-ranking",
  "single-product",
  "product-type",
  "brand",
  "vs-comparison",
]);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

if (plan.length !== EXPECTED_TOTAL) {
  errors.push(`Expected ${EXPECTED_TOTAL} plan items, got ${plan.length}`);
}

const trans = plan.filter((x) => x.type === "transactional");
const infos = plan.filter((x) => x.type === "informational");
if (trans.length !== EXPECTED_TRANS) errors.push(`Expected ${EXPECTED_TRANS} transactional, got ${trans.length}`);
if (infos.length !== EXPECTED_INFO) errors.push(`Expected ${EXPECTED_INFO} informational, got ${infos.length}`);

const withImg = plan.filter((x) => x.requiresImage === true);
if (withImg.length !== EXPECTED_IMAGES) {
  errors.push(`Expected ${EXPECTED_IMAGES} requiresImage=true, got ${withImg.length}`);
}
for (const x of withImg) {
  if (x.type !== "transactional") errors.push(`Image assigned to informational item: ${x.slug}`);
  if (x.seoStatus !== "indexed") errors.push(`Image item not Day-1 indexed: ${x.slug}`);
  if (!x.uniqueVisualBrief || x.uniqueVisualBrief.length < 30) {
    errors.push(`Missing/short uniqueVisualBrief for ${x.slug}`);
  }
}

const day1 = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (day1.length !== EXPECTED_DAY1) errors.push(`Expected ${EXPECTED_DAY1} Day-1 indexed, got ${day1.length}`);
if (vault.length !== EXPECTED_VAULT) errors.push(`Expected ${EXPECTED_VAULT} vault items, got ${vault.length}`);

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const descs = new Set();
const bySlug = new Map(plan.map((x) => [x.slug, x]));

const day1ByCluster = new Map();
const vaultByDate = new Map();
const subtypeCounts = new Map();

for (const item of plan) {
  if (!VALID_CLUSTERS.has(item.cluster)) errors.push(`Invalid cluster ${item.cluster} on ${item.slug}`);
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);
  if (/202[4-9]|2030/.test(item.slug)) errors.push(`Year in evergreen slug: ${item.slug}`);

  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kwNorm = item.primaryKeyword.trim().toLowerCase();
  if (keywords.has(kwNorm)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword}`);
  keywords.add(kwNorm);

  const titleNorm = item.title.trim().toLowerCase();
  if (titles.has(titleNorm)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(titleNorm);

  const descNorm = item.metaDescription.trim().toLowerCase();
  if (descs.has(descNorm)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  descs.add(descNorm);

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}: ${item.transactionalSubtype}`);
    }
    subtypeCounts.set(item.transactionalSubtype, (subtypeCounts.get(item.transactionalSubtype) || 0) + 1);
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 2) {
      errors.push(`Transactional item missing real amazonBrandsModels (>=2): ${item.slug}`);
    }
    if (item.minWords < 1100) errors.push(`minWords < 1100 on transactional ${item.slug}`);
  } else {
    if (item.transactionalSubtype !== null) {
      errors.push(`Informational item has transactionalSubtype: ${item.slug}`);
    }
    if (item.requiresImage !== false) errors.push(`Informational item has requiresImage=true: ${item.slug}`);
    if (item.minWords < 850) errors.push(`minWords < 850 on informational ${item.slug}`);
  }

  if (item.seoStatus === "indexed") {
    day1ByCluster.set(item.cluster, (day1ByCluster.get(item.cluster) || 0) + 1);
  } else {
    const arr = vaultByDate.get(item.releaseAt) || [];
    arr.push(item);
    vaultByDate.set(item.releaseAt, arr);
  }

  for (const rel of item.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Broken relatedClusterSlug ${rel} inside ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(
        `FUTURE-VAULT LINK VIOLATION: ${item.slug} (${item.releaseAt}) links to ${rel} (${target.releaseAt})`
      );
    }
  }
}

for (const c of VALID_CLUSTERS) {
  const cnt = day1ByCluster.get(c) || 0;
  if (cnt < 3) errors.push(`Cluster ${c} has only ${cnt} Day-1 active articles (min 3)`);
}

for (const [date, arr] of vaultByDate.entries()) {
  if (arr.length > 2) errors.push(`Vault spike on ${date}: ${arr.length} articles (max 2/day)`);
  if (arr.length === 2 && arr[0].cluster === arr[1].cluster) {
    errors.push(`Same-cluster vault collision on ${date}: ${arr[0].cluster}`);
  }
}

console.log("=== SEO PLAN AUDIT (MiQueso.top) ===");
console.log(
  `Total: ${plan.length} | Transactional: ${trans.length} | Informational: ${infos.length} | Images: ${withImg.length}`
);
console.log(`Day-1 Active: ${day1.length} | Vault: ${vault.length} | Vault Days: ${vaultByDate.size}`);
console.log("Subtypes:", Object.fromEntries(subtypeCounts));
console.log("Day-1 by cluster:", Object.fromEntries(day1ByCluster));

if (errors.length > 0) {
  console.error(`\nFAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN AUDIT PASSED (0 errors).");

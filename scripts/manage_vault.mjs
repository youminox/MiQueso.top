#!/usr/bin/env node
/**
 * ISR Vault Management CLI for MiQueso.top
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const cmd = process.argv[2] || "status";
const todayIso = new Date().toISOString().slice(0, 10);
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

if (cmd === "status") {
  const active = plan.filter((a) => a.seoStatus === "indexed" || a.releaseAt <= todayIso);
  const locked = plan.filter((a) => a.seoStatus === "vault" && a.releaseAt > todayIso);
  const byMonth = new Map();
  for (const a of plan) {
    const ym = a.releaseAt.slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }
  const completed = plan.filter((a) => a.status === "completed").length;
  console.log("=== MiQueso.top ISR VAULT STATUS ===");
  console.log(`Date: ${todayIso}`);
  console.log(`Total Planned: ${plan.length} | Completed on disk: ${completed}`);
  console.log(`Active / Indexable Now: ${active.length} (${((active.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Locked in Vault (noindex): ${locked.length} (${((locked.length / plan.length) * 100).toFixed(1)}%)`);
  console.log("Monthly release schedule:");
  for (const [ym, cnt] of Array.from(byMonth.entries()).sort()) {
    console.log(`  ${ym}: ${cnt} articles`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const idxArg = process.argv.indexOf("--count");
  const count = idxArg >= 0 ? Math.max(1, Number(process.argv[idxArg + 1]) || 1) : 5;
  const locked = plan
    .filter((a) => a.seoStatus === "vault" && a.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of locked) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  fs.writeFileSync(PLAN_PATH, "[\n" + plan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n", "utf8");
  console.log(`Released ${locked.length} vault articles to ${todayIso}. Run scripts/rebuild-article-index.mjs next.`);
  process.exit(0);
}

console.error("Unknown command. Use: status | release --count N");
process.exit(1);

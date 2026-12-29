#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiQueso.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `miqueso-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/miqueso-images";
const TOKEN = process.env.MIQUESO_IMG_TOKEN || "miqueso-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm three-quarter eye-level artisan dairy counter shot with shallow depth of field",
  "50mm editorial close-up emphasizing stainless steel texture, whey droplets, and fresh white curd",
  "85mm tight macro framing highlighting basket-weave Manchego pleita rind and golden paste",
  "45-degree elevated culinary studio perspective over a butcher-block oak workbench",
  "overhead 60-degree organized flat-lay of cheesemaking molds, linen cloth, and steel tools",
  "low-angle rustic cellar perspective along wooden cheese aging shelves",
  "crisp side-profile product still life beside a stone dairy sink and copper ladle",
  "horizontal documentary craft angle capturing hands-free workbench setup with thermometer and curd vat",
  "clean sunlit tabletop perspective on honed travertine marble with artisan cutting board",
  "intimate kitchen counter framing with soft background bokeh of glass milk bottles",
];

const LIGHTINGS = [
  "soft north-facing Mediterranean morning window light highlighting fresh milk sheen",
  "warm late-afternoon golden kitchen sunbeams across aged golden rinds and oak wood",
  "cool crisp natural daylight inside a spotless stainless-steel micro-creamery",
  "diffused overcast farm-house window light giving accurate whites and steel highlights",
  "atmospheric directional cellar light from a small high window illuminating wooden aging racks",
  "bright clean editorial food-photography skylight with gentle natural shadows",
  "warm golden hour bounce light accentuating crimson cheese wax and dark slate",
];

const SETTINGS = [
  "sunlit Spanish country kitchen with light limestone wall and thick oak prep table",
  "modern artisan micro-creamery stainless-steel workbench with tiled white backsplash",
  "cool stone cheese aging cave with untreated spruce wooden shelves",
  "bright minimalist home kitchen island with matte travertine stone surface",
  "rustic mountain dairy workshop with warm cedar boards and ceramic bowls",
  "contemporary culinary testing studio with brushed concrete counter and linen towels",
  "Mediterranean gourmet tasting table with warm olive wood board and ceramic crockery",
  "clean laboratory-grade home fermentation corner with glass jars and steel shelving",
];

const PALETTES = [
  "creamy ivory curd, brushed stainless steel, deep crimson cheese wax, warm pale oak",
  "golden aged ochre rind, natural unbleached cotton muslin, slate gray stone, deep charcoal",
  "crisp milk white, cobalt ceramic accent, bright steel probes, warm walnut wood",
  "terracotta rustic kitchen warmth, butter yellow paste, matte black steel, soft cream",
  "cool cellar sandstone, natural cedar shelves, deep red wax coating, soft olive wood",
  "clean laboratory white, anodized silver instruments, pale whey amber, dark granite",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, idx, usedList) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`
    );
  }

  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`REFUSED: ${item.slug} is not transactional with requiresImage=true.`);
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 5 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 7 + 3) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief}. Camera angle: ${angle}. Setting: ${setting}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic DSLR editorial artisan cheesemaking photography, strictly no text, no logos, no watermarks.`;

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-miqueso-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const meta = await compressUnderLimit(rawBuf, outPath);
  if (meta.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${meta.bytes} B)`);
  }

  const record = {
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    angle,
    setting,
    lighting,
    palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    width: meta.width,
    height: meta.height,
    bytes: meta.bytes,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedList.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedList[existingIdx] = record;
  else usedList.push(record);
  saveUsedPrompts(usedList);

  console.log(
    `[OK] ${item.slug}.webp -> ${(meta.bytes / 1024).toFixed(1)} KB (${meta.width}x${meta.height}, q=${meta.quality})`
  );
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((x) => x.type === "transactional" && x.requiresImage === true);
  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${required.length} requiresImage items > cap ${MAX_TOTAL_IMAGES}`);
  }

  const usedList = loadUsedPrompts();
  const args = process.argv.slice(2);

  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i, usedList);
    }
    console.log(`\nDone. Total WebP images on disk: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugFlag = args.indexOf("--slug");
  if (slugFlag >= 0 && args[slugFlag + 1]) {
    const slug = args[slugFlag + 1];
    const idx = required.findIndex((x) => x.slug === slug);
    if (idx < 0) throw new Error(`Slug ${slug} is not in the 20 requiresImage transactional list.`);
    await generateOne(required[idx], idx, usedList);
    return;
  }

  console.error("Usage: node scripts/generate-image.mjs --all-required | --slug <slug>");
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

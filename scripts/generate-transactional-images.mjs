#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_DIR = path.join(ROOT, "public", "images", "transactional");
const IMAGE_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/lensbreakeven-images";
const MAX_BYTES = 100 * 1024; // Strictly < 100 KB

fs.mkdirSync(OUT_DIR, { recursive: true });
if (!fs.existsSync(USED_PROMPTS_PATH)) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify([], null, 2));
}

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function buildUniquePrompt(item, usedPrompts) {
  const brief = item.uniqueVisualBrief || {
    subject: `${item.amazonProductFocus} camera lens`,
    action: "resting on a photography workbench beside a lens hood",
    setting: "modern photography studio desk",
    lighting: "natural morning window daylight",
    palette: "matte black metal, warm walnut, brushed aluminum",
    cameraAngle: "45-degree three-quarter editorial shot",
  };

  const recentCombos = new Set(
    usedPrompts.slice(-30).map((u) => `${u.setting}|${u.lighting}|${u.cameraAngle}`)
  );
  let setting = brief.setting;
  let cameraAngle = brief.cameraAngle;
  if (recentCombos.has(`${setting}|${brief.lighting}|${cameraAngle}`)) {
    cameraAngle = `${cameraAngle}, slightly wider environmental framing`;
  }

  const prompt = [
    `Realistic editorial photograph, ${cameraAngle}.`,
    `Subject: ${brief.subject} ${brief.action}.`,
    `Setting: ${setting}.`,
    `Lighting: ${brief.lighting}. Color palette: ${brief.palette}.`,
    "Sharp optical glass reflections, authentic anodized metal and rubber focus-ring textures, realistic US photography gear editorial photo, no text, no brand logos, no watermarks, no overlaid labels, no distorted letters, no AI plastic look.",
  ].join(" ");

  return { prompt, brief: { ...brief, setting, cameraAngle } };
}

async function compressUnder100KB(rawBuffer, outFile) {
  const widths = [800, 720, 640, 560];
  const qualities = [72, 60, 50, 42, 34, 28];

  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(rawBuffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outFile, buf);
        const meta = await sharp(buf).metadata();
        return { bytes: buf.length, width: meta.width, height: meta.height };
      }
    }
  }
  throw new Error(`Could not compress ${outFile} below 100 KB`);
}

async function generateOne(item, usedPrompts) {
  if (item.type !== "transactional") {
    throw new Error(`Refusing image generation for non-transactional item: ${item.slug}`);
  }
  const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outFile) && fs.statSync(outFile).size < MAX_BYTES && fs.statSync(outFile).size > 2048) {
    const meta = await sharp(outFile).metadata();
    return { bytes: fs.statSync(outFile).size, width: meta.width, height: meta.height, cached: true };
  }

  const { prompt, brief } = buildUniquePrompt(item, usedPrompts);

  let json;
  let lastErr;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const res = await fetch(IMAGE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, size: "1536x1024" }),
      });
      json = await res.json();
      if (json.ok && json.b64_json) break;
      lastErr = new Error(`Image API failed for ${item.slug}: ${json.error || res.status}`);
    } catch (e) {
      lastErr = e;
    }
    if (attempt < 5) {
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  if (!json?.ok || !json?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(json.b64_json, "base64");
  const stats = await compressUnder100KB(rawBuf, outFile);

  // Sync image dimensions into article JSON if already written
  const articleFile = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(articleFile)) {
    const art = loadJson(articleFile);
    art.imagePath = `/images/transactional/${item.slug}.webp`;
    art.imageWidth = stats.width;
    art.imageHeight = stats.height;
    fs.writeFileSync(articleFile, JSON.stringify(art, null, 2));
  }

  usedPrompts.push({
    slug: item.slug,
    subject: brief.subject,
    action: brief.action,
    setting: brief.setting,
    lighting: brief.lighting,
    palette: brief.palette,
    cameraAngle: brief.cameraAngle,
    bytes: stats.bytes,
    width: stats.width,
    height: stats.height,
  });
  return stats;
}

async function main() {
  const args = process.argv.slice(2);
  const slugFilter = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
  const slugsArg = args.find((a) => a.startsWith("--slugs="))?.split("=")[1];
  const limitArg = Number(args.find((a) => a.startsWith("--limit="))?.split("=")[1] || 25);
  const concurrency = Math.max(1, Math.min(8, Number(args.find((a) => a.startsWith("--concurrency="))?.split("=")[1] || 5)));

  const plan = loadJson(PLAN_PATH);
  const usedPrompts = loadJson(USED_PROMPTS_PATH);

  let targets = plan.filter((p) => p.type === "transactional");
  if (slugFilter) {
    targets = targets.filter((p) => p.slug === slugFilter);
  } else if (slugsArg) {
    const set = new Set(slugsArg.split(",").map((s) => s.trim()));
    targets = targets.filter((p) => set.has(p.slug));
  } else {
    targets = targets.filter((p) => !fs.existsSync(path.join(OUT_DIR, `${p.slug}.webp`))).slice(0, limitArg);
  }

  if (targets.length === 0) {
    console.log("No transactional images to generate.");
    return;
  }

  console.log(`Generating ${targets.length} transactional .webp images (< 100 KB) with concurrency=${concurrency}...`);

  let cursor = 0;
  let completed = 0;
  async function worker() {
    while (cursor < targets.length) {
      const idx = cursor++;
      const item = targets[idx];
      const stats = await generateOne(item, usedPrompts);
      completed++;
      console.log(
        `[${completed}/${targets.length}] ${item.slug}.webp (${(stats.bytes / 1024).toFixed(1)} KB, ${stats.width}x${stats.height}${stats.cached ? ", cached" : ""})`
      );
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedPrompts, null, 2));
  console.log("Saved data/used-image-prompts.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

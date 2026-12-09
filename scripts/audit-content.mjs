#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "transactional");
const MAX_BYTES = 100 * 1024;

function countWordsInArticle(art) {
  const parts = [
    art.title,
    art.metaDescription,
    art.directAnswer,
    ...(art.sections || []).flatMap((s) => [s.heading, ...(s.paragraphs || []), ...(s.bullets || [])]),
    ...(art.dataTable ? [art.dataTable.caption, ...(art.dataTable.headers || []), ...(art.dataTable.rows || []).flat()] : []),
    ...(art.comparisonTable || []).flatMap((r) => [r.model, r.mount, r.retailPrice, r.rentalPerShoot, r.breakevenShoots, r.bestFor]),
    ...(art.reviewedProducts || []).flatMap((p) => [p.name, p.badge, ...(p.specs || []), p.summary, p.bestFor, ...(p.pros || []), ...(p.cons || [])]),
    ...(art.buyingGuide ? [art.buyingGuide.heading, ...(art.buyingGuide.paragraphs || [])] : []),
    ...(art.faqs || []).flatMap((f) => [f.question, f.answer]),
  ];
  return parts
    .filter(Boolean)
    .join(" ")
    .trim()
    .split(/\s+/).length;
}

const args = process.argv.slice(2);
const fullMode = args.includes("--full");
const slugsArg = args.find((a) => a.startsWith("--slugs="))?.split("=")[1];

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const slugSet = slugsArg ? new Set(slugsArg.split(",").map((s) => s.trim())) : null;

const errors = [];
let checked = 0;

for (const item of plan) {
  if (slugSet && !slugSet.has(item.slug)) continue;
  if (!fullMode && !slugSet && item.status !== "completed") continue;

  const file = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(file)) {
    errors.push(`Missing article JSON: ${item.slug}`);
    continue;
  }
  const art = JSON.parse(fs.readFileSync(file, "utf8"));
  const wc = countWordsInArticle(art);

  if (item.type === "informational") {
    if (wc < 850) errors.push(`Informational too short (${wc} < 850): ${item.slug}`);
    if (art.imagePath) errors.push(`Informational has imagePath: ${item.slug}`);
    const imgFile = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (fs.existsSync(imgFile)) errors.push(`Informational has unexpected image file: ${item.slug}.webp`);
  } else {
    if (wc < 1100) errors.push(`Transactional too short (${wc} < 1100): ${item.slug}`);
    const imgFile = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgFile)) {
      errors.push(`Transactional missing image: ${item.slug}.webp`);
    } else {
      const sz = fs.statSync(imgFile).size;
      if (sz >= MAX_BYTES) errors.push(`Transactional image >= 100 KB (${sz} bytes): ${item.slug}.webp`);
      if (sz < 2048) errors.push(`Transactional image suspiciously small (${sz} bytes): ${item.slug}.webp`);
    }
  }

  if (!art.amazonFocus?.queryUS) errors.push(`Missing amazonFocus.queryUS: ${item.slug}`);
  checked++;
}

if (errors.length > 0) {
  console.error(`Audit FAILED (${errors.length} errors across ${checked} checked):\n` + errors.slice(0, 25).join("\n"));
  process.exit(1);
}

console.log(`Audit PASSED: ${checked} articles verified cleanly.`);

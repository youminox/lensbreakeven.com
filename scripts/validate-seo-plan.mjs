#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const trans = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");

const errors = [];
if (trans.length !== 800) errors.push(`Expected 800 transactional, got ${trans.length}`);
if (info.length !== 100) errors.push(`Expected 100 informational, got ${info.length}`);

const slugs = new Set();
const keywords = new Set();
const allSlugs = new Set(plan.map((p) => p.slug));

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.trim().toLowerCase();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  if (!allSlugs.has(item.targetTransactionalSlug)) {
    errors.push(`Invalid targetTransactionalSlug on ${item.slug}: ${item.targetTransactionalSlug}`);
  }

  if (item.type === "informational") {
    if (item.requiresImage !== false) errors.push(`Informational has requiresImage !== false: ${item.slug}`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational has non-null uniqueVisualBrief: ${item.slug}`);
    if (item.minWords < 850) errors.push(`Informational minWords < 850: ${item.slug}`);
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Transactional has requiresImage !== true: ${item.slug}`);
    if (!item.uniqueVisualBrief) errors.push(`Transactional missing uniqueVisualBrief: ${item.slug}`);
    if (item.minWords < 1100) errors.push(`Transactional minWords < 1100: ${item.slug}`);
  } else {
    errors.push(`Unknown type ${item.type} on ${item.slug}`);
  }
}

if (errors.length > 0) {
  console.error("SEO Plan validation FAILED:\n" + errors.slice(0, 20).join("\n"));
  process.exit(1);
}

console.log(
  `SEO Plan PASSED: ${plan.length} items (${trans.length} transactional, ${info.length} informational), 0 duplicate slugs, 0 duplicate keywords, 0 cannibalization collisions.`
);

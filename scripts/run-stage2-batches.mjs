#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

function getPending() {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  return {
    total: plan.length,
    completed: plan.filter((p) => p.status === "completed").length,
    pending: plan.filter((p) => p.status === "pending"),
  };
}

let batchNum = 0;
while (true) {
  const state = getPending();
  if (state.pending.length === 0) {
    console.log(`ALL DONE: ${state.completed}/${state.total} articles completed.`);
    break;
  }

  batchNum++;
  const batch = state.pending.slice(0, 25);
  const transSlugs = batch.filter((b) => b.type === "transactional").map((b) => b.slug);

  console.log(`\n=== Batch ${batchNum} | ${batch.length} items (${transSlugs.length} transactional) | Progress: ${state.completed}/${state.total} ===`);

  // 1. Generate article JSONs (do not mark completed until images + audit pass)
  execFileSync("node", ["scripts/generate-batch.mjs", `--batch=${batch.length}`], {
    cwd: ROOT,
    stdio: "inherit",
  });

  // 2. Generate transactional images ONLY for transactional items in this batch
  if (transSlugs.length > 0) {
    execFileSync(
      "node",
      ["scripts/generate-transactional-images.mjs", `--slugs=${transSlugs.join(",")}`, "--concurrency=6"],
      { cwd: ROOT, stdio: "inherit" }
    );
  }

  // 3. Audit this batch
  execFileSync(
    "node",
    ["scripts/audit-content.mjs", `--slugs=${batch.map((b) => b.slug).join(",")}`],
    { cwd: ROOT, stdio: "inherit" }
  );

  // 4. Mark verified batch as completed in data/seo-plan.json
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const batchSet = new Set(batch.map((b) => b.slug));
  for (const item of plan) {
    if (batchSet.has(item.slug)) item.status = "completed";
  }
  const lines = ["["];
  plan.forEach((item, idx) => {
    lines.push(`  ${JSON.stringify(item)}${idx < plan.length - 1 ? "," : ""}`);
  });
  lines.push("]");
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n");
}

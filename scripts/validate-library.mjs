import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const csvPath = join(root, "catalog", "coverage.csv");
const csv = readFileSync(csvPath, "utf8").trim().split(/\r?\n/);

function parseCsvLine(line) {
  const fields = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && quoted && line[i + 1] === '"') { value += '"'; i++; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) { fields.push(value); value = ""; }
    else value += ch;
  }
  fields.push(value);
  return fields;
}

if (csv.length < 2) throw new Error("coverage.csv has no game entries");
const header = parseCsvLine(csv[0]);
const rows = csv.slice(1).map(parseCsvLine);
const slugIndex = header.indexOf("slug");
if (slugIndex < 0) throw new Error("coverage.csv is missing slug column");
const seen = new Set();
const required = [
  "README.md",
  "images/IMAGE_MANIFEST.csv",
  "media/MEDIA_INDEX.md",
  "assets/ASSET_MANIFEST.csv",
  "controls/CONTROLS.md",
  "phases/PHASE_INDEX.md",
  "research/RESEARCH_NOTES.md",
  "features/FEATURE_MATRIX.md",
  "rights/RIGHTS_REVIEW.md"
];
const failures = [];
for (const row of rows) {
  const slug = row[slugIndex];
  if (!slug) { failures.push("Empty slug in coverage.csv"); continue; }
  if (seen.has(slug)) failures.push("Duplicate catalogue slug: " + slug);
  seen.add(slug);
  for (const file of required) {
    const filePath = join(root, "games", slug, file);
    if (!existsSync(filePath)) failures.push("Missing " + filePath);
  }
}
if (failures.length) {
  console.error("Reference library validation failed:");
  for (const failure of failures) console.error(" - " + failure);
  process.exit(1);
}
console.log("Reference library validation passed.");
console.log("Unique catalog entries: " + seen.size);
console.log("Required files per title checked: " + (seen.size * required.length));

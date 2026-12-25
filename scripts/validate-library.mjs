import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const csvPath = join(root, "catalog", "coverage.csv");
const gamesPath = join(root, "games");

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
  if (quoted) throw new Error("Malformed CSV: unterminated quoted field");
  fields.push(value);
  return fields;
}

function readCsv(path, label) {
  if (!existsSync(path)) throw new Error("Missing " + label + ": " + path);
  const source = readFileSync(path, "utf8").replace(/^\uFEFF/, "").trim();
  if (!source) throw new Error(label + " is empty");
  return source.split(/\r?\n/).map(parseCsvLine);
}

const failures = [];
const table = readCsv(csvPath, "catalog/coverage.csv");
const [header, ...rows] = table;
const requiredColumns = [
  "slug", "title", "categories", "research_status",
  "official_source_status", "media_status", "asset_rights_status", "notes"
];
for (const column of requiredColumns) {
  if (!header.includes(column)) failures.push("coverage.csv is missing column: " + column);
}
if (rows.length === 0) failures.push("coverage.csv has no game entries");

const index = Object.fromEntries(header.map((name, i) => [name, i]));
const allowedStatuses = new Set([
  "UNRESEARCHED",
  "SOURCES_FOUND",
  "RESEARCHED_PARTIAL",
  "RESEARCHED_VERIFIED",
  "RESEARCHED_COMPLETE"
]);
const seen = new Set();
const counts = {};
const requiredFiles = [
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

for (let rowNumber = 2; rowNumber <= rows.length + 1; rowNumber++) {
  const row = rows[rowNumber - 2];
  if (row.length !== header.length) {
    failures.push("CSV row " + rowNumber + " has " + row.length + " fields; expected " + header.length);
    continue;
  }
  const slug = row[index.slug];
  const title = row[index.title];
  const status = row[index.research_status];
  if (!slug) { failures.push("Empty slug at coverage.csv row " + rowNumber); continue; }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) failures.push("Unsafe or malformed slug: " + slug);
  if (seen.has(slug)) failures.push("Duplicate catalogue slug: " + slug);
  seen.add(slug);
  if (!title) failures.push("Missing title for slug: " + slug);
  if (!allowedStatuses.has(status)) failures.push("Unknown research status for " + slug + ": " + status);
  counts[status] = (counts[status] || 0) + 1;

  const gameDir = join(gamesPath, slug);
  if (!existsSync(gameDir) || !statSync(gameDir).isDirectory()) {
    failures.push("Missing game folder: " + gameDir);
    continue;
  }
  for (const file of requiredFiles) {
    const filePath = join(gameDir, file);
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      failures.push("Missing required file: " + relative(root, filePath));
    } else if (readFileSync(filePath, "utf8").trim().length === 0) {
      failures.push("Empty required file: " + relative(root, filePath));
    }
  }

  const imageManifestPath = join(gameDir, "images", "IMAGE_MANIFEST.csv");
  if (existsSync(imageManifestPath)) {
    try {
      const imageRows = readCsv(imageManifestPath, relative(root, imageManifestPath));
      const [imageHeader, ...imageEntries] = imageRows;
      const requiredImageColumns = ["sequence", "subject", "source_page", "license", "redistribution_allowed", "sha256", "local_path", "status"];
      for (const col of requiredImageColumns) {
        if (!imageHeader.includes(col)) failures.push(slug + " image manifest missing column: " + col);
      }
      const colIndex = Object.fromEntries(imageHeader.map((name, i) => [name, i]));
      const sequences = new Set();
      for (const imageEntry of imageEntries) {
        if (imageEntry.length !== imageHeader.length) {
          failures.push(slug + " image manifest contains a malformed row");
          continue;
        }
        const sequence = imageEntry[colIndex.sequence];
        if (!sequence) failures.push(slug + " image manifest contains an empty sequence");
        if (sequences.has(sequence)) failures.push(slug + " image manifest has duplicate sequence: " + sequence);
        sequences.add(sequence);
        if (imageEntry[colIndex.status] === "EXTERNAL_REFERENCE_ONLY") {
          if (!imageEntry[colIndex.source_page]) failures.push(slug + " external reference has no source_page");
          if ((imageEntry[colIndex.local_path] && imageEntry[colIndex.local_path] !== "PENDING") || (imageEntry[colIndex.sha256] && imageEntry[colIndex.sha256] !== "PENDING")) {
            failures.push(slug + " external-only image row must not claim a local file or checksum");
          }
        }
      }
    } catch (error) {
      failures.push(slug + " image manifest parse error: " + error.message);
    }
  }

  if (status === "RESEARCHED_PARTIAL" || status === "RESEARCHED_VERIFIED" || status === "RESEARCHED_COMPLETE") {
    const researchPath = join(gameDir, "research", "RESEARCH_NOTES.md");
    if (existsSync(researchPath)) {
      const researchText = readFileSync(researchPath, "utf8");
      if (!/https?:\/\//.test(researchText)) failures.push(slug + " is marked researched but has no source URL in RESEARCH_NOTES.md");
    }
  }
}

if (existsSync(gamesPath)) {
  const folderSlugs = readdirSync(gamesPath, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name);
  for (const folder of folderSlugs) {
    if (!seen.has(folder)) failures.push("Game folder is not in catalog: " + folder);
  }
  for (const slug of seen) {
    if (!folderSlugs.includes(slug)) failures.push("Catalog entry has no matching game folder: " + slug);
  }
} else {
  failures.push("Missing games directory: " + gamesPath);
}

if (failures.length) {
  console.error("Reference library validation failed:");
  for (const failure of failures) console.error(" - " + failure);
  process.exit(1);
}

console.log("Reference library validation passed.");
console.log("Unique catalog entries: " + seen.size);
console.log("Required files checked: " + (seen.size * requiredFiles.length));
console.log("Research status counts: " + JSON.stringify(counts));
console.log("Catalogue and game folders match exactly.");
console.log("Image manifests are structurally valid; external-only media is not falsely marked as locally acquired.");

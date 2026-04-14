#!/usr/bin/env node
/**
 * Anatomy Protocol validator.
 *
 * Walks anatomy.yaml (root + connected domains), validates shape,
 * confirms every declared organ path exists on disk, and reports
 * any boundary definitions that reference unknown organs.
 *
 * Exit codes:
 *   0 — all manifests valid
 *   1 — validation failed
 *
 * Usage:
 *   node scripts/validate-anatomy.mjs
 *   pnpm anatomy:validate
 */

import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const __filename = fileURLToPath(import.meta.url);
const ROOT = resolve(dirname(__filename), "..");

const BOUNDARY_RULES = new Set([
  "forbid_import",
  "no_business_logic",
  "must_route_through",
]);

let errors = 0;
let warnings = 0;

/** @param {string} msg */
const err = (msg) => {
  errors++;
  console.error(`  ✗ ${msg}`);
};
/** @param {string} msg */
const warn = (msg) => {
  warnings++;
  console.warn(`  ⚠ ${msg}`);
};
/** @param {string} msg */
const ok = (msg) => console.log(`  ✓ ${msg}`);

/**
 * @param {string} manifestPath
 * @param {string} baseDir  directory that organ paths are relative to
 */
function validateManifest(manifestPath, baseDir) {
  console.log(`\n▶ ${manifestPath}`);

  if (!existsSync(manifestPath)) {
    err(`manifest not found: ${manifestPath}`);
    return null;
  }

  let doc;
  try {
    doc = parseYaml(readFileSync(manifestPath, "utf8"));
  } catch (e) {
    err(`yaml parse error: ${e.message}`);
    return null;
  }

  if (!doc || typeof doc !== "object") {
    err("manifest is empty or not an object");
    return null;
  }

  // Required top-level keys.
  for (const key of ["apiVersion", "kind", "metadata", "spec"]) {
    if (!(key in doc)) err(`missing top-level key: ${key}`);
  }

  if (doc.kind !== "Anatomy") {
    err(`kind must be "Anatomy", got "${doc.kind}"`);
  }

  const spec = doc.spec ?? {};
  const organs = spec.organs ?? {};
  const organNames = Object.keys(organs);

  if (organNames.length === 0) {
    err("spec.organs is empty — at least one organ required");
  } else {
    ok(`organs declared: ${organNames.join(", ")}`);
  }

  // Validate each organ path exists.
  for (const [name, organ] of Object.entries(organs)) {
    if (!organ || typeof organ !== "object") {
      err(`organ "${name}" is not an object`);
      continue;
    }
    const paths = organ.paths ?? [];
    if (!Array.isArray(paths) || paths.length === 0) {
      err(`organ "${name}" has no paths`);
      continue;
    }
    for (const p of paths) {
      const abs = resolve(baseDir, p);
      if (!existsSync(abs)) {
        err(`organ "${name}" path missing: ${p}`);
      } else if (!statSync(abs).isDirectory()) {
        err(`organ "${name}" path is not a directory: ${p}`);
      } else {
        ok(`${name} → ${p}`);
      }
    }
  }

  // Validate boundaries reference known organs + known rules.
  const boundaries = spec.boundaries ?? [];
  if (!Array.isArray(boundaries)) {
    err("spec.boundaries must be an array");
  } else {
    for (const b of boundaries) {
      if (!b.id) err("boundary missing id");
      if (!BOUNDARY_RULES.has(b.rule)) {
        err(`boundary "${b.id}" has unknown rule "${b.rule}"`);
      }
      if (b.from && !organNames.includes(b.from)) {
        err(`boundary "${b.id}" references unknown organ from="${b.from}"`);
      }
      if (b.to && !organNames.includes(b.to)) {
        err(`boundary "${b.id}" references unknown organ to="${b.to}"`);
      }
      if (b.through && !organNames.includes(b.through)) {
        err(
          `boundary "${b.id}" references unknown organ through="${b.through}"`,
        );
      }
      if (!errors) ok(`boundary ${b.id} (${b.rule})`);
    }
    ok(`boundaries validated: ${boundaries.length}`);
  }

  return doc;
}

// ─────────────────────────────────────────────────────────────────
// Root manifest
// ─────────────────────────────────────────────────────────────────
const rootManifest = join(ROOT, "anatomy.yaml");
const rootDoc = validateManifest(rootManifest, ROOT);

// ─────────────────────────────────────────────────────────────────
// Connected domains
// ─────────────────────────────────────────────────────────────────
const connected = rootDoc?.spec?.connected_domains ?? [];
for (const d of connected) {
  if (!d?.manifest) {
    warn(`connected_domain "${d?.name ?? "?"}" has no manifest path`);
    continue;
  }
  const domainManifest = join(ROOT, d.manifest);
  const domainBase = dirname(domainManifest);
  validateManifest(domainManifest, domainBase);
}

// ─────────────────────────────────────────────────────────────────
// Report
// ─────────────────────────────────────────────────────────────────
console.log("");
if (errors > 0) {
  console.error(`✗ anatomy validation FAILED — ${errors} error(s), ${warnings} warning(s)`);
  process.exit(1);
}
console.log(`✓ anatomy validation passed — ${warnings} warning(s)`);

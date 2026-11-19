// Verifies that every locale has every message key and both legal files.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const locales = ["en", "uz", "ru", "ms", "zh"];

const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? flatten(v, `${prefix}${k}.`)
      : [`${prefix}${k}`],
  );

const load = (l) =>
  JSON.parse(fs.readFileSync(path.join(root, "messages", `${l}.json`), "utf8"));
const base = new Set(flatten(load("en")));
let failed = false;

for (const l of locales) {
  const keys = new Set(flatten(load(l)));
  const missing = [...base].filter((k) => !keys.has(k));
  const extra = [...keys].filter((k) => !base.has(k));
  if (missing.length || extra.length) {
    failed = true;
    console.error(
      `[${l}] missing: ${missing.join(", ") || "-"} | extra: ${extra.join(", ") || "-"}`,
    );
  }
  for (const f of ["privacy.md", "terms.md"]) {
    if (!fs.existsSync(path.join(root, "content", "legal", l, f))) {
      failed = true;
      console.error(`[${l}] missing legal file ${f}`);
    }
  }
}

if (failed) process.exit(1);
console.log("i18n check passed: all locales complete.");

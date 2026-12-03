#!/usr/bin/env node
/**
 * Flatten nested UI locale resources into a context-aware entry list.
 *
 * Usage:
 *   node scripts/build-context-matrix.cjs --input ./locales/zh-CN/common.json --output ./common.context.json
 *
 * Supported locales:
 *   zh-CN, zh-TW, en, ja, ko, id, fr, de, es, ar
 */

const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
  const out = { input: null, output: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--input") out.input = argv[++i];
    else if (arg === "--output") out.output = argv[++i];
    else if (arg === "--help" || arg === "-h") out.help = true;
  }
  return out;
}

function usage() {
  return [
    "build-context-matrix.cjs",
    "",
    "Options:",
    "  --input <path>    Input nested JSON locale file",
    "  --output <path>   Output context JSON file",
    "",
    "Supported locales:",
    "  zh-CN, zh-TW, en, ja, ko, id, fr, de, es, ar",
  ].join("\n");
}

function guessControlType(keyPath) {
  const key = keyPath.toLowerCase();
  if (/(button|btn|cta)/.test(key)) return "button";
  if (/(tab)/.test(key)) return "tab";
  if (/(menu|nav)/.test(key)) return "menu_item";
  if (/(dialog|modal).*title|title/.test(key)) return "dialog_title";
  if (/(header|column)/.test(key)) return "table_header";
  if (/(tooltip)/.test(key)) return "tooltip";
  return "helper_text";
}

function flatten(obj, prefix = "", entries = []) {
  if (obj == null) return entries;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    const pathParts = prefix.split(".").filter(Boolean);
    entries.push({
      key: prefix,
      text: obj,
      path: pathParts,
      namespace: pathParts[0] || "",
      parent: pathParts.slice(0, -1).join("."),
      control_type: guessControlType(prefix),
    });
    return entries;
  }
  for (const key of Object.keys(obj)) {
    const next = prefix ? `${prefix}.${key}` : key;
    flatten(obj[key], next, entries);
  }
  return entries;
}

async function main() {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help || !args.input || !args.output) {
      process.stdout.write(usage() + "\n");
      process.exit(args.help ? 0 : 1);
    }
    const inputPath = path.resolve(process.cwd(), args.input);
    const outputPath = path.resolve(process.cwd(), args.output);
    const source = JSON.parse(fs.readFileSync(inputPath, "utf8"));
    const entries = flatten(source);
    fs.writeFileSync(outputPath, JSON.stringify(entries, null, 2) + "\n", "utf8");
    process.stdout.write(`Success: Wrote ${entries.length} UI context entries to ${outputPath}\n`);
  } catch (err) {
    process.stderr.write(`Failure: ${err.message}\n`);
    process.exit(1);
  }
}

main();

#!/usr/bin/env node
/**
 * Check placeholder parity and control-specific length expansion risk.
 *
 * Usage:
 *   node scripts/ui-budget-guard.cjs --source ./locales/zh-CN/common.json --target ./locales/ar/common.json --budget ./assets/length-budget.example.json --locale ar
 *
 * Supported locales:
 *   zh-CN, zh-TW, en, ja, ko, id, fr, de, es, ar
 */

const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
  const out = { source: null, target: null, budget: null, locale: null, limit: 50 };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--source") out.source = argv[++i];
    else if (arg === "--target") out.target = argv[++i];
    else if (arg === "--budget") out.budget = argv[++i];
    else if (arg === "--locale") out.locale = argv[++i];
    else if (arg === "--limit") out.limit = Number(argv[++i] || 50);
    else if (arg === "--help" || arg === "-h") out.help = true;
  }
  return out;
}

function usage() {
  return [
    "ui-budget-guard.cjs",
    "",
    "Options:",
    "  --source <path>    Source JSON locale file",
    "  --target <path>    Target JSON locale file",
    "  --budget <path>    JSON budget config",
    "  --locale <code>    Optional target locale for language_overrides",
    "  --limit <n>        Max issues to print per section",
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

function flatten(obj, prefix = "", out = {}) {
  if (obj == null) return out;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    out[prefix] = obj;
    return out;
  }
  for (const key of Object.keys(obj)) {
    const next = prefix ? `${prefix}.${key}` : key;
    flatten(obj[key], next, out);
  }
  return out;
}

function inferLocaleFromPath(filePath) {
  const normalized = String(filePath || "").replace(/\\/g, "/");
  const parts = normalized.split("/").filter(Boolean);
  if (parts.length < 2) return "";
  return parts[parts.length - 2];
}

function tokens(s) {
  if (typeof s !== "string") return [];
  return Array.from(s.matchAll(/\{\{[^}]+\}\}|\{[^}]+\}|%(\d+\$)?[sdif]|<\d+\/?>|<\/\d+>/g)).map((m) => m[0]).sort();
}

async function main() {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help || !args.source || !args.target || !args.budget) {
      process.stdout.write(usage() + "\n");
      process.exit(args.help ? 0 : 1);
    }

    const source = flatten(JSON.parse(fs.readFileSync(path.resolve(process.cwd(), args.source), "utf8")));
    const target = flatten(JSON.parse(fs.readFileSync(path.resolve(process.cwd(), args.target), "utf8")));
    const budget = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), args.budget), "utf8"));
    const defaultRatio = Number(budget.default_ratio || 1.8);
    const controls = budget.controls || {};
    const locale = args.locale || inferLocaleFromPath(args.target);
    const localeOverrides = (budget.language_overrides && budget.language_overrides[locale]) || {};

    const missing = [];
    const placeholderIssues = [];
    const overflow = [];

    for (const key of Object.keys(source).sort()) {
      if (!(key in target)) {
        missing.push(key);
        continue;
      }
      const s = source[key];
      const t = target[key];
      if (typeof s !== "string" || typeof t !== "string") continue;
      if (tokens(s).join("|") !== tokens(t).join("|")) placeholderIssues.push(key);
      const controlType = guessControlType(key);
      const ratioLimit = Number(localeOverrides[controlType] || controls[controlType] || defaultRatio);
      const baseLen = Math.max(1, s.trim().length);
      const ratio = t.trim().length / baseLen;
      if (ratio > ratioLimit) overflow.push(`${key} [${controlType}] (${ratio.toFixed(2)}x > ${ratioLimit}, locale=${locale || "default"})`);
    }

    if (!missing.length && !placeholderIssues.length && !overflow.length) {
      process.stdout.write("Success: No missing keys, placeholder issues, or budget overflows found.\n");
      process.exit(0);
    }

    process.stdout.write("UI budget guard results:\n");
    if (missing.length) {
      process.stdout.write("Missing keys:\n");
      for (const item of missing.slice(0, args.limit)) process.stdout.write(`- ${item}\n`);
    }
    if (placeholderIssues.length) {
      process.stdout.write("Placeholder issues:\n");
      for (const item of placeholderIssues.slice(0, args.limit)) process.stdout.write(`- ${item}\n`);
    }
    if (overflow.length) {
      process.stdout.write("Budget overflows:\n");
      for (const item of overflow.slice(0, args.limit)) process.stdout.write(`- ${item}\n`);
    }
    process.exit(1);
  } catch (err) {
    process.stderr.write(`Failure: ${err.message}\n`);
    process.exit(1);
  }
}

main();

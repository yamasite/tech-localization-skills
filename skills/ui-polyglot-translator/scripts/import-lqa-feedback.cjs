#!/usr/bin/env node
/**
 * Convert LQA review feedback JSON into glossary and banned phrasing CSV outputs.
 *
 * Input example:
 * [
 *   {"source":"Delete cluster","locale":"zh-CN","approved":"删除集群","rejected":"移除集群","action":"glossary","note":"Destructive action wording"},
 *   {"source":"Enable logs","locale":"ja","approved":"ログを有効にする","rejected":"ログを開く","action":"banned","note":"Avoid casual phrasing"}
 * ]
 *
 * Usage:
 *   node scripts/import-lqa-feedback.cjs --input ./lqa-feedback.json --glossary-out ./derived-glossary.csv --banned-out ./banned-phrasing.csv
 *
 * Supported locales:
 *   zh-CN, zh-TW, en, ja, ko, id, fr, de, es, ar
 */

const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
  const out = { input: null, glossaryOut: null, bannedOut: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--input") out.input = argv[++i];
    else if (arg === "--glossary-out") out.glossaryOut = argv[++i];
    else if (arg === "--banned-out") out.bannedOut = argv[++i];
    else if (arg === "--help" || arg === "-h") out.help = true;
  }
  return out;
}

function usage() {
  return [
    "import-lqa-feedback.cjs",
    "",
    "Options:",
    "  --input <path>         Input LQA feedback JSON",
    "  --glossary-out <path>  Output glossary CSV",
    "  --banned-out <path>    Output banned phrasing CSV",
    "",
    "Input items may include locale values such as:",
    "  zh-CN, zh-TW, en, ja, ko, id, fr, de, es, ar",
  ].join("\n");
}

function csvEscape(v) {
  const s = String(v == null ? "" : v);
  return `"${s.replace(/"/g, '""')}"`;
}

async function main() {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help || !args.input || !args.glossaryOut || !args.bannedOut) {
      process.stdout.write(usage() + "\n");
      process.exit(args.help ? 0 : 1);
    }
    const inputPath = path.resolve(process.cwd(), args.input);
    const glossaryPath = path.resolve(process.cwd(), args.glossaryOut);
    const bannedPath = path.resolve(process.cwd(), args.bannedOut);
    const items = JSON.parse(fs.readFileSync(inputPath, "utf8"));
    if (!Array.isArray(items)) throw new Error("Input must be a JSON array.");

    const glossaryRows = [["source", "locale", "approved", "note"]];
    const bannedRows = [["source", "locale", "rejected", "approved", "note"]];

    for (const item of items) {
      const action = String(item.action || "").trim();
      if (action === "glossary") {
        glossaryRows.push([item.source || "", item.locale || "", item.approved || "", item.note || ""]);
      }
      if (action === "banned") {
        bannedRows.push([item.source || "", item.locale || "", item.rejected || "", item.approved || "", item.note || ""]);
      }
    }

    fs.writeFileSync(glossaryPath, glossaryRows.map((r) => r.map(csvEscape).join(",")).join("\n") + "\n", "utf8");
    fs.writeFileSync(bannedPath, bannedRows.map((r) => r.map(csvEscape).join(",")).join("\n") + "\n", "utf8");
    process.stdout.write(`Success: Wrote glossary feedback to ${glossaryPath} and banned phrasing to ${bannedPath}\n`);
  } catch (err) {
    process.stderr.write(`Failure: ${err.message}\n`);
    process.exit(1);
  }
}

main();

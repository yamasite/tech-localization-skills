#!/usr/bin/env node
/**
 * export_glossary.cjs
 *
 * 把一张"术语表"（JSON）渲染成主流术语库 / 本地化工具可导入的格式：
 *   - tbx        : TBX v3 / TBX-Basic（ISO 30042:2019 子集，Trados MultiTerm / memoQ / Phrase / Crowdin 都认）
 *   - csv        : UTF-8 (BOM) + TAB 分隔，兼容 Xbench / OmegaT / Smartcat / memoQ / Lokalise / Excel
 *   - tmx        : TMX 1.4b（把 "EN↔ZH / EN↔JA / EN↔KO" 作为 TU，适合当 mini-TM）
 *   - xliff      : XLIFF 2.1（source=EN, target=ZH/JA/KO；可选 --target zh|ja|ko，默认 zh）
 *   - json       : 规范化 JSON（无损保留 adapter / confidence / context / sources）
 *   - all        : 同一输入一次产出 tbx + csv + json（默认目录 ./out/）
 *
 * 输入 JSON 结构（schema.md 对齐 + 扩展字段）：
 *   {
 *     "meta": { "project": "xxx", "source_doc": "prd.md" },
 *     "terms": [
 *       {
 *         "term": "RAG",           // 原文 / 主形态（通常英文缩写或 CamelCase）
 *         "type": "technique",     // 见 ADAPTER.md §5 Output Notes 枚举
 *         "adapter": "data-ai",
 *         "en": "Retrieval-Augmented Generation",
 *         "zh": "检索增强生成",     // 简体中文 (zh-CN)
 *         "zh_tw": "檢索增強生成",   // 繁体中文 (zh-TW)，允许留空
 *         "ja": "検索拡張生成",
 *         "ko": "검색 증강 생성",
 *         "id": "Retrieval-Augmented Generation", // 印尼语常保留英文借词，允许留空
 *         "zh_note": "先检索外部知识再让模型生成，缓解幻觉。",
 *         "confidence": "high",    // high / medium / low
 *         "notes": "来源 openai.com/research/...; 次命中 prompt-agent-engineering",
 *         "sources": ["https://...", "..."],   // 可选
 *         "context": "…±80 字符上下文…",        // 可选
 *         "hit_adapters": [                    // 可选
 *           {"adapter":"data-ai","bucket":"strong"},
 *           {"adapter":"prompt-agent-engineering","bucket":"strong"}
 *         ]
 *       }
 *     ]
 *   }
 *
 * 用法：
 *   node scripts/export_glossary.cjs --input terms.json --format tbx > glossary.tbx
 *   node scripts/export_glossary.cjs --input terms.json --format csv > glossary.csv
 *   node scripts/export_glossary.cjs --input terms.json --format xliff --target ja > ja.xlf
 *   node scripts/export_glossary.cjs --input terms.json --format all --out ./out/
 */

"use strict";

const fs = require("fs");
const path = require("path");

// ---------- args ----------

function parseArgs(argv) {
  const out = {
    input: null,
    format: "csv",
    target: "zh",
    out: null,
    source: "en",
    help: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--input") out.input = argv[++i];
    else if (a === "--format") out.format = (argv[++i] || "").toLowerCase();
    else if (a === "--target") out.target = (argv[++i] || "zh").toLowerCase();
    else if (a === "--source") out.source = (argv[++i] || "en").toLowerCase();
    else if (a === "--out") out.out = argv[++i];
    else if (a === "-h" || a === "--help") out.help = true;
  }
  return out;
}

function usage() {
  const text = `export_glossary.cjs — render glossary JSON to tbx / csv / tmx / xliff / json / all
Usage:
  node scripts/export_glossary.cjs --input <file.json> --format <fmt> [--target zh|zh-tw|en|ja|ko|id] [--out <dir>]
Languages (6): zh (zh-CN) / zh-tw (zh-TW) / en / ja / ko / id
Formats:
  tbx    TBX v3 / TBX-Basic (ISO 30042 subset). Target languages: en, zh-CN, zh-TW, ja, ko, id.
  csv    Tab-separated, UTF-8 with BOM. Columns: Term,Type,Adapter,EN,ZH,ZH_TW,JA,KO,ID,ZH_Note,Confidence,Notes,Sources
  tmx    TMX 1.4b with en<->{zh-CN,zh-TW,ja,ko,id} TU pairs.
  xliff  XLIFF 2.1 with source=EN, target=<--target> (zh by default). --target accepts: zh | zh-tw | en | ja | ko | id
  json   Normalized JSON (stable output).
  all    Write tbx + csv + json + tmx + xliff (target=zh) under --out dir.
`;
  process.stdout.write(text);
}

// ---------- helpers ----------

function xmlEscape(s) {
  if (s == null) return "";
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function csvEscape(s, sep) {
  if (s == null) return "";
  const str = String(s).replace(/\r?\n/g, " ");
  if (str.includes(sep) || str.includes('"')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function nowISO() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

function loadInput(file) {
  const raw = fs.readFileSync(file, "utf8");
  const data = JSON.parse(raw);
  if (Array.isArray(data)) return { meta: {}, terms: data };
  if (!data.terms) throw new Error("input must have a 'terms' array");
  return { meta: data.meta || {}, terms: data.terms };
}

function normalizeTerm(t) {
  // 容忍 extract_terms.cjs 的原始字段（term / score / context / hit_adapters）
  // 以及来自 Markdown 表格的字段（EN / ZH / ZH-TW / JA / KO / ID / ZH Note）
  return {
    term: t.term || t.Term || "",
    type: t.type || t.Type || "",
    adapter: t.adapter || t.Adapter || "unknown",
    en: t.en || t.EN || t.term || "",
    zh: t.zh || t.ZH || "",
    zh_tw: t.zh_tw || t.zhTw || t["zh-tw"] || t["ZH-TW"] || t.ZH_TW || "",
    ja: t.ja || t.JA || "",
    ko: t.ko || t.KO || "",
    id: t.id || t.ID || "",
    zh_note: t.zh_note || t["ZH Note"] || t.ZH_Note || "",
    confidence: t.confidence || t.Confidence || "",
    notes: t.notes || t.Notes || "",
    sources: Array.isArray(t.sources) ? t.sources : [],
    context: t.context || "",
    hit_adapters: Array.isArray(t.hit_adapters) ? t.hit_adapters : [],
  };
}

// ---------- CSV ----------

function renderCSV(terms, { sep = "\t" } = {}) {
  const BOM = "\uFEFF";
  const headers = [
    "Term",
    "Type",
    "Adapter",
    "EN",
    "ZH",
    "ZH_TW",
    "JA",
    "KO",
    "ID",
    "ZH_Note",
    "Confidence",
    "Notes",
    "Sources",
  ];
  const lines = [headers.join(sep)];
  for (const t of terms) {
    lines.push(
      [
        t.term,
        t.type,
        t.adapter,
        t.en,
        t.zh,
        t.zh_tw,
        t.ja,
        t.ko,
        t.id,
        t.zh_note,
        t.confidence,
        t.notes,
        (t.sources || []).join(" | "),
      ]
        .map((v) => csvEscape(v, sep))
        .join(sep)
    );
  }
  return BOM + lines.join("\n") + "\n";
}

// ---------- TBX v3 / TBX-Basic ----------

function renderTBX(terms, meta) {
  // ISO 30042:2019 + TBX-Basic dialect.
  // 只用最常见的子集：descrip type="subjectField" 承载 adapter / type / confidence / note。
  const out = [];
  out.push('<?xml version="1.0" encoding="UTF-8"?>');
  out.push(
    '<tbx style="dca" type="TBX-Basic" xml:lang="en" xmlns="urn:iso:std:iso:30042:ed-2">'
  );
  out.push("  <tbxHeader>");
  out.push("    <fileDesc>");
  out.push("      <titleStmt>");
  out.push(
    `        <title>${xmlEscape(meta.project || "glossary-retriever export")}</title>`
  );
  out.push("      </titleStmt>");
  out.push("      <sourceDesc>");
  out.push(
    `        <p>Generated by glossary-retriever at ${xmlEscape(nowISO())}${
      meta.source_doc ? " from " + xmlEscape(meta.source_doc) : ""
    }</p>`
  );
  out.push("      </sourceDesc>");
  out.push("    </fileDesc>");
  out.push("  </tbxHeader>");
  out.push("  <text>");
  out.push("    <body>");

  terms.forEach((t, idx) => {
    const id = `c${String(idx + 1).padStart(4, "0")}`;
    out.push(`      <conceptEntry id="${id}">`);
    if (t.adapter) {
      out.push(
        `        <descrip type="subjectField">${xmlEscape(t.adapter)}</descrip>`
      );
    }
    if (t.type) {
      out.push(
        `        <descrip type="termType">${xmlEscape(t.type)}</descrip>`
      );
    }
    if (t.confidence) {
      out.push(
        `        <descrip type="reliabilityCode">${xmlEscape(
          t.confidence
        )}</descrip>`
      );
    }
    if (t.notes || t.context) {
      const merged = [t.notes, t.context ? `context: ${t.context}` : ""]
        .filter(Boolean)
        .join(" | ");
      out.push(`        <note>${xmlEscape(merged)}</note>`);
    }

    const langs = [
      { lang: "en", value: t.en },
      { lang: "zh-CN", value: t.zh },
      { lang: "zh-TW", value: t.zh_tw },
      { lang: "ja", value: t.ja },
      { lang: "ko", value: t.ko },
      { lang: "id", value: t.id },
    ];
    for (const { lang, value } of langs) {
      if (!value) continue;
      out.push(`        <langSec xml:lang="${lang}">`);
      out.push("          <termSec>");
      out.push(`            <term>${xmlEscape(value)}</term>`);
      if ((lang === "zh-CN" || lang === "zh-TW") && t.zh_note && lang === "zh-CN") {
        out.push(
          `            <descrip type="definition">${xmlEscape(
            t.zh_note
          )}</descrip>`
        );
      }
      out.push("          </termSec>");
      out.push("        </langSec>");
    }

    out.push("      </conceptEntry>");
  });

  out.push("    </body>");
  out.push("  </text>");
  out.push("</tbx>");
  return out.join("\n") + "\n";
}

// ---------- TMX 1.4b ----------

function renderTMX(terms) {
  const out = [];
  out.push('<?xml version="1.0" encoding="UTF-8"?>');
  out.push('<!DOCTYPE tmx SYSTEM "tmx14.dtd">');
  out.push('<tmx version="1.4">');
  out.push(
    `  <header creationtool="glossary-retriever" creationtoolversion="1" segtype="phrase" ` +
      `adminlang="en" srclang="en" datatype="plaintext" o-tmf="json" ` +
      `creationdate="${nowISO().replace(/[-:]/g, "").replace("Z", "Z")}"/>`
  );
  out.push("  <body>");
  for (const t of terms) {
    if (!t.en) continue;
    const pairs = [
      { lang: "zh-CN", value: t.zh },
      { lang: "zh-TW", value: t.zh_tw },
      { lang: "ja", value: t.ja },
      { lang: "ko", value: t.ko },
      { lang: "id", value: t.id },
    ].filter((x) => x.value);
    for (const { lang, value } of pairs) {
      out.push("    <tu>");
      if (t.adapter) {
        out.push(
          `      <prop type="x-adapter">${xmlEscape(t.adapter)}</prop>`
        );
      }
      if (t.confidence) {
        out.push(
          `      <prop type="x-confidence">${xmlEscape(t.confidence)}</prop>`
        );
      }
      out.push(`      <tuv xml:lang="en"><seg>${xmlEscape(t.en)}</seg></tuv>`);
      out.push(
        `      <tuv xml:lang="${lang}"><seg>${xmlEscape(value)}</seg></tuv>`
      );
      out.push("    </tu>");
    }
  }
  out.push("  </body>");
  out.push("</tmx>");
  return out.join("\n") + "\n";
}

// ---------- XLIFF 2.1 ----------

function renderXLIFF(terms, { source = "en", target = "zh" } = {}) {
  // --target 接受：zh | zh-tw | en | ja | ko | id
  const norm = target.toLowerCase();
  const FIELD_MAP = {
    zh: "zh", "zh-cn": "zh", "zh-hans": "zh",
    "zh-tw": "zh_tw", "zh-hant": "zh_tw",
    en: "en", ja: "ja", ko: "ko", id: "id",
  };
  const LANG_MAP = {
    zh: "zh-CN", "zh-cn": "zh-CN", "zh-hans": "zh-CN",
    "zh-tw": "zh-TW", "zh-hant": "zh-TW",
    en: "en", ja: "ja", ko: "ko", id: "id",
  };
  const targetField = FIELD_MAP[norm] || norm;
  const targetLang = LANG_MAP[norm] || target;
  const out = [];
  out.push('<?xml version="1.0" encoding="UTF-8"?>');
  out.push(
    `<xliff xmlns="urn:oasis:names:tc:xliff:document:2.1" version="2.1" ` +
      `srcLang="${source}" trgLang="${targetLang}">`
  );
  out.push(
    `  <file id="f1" original="glossary-retriever">`
  );
  terms.forEach((t, idx) => {
    const srcText = t.en || t.term;
    const tgtText = t[targetField] || "";
    if (!srcText) return;
    const unitId = `u${String(idx + 1).padStart(4, "0")}`;
    out.push(`    <unit id="${unitId}">`);
    if (t.notes || t.adapter) {
      out.push("      <notes>");
      if (t.adapter) {
        out.push(
          `        <note category="adapter">${xmlEscape(t.adapter)}</note>`
        );
      }
      if (t.confidence) {
        out.push(
          `        <note category="confidence">${xmlEscape(
            t.confidence
          )}</note>`
        );
      }
      if (t.notes) {
        out.push(`        <note>${xmlEscape(t.notes)}</note>`);
      }
      out.push("      </notes>");
    }
    out.push("      <segment>");
    out.push(`        <source>${xmlEscape(srcText)}</source>`);
    out.push(`        <target>${xmlEscape(tgtText)}</target>`);
    out.push("      </segment>");
    out.push("    </unit>");
  });
  out.push("  </file>");
  out.push("</xliff>");
  return out.join("\n") + "\n";
}

// ---------- JSON (normalized) ----------

function renderJSON(terms, meta) {
  return (
    JSON.stringify(
      {
        meta: { ...meta, generated_at: nowISO(), count: terms.length },
        terms,
      },
      null,
      2
    ) + "\n"
  );
}

// ---------- main ----------

function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.input) {
    usage();
    if (!args.input) process.exit(1);
    return;
  }
  const abs = path.resolve(args.input);
  const { meta, terms: rawTerms } = loadInput(abs);
  const terms = rawTerms.map(normalizeTerm);

  if (args.format === "all") {
    const outDir = path.resolve(args.out || "./out");
    fs.mkdirSync(outDir, { recursive: true });
    const base = path.join(outDir, "glossary");
    fs.writeFileSync(base + ".tbx", renderTBX(terms, meta));
    fs.writeFileSync(base + ".csv", renderCSV(terms));
    fs.writeFileSync(base + ".tmx", renderTMX(terms));
    fs.writeFileSync(base + ".zh.xlf", renderXLIFF(terms, { target: "zh" }));
    fs.writeFileSync(base + ".json", renderJSON(terms, meta));
    process.stdout.write(
      `Wrote ${terms.length} terms to:\n` +
        `  ${base}.tbx\n  ${base}.csv\n  ${base}.tmx\n  ${base}.zh.xlf\n  ${base}.json\n`
    );
    return;
  }

  let body;
  switch (args.format) {
    case "tbx":
      body = renderTBX(terms, meta);
      break;
    case "csv":
      body = renderCSV(terms);
      break;
    case "tmx":
      body = renderTMX(terms);
      break;
    case "xliff":
    case "xlf":
      body = renderXLIFF(terms, { source: args.source, target: args.target });
      break;
    case "json":
      body = renderJSON(terms, meta);
      break;
    default:
      process.stderr.write(`Unknown format: ${args.format}\n`);
      usage();
      process.exit(2);
  }
  process.stdout.write(body);
}

main();

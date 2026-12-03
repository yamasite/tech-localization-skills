#!/usr/bin/env node
/**
 * Pre-editing lint for Chinese technical docs.
 *
 * Purpose:
 * - Surface common "translation-unfriendly" risks BEFORE translation:
 *   ambiguous references, vague scope words, long run-on sentences,
 *   inconsistent terminology hints, missing units, and style risks.
 *
 * Usage:
 *   node scripts/preedit-lint.cjs --input ./doc.md --out-md ./issues.md --out-json ./issues.json --targets en,ja,ko,id --glossary ./glossary.csv
 */

const fs = require("fs");
const path = require("path");

function usage() {
  return [
    "preedit-lint.cjs",
    "",
    "Options:",
    "  --input <path>        Input Markdown/text file (Chinese source)",
    "  --out-md <path>       Output issues markdown (default: ./issues.md)",
    "  --out-json <path>     Output issues json (optional)",
    "  --targets <list>      Target languages: en,ja,ko,id (comma-separated, optional)",
    "  --glossary <path>     Glossary CSV for term consistency check (optional)",
    "  --max-sent-len <n>    Long sentence threshold in chars (default: 40)",
    "  --help, -h            Show help",
  ].join("\n");
}

function parseArgs(argv) {
  const out = {
    input: null,
    outMd: "issues.md",
    outJson: null,
    targets: [],
    glossary: null,
    maxSentLen: 40,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--input") out.input = argv[++i];
    else if (a === "--out-md") out.outMd = argv[++i];
    else if (a === "--out-json") out.outJson = argv[++i];
    else if (a === "--targets") out.targets = String(argv[++i] || "").split(",").map((s) => s.trim()).filter(Boolean);
    else if (a === "--glossary") out.glossary = argv[++i];
    else if (a === "--max-sent-len") out.maxSentLen = Number(argv[++i] || 40);
    else if (a === "--help" || a === "-h") out.help = true;
  }
  return out;
}

function readFileText(p) {
  return fs.readFileSync(path.resolve(process.cwd(), p), "utf8");
}

function stripCodeBlocks(md) {
  // Remove fenced code blocks; keep line count roughly stable by replacing with blanks.
  return md.replace(/```[\s\S]*?```/g, (m) => "\n".repeat(m.split("\n").length));
}

function isLikelyChineseLine(line) {
  return /[\u4e00-\u9fff]/.test(line);
}

function splitSentences(line) {
  // Simple splitter for Chinese tech prose.
  return String(line)
    .split(/(?<=[。！？；;])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (ch === '"') {
      if (inQuotes && next === '"') {
        cell += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (ch === "," && !inQuotes) {
      row.push(cell);
      cell = "";
      continue;
    }
    if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (ch === "\r" && next === "\n") i++;
      row.push(cell);
      const normalized = row.map((c) => c.trim());
      if (normalized.some((c) => c !== "")) rows.push(normalized);
      row = [];
      cell = "";
      continue;
    }
    cell += ch;
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    const normalized = row.map((c) => c.trim());
    if (normalized.some((c) => c !== "")) rows.push(normalized);
  }
  return rows;
}

function splitVariants(s) {
  return String(s || "")
    .split(/[|/；;、]/)
    .map((x) => x.trim())
    .filter(Boolean);
}

function pickFirst(obj, names) {
  for (const name of names) {
    if (obj[name] != null && String(obj[name]).trim() !== "") return String(obj[name]).trim();
  }
  return "";
}

function loadGlossary(glossaryPath) {
  const text = readFileText(glossaryPath);
  const rows = parseCsv(text);
  if (rows.length === 0) return [];

  const headers = rows[0].map((h) => String(h || "").trim().toLowerCase());
  const hasHeader = headers.some((h) =>
    [
      "preferred",
      "canonical",
      "term",
      "source",
      "zh",
      "zh-cn",
      "中文",
      "术语",
      "推荐术语",
      "aliases",
      "variants",
      "synonyms",
      "forbidden",
      "banned",
      "禁用词",
      "别名",
    ].includes(h)
  );

  const dataRows = hasHeader ? rows.slice(1) : rows;
  const entries = [];

  for (const raw of dataRows) {
    if (raw.every((c) => !String(c || "").trim())) continue;

    let preferred = "";
    let aliases = [];

    if (hasHeader) {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = raw[idx] || "";
      });
      preferred = pickFirst(obj, ["preferred", "canonical", "term", "source", "zh", "zh-cn", "中文", "术语", "推荐术语"]);
      const aliasRaw = pickFirst(obj, ["aliases", "variants", "synonyms", "forbidden", "banned", "禁用词", "别名"]);
      aliases = splitVariants(aliasRaw);
    } else {
      preferred = String(raw[0] || "").trim();
      aliases = splitVariants(raw[1] || "");
    }

    if (!preferred) continue;
    entries.push({
      preferred,
      aliases: aliases.filter((a) => a && a !== preferred),
    });
  }

  return entries;
}

function makeId() {
  return Math.random().toString(16).slice(2, 10);
}

function addIssue(issues, tag, lineNo, sentence, reason, suggestion) {
  issues.push({
    id: makeId(),
    tag,
    line: lineNo,
    sentence,
    reason,
    suggestion,
  });
}

function lintText(text, opts) {
  const issues = [];
  const lines = stripCodeBlocks(text).split("\n");
  const glossaryEntries = opts.glossary ? loadGlossary(opts.glossary) : [];

  const vagueScope = [
    "等",
    "相关",
    "对应",
    "适当",
    "一般",
    "通常",
    "基本",
    "大概",
    "可能",
    "或许",
    "建议",
    "注意",
    "确保",
    "必要时",
  ];
  const ambiguousRef = ["该", "其", "此", "上述", "相关"];

  // Simple term consistency hint:
  // If multiple variants appear, warn. This is heuristic only.
  const termFamilies = [
    { canonical: "任务", variants: ["任务", "作业", "Job"] },
    { canonical: "实例", variants: ["实例", "节点", "主机"] },
    { canonical: "控制台", variants: ["控制台", "Console", "管理台"] },
  ];

  // Gather seen variants.
  const seen = {};
  for (const fam of termFamilies) {
    seen[fam.canonical] = new Set();
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const lineNo = i + 1;
    if (!raw.trim()) continue;
    if (!isLikelyChineseLine(raw)) continue;
    if (/^\s*[-*+]\s+/.test(raw)) {
      // Keep bullets; still lint the text part.
    }

    for (const fam of termFamilies) {
      for (const v of fam.variants) {
        if (raw.includes(v)) seen[fam.canonical].add(v);
      }
    }

    for (const entry of glossaryEntries) {
      for (const alias of entry.aliases) {
        if (alias && raw.includes(alias)) {
          addIssue(
            issues,
            "TERM_INCONSISTENT",
            lineNo,
            raw.trim(),
            `检测到术语别名“${alias}”，建议统一为术语表推荐写法“${entry.preferred}”。`,
            `将“${alias}”统一替换为“${entry.preferred}”，并检查全文是否还有同类写法。`
          );
        }
      }
    }

    const sentences = splitSentences(raw);
    for (const s of sentences) {
      const sent = s;
      const sentLen = sent.length;

      // 1) Ambiguous references.
      for (const token of ambiguousRef) {
        if (sent.includes(token)) {
          // Reduce false positives by checking some patterns.
          if (/该(接口|配置|参数|实例|任务|页面|模块)/.test(sent)) continue;
          addIssue(
            issues,
            "AMBIGUOUS_REFERENCE",
            lineNo,
            sent,
            `包含指代词“${token}”，可能指代不明。`,
            "将指代替换为具体对象（例如：该配置项 -> 日志采集配置项）。"
          );
          break;
        }
      }

      // 2) Vague scope words.
      for (const w of vagueScope) {
        if (sent.includes(w)) {
          if (w === "等" && !/等(等|等同|等于)/.test(sent)) {
            addIssue(
              issues,
              "SCOPE",
              lineNo,
              sent,
              "使用“等”可能导致范围不清。",
              "列出完整列表，或改为“例如/包括”，并说明是否穷尽。"
            );
            break;
          }
          if (w === "相关") {
            addIssue(
              issues,
              "SCOPE",
              lineNo,
              sent,
              "使用“相关”可能缺少明确对象。",
              "明确对象与关系（例如：相关资源 -> 当前请求操作的目标资源）。"
            );
            break;
          }
          if (w === "必要时") {
            addIssue(
              issues,
              "SCOPE",
              lineNo,
              sent,
              "“必要时”条件不清。",
              "补充触发条件与判断标准（例如：当性能压力较大时）。"
            );
            break;
          }
        }
      }

      // 3) Long run-on sentences.
      const connectors = (sent.match(/[，,、且并以及同时然后之后当如果因此所以则]/g) || []).length;
      if (sentLen >= opts.maxSentLen && connectors >= 4) {
        addIssue(
          issues,
          "STEP_GAP",
          lineNo,
          sent,
          `句子较长（${sentLen} 字）且连接词较多，可能需要拆分并补齐条件/结果。`,
          "拆成多句或列表：条件前置 + 动作 + 预期结果。"
        );
      }

      // 4) Missing unit hints (very heuristic).
      // Find standalone numbers not followed by common units.
      const numberMatches = Array.from(sent.matchAll(/(\d+)(?!\s*(ms|s|秒|分钟|min|小时|h|天|%|MB|GB|TB|KiB|MiB|GiB|KB|bps|QPS|TPS|个|次|条|核|CPU))/g));
      if (numberMatches.length > 0 && /(\d{2,})/.test(sent)) {
        addIssue(
          issues,
          "SCOPE",
          lineNo,
          sent,
          "包含数字但可能缺单位或缺时区/口径说明。",
          "为数字补单位/口径（例如：30 秒、100 QPS、次日 00:00（时区））。"
        );
      }

      // 5) Target-specific reminders (lightweight).
      if (opts.targets.includes("en")) {
        if (/即可|并可|从而|以便/.test(sent)) {
          addIssue(
            issues,
            "TONE",
            lineNo,
            sent,
            "包含压缩表达（即可/并可等），英语翻译时容易歧义或缺主语。",
            "补主语与宾语，改成更明确的 SVO 表达。"
          );
        }
      }
      if (opts.targets.includes("ja") || opts.targets.includes("ko") || opts.targets.includes("id")) {
        if (/成语|一键|轻松|搞定|随便/.test(sent)) {
          addIssue(
            issues,
            "TONE",
            lineNo,
            sent,
            "包含口语/修辞词，可能降低日/韩/印尼语可译性。",
            "改为说明书风格：明确动作、对象与结果。"
          );
        }
      }
    }
  }

  // Term inconsistency summary.
  for (const fam of termFamilies) {
    const used = Array.from(seen[fam.canonical]);
    if (used.length >= 2) {
      addIssue(
        issues,
        "TERM_INCONSISTENT",
        0,
        used.join(" / "),
        `检测到术语可能混用：${used.join(" / ")}`,
        `建议在全文统一为一个中文术语（必要时首次出现加括注）。`
      );
    }
  }

  return issues;
}

function groupByTag(issues) {
  const grouped = {};
  for (const it of issues) {
    grouped[it.tag] = grouped[it.tag] || [];
    grouped[it.tag].push(it);
  }
  return grouped;
}

function toMarkdown(grouped, opts) {
  const tags = Object.keys(grouped).sort();
  const lines = [];
  lines.push("# 译前编辑问题清单");
  lines.push("");
  lines.push(`- targets: ${opts.targets.length ? opts.targets.join(",") : "(not specified)"}`);
  lines.push(`- glossary: ${opts.glossary || "(not provided)"}`);
  lines.push(`- max_sentence_len: ${opts.maxSentLen}`);
  lines.push("");
  for (const tag of tags) {
    lines.push(`## ${tag}`);
    lines.push("");
    for (const it of grouped[tag]) {
      const where = it.line ? `L${it.line}` : "GLOBAL";
      lines.push(`- ${where}: ${it.reason}`);
      lines.push(`  sentence: ${it.sentence}`);
      lines.push(`  suggestion: ${it.suggestion}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.input) {
    process.stdout.write(usage() + "\n");
    process.exit(args.help ? 0 : 2);
  }

  const text = readFileText(args.input);
  const issues = lintText(text, args);
  const grouped = groupByTag(issues);

  fs.writeFileSync(path.resolve(process.cwd(), args.outMd), toMarkdown(grouped, args), "utf8");
  process.stdout.write(`Wrote: ${args.outMd}\n`);

  if (args.outJson) {
    fs.writeFileSync(path.resolve(process.cwd(), args.outJson), JSON.stringify({ issues }, null, 2), "utf8");
    process.stdout.write(`Wrote: ${args.outJson}\n`);
  }

  process.stdout.write(`Total issues: ${issues.length}\n`);
}

main();

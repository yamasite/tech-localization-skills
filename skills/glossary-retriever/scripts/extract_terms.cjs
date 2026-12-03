#!/usr/bin/env node
/**
 * extract_terms.cjs
 *
 * 基于 adapter 的术语抽取与领域识别工具。
 *
 * 用法：
 *   # 列出所有可用 adapter
 *   node scripts/extract_terms.cjs --list-adapters
 *
 *   # 仅做领域识别：读取文件或 stdin，返回各 adapter 的命中分数
 *   node scripts/extract_terms.cjs --detect input.txt
 *   cat input.txt | node scripts/extract_terms.cjs --detect
 *
 *   # 抽取候选术语（adapter 选择必须经人工确认）：
 *   node scripts/extract_terms.cjs --adapter <id> --confirm-adapter input.txt
 *   node scripts/extract_terms.cjs --confirm-adapter input.txt   # 接受 auto-detect 的 top
 *
 * 重要约束：
 *   不论 --adapter 是否指定，脚本都会先打印 detect ranking 并要求 caller
 *   显式传 --confirm-adapter（兼容别名 --confirm-detect）才会执行抽取，
 *   否则以 exit code 3 退出。这是为了让 adapter 选择无法被静默错配 ——
 *   人或上游 Agent 必须先看到 ranking，再确认要不要继续。
 */

"use strict";

const fs = require("fs");
const path = require("path");

const ADAPTERS_DIR = path.resolve(__dirname, "..", "adapters");

function parseArgs(argv) {
  const out = {
    file: null,
    max: 200,
    adapter: null,
    detectOnly: false,
    listAdapters: false,
    confirmAdapter: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--max") out.max = Number(argv[++i] || out.max);
    else if (a === "--adapter") out.adapter = argv[++i];
    else if (a === "--detect") out.detectOnly = true;
    else if (a === "--list-adapters") out.listAdapters = true;
    // --confirm-adapter is the canonical name; --confirm-detect kept as alias.
    else if (a === "--confirm-adapter" || a === "--confirm-detect") {
      out.confirmAdapter = true;
    }
    else if (a === "-h" || a === "--help") out.help = true;
    else if (!a.startsWith("--") && !out.file) out.file = a;
  }
  return out;
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => (data += c));
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", reject);
  });
}

function listAdapters() {
  if (!fs.existsSync(ADAPTERS_DIR)) return [];
  return fs
    .readdirSync(ADAPTERS_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name !== "_template")
    .map((e) => e.name)
    .sort();
}

function parseKeywordsFile(filePath) {
  const out = { strong: [], weak: [], anti: [] };
  if (!fs.existsSync(filePath)) return out;
  const text = fs.readFileSync(filePath, "utf8");
  let bucket = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (/^#+\s*strong/i.test(line)) bucket = "strong";
    else if (/^#+\s*weak/i.test(line)) bucket = "weak";
    else if (/^#+\s*anti/i.test(line)) bucket = "anti";
    else if (/^-\s+/.test(line) && bucket) {
      const body = line.replace(/^-\s+/, "").split(/[（(]/)[0];
      const items = body
        .split(/[,，]/)
        .map((s) => s.trim())
        .filter(Boolean);
      out[bucket].push(...items);
    }
  }
  return out;
}

function loadAdapter(id) {
  const dir = path.join(ADAPTERS_DIR, id);
  if (!fs.existsSync(dir)) return null;
  return {
    id,
    dir,
    keywords: parseKeywordsFile(path.join(dir, "keywords.md")),
  };
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Word-boundary aware matcher. ASCII alphanumerics on either edge of the term
// must NOT be adjacent to another ASCII word character — otherwise short
// acronyms like "IL" would be matched inside "BUIDL", "UTIL", "RAIL", "HODL".
// Non-ASCII edges (e.g. CJK) skip the boundary so Chinese/Japanese terms still
// match by substring (where word boundaries are not meaningful).
const _termRegexCache = new Map();
function termRegex(term, flags = "gi") {
  const key = flags + ":" + term;
  const hit = _termRegexCache.get(key);
  if (hit) return hit;
  const esc = escapeRegex(term);
  const left = /^[A-Za-z0-9]/.test(term) ? "(?<![A-Za-z0-9_])" : "";
  const lastChar = term[term.length - 1];
  const right = /[A-Za-z0-9]/.test(lastChar) ? "(?![A-Za-z0-9_])" : "";
  const re = new RegExp(left + esc + right, flags);
  _termRegexCache.set(key, re);
  return re;
}

function termHasMatch(text, term) {
  if (!term) return false;
  const re = termRegex(term, "i");
  return re.test(text);
}

function countHits(text, keywords) {
  const hits = { strong: [], weak: [], anti: [] };
  for (const k of ["strong", "weak", "anti"]) {
    for (const kw of keywords[k]) {
      if (!kw) continue;
      if (termHasMatch(text, kw)) hits[k].push(kw);
    }
  }
  return hits;
}

function scoreAdapter(hits) {
  return hits.strong.length * 3 + hits.weak.length * 1 - hits.anti.length * 2;
}

function detect(text) {
  const results = [];
  for (const id of listAdapters()) {
    const ad = loadAdapter(id);
    if (!ad) continue;
    const hits = countHits(text, ad.keywords);
    const score = scoreAdapter(hits);
    results.push({
      adapter: id,
      score,
      strong: hits.strong,
      weak: hits.weak,
      anti: hits.anti,
    });
  }
  results.sort((a, b) => b.score - a.score || a.adapter.localeCompare(b.adapter));
  return results;
}

function uniq(arr) {
  const seen = new Set();
  const out = [];
  for (const x of arr) {
    const k = x.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(x);
  }
  return out;
}

const STOPWORDS = new Set([
  "and", "or", "the", "with", "from", "this", "that", "for", "our", "you",
  "are", "was", "were", "have", "has", "had", "but", "not", "all", "any",
  "系统", "功能", "用户", "使用", "进行", "支持", "提供", "可以", "以及",
  "通过", "我们", "这个", "那个", "应该", "需要", "相关", "对应",
]);

function contextWindow(text, term, radius = 80) {
  const re = termRegex(term, "i");
  const m = re.exec(text);
  if (!m) return null;
  const idx = m.index;
  const start = Math.max(0, idx - radius);
  const end = Math.min(text.length, idx + m[0].length + radius);
  let snippet = text.slice(start, end).replace(/\s+/g, " ").trim();
  if (start > 0) snippet = "…" + snippet;
  if (end < text.length) snippet = snippet + "…";
  return snippet;
}

function countOccurrences(text, term) {
  if (!term) return 0;
  const re = termRegex(term, "gi");
  let n = 0;
  while (re.exec(text) !== null) n++;
  return n;
}

function hitAdapters(term, adaptersIndex) {
  const low = term.toLowerCase();
  const hits = [];
  for (const ad of adaptersIndex) {
    if (ad.keywords.strong.some((k) => k.toLowerCase() === low)) hits.push({ adapter: ad.id, bucket: "strong" });
    else if (ad.keywords.weak.some((k) => k.toLowerCase() === low)) hits.push({ adapter: ad.id, bucket: "weak" });
  }
  return hits;
}

function extractCandidates(text, adapterKeywords) {
  const candidates = [];

  const acr = text.match(/\b[A-Z][A-Z0-9]{1,7}\b/g);
  if (acr) candidates.push(...acr);

  const hy = text.match(/\b[A-Za-z][A-Za-z0-9]+(?:[-/][A-Za-z0-9]+)+\b/g);
  if (hy) candidates.push(...hy);

  const camel = text.match(/\b[A-Z][a-z]+(?:[A-Z][a-z]+){1,}\b/g);
  if (camel) candidates.push(...camel);

  // Title-cased multi-word phrases (e.g. "Intent Recognition", "Tool Set",
  // "Function Calling"). 2–4 capitalised words separated by spaces.
  const titlePhrase = text.match(
    /\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3}\b/g,
  );
  if (titlePhrase) candidates.push(...titlePhrase);

  // CJK token recall: contiguous Han / Hiragana / Katakana runs of length 2–6.
  // Reject phrases that start or end with common CJK function words to avoid
  // catching sentence noise like "对于复杂会话由" or "我们使用".
  const cjk = text.match(
    /[\u4E00-\u9FFF\u3040-\u30FF\uFF66-\uFF9F]{2,6}/g,
  );
  if (cjk) {
    const cjkEdgeReject = /^[的与或和在由是对把被这那我你他她它们之以及但若如则等就也很又再]|[的与或和在由是对把被这那我你他她它之以及但若如则等就也很又再]$/;
    for (const c of cjk) {
      if (cjkEdgeReject.test(c)) continue;
      candidates.push(c);
    }
  }

  if (adapterKeywords) {
    for (const k of ["strong", "weak"]) {
      for (const kw of adapterKeywords[k]) {
        if (!kw) continue;
        if (termHasMatch(text, kw)) candidates.push(kw);
      }
    }
  }

  return uniq(candidates)
    .filter((t) => t.length >= 2)
    .filter((t) => !STOPWORDS.has(t.toLowerCase()));
}

function scoreTerm(t, adapterKeywords) {
  let s = 0;
  if (/^[A-Z][A-Z0-9]{1,7}$/.test(t)) s += 3;
  if (/[A-Za-z].*[-/].*[A-Za-z]/.test(t)) s += 2;
  if (/[A-Z][a-z]+[A-Z]/.test(t)) s += 2;
  // Multi-word Title Case phrases ("Intent Recognition") are typically real
  // technical terms and should not be penalised for length.
  if (/^[A-Z][a-z]+(?:\s+[A-Z][a-z]+)+$/.test(t)) s += 3;
  if (/\d/.test(t)) s += 1;
  // Penalise only obvious sentence fragments, not legitimate multi-word terms.
  if (t.length >= 30) s -= 1;
  if (adapterKeywords) {
    const low = t.toLowerCase();
    if (adapterKeywords.strong.some((k) => k.toLowerCase() === low)) s += 5;
    else if (adapterKeywords.weak.some((k) => k.toLowerCase() === low)) s += 2;
  }
  return s;
}

function printHelp() {
  console.log(
    [
      "用法:",
      "  node scripts/extract_terms.cjs --list-adapters",
      "  node scripts/extract_terms.cjs --detect [file]",
      "  node scripts/extract_terms.cjs --adapter <id> --confirm-adapter [file]",
      "  node scripts/extract_terms.cjs --confirm-adapter [file]",
      "",
      "说明:",
      "  无论是 --adapter 显式指定还是脚本 auto-detect，都必须显式传",
      "  --confirm-adapter（兼容别名 --confirm-detect）才会执行抽取；",
      "  否则脚本只打印 detect ranking 并以 exit code 3 退出，",
      "  以避免 adapter 选择被静默错配。",
    ].join("\n"),
  );
}

async function main() {
  try {
    const args = parseArgs(process.argv);

    if (args.help) {
      printHelp();
      return;
    }

    if (args.listAdapters) {
      const ids = listAdapters();
      process.stdout.write(JSON.stringify({ count: ids.length, adapters: ids }, null, 2) + "\n");
      return;
    }

    const text = args.file ? fs.readFileSync(args.file, "utf8") : await readStdin();

    if (args.detectOnly) {
      const results = detect(text);
      process.stdout.write(
        JSON.stringify({ top: results[0] ? results[0].adapter : "unknown", results }, null, 2) + "\n",
      );
      return;
    }

    const userSpecifiedAdapter = !!args.adapter;
    let adapterId = args.adapter;
    let detectedResults = null;

    // Always run detect so the user has a ranking to compare their choice
    // against — both auto-pick and user-specified paths must pass through
    // human confirmation before extraction proceeds.
    detectedResults = detect(text);

    if (!adapterId) {
      const top = detectedResults[0];
      if (top && top.score >= 3) adapterId = top.adapter;
    }

    // Human confirmation gate. The single biggest source of mis-classification
    // is silently committing to an adapter — whether auto-picked OR explicitly
    // passed by the caller without seeing the detect ranking. Print the
    // candidate and the top ranking, then require an explicit opt-in via
    // --confirm-adapter (alias: --confirm-detect for back-compat).
    //
    // IMPORTANT: when this gate trips, the upstream Agent MUST surface the
    // confirmation request to the human user verbatim — including the
    // candidate adapter, the top-5 ranking and the exact re-run command.
    // We make that explicit in two ways so a sloppy caller cannot swallow
    // the signal silently:
    //   1. A visible banner on stderr that says "ACTION REQUIRED" and
    //      "the calling Agent must show this message to the human user".
    //   2. A structured `{event:"adapter_confirmation_required", ...}` JSON
    //      object on stdout, so programmatic callers can detect the event
    //      without parsing free-form text.
    if (!args.confirmAdapter) {
      const ranking = detectedResults.slice(0, 5).map((r) => ({
        adapter: r.adapter,
        score: r.score,
        strong: r.strong.length,
        weak: r.weak.length,
        anti: r.anti.length,
      }));
      const candidate = userSpecifiedAdapter
        ? { source: "user-specified", adapter: args.adapter }
        : { source: "auto-detected", adapter: adapterId || null };
      const rerunCmds = [
        "node scripts/extract_terms.cjs --adapter <id> --confirm-adapter <input>",
        "node scripts/extract_terms.cjs --confirm-adapter <input>",
      ];

      const banner = [
        "============================================================",
        "  ACTION REQUIRED: adapter selection needs human confirmation",
        "  The calling Agent MUST show this message to the human user",
        "  before re-running with --confirm-adapter.",
        "============================================================",
      ];

      const lines = [
        ...banner,
        "",
        userSpecifiedAdapter
          ? `Reason: you passed --adapter ${args.adapter}, but adapter`
          : "Reason: no --adapter was passed; the script auto-detected an",
        userSpecifiedAdapter
          ? "selection must always pass through human review before extraction."
          : "adapter, but it must be confirmed by a human before extraction.",
        "",
        userSpecifiedAdapter
          ? `Requested adapter: ${args.adapter}`
          : `Auto-detected top: ${adapterId || "unknown"}`,
        "",
        "Detect ranking (top 5) for comparison:",
        ...ranking.map(
          (r, i) =>
            `  ${i + 1}. ${r.adapter}  score=${r.score}  ` +
            `strong=${r.strong} weak=${r.weak} anti=${r.anti}`,
        ),
        "",
        "Once the human user has reviewed the ranking, re-run with one of:",
        ...rerunCmds.map((c) => `  ${c}`),
        "",
        "Run `node scripts/extract_terms.cjs --list-adapters` to see all adapter ids.",
        "",
      ];
      process.stderr.write(lines.join("\n"));

      // Structured event on stdout so non-interactive callers (Agents,
      // CI pipelines, wrappers) can reliably detect this state.
      const event = {
        event: "adapter_confirmation_required",
        message:
          "Adapter selection requires human confirmation. The calling Agent " +
          "MUST surface this prompt to the human user before re-running.",
        candidate,
        ranking,
        rerun_examples: rerunCmds,
      };
      process.stdout.write(JSON.stringify(event, null, 2) + "\n");
      process.exit(3);
    }

    const adapter = adapterId ? loadAdapter(adapterId) : null;
    if (adapterId && !adapter) {
      process.stderr.write(`Unknown adapter: ${adapterId}\n`);
      process.exit(2);
    }

    const allAdapters = listAdapters().map(loadAdapter).filter(Boolean);

    const kw = adapter ? adapter.keywords : null;
    const terms = extractCandidates(text, kw)
      .map((t) => {
        const cross = hitAdapters(t, allAdapters);
        return {
          term: t,
          score: scoreTerm(t, kw),
          count: countOccurrences(text, t),
          context: contextWindow(text, t),
          hit_adapters: cross,
          needs_clarification: cross.length >= 2,
        };
      })
      .sort((a, b) => b.score - a.score || b.count - a.count || a.term.localeCompare(b.term))
      .slice(0, Number.isFinite(args.max) ? args.max : 200);

    process.stdout.write(
      JSON.stringify(
        {
          adapter: adapterId || "unknown",
          detect: detectedResults ? detectedResults.slice(0, 3) : undefined,
          count: terms.length,
          terms,
        },
        null,
        2,
      ) + "\n",
    );
  } catch (err) {
    process.stderr.write(`Failure: ${err && err.message ? err.message : String(err)}\n`);
    process.exit(1);
  }
}

main();

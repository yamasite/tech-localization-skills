#!/usr/bin/env node
/**
 * verify_terms.cjs
 *
 * 为一组"未命中本地 glossary"的术语生成"待核验任务单"：
 *   - 读取 adapter 的 ADAPTER.md §6 Sources，解析权威域名
 *   - 对每个术语构造推荐查询（含 site: 限定的官方文档、去噪的维基百科）
 *   - 输出 JSON，供 Agent 用 WebSearch/WebFetch 工具真正执行
 *
 * 脚本**不发网络请求**；只做数据整理与查询构造。
 * 实际的抓取 / 中日韩译名抽取由模型在运行时完成。
 *
 * 用法：
 *   # 给单个 term 生成核验清单
 *   node scripts/verify_terms.cjs --adapter data-ai --term RAG
 *
 *   # 批量：传一个 JSON 文件（来自 extract_terms.cjs 的输出或手写）
 *   #   [{"term":"Lumen"},{"term":"Nanite"}]
 *   node scripts/verify_terms.cjs --adapter game-dev --input terms.json
 *
 *   # 列出某 adapter 的权威域名
 *   node scripts/verify_terms.cjs --adapter fintech-payments --list-sources
 *
 *   # 支持的语种（--langs 可逗号分隔子集）
 *   #   zh      = 简体中文 (zh-CN)
 *   #   zh-tw   = 繁体中文 (zh-TW) —— 必须单独查询，不能用 zh 机转
 *   #   en      = 英语
 *   #   ja      = 日语
 *   #   ko      = 韩语
 *   #   id      = 印尼语
 *   # 默认 --langs zh,zh-tw,en,ja,ko,id
 */

"use strict";

const fs = require("fs");
const path = require("path");

const ADAPTERS_DIR = path.resolve(__dirname, "..", "adapters");

function parseArgs(argv) {
  const out = {
    adapter: null,
    term: null,
    input: null,
    listSources: false,
    langs: ["zh", "zh-tw", "en", "ja", "ko", "id"],
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--adapter") out.adapter = argv[++i];
    else if (a === "--term") out.term = argv[++i];
    else if (a === "--input") out.input = argv[++i];
    else if (a === "--list-sources") out.listSources = true;
    else if (a === "--langs") out.langs = (argv[++i] || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    else if (a === "-h" || a === "--help") out.help = true;
  }
  return out;
}

function loadAdapterDoc(id) {
  const file = path.join(ADAPTERS_DIR, id, "ADAPTER.md");
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8");
}

function parseSources(md) {
  // 抽取 "## 6. Sources" 小节里的 URL
  const sectionMatch = md.match(/##\s*6\.\s*Sources[\s\S]*?(?=\n##\s|\n$|$)/);
  if (!sectionMatch) return [];
  const section = sectionMatch[0];
  const urls = section.match(/https?:\/\/[^\s)）】>]+/g) || [];
  // 取 domain
  const seen = new Set();
  const out = [];
  for (const u of urls) {
    try {
      const host = new URL(u).host.replace(/^www\./, "");
      if (seen.has(host)) continue;
      seen.add(host);
      out.push({ domain: host, url: u });
    } catch {}
  }
  return out;
}

function buildQueries(term, adapterId, sources, langs) {
  const qs = [];
  const siteList = sources
    .slice(0, 6)
    .map((s) => `site:${s.domain}`)
    .join(" OR ");

  // 1. 官方文档优先
  if (siteList) {
    qs.push({
      purpose: "official-doc",
      query: `"${term}" (${siteList})`,
      note: "限定在该 adapter 的权威域名；命中则 confidence=high",
    });
  }

  // 2. 找中文对照（简体）
  if (langs.includes("zh")) {
    qs.push({
      purpose: "zh-translation",
      query: `"${term}" 中文 文档`,
      note: "查官方或主流厂商的简体中文译法",
    });
    qs.push({
      purpose: "zh-wikipedia",
      query: `"${term}" site:zh.wikipedia.org`,
      note: "维基百科中文条目；可拿到 interlanguage links",
    });
  }

  // 2b. 繁体中文对照（台湾/香港）—— 必须单独查，不能用简体机转
  if (langs.includes("zh-tw")) {
    qs.push({
      purpose: "zh-tw-official",
      query: `"${term}" (site:developer.apple.com/tw OR site:learn.microsoft.com/zh-tw OR site:cloud.google.com/zh-tw OR site:developers.google.com/?hl=zh-tw)`,
      note: "优先官方台湾站点，覆盖 Apple / Microsoft / Google 本地化术语",
    });
    qs.push({
      purpose: "zh-tw-wikipedia",
      query: `"${term}" site:zh.wikipedia.org zh-tw`,
      note: "维基百科繁体 variant；IT 术语台湾用语差异较大，不可用简体机转",
    });
    qs.push({
      purpose: "zh-tw-translation",
      query: `"${term}" 繁體 台灣 OR 香港`,
      note: "兜底：台湾 / 香港 IT 社群译法（iThome、鐵人賽、mozilla.org.tw 等）",
    });
  }

  // 3. 日文对照
  if (langs.includes("ja")) {
    qs.push({
      purpose: "ja-translation",
      query: `"${term}" 日本語 OR カタカナ`,
      note: "查日文片假名写法或日文译名",
    });
    qs.push({
      purpose: "ja-wikipedia",
      query: `"${term}" site:ja.wikipedia.org`,
      note: "维基百科日文条目",
    });
  }

  // 4. 韩文对照
  if (langs.includes("ko")) {
    qs.push({
      purpose: "ko-translation",
      query: `"${term}" 한국어 OR 번역`,
      note: "查韩文译名或借词写法",
    });
    qs.push({
      purpose: "ko-wikipedia",
      query: `"${term}" site:ko.wikipedia.org`,
      note: "维基百科韩文条目",
    });
  }

  // 4b. 印尼语对照 —— 印尼 IT 圈大量保留英文借词，需专门查官方 -id 站点
  if (langs.includes("id")) {
    qs.push({
      purpose: "id-official",
      query: `"${term}" (site:cloud.google.com/?hl=id OR site:learn.microsoft.com/id-id OR site:developers.google.com/?hl=id OR site:firebase.google.com/?hl=id)`,
      note: "优先官方印尼站点；若返回原文未替换则表明是保留英文借词",
    });
    qs.push({
      purpose: "id-wikipedia",
      query: `"${term}" site:id.wikipedia.org`,
      note: "维基百科印尼语条目",
    });
    qs.push({
      purpose: "id-translation",
      query: `"${term}" bahasa Indonesia OR terjemahan`,
      note: "兜底：印尼技术博客译法",
    });
  }

  // 5. 定义 / 是什么
  qs.push({
    purpose: "definition",
    query: `"${term}" ${adapterId} definition OR meaning`,
    note: "当缩写或含义不清时优先跑这一条",
  });

  return qs;
}

function confidenceRule(sources) {
  return {
    high: `命中 ${sources.slice(0, 3).map((s) => s.domain).join(" / ")} 等 adapter 权威域名中的至少 1 个官方页面；或被 ≥ 2 条独立来源一致支持`,
    medium: `仅在非白名单但可信来源（维基百科、主流厂商博客）出现，或中日韩译名只有 1 条来源支持`,
    low: `仅在社区博客 / 论坛出现，或不同来源给出互相冲突的译法，需要向用户追问`,
  };
}

function printHelp() {
  console.log(
    [
      "用法:",
      "  node scripts/verify_terms.cjs --adapter <id> --term <TERM>",
      "  node scripts/verify_terms.cjs --adapter <id> --input <terms.json>",
      "  node scripts/verify_terms.cjs --adapter <id> --list-sources",
      "  --langs zh,en,ja,ko    # 默认全部四语",
    ].join("\n"),
  );
}

function readInputTerms(file) {
  const text = fs.readFileSync(file, "utf8");
  const j = JSON.parse(text);
  if (Array.isArray(j)) return j.map((e) => (typeof e === "string" ? { term: e } : e));
  if (j && Array.isArray(j.terms)) return j.terms;
  throw new Error("Input JSON must be an array or have { terms: [...] }");
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help) return printHelp();
  if (!args.adapter) {
    process.stderr.write("--adapter is required\n");
    process.exit(2);
  }

  const md = loadAdapterDoc(args.adapter);
  if (!md) {
    process.stderr.write(`Unknown adapter: ${args.adapter}\n`);
    process.exit(2);
  }

  const sources = parseSources(md);

  if (args.listSources) {
    process.stdout.write(
      JSON.stringify({ adapter: args.adapter, count: sources.length, sources }, null, 2) + "\n",
    );
    return;
  }

  let terms = [];
  if (args.term) terms.push({ term: args.term });
  else if (args.input) terms = readInputTerms(args.input);
  else {
    process.stderr.write("either --term or --input is required\n");
    process.exit(2);
  }

  const plans = terms.map((t) => ({
    term: t.term,
    adapter: args.adapter,
    context: t.context || null,
    queries: buildQueries(t.term, args.adapter, sources, args.langs),
  }));

  process.stdout.write(
    JSON.stringify(
      {
        adapter: args.adapter,
        sources,
        confidence_rule: confidenceRule(sources),
        write_back: {
          file: `adapters/${args.adapter}/glossary.auto.md`,
          schema: "复用 glossary.md 表头；自动写回条目在 `#` 列前加 `(auto)` 前缀，便于人工 review",
          append_only: true,
        },
        count: plans.length,
        plans,
      },
      null,
      2,
    ) + "\n",
  );
}

main();

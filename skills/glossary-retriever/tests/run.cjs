#!/usr/bin/env node
/**
 * tests/run.cjs
 *
 * Self-contained smoke tests for extract_terms.cjs covering:
 *   1. Word-boundary fix: BUIDL/HODL/UTIL/RAIL must NOT make blockchain-web3
 *      score on IL substring.
 *   2. Word-boundary positive: real `IL` token in DeFi prose still matches.
 *   3. Recall: CJK + Title Case multi-word phrases reach the candidate list.
 *   4. Cross-domain: devops-infra wins over multimedia for k8s prose.
 *   5. Confirmation gate: default and --adapter-only paths exit 3, while
 *      --confirm-adapter (and the alias --confirm-detect) allow extraction.
 *
 * Run:  node tests/run.cjs
 */

"use strict";

const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SCRIPT = path.join(ROOT, "scripts", "extract_terms.cjs");
const FIX = path.join(__dirname, "fixtures");

let passed = 0;
let failed = 0;

function run(args) {
  const r = spawnSync("node", [SCRIPT, ...args], { encoding: "utf8" });
  return { code: r.status, stdout: r.stdout || "", stderr: r.stderr || "" };
}

function parseStdoutJson(out) {
  try { return JSON.parse(out); } catch { return null; }
}

function check(name, ok, detail) {
  if (ok) {
    console.log(`  PASS  ${name}`);
    passed++;
  } else {
    console.log(`  FAIL  ${name}`);
    if (detail) console.log("        " + detail);
    failed++;
  }
}

function header(title) {
  console.log("\n" + title);
}

// --- Case 1 -----------------------------------------------------------------
header("Case 1: BUIDL/HODL/UTIL/RAIL must NOT trigger blockchain-web3 (IL substring)");
{
  const fx = path.join(FIX, "01_negative_substring.txt");
  const r = run(["--detect", fx]);
  const j = parseStdoutJson(r.stdout);
  const top = j && j.top;
  const bcw3 = j && j.results.find((x) => x.adapter === "blockchain-web3");
  check("exit 0", r.code === 0, `code=${r.code}`);
  check("top adapter is prompt-agent-engineering", top === "prompt-agent-engineering", `top=${top}`);
  check("blockchain-web3 score == 0", bcw3 && bcw3.score === 0, `score=${bcw3 && bcw3.score}`);
  check("blockchain-web3 strong hits empty", bcw3 && bcw3.strong.length === 0, `strong=${JSON.stringify(bcw3 && bcw3.strong)}`);
}

// --- Case 2 -----------------------------------------------------------------
header("Case 2: Real `IL` token in DeFi prose still matches blockchain-web3");
{
  const fx = path.join(FIX, "02_positive_il.txt");
  const r = run(["--detect", fx]);
  const j = parseStdoutJson(r.stdout);
  const top = j && j.top;
  const bcw3 = j && j.results.find((x) => x.adapter === "blockchain-web3");
  check("exit 0", r.code === 0);
  check("top adapter is blockchain-web3", top === "blockchain-web3", `top=${top}`);
  check("blockchain-web3 strong hits include IL", bcw3 && bcw3.strong.includes("IL"), `strong=${JSON.stringify(bcw3 && bcw3.strong)}`);
  check("blockchain-web3 strong hits include impermanent loss", bcw3 && bcw3.strong.includes("impermanent loss"));
}

// --- Case 3 -----------------------------------------------------------------
header("Case 3: CJK + Title Case multi-word phrases recalled");
{
  const fx = path.join(FIX, "03_cjk_recall.txt");
  const r = run(["--adapter", "prompt-agent-engineering", "--confirm-adapter", fx]);
  const j = parseStdoutJson(r.stdout);
  const terms = (j && j.terms || []).map((t) => t.term);
  check("exit 0", r.code === 0, `code=${r.code} stderr=${r.stderr.slice(0, 200)}`);
  for (const t of [
    "Intent Recognition",
    "Tool Set",
    "Function Calling",
    "Tool Calling",
    "System Prompt",
    "意图识别",
    "工作空间",
    "指令遵循",
    "Instruction Loss",
  ]) {
    check(`recalls "${t}"`, terms.includes(t), `terms[0..15]=${JSON.stringify(terms.slice(0, 15))}`);
  }
}

// --- Case 4 -----------------------------------------------------------------
header("Case 4: k8s prose -> devops-infra > multimedia");
{
  const fx = path.join(FIX, "04_crossdomain.txt");
  const r = run(["--detect", fx]);
  const j = parseStdoutJson(r.stdout);
  const devops = j && j.results.find((x) => x.adapter === "devops-infra");
  const mm = j && j.results.find((x) => x.adapter === "multimedia");
  check("exit 0", r.code === 0);
  check("devops-infra score > multimedia score",
    devops && mm && devops.score > mm.score,
    `devops=${devops && devops.score} multimedia=${mm && mm.score}`);
  check("top adapter is devops-infra", j && j.top === "devops-infra", `top=${j && j.top}`);
}

// --- Case 5 -----------------------------------------------------------------
header("Case 5: Confirmation gate behavior");
{
  const fx = path.join(FIX, "01_negative_substring.txt");

  const a = run([fx]);
  check("A) no flags -> exit 3", a.code === 3, `code=${a.code}`);
  check("A) stderr mentions 'auto-detected'", /auto-detected/i.test(a.stderr));
  check("A) stderr has ACTION REQUIRED banner", /ACTION REQUIRED/.test(a.stderr));
  check("A) stderr tells Agent to show message to user",
    /MUST show this message to the human user/i.test(a.stderr));
  // Structured event payload on stdout.
  const aEvt = parseStdoutJson(a.stdout);
  check("A) stdout JSON event = adapter_confirmation_required",
    aEvt && aEvt.event === "adapter_confirmation_required",
    `stdout=${a.stdout.slice(0, 80)}`);
  check("A) stdout event candidate.source = auto-detected",
    aEvt && aEvt.candidate && aEvt.candidate.source === "auto-detected");
  check("A) stdout event ranking is non-empty array",
    aEvt && Array.isArray(aEvt.ranking) && aEvt.ranking.length > 0);
  check("A) stdout event has rerun_examples",
    aEvt && Array.isArray(aEvt.rerun_examples) && aEvt.rerun_examples.length >= 1);

  const b = run(["--adapter", "prompt-agent-engineering", fx]);
  check("B) --adapter without confirm -> exit 3", b.code === 3, `code=${b.code}`);
  check("B) stderr mentions 'you passed --adapter'", /you passed --adapter/i.test(b.stderr));

  const c = run(["--adapter", "prompt-agent-engineering", "--confirm-adapter", fx]);
  const cj = parseStdoutJson(c.stdout);
  check("C) --adapter + --confirm-adapter -> exit 0", c.code === 0, `code=${c.code} stderr=${c.stderr.slice(0,200)}`);
  check("C) stdout has selected adapter", cj && cj.adapter === "prompt-agent-engineering");

  const d = run(["--confirm-adapter", fx]);
  const dj = parseStdoutJson(d.stdout);
  check("D) only --confirm-adapter -> exit 0", d.code === 0, `code=${d.code}`);
  check("D) auto-detect picked prompt-agent-engineering", dj && dj.adapter === "prompt-agent-engineering");

  const e = run(["--adapter", "cloud-services", "--confirm-detect", fx]);
  const ej = parseStdoutJson(e.stdout);
  check("E) legacy alias --confirm-detect still works", e.code === 0 && ej && ej.adapter === "cloud-services", `code=${e.code}`);
}

// --- Summary ----------------------------------------------------------------
console.log("\n--- Summary ---");
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
process.exit(failed === 0 ? 0 : 1);

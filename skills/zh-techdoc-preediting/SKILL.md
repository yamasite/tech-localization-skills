---
name: zh-techdoc-preediting
description: 中文技术文档译前编辑（Pre-editing）规则与示例库。用于将中文技术文档在翻译前改写为更清晰、可机器翻译、对齐术语且低歧义的中文源文，面向目标语英语、日语、韩语、印尼语，输出可直接交付翻译的“译前编辑版”与问题清单。
---

# Skill：中文技术文档译前编辑（面向英/日/韩/印尼语）

本 Skill 面向“中文技术文档 -> 英语/日语/韩语/印尼语”的翻译链路，提供可执行的译前编辑策略：

- 把中文源文改写成更少歧义、更强结构、更一致术语、更易被翻译工具处理的版本
- 输出“译前编辑后中文稿 + 变更说明 + 待澄清问题清单”，减少后续翻译返工与 LQA 误差

## 交付物

- `preedited.md` / `preedited.txt`: 译前编辑后的中文
- `issues.md`: 问题清单（缺主语、指代不明、步骤缺条件、术语不一致、单位缺失等）
- `diff-notes.md`: 关键改写说明（便于作者确认与回溯）

## 工作流（强制）

1. 明确目标语：`en` / `ja` / `ko` / `id`（可多选）
2. 收集上下文：产品名、功能名、受众（研发/运维/客户）、术语表（如有）、格式约束（Markdown/HTML/AsciiDoc）
3. 先做“通用译前编辑”：
   - 消歧义（主语/宾语/指代/范围）
   - 结构化（列表化、步骤化、条件与结果对齐）
   - 术语统一（同一概念同一词）
   - 格式安全（代码/命令/占位符/路径不改）
4. 再做“目标语定制优化”（按语言差异）：
   - 英语：更强的主语与 SVO；减少话题省略；动词化；避免并列歧义
   - 日语：切短句；避免多重修饰；避免“该/其/上述”；把条件写清
   - 韩语：主语/宾语与因果更显式；避免名词堆叠；统一敬体/文体
   - 印尼语：时间与施事更显式；避免中文式抽象名词堆叠；减少成语与隐喻
5. 输出三件套：`preedited` + `issues` + `diff-notes`

## 核心规则入口

按需阅读以下参考文件：

- 通用规则（必须）：[rules-general.md](references/rules-general.md)
- 按目标语策略（必须，按需选择）：[rules-by-target-language.md](references/rules-by-target-language.md)
- 丰富示例库（含译前编辑结果与对应译文，强烈建议先扫一遍再动手）：[examples.md](references/examples.md)

## 输出模板（建议）

在 `issues.md` 中按以下标签归类，便于审阅与闭环：

- `AMBIGUOUS_SUBJECT`: 主语缺失或变化
- `AMBIGUOUS_REFERENCE`: 指代不明（该/其/此/上述/相关）
- `SCOPE`: 范围不清（是否包含/是否必选/默认值）
- `TERM_INCONSISTENT`: 术语不一致
- `STEP_GAP`: 步骤缺条件/缺结果/缺回滚
- `FORMAT_SAFE`: 代码/命令/路径/变量需保护
- `TONE`: 文体不一致（书面/口语/敬体）

## 边界与禁改项

- 不改：代码块、命令、参数名、JSON key、URL、路径、占位符（如 `{name}`、`%s`）、标识符
- 不擅自补：未给出的产品事实、默认值、限制条件。缺信息要进入 `issues.md`
- 不“润色式改写”：译前编辑以“可翻译、可对齐、可验收”为目标，而非文学表达

## 何时不用本 Skill

- 纯营销文案/品牌广告（需要创意改写，不是可翻译源文优化）
- 纯代码（无需翻译或应以注释/README 规则处理）

## 资源

- `references/`：规则与示例库
- `scripts/preedit-lint.cjs`：译前编辑风险点扫描（自动生成 `issues.md` / `issues.json`）

## 快速命令

对中文技术文档先跑一遍风险点扫描，再进入人工译前编辑：

```bash
node scripts/preedit-lint.cjs --input ./source.md --out-md ./issues.md --out-json ./issues.json --targets en,ja,ko,id --glossary ./assets/sample-glossary.csv
```

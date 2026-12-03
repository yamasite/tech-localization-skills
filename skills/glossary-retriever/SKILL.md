---
name: glossary-retriever
version: 1.0.2
description: 跨领域术语提取与 6 语种术语表生成（简体中文 / 繁体中文 / 英语 / 日语 / 韩语 / 印尼语），采用可插拔 Adapter 架构 + 三层查找（内置表 / 项目表 / 在线检索）。用于从中/英文档（PRD、用户手册、官方博客、论文、RFC）里抽取领域术语，按 adapter 给出标准译法、歧义澄清与可核验来源。内置 18 个 adapter：AR/VR、云服务（IaaS/PaaS/SaaS）、开发者工具、数据与 AI、安全与身份、可观测性、金融支付、DevOps 基础设施、Prompt/Agent 工程、多媒体、游戏开发、数据库、网络与协议、前端 Web、移动原生、测试与 QA、数据分析与增长、区块链/Web3；对内置词表未覆盖的长尾术语，自动构造"官方文档 + 维基百科"检索计划（含 zh-TW 台湾官方站 / id 印尼 localized 站），由 Agent 用 WebSearch/WebFetch 核验后写回 `glossary.auto.md`。
---

# 术语提取与翻译（Glossary Retriever）

## Overview

从中/英文档中提取"领域术语"（专有名词、缩写、硬件/协议/格式/API 等），并输出简体中文 / 繁体中文 / 英语 / 日语 / 韩语 / 印尼语共 6 语种术语表。

本 Skill 的独特价值不是"会翻译"——而是：

1. **先判断领域**：文本在讲云服务还是游戏引擎？RAG 还是支付？同一个词（`agent` / `instance` / `authorization` / `stream`）在不同领域译法截然不同。
2. **再用领域知识给译法**：每个领域有自己的官方译名惯例、保留英文的约定、禁用译法。
3. **再给可核验来源**：命中 RFC / ISO / 厂商官方文档的给 `high`，社区转述给 `medium`，不确定给 `low` 并追问。

架构上是**可插拔 Adapter**：每个垂直领域是一个独立的包（`adapters/<id>/`），互不耦合。SKILL.md 只定义"如何选 adapter + 如何按 adapter 翻译"的主流程。

## Available Adapters

当前内置（18 个；见 [adapters/](adapters/)）：

| Adapter | 领域 | 典型术语 |
|---------|------|---------|
| `arvr` | AR / VR / XR | ARKit, ARCore, visionOS, WebXR, OpenXR, 6DoF, passthrough |
| `cloud-services` | 云服务（IaaS/PaaS/SaaS/FaaS/BaaS） | region, AZ, tenant, autoscaling, managed service |
| `developer-tools` | SDK / API / CLI | REST, GraphQL, gRPC, OpenAPI, idempotency, webhook, semver |
| `data-ai` | 机器学习 / LLM / 数据平台 | LLM, RAG, transformer, lakehouse, feature store, MLOps |
| `prompt-agent-engineering` | 提示工程 / Agent 框架 | system prompt, ReAct, ToT, tool calling, MCP, guardrails |
| `security-identity` | 安全 / 身份 | OAuth 2.0, OIDC, SAML, JWT, PKCE, mTLS, zero trust, WebAuthn |
| `observability` | 可观测性 | OpenTelemetry, Prometheus, span, trace ID, SLO, p99, RED/USE |
| `fintech-payments` | 支付 / 金融 | PCI DSS, 3-D Secure, acquirer, issuer, chargeback, KYC, ISO 20022 |
| `devops-infra` | DevOps / K8s / IaC | Pod, StatefulSet, Ingress, Helm, Terraform, Istio, GitOps |
| `multimedia` | 音视频 / 图像 / 流媒体 | H.265, AV1, HLS, WebRTC, CMAF, HDR10, chroma subsampling |
| `game-dev` | 游戏开发 / 3D 资产 | Unity, Unreal, Blueprint, Lumen, Nanite, LOD, PBR, skeletal mesh |
| `databases` | 数据库 / 存储引擎 | PostgreSQL, MVCC, WAL, isolation level, sharding, Raft, pgvector |
| `networking` | 网络与协议 | TCP, QUIC, HTTP/3, TLS 1.3, mTLS, HoL blocking, BGP, anycast |
| `frontend-web` | 前端 Web / SPA / SSR | React, Vue, Next.js, RSC, hydration, Suspense, LCP, Vite |
| `mobile-native` | 移动原生 / 跨端 | Swift, SwiftUI, Kotlin, Compose, Activity, Fragment, APNs, FCM |
| `testing-qa` | 测试 / QA / 自动化 | unit test, mock, stub, flaky, coverage, TDD, Playwright, Pact |
| `analytics-growth` | 数据分析 / 增长 | funnel, cohort, retention, AARRR, A/B test, MAU, LTV, attribution |
| `blockchain-web3` | 区块链 / Web3 / DeFi | EVM, rollup, ZK, PoS (Proof of Stake), MEV, AMM, oracle, ERC-20 |

每个 adapter 包含三个文件：

```
adapters/<id>/
├── ADAPTER.md   # 识别规则 + 翻译偏好 + 追问策略 + Type 枚举
├── keywords.md  # Strong / Weak / Anti 信号关键词
└── glossary.md  # ZH / EN / JA / KO / Note 术语表（MVP ≥ 30 条）
```

新增领域：复制 [adapters/_template/](adapters/_template/) 改名即可，无需动主流程。

## Quick Start

推荐工作流：**Agent 先判 adapter → 抽取候选 → 人工补词 → 三层查找翻译 → 导出**。

```bash
# 1. 列出所有 adapter（供 Agent 选择领域时参考）
node scripts/extract_terms.cjs --list-adapters

# 2. 由 Agent 先判断 adapter，然后显式指定 adapter 抽取候选术语
#    任何 adapter 选择都必须显式经人工确认，--confirm-adapter 是必填项
node scripts/extract_terms.cjs --adapter prompt-agent-engineering --confirm-adapter input.txt > candidates.json

# 3. 对未命中内置 glossary 的术语，生成在线核验任务单
node scripts/verify_terms.cjs --adapter prompt-agent-engineering --input candidates.json
#    Agent 拿到 plans 后调 WebSearch / WebFetch 执行真正的检索

# 4. 最终导出多格式术语表
node scripts/export_glossary.cjs --format all --out ./out/
```

说明：

- **adapter 选择必须显式经人工确认**：无论是 `--adapter <id>` 显式指定，还是脚本 auto-detect，都会先打印 detect ranking 并以 exit code 3 退出；caller（人或 Agent）必须 review 后追加 `--confirm-adapter`（兼容别名 `--confirm-detect`）才允许继续。这是为了让 adapter 选择无法被静默错配——避免短词子串、多义短语导致的命中误判。
- **Agent 必须把"需要确认"事件原样转告用户**：当 `extract_terms.cjs` 以 exit 3 退出时，stdout 会输出一条 `{"event": "adapter_confirmation_required", ...}` 的结构化事件，stderr 会打印一段 `ACTION REQUIRED` 横幅，包含候选 adapter、top-5 detect ranking、以及精确的重跑命令。**上游 Agent 必须把这条事件 surface 给人类用户，由用户决定接受 auto-detect 的 top、改用其他 adapter，还是放弃**——禁止 Agent 自行决定 `--confirm-adapter` 或自行选择 adapter 后静默重试。
- **Detect 必须由 Agent 自主完成**；不要把 `extract_terms.cjs --detect` 当成实际工作流入口。
- `extract_terms.cjs` 只负责**候选抽取 + 调试性评估**；是否换 adapter、是否补词、哪些词进入最终术语表，必须由 Agent 结合全文语义判断。
- `verify_terms.cjs` 只负责生成 L3 检索计划；真正的检索、核验与译名决策仍由 Agent 完成。
- `export_glossary.cjs` 只负责导出，不参与 detect 或翻译决策。

`extract_terms.cjs --detect` 仅保留为 **debug / eval only**：用于调试性评估 adapter 关键词设计、构造反例测试和排查误判，不得作为生产工作流里的领域判定依据。

## Agent 响应模板：`adapter_confirmation_required`

当 Agent 调用 `extract_terms.cjs` 收到 exit code 3 + stdout JSON 事件 `adapter_confirmation_required` 时，**必须暂停整个工作流，把以下模板渲染后原样发给用户**，等用户做出选择再继续。**禁止**自动接受 top、自动换 adapter 重试、或静默丢弃事件。

### 决策原语（Agent 内部）

1. 解析 stdout 的 JSON 事件，拿到 `candidate` / `ranking` / `rerun_examples`。
2. 渲染下面的"用户消息模板"为最终回复，至少包含：候选 adapter、top-5 ranking、可选项、重跑命令。
3. 通过工具栈支持的"用户提问"机制（例如本 Skill 在 Trae 里就用 `AskUserQuestion`）让用户做单选；如果工具栈没有结构化问答，就发纯文本并明确写"请回复 1/2/3/4"。
4. 收到用户回复后：
   - 用户选 "接受 auto-detected top" → `node scripts/extract_terms.cjs --confirm-adapter <input>`
   - 用户选 "改用其他 adapter `<id>`" → `node scripts/extract_terms.cjs --adapter <id> --confirm-adapter <input>`
   - 用户选 "查看完整 adapter 列表" → 先跑 `--list-adapters`，把列表给用户后**继续等待**最终选择，不要自作主张。
   - 用户选 "放弃" → 不重跑，把上下文存档，等下一步指示。

### 用户消息模板（中文，渲染后直接发给用户）

> **需要您确认 adapter 选择**
>
> 我刚刚调用 `glossary-retriever` 的术语抽取脚本，它要求由您本人确认 adapter，**不允许 Agent 自行决定**——这是为了避免短词子串、多义短语导致的领域误判。
>
> - **候选 adapter**：`<candidate.adapter>`（来源：<candidate.source>，`auto-detected` = 脚本自动检测；`user-specified` = 我此前传入的 `--adapter`）
> - **Top-5 detect ranking**（仅供参考）：
>   1. `<ranking[0].adapter>` — score `<ranking[0].score>`（strong/weak/anti = `<r0.strong>/<r0.weak>/<r0.anti>`）
>   2. `<ranking[1].adapter>` — score `<ranking[1].score>` (...)
>   3. `<ranking[2].adapter>` — score `<ranking[2].score>` (...)
>   4. `<ranking[3].adapter>` — score `<ranking[3].score>` (...)
>   5. `<ranking[4].adapter>` — score `<ranking[4].score>` (...)
>
> 请选择如何继续：
>
> 1. **接受**候选 adapter `<candidate.adapter>` 并继续抽取
> 2. **改用其他 adapter**（请告诉我 adapter id；不确定的话回复 `?` 我把全部 18 个 id 列出来）
> 3. **放弃**这次抽取
>
> 我会按您的选择执行下面之一：
> ```
> <rerun_examples[0]>
> <rerun_examples[1]>
> ```

### 用户消息模板（英文版，按需选用）

> **Adapter selection needs your confirmation**
>
> I just ran `glossary-retriever`'s extractor and it explicitly requires a human to choose the adapter — automatic acceptance is disabled to prevent short-token / ambiguous-phrase mis-classification.
>
> - **Candidate adapter**: `<candidate.adapter>` (source: `<candidate.source>`)
> - **Top-5 detect ranking** (for reference):
>   1. `<ranking[0].adapter>` — score `<ranking[0].score>` (strong/weak/anti `<...>`)
>   2. `<ranking[1].adapter>` — ...
>   3. `<ranking[2].adapter>` — ...
>   4. `<ranking[3].adapter>` — ...
>   5. `<ranking[4].adapter>` — ...
>
> Please choose:
>
> 1. **Accept** `<candidate.adapter>` and continue extraction
> 2. **Use a different adapter** (reply with the id; reply `?` to see all 18 ids)
> 3. **Cancel** this extraction
>
> I will then run one of:
> ```
> <rerun_examples[0]>
> <rerun_examples[1]>
> ```

### 反模式（禁止）

- 直接重跑 `--confirm-adapter` 而不问用户。
- 在用户没有反馈之前继续走 `verify_terms.cjs` / `export_glossary.cjs`。
- 把 stderr 的 `ACTION REQUIRED` 横幅或 stdout JSON 当成普通日志吞掉，只回复一句"已完成 adapter 检测"。
- 自行从 ranking 里挑分数次高的 adapter 重试。
- 把候选 adapter 翻译成"系统判断这是 X 领域"——必须明示这是**待确认**而非"已选择"。

## 覆盖策略：Why Three-Layer Lookup

内置 `glossary.md` 只能覆盖每个领域的高频 + 稳定术语（MVP 30–60 条），**不可能穷尽**——新协议每月都在出，品牌撞名需要上下文。本 Skill 用三层查找解决：

| 层 | 来源 | Confidence | 覆盖 |
|----|------|-----------|------|
| **L1 内置** | `adapters/<id>/glossary.md` | `high` | 高频 / 易错 / 有稳定译名 |
| **L2 项目** | `project-glossary/<team>.md`（可选挂载） | `high` | 本项目 / 本公司定制术语 |
| **L3 在线** | `WebSearch + WebFetch`，按 `ADAPTER.md §6 Sources` 白名单域 | `high`（官方）/ `medium`（社区）/ `low`（冲突） | 长尾 / 新词 / 需要证据 |

命中后可选写回 `adapters/<id>/glossary.auto.md`（与手写表分开，便于人工 review）。

## Workflow

推荐链路固定为：**1) Agent 判 adapter → 2) 抽取候选 → 3) 人工补词 → 4) 三层查找翻译 → 5) 导出**。

### 1) Intake：只问最少关键项

- 输入语言：`auto`（默认）/ `zh` / `en`
- 输出语言：**默认 6 语种**（`zh` + `zh-tw` + `en` + `ja` + `ko` + `id`）；可只选子集，例如只要 `zh,zh-tw,en`。
- 输出用途：`术语表/翻译规范`（默认）/ `翻译稿校对` / `字幕与 UI 文案`
- 术语粒度：`严格`（默认，只要专有 / 技术名词）/ `宽松`（含常见搭配）
- Adapter：默认 `auto`（由 Agent 基于全文语义、上下文和术语分布判断）；用户也可直接指定一个或多个 adapter id

## Supported Languages（6 种）

| 列名 | 语种 | BCP 47 | 翻译策略速览 |
|---|---|---|---|
| `ZH` | 简体中文（大陆） | `zh-CN` / `zh-Hans` | 优先厂商 `zh-cn` 官方文档，社区译名兜底 |
| `ZH-TW` | 繁体中文（台湾） | `zh-TW` / `zh-Hant` | **必须**单独查询台湾官方 / 台湾维基，**不能**用简体机转（OpenCC `s2t` 不够） |
| `EN` | 英语 | `en` | 英文标准写法；必要时保留大小写 / 连字符惯例 |
| `JA` | 日语 | `ja` | 片假名 / 日文术语 / 保留英文借词 |
| `KO` | 韩语 | `ko` | 韩文 / 保留英文借词 |
| `ID` | 印尼语 | `id` | 印尼 IT 圈**保留英文借词**为常态，优先 `-id` 官方本地化站点 |

完整语种策略与必区分词对照表见 [references/schema.md](references/schema.md#支持的语种6-种)。

### 2) Adapter Selection：选择领域适配器

优先级（从上到下）：

1. **用户显式指定**：直接用指定 adapter。
2. **Agent 自主判断**：由 Agent 基于全文语义、核心概念、术语共现、上下文用途和文档目标，自主选择最合适的 adapter；**这一步是唯一有效的 detect 机制**。
3. **多 adapter 并列**：若文本明显跨域，或同一文档同时覆盖多个子领域，由 Agent 选择主 adapter，并将其他相关 adapter 作为辅助 adapter；在输出表的 `Adapter` 列区分主命中。
4. **兜底**：若 Agent 仍无法可靠判断领域，则设为 `adapter=unknown`，只做通用术语抽取，并在 `Questions` 里追问领域（最多 1 问）。
5. **脚本角色约束**：`extract_terms.cjs --detect` 只能作为调试或离线评估脚本，**不能**作为实际工作流中的领域判定依据，也**不能**覆盖 Agent 的判断。尤其当文本含中文术语、产品内概念、多词短语或短关键词时，脚本 detect 容易因词内子串命中产生误判。
6. **推荐实践**：Agent / Prompt / Tooling / Workspace / Intent Recognition 一类文本，默认优先考虑 `prompt-agent-engineering`；除非全文存在更强、更连续的其他领域证据，否则不要仅凭局部关键词切换到其他 adapter。

冲突解决规则（见 [schema.md](references/schema.md)）：
- 同一术语被多个 adapter 覆盖时，**越窄 / 越专业的 adapter 优先**。
  - 例：`authorization` → `fintech-payments`（预授权）优先于 `security-identity`（授权）。
  - 例：`stream` → `multimedia`（音视频流）优先于 `developer-tools`（Stream API 抽象）。
- 多 adapter 给出的 Type 枚举不同时，以主 adapter 的 `ADAPTER.md §5 Output Notes` 为准。

### 3) Term Extract：抽取候选术语

此阶段目标是得到**候选列表**，不是直接得到最终术语表。脚本输出必须经过 Agent 审核；若候选集与原文主题不符，必须回到上一步重新判断 adapter，或直接进入下一步人工补词。

启发式（脚本已实现）：

- 命中 adapter `keywords.md` 的词 `+5`（strong） / `+2`（weak）
- 形如 `ACRONYM`（全大写 2–8 字母数字） `+3`
- 含连字符 / 斜杠的技术短语（`H.264`、`H-1B`、`open-source`） `+2`
- CamelCase（`RealityKit`、`OpenAPI`） `+2`
- 含数字 `+1`
- 超过 18 字符（多半是整段） `-1`
- 命中停用词（`the` / `系统` / `功能` 等）直接丢弃

**每个候选词带三项辅助信息**（供翻译阶段使用）：

- `context`：术语首次出现位置 ±80 字符的上下文（让模型用上下文消歧）
- `count`：在全文出现次数（次数高更可能是真术语）
- `hit_adapters`：在**所有 adapter** 中命中哪些 keywords（多 adapter 命中 → `needs_clarification=true`，必须追问）

模型在此基础上做：去重归并（`6DoF / 6 DOF / six degrees of freedom`）、去掉明显泛化词、合并同一概念的多种写法。

### 4) Human Completion：人工补词与候选校正

在候选抽取之后，**必须**由 Agent 或用户对候选列表进行人工校正，补入脚本漏掉但在原文中明显重要的术语，尤其是：

- 中文术语：如`技能`、`意图识别`、`工作空间`、`工具集`
- 多词概念：如 `Intent Recognition`、`Tool Set`
- 产品内概念、团队约定名称、文中反复出现但未被模式命中的词
- 被错误缩写吸走注意力后遗漏的核心词

人工补词的目标不是扩大数量，而是让最终术语表**贴合原文真实术语分布**。如果自动抽取结果只得到少量缩写（如 `IL / AIME / API / PRD`）而遗漏文档主体概念，应视为候选召回失败，必须人工补齐后再进入翻译阶段。

> 已知问题：当前抽取启发式更偏向缩写、英文大小写模式和 adapter 关键词命中；对中文术语以及多词概念的召回可能明显不足。因此，**人工补词不是可选优化，而是推荐工作流中的固定步骤**。

### 5) Term Translation：三层查找 + 证据化翻译

对每个术语按以下顺序查找（**高层命中即停止，低层作为补强**）：

#### L1 — 内置 glossary（`adapters/<id>/glossary.md` + `glossary.auto.md`）

- 命中 → 直接用表里的 EN / JA / KO / Note，标 `high`。
- 同时查 `ADAPTER.md §3 Translation Policy`：
  - 是否保留英文？（例：`Kubernetes`、`Unity`、`3-D Secure`、`H.265` 都保留）
  - 是否有"禁用译法"？（例：Unreal 的 `Actor` 不译"演员"；k8s 的 `Pod` 不译"吊舱"；`container` 在 `multimedia` 不译"容器"）
  - 大小写 / 连字符惯例？（`OAuth 2.0`、`gRPC`、`Kubernetes`）

#### L2 — 项目词表（`project-glossary/<team>.md`，可选）

- 用户在运行 Skill 时可挂载 `project-glossary/` 目录，文件格式与 `glossary.md` 完全一致（Term / EN / JA / KO / ZH Note）。
- 命中 → 直接使用，标 `high` + `Notes: from project glossary`。
- 项目词表**优先级高于内置表**（同名术语时覆盖）。典型场景：公司内部产品代号、团队约定的错译惯例、未公开的功能名。

#### L3 — 在线检索（对 L1/L2 未命中项）

用 `scripts/verify_terms.cjs --adapter <id> --input candidates.json` 生成检索计划，Agent 用 **WebSearch / WebFetch** 执行：

1. **官方文档优先**：以 `ADAPTER.md §6 Sources` 的域名做 `site:` 限定搜索。
   - 命中官方中文文档 → 直接用官方中文译名，`high`。
   - 命中官方英文但无中文 → 同一厂商的 zh-TW / ja / ko / id 官方文档常有 localized docs，交叉抽取。
2. **维基百科 interlanguage links**：`site:zh.wikipedia.org` / `site:ja.wikipedia.org` / `site:ko.wikipedia.org` / `site:id.wikipedia.org`；维基百科跨语言链接是高质量译名来源。对 zh-TW 使用 `site:zh.wikipedia.org zh-tw` 或直接选繁体 variant。
3. **至少两条独立来源交叉验证**：
   - 官方 + 维基一致 → `high`
   - 仅一条官方或两条社区一致 → `medium`
   - 多条来源给出不同译法 → `low`，列出全部候选 + 在 `Questions` 追问

**Notes 里必须挂可点击的来源 URL**——用户可自行核对，不要输出"模型记忆"式翻译。

#### L3 写回：`adapters/<id>/glossary.auto.md`

- `high` 置信的新术语可以追加到 `adapters/<id>/glossary.auto.md`（与手写 `glossary.md` 分开）。
- 首行建议写 `> 自动写回：由 verify_terms.cjs + WebSearch 核验产生；人工 review 后可合并到 glossary.md`。
- 追加条目在 `#` 列加 `(auto)` 前缀，便于后续 review。
- `medium` / `low` 不自动写回，只在本次输出表中作为临时 entry 使用。

#### 严格要求

- **不要编造"看起来像论文"的来源或伪造标准编号**。若找不到可靠来源，直接给 `low` + 追问。
- 对 ja/ko/id：行业通用英文借词时**保留借词**，不要硬翻；印尼语尤其如此。
- 对 zh-TW：**禁止**用 ZH 简体做机械转换，台湾 IT 用语差异较大（见 [schema.md §ZH-TW](references/schema.md#语种专属)）。
- 跨 adapter 冲突的术语按 [schema.md](references/schema.md) 的规则处理：更窄 / 更专业的 adapter 优先。

### 6) Output：术语表 + Questions

按 [schema.md](references/schema.md) 输出 Markdown 表格，含 `Adapter` 列区分主命中；`Confidence` 分 `high / medium / low`；多 adapter 命中时次命中写入 `Notes`。

## Output Contract

### 默认输出（无需显式参数）

1. **Markdown `Glossary Table`**（人读）：按 [schema.md](references/schema.md) 输出，每行一个术语；主命中 adapter 在 `Adapter` 列，次命中在 `Notes`。
2. **`Questions`**：追问项（最多 1–8 条，按优先级降序）。典型触发：
   - 领域未达阈值
   - 术语多义（见对应 adapter 的 `§4 Clarification`）
   - 缩写冲突（如 `SSE`：Server-Sent Events / Server-Side Encryption / SIMD Streaming Extensions）
   - 品牌功能撞名（如 `Fabric`：Azure Service Fabric / Hyperledger Fabric / Microsoft Fabric）
3. **可导入的术语库文件**（自动同时产出，便于直接喂给 CAT / 本地化工具）：
   - **CSV**（当前实现为 UTF-8 BOM + TAB 分隔，更准确地说是 TSV）：列 `Term / Type / Adapter / EN / ZH / ZH_TW / JA / KO / ID / ZH_Note / Confidence / Notes / Sources`——Excel 直接打开通常不乱码；若下游系统要求严格逗号分隔 CSV，请先转换分隔符或按 TSV 处理。
   - **TBX v3**（TBX-Basic，ISO 30042:2019 子集）：**行业标准术语库交换格式**，`<langSec>` 覆盖 `en / zh-CN / zh-TW / ja / ko / id` 六语种；无损保留多语 + Note + subjectField(=adapter) + reliabilityCode(=confidence)。

### 按需输出（通过 `scripts/export_glossary.cjs` 调用）

| 目标工具 / 用途 | 推荐格式 | 命令 |
|---|---|---|
| Trados MultiTerm / memoQ / Phrase / Crowdin / Across **术语库** | **TBX** | `--format tbx` |
| Xbench / OmegaT / Smartcat / Lokalise / Excel 快速导入 | **CSV** | `--format csv` |
| 本地化 pipeline（Phrase / Crowdin / Lokalise / Smartcat） | **XLIFF 2.1** | `--format xliff --target zh\|zh-tw\|en\|ja\|ko\|id` |
| 把术语当 mini-TM（EN↔ZH/ZH-TW/JA/KO/ID 句对库）使用 | **TMX 1.4b** | `--format tmx` |
| 下游脚本 / LLM 二次处理 / 管道衔接（保留 adapter/context/sources） | **JSON** | `--format json` |
| 一次全部产出 | — | `--format all --out ./out/` |

输入一律是同一张"归一化 JSON"（见 [export_glossary.cjs](scripts/export_glossary.cjs) 文件头注释的 schema）。从 Markdown 表导出时，先让模型把表格转成该 JSON 再调用脚本。

### 字段映射要点

- **CSV**：当前文件扩展名为 `.csv`，但实际实现使用 TAB 分隔；字段与 schema 1:1，`Sources` 列用 ` | ` 拼接多 URL，便于 Excel 过滤。对严格校验 CSV 的工具链，请按 TSV 导入或先转换为逗号分隔。
- **TBX**：`adapter` → `<descrip type="subjectField">`；`type` → `<descrip type="termType">`；`confidence` → `<descrip type="reliabilityCode">`（TBX-Basic 支持）；`zh_note` 挂到 zh-CN `<langSec>` 的 `<descrip type="definition">`。
- **TMX**：每个术语展开成 `EN↔ZH / EN↔JA / EN↔KO` 三条 TU；`adapter` / `confidence` 放 `<prop type="x-...">`。
- **XLIFF 2.1**：`source=EN`，`target` 由 `--target` 指定（默认 `zh-CN`）；`adapter` / `confidence` / `notes` 放 `<note category="...">`。
- **JSON**：保留 Skill 独有字段（`adapter` / `hit_adapters` / `context` / `sources`），其他格式因标准约束会有信息损失。

## Failure Case Guide

- **若 detect 结果与全文主题不符**：以 **Agent 判断**为准，不要让 `extract_terms.cjs --detect` 覆盖语义判断；必要时直接显式指定 adapter。
- **若抽取结果只剩缩写**：说明候选召回偏离原文术语分布，应**立即人工补词**，补入中文术语、多词概念和文中反复出现的核心词，再进入翻译阶段。
- **若导出给 CAT 工具失败**：优先检查 `.csv` 是否被按严格逗号分隔解析；当前实现实际为 **TAB 分隔**，应按 **TSV** 处理，或先转换为真正逗号分隔的 CSV。

## Navigation

- Adapter 模板：[adapters/_template/ADAPTER.md](adapters/_template/ADAPTER.md)
- 领域 adapter 入口：[adapters/](adapters/)
- 跨 adapter 输出字段：[references/schema.md](references/schema.md)
- 抽取脚本（候选抽取 + 调试性评估；`--detect` 仅用于 debug / eval）：[scripts/extract_terms.cjs](scripts/extract_terms.cjs)
- 核验脚本（L3 检索计划生成）：[scripts/verify_terms.cjs](scripts/verify_terms.cjs)
- 导出脚本（TBX / CSV / TMX / XLIFF / JSON）：[scripts/export_glossary.cjs](scripts/export_glossary.cjs)
- 项目词表挂载约定：`project-glossary/<team>.md`（可选，不在 repo 内；运行时由用户提供路径）
- 自动写回目标：`adapters/<id>/glossary.auto.md`（与手写表分开，便于人工 review）

## Adding a New Adapter

1. 复制 `adapters/_template/` 为 `adapters/<your-id>/`。
2. 填写 `ADAPTER.md` 的 6 个小节（Metadata / Detection / Translation Policy / Clarification / Output Notes / **Sources 权威来源**）。
3. 写 `keywords.md`：Strong / Weak / Anti 三档。
4. 写 `glossary.md`：MVP ≥ 30 条，带官方来源链接。
5. `§6 Sources` **必填**：列出 3–8 个该领域的权威文档 / 标准组织 / 厂商官方域名；这会直接被 `verify_terms.cjs` 用于构造 L3 在线检索的 `site:` 限定查询。
6. 跑 `node scripts/extract_terms.cjs --list-adapters` 确认被发现；
   用 Agent 对 3 段不同领域文本做实际判别，验证"该选中 / 不该选中"；脚本 `--detect` 仅可作为离线评估材料，同时必须加入短词、词内子串、中文术语密集文本的反例测试，避免误导真实工作流。
7. 如果与现有 adapter 有术语冲突，在 `ADAPTER.md §3` 说明冲突解决优先级。

不需要修改 SKILL.md 或 `extract_terms.cjs` / `verify_terms.cjs`——新 adapter 自动被发现。

## Changelog

### 1.0.2 (2026-06-23)

修复 1.0.1 复测中暴露的两个核心问题，并把"adapter 选择"提升为强制人工确认。

**Bug fixes**

- **词边界匹配（根因修复）**：`extract_terms.cjs` 内所有命中判定从 `lower.includes(term)` 切换为带词边界的正则匹配（ASCII 词使用 `(?<![A-Za-z0-9_])term(?![A-Za-z0-9_])`，CJK 词回退为子串）。BUIDL/HODL/UTIL/RAIL 等词不再让 blockchain-web3 因 "IL" 子串误命中；`countOccurrences` 与 `contextWindow` 同步切换。
- **召回扩展**：新增多词 Title Case 抽取（`Intent Recognition` / `Function Calling` / `System Prompt` 等）和 CJK 抽取（`意图识别` / `工作空间` / `指令遵循` 等），剔除以中文虚词起止的句法噪音；多词短语不再被长度惩罚。修复了 1.0.1 复测中"自动抽取仅得 4 条"的问题。

**Behavior changes**

- **adapter 选择强制人工确认**：无论是 `--adapter <id>` 显式指定还是脚本 auto-detect，`extract_terms.cjs` 都会先打印 detect ranking 到 stderr 并以 exit code 3 退出；caller 必须 review 后追加 `--confirm-adapter`（兼容别名 `--confirm-detect`）才能继续抽取。把"detect 不能作为静默工作流入口"从文档约定升级为代码约束。
- **确认事件必须显式 surface 给用户**：脚本在 stderr 打印 `ACTION REQUIRED` 横幅，并在 stdout 输出结构化事件 `{"event": "adapter_confirmation_required", "candidate": ..., "ranking": [...], "rerun_examples": [...]}`，明确要求上游 Agent 把消息原样转告用户、由用户做出确认决策；禁止 Agent 自行决定 `--confirm-adapter` 或静默切换 adapter 重试。
- **新增"Agent 响应模板"章节**：在 SKILL.md 中固化 Agent 收到 `adapter_confirmation_required` 时的中/英用户消息模板、决策原语和反模式清单，统一上游集成方对该事件的处理姿势。

**Tests**

- 新增 [tests/run.cjs](tests/run.cjs) 自包含 smoke 测试套件（36 项断言，零依赖），覆盖词边界负样本、IL 真阳性、CJK + 多词召回、跨域消歧、确认闸门 5 条路径，以及 `ACTION REQUIRED` 横幅 / stdout JSON 事件 / `candidate.source` / `ranking` / `rerun_examples` 等显式 surface 字段。

### 1.0.1 (2026-06-23)

- 仅版本号 bump，未触及核心 detect / extract 逻辑（已在 1.0.2 一并修复）。

### 1.0.0 (2026-06-17)

- 首次发布：18 个 adapter、三层查找（内置 / 项目 / 在线）、6 语种导出（CSV / TBX / TMX / XLIFF / JSON）。


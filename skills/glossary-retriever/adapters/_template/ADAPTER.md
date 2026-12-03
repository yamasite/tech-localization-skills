# Adapter Template（领域适配器模板）

每个 adapter 是一个"领域包"，用来把通用术语抽取 + 翻译流程适配到某个垂直领域。
复制本目录（`adapters/_template/`）为 `adapters/<your-domain>/`，然后填充 ADAPTER.md、keywords.md、glossary.md。

## 目录结构（约定）

```
adapters/<domain>/
├── ADAPTER.md        # 必填：领域身份 + 识别规则 + 翻译偏好 + 追问策略
├── keywords.md       # 必填：领域识别关键词（用于命中打分）
└── glossary.md       # 必填：领域术语表（ZH / EN / JA / KO / Note）
```

可选扩展：
```
├── sources.md        # 官方文档、标准链接（让 glossary.md 保持干净）
├── examples.md       # 典型输入片段 + 期望输出，用于回归
└── anti-patterns.md  # 该领域常见误译 / 品牌错写
```

---

## ADAPTER.md 必填字段

### 1. 元信息（Metadata）

- **id**：与目录名一致的短 id（小写、`-` 分隔）。例：`arvr` / `cloud-services` / `data-ai`。
- **name**：人类可读名。例：`AR/VR`、`Cloud Services (IaaS/PaaS/SaaS)`。
- **version**：`v0.1` 起步。
- **scope**：一句话说清楚覆盖什么、不覆盖什么。
- **owner / last-updated**：可选。

### 2. 领域识别（Detection）

触发此 adapter 的信号（越靠前权重越高）：

- **Strong signals**：显式品牌名 / 专有术语（命中 1 条就足以判定）。
- **Weak signals**：通用名词 / 常见短语（多条命中才判定，避免误触发）。
- **Anti-signals**：容易混淆、但其实属于邻近领域的词（列出来以降低误判）。

详细关键词放到 `keywords.md`；ADAPTER.md 只做原则说明。

### 3. 翻译偏好（Translation Policy）

- **保留英文的场景**：哪些术语建议 JA/KO 直接用英文借词（而非硬翻）。
- **缩写展开策略**：首次出现是否需要 "中文解释 (EN)"、是否需要英文全称。
- **大小写 / 连字符**：领域内的写法惯例（如 `Kubernetes`、`gRPC`、`OAuth 2.0`）。
- **禁用译法**：该领域公认错译（如把 "pod" 译成 "吊舱"）。
- **官方译名优先**：如果有 ISO / RFC / 厂商官网的中文译法，优先使用并在 Note 链接来源。

### 4. 追问策略（Clarification）

什么时候需要向用户追问：

- 术语有多种含义（如 `instance`：计算实例？类实例？）→ 让用户提供上下文句子。
- 品牌功能名易撞名（如 `Fabric`：Azure Service Fabric？Hyperledger Fabric？Microsoft Fabric？）。
- 缩写不确定（如 `SSE`：Server-Sent Events？Server-Side Encryption？SIMD Streaming Extensions？）。

每个 adapter 最多列 3–5 条"需要追问的典型分叉"。

### 5. 输出备注（Output Notes）

- **Confidence 默认值**：例如"对带官方文档链接的术语给 high；对行业口头说法给 medium"。
- **Type 取值白名单**：对该领域有意义的 Type 分类。AR/VR 可能是 `hardware / tracking / rendering`；云服务可能是 `service-tier / compute / network / storage / identity`。这会覆盖 `references/schema.md` 里的默认 Type 枚举。

### 6. Sources（权威来源）

列出 3–8 个该领域的权威文档 / 标准组织 / 厂商官方域名，每条一个 Markdown 链接。此小节**会被 `scripts/verify_terms.cjs` 自动解析**，用于构造 L3 在线检索的 `site:` 限定查询——所以：

- 尽量写**稳定的根域名**（如 `https://docs.aws.amazon.com/zh_cn/` 而非某个具体页面的锚点 URL）。
- 优先官方中文文档路径（`/zh-cn/`、`/zh_cn/`），其次官方英文文档，再次 W3C / IETF / ISO / RFC 这类标准组织。
- 避免第三方博客；那不是权威来源。

示例：

```markdown
## 6. Sources（权威来源）

- <官方文档 1>：https://...
- <官方文档 2>：https://...
- <标准组织>：https://...
```

---

## keywords.md 约定

分 3 档写，与 ADAPTER.md 的 detection 小节对齐：

```markdown
## Strong signals（命中 1 条即可触发）
- <关键词列表>

## Weak signals（需要命中 ≥ N 条）
- <关键词列表>

## Anti-signals（命中则降低权重）
- <关键词列表>
```

关键词可写中文 / 英文 / 混合；匹配时不区分大小写。

## glossary.md 约定

遵循 `references/schema.md` 的列定义，但 adapter 可以覆盖 Type 枚举。MVP 建议至少 30 条核心术语，带官方文档链接的加在 Note 里。

表格形式：

```markdown
| Term | EN | JA | KO | ZH Note |
|------|----|----|----|---------|
```

若 EN/JA/KO 留空，表示"推荐直接用英文借词"。

---

## 新增 adapter 的 7 步流程

1. `cp -R adapters/_template adapters/<your-domain>`
2. 填写 `ADAPTER.md` 的 6 个小节（Metadata / Detection / Translation Policy / Clarification / Output Notes / **Sources**）。
3. 用 10–30 个关键词填 `keywords.md`，分 strong / weak / anti。
4. 从真实文档/产品界面里摘录 20–50 个术语填 `glossary.md`，附官方链接。
5. 在 `§6 Sources` 列出 3–8 个权威域名（`verify_terms.cjs` 会据此构造 L3 在线检索的 `site:` 限定）。
6. 跑 `node scripts/extract_terms.cjs --adapter <your-domain> sample.txt` 做一次回归；
   跑 `node scripts/verify_terms.cjs --adapter <your-domain> --list-sources` 确认 §6 解析正确。
7. 回 SKILL.md 的 Adapter 总览表里加一行。

## 设计原则

- **Adapter ≠ 翻译引擎**：adapter 不做翻译，而是提供"领域偏好 + 校对参考"。翻译由模型完成，adapter 负责告诉模型"在这个领域里应该怎么选"。
- **小而精 > 大而全**：30 条高质量术语 + 清晰偏好，胜过 500 条含糊条目。
- **不编造**：宁可留空交给模型判断，也不写没把握的译法。
- **冲突时 SKILL 优先**：SKILL.md 里的跨领域原则（不硬译、不造来源、追问粒度）永远高于任何 adapter 的局部规则。

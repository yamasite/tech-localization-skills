# Adapter: Prompt / Agent Engineering

## 1. Metadata

- id: `prompt-agent-engineering`
- name: Prompt & Agent Engineering（提示工程 / 智能体工程）
- version: v0.1
- scope: 覆盖提示词工程、Agent 框架、工具调用与编排、上下文工程、Prompt 评估与安全（越狱 / 注入）。**不覆盖** LLM 基础架构（Transformer / attention / tokenizer，走 `data-ai`）与部署运维（走 `devops-infra`）。

## 2. Detection

- **Strong signals**：`system prompt` / `few-shot` / `chain-of-thought` / `ReAct` / `ToT` / `tool use` / `function calling` / `tool calling` / `agent loop` / `ReWOO` / `planner-executor` / `guardrails` / `prompt injection` / `jailbreak` / `LangChain` / `LangGraph` / `LlamaIndex` / `Semantic Kernel` / `AutoGen` / `CrewAI` / `MCP` / `Model Context Protocol`。
- **Weak signals**：`prompt` / `instruction` / `role` / `persona` / `template` / `memory` / `context` / `tool` / `plan` / `reflection` / `critic` / `self-consistency`。
- **Anti-signals**：`prompt`（命令行提示符 shell prompt）、`agent`（HTTP user-agent / 客服坐席 / 地产中介）、`chain`（区块链）、`tool`（一般软件工具）。

## 3. Translation Policy

- **保留英文**：`ReAct / ToT / ReWOO / CoT / MCP / LangChain / LangGraph / LlamaIndex / AutoGen / CrewAI / Semantic Kernel` 不翻译。
- **中文习惯**：
  - `prompt` → "提示词"（不要译"提示"，避免和 UI toast 混淆，与 data-ai 保持一致）。
  - `system prompt` → "系统提示词"。
  - `few-shot` → "少样本"（prompt 上下文里）。
  - `chain-of-thought` → "思维链"（首次出现给英文缩写）。
  - `tool use` / `function calling` → "工具调用" / "函数调用"，两者可互换但不要混用。
  - `agent` → "智能体"（默认）；在"多 agent"场景可保留英文。
  - `tool-augmented` → "工具增强"。
  - `guardrails` → "护栏 / 安全护栏"（不要译"围栏"）。
  - `prompt injection` → "提示词注入"（不是"注射"）。
  - `jailbreak` → "越狱"。
  - `grounding` → "事实化 / 接地"（与 data-ai 对齐）。
  - `reflection` → "反思"；`critic` → "评判器 / 批评者"。
  - `memory`（长期记忆）→ "记忆"，不要写"内存"（避免和 RAM 冲突）。
  - `context engineering` → "上下文工程"。
- **禁用译法**：
  - 不要把 `agent` 译成"代理"（与 HTTP proxy / 销售代理冲突）。
  - 不要把 `tool` 在该领域译成"工具"之外的词（统一）。
  - 不要把 `chain` 译成"链条"。
- **协议 / 规范**：`MCP` 首次出现写 "Model Context Protocol（MCP）"。

## 4. Clarification

- `agent`：AI Agent？HTTP user-agent？运维采集 agent（OTel Agent / Fluent Agent）？
- `prompt`：LLM 提示词？shell prompt？设计里的文案提示？
- `memory`：Agent 长期记忆？会话记忆？计算机内存 RAM？
- `tool`：LLM tool/function？一般开发工具？
- `MCP`：Model Context Protocol？Multi-Chip Package？微软 MCP 认证？
- `plan`：Agent 规划步骤？项目计划？

## 5. Output Notes

- Type 枚举：
  `prompt-pattern / agent-pattern / framework / protocol / eval / safety / memory / tool-use / orchestration / other`
- Confidence：命中论文（ReAct / ToT / Reflexion 等）或官方 repo README `high`；博客 / 讨论帖 `medium`。
- Note 建议挂原始论文 arXiv ID 或框架 GitHub 链接。

## 6. Sources（权威来源）

- LangChain Docs：https://python.langchain.com/docs/
- LangGraph Docs：https://langchain-ai.github.io/langgraph/
- LlamaIndex Docs：https://docs.llamaindex.ai/
- Microsoft Semantic Kernel：https://learn.microsoft.com/en-us/semantic-kernel/
- AutoGen：https://microsoft.github.io/autogen/
- CrewAI：https://docs.crewai.com/
- Anthropic Prompt Library：https://docs.anthropic.com/en/prompt-library/library
- OpenAI Function Calling Guide：https://platform.openai.com/docs/guides/function-calling
- Model Context Protocol：https://modelcontextprotocol.io/
- 论文：ReAct (arXiv:2210.03629) / ToT (arXiv:2305.10601) / Reflexion (arXiv:2303.11366)

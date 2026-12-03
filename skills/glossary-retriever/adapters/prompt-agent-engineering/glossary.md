# Prompt & Agent Engineering 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 提示词 | prompt | プロンプト | 프롬프트 | 给 LLM 的输入指令 / 上下文；与 data-ai 保持一致。 |
| 系统提示词 | system prompt | システムプロンプト | 시스템 프롬프트 | 定义模型角色、规则与约束的顶层提示。 |
| 用户提示词 | user prompt | ユーザープロンプト | 사용자 프롬프트 | 当前回合用户输入。 |
| 提示词模板 | prompt template | プロンプトテンプレート | 프롬프트 템플릿 | 带变量占位符的可复用提示结构。 |
| 少样本 | few-shot | few-shot | 퓨샷 | 在提示里放 N 条示例引导输出格式。 |
| 零样本 | zero-shot | ゼロショット | 제로샷 | 不给示例，直接靠指令完成任务。 |
| 上下文内学习 | in-context learning (ICL) | 文脈内学習 | 문맥 내 학습 | 仅通过提示中的示例完成新任务，不改权重。 |
| 思维链 | chain-of-thought (CoT) | 思考の連鎖 (CoT) | 사고의 연쇄 (CoT) | 让模型显式展开中间推理步骤。 |
| 思维树 | tree of thoughts (ToT) | 思考の樹 (ToT) | 생각의 트리 (ToT) | 将 CoT 扩展为可分支、可回溯的搜索树。 |
| 自一致性 | self-consistency | 自己一致性 | 자기 일관성 | 多次采样后投票聚合，提高推理稳健性。 |
| 反思 | reflection / Reflexion | リフレクション | 리플렉션 | Agent 对自身输出回顾并修正的模式。 |
| 工具调用 | tool use / tool calling | ツール呼び出し | 도구 호출 | 模型按结构化格式请求调用外部函数。 |
| 函数调用 | function calling | Function Calling | Function Calling | OpenAI 等厂商提供的结构化工具调用协议。 |
| 结构化输出 | structured output | 構造化出力 | 구조화된 출력 | 强约束模型输出 JSON / Schema。 |
| ReAct | ReAct | ReAct | ReAct | Reason + Act：交替"思考-行动-观察"的 Agent 模式。 |
| 智能体 | agent | エージェント | 에이전트 | 能规划、调用工具并迭代完成任务的 LLM 系统。 |
| 多智能体 | multi-agent | マルチエージェント | 멀티 에이전트 | 多个 agent 分工协作。 |
| 规划器 | planner | プランナー | 플래너 | 负责把目标拆成子任务的 agent 组件。 |
| 执行器 | executor | エグゼキューター | 실행기 | 按计划执行具体动作的 agent 组件。 |
| 路由器 | router | ルーター | 라우터 | 按输入意图把请求分发到不同子 agent / 工具的组件。 |
| 长期记忆 | long-term memory | 長期記憶 | 장기 기억 | Agent 跨会话保留的信息（常由向量库实现）。 |
| 短期记忆 | short-term memory | 短期記憶 | 단기 기억 | 当前会话 / 有限上下文窗口内的信息。 |
| 上下文工程 | context engineering | コンテキストエンジニアリング | 컨텍스트 엔지니어링 | 设计喂给模型的上下文内容、结构与顺序的实践。 |
| 检索增强生成 | retrieval-augmented generation (RAG) | RAG | RAG | 先检索再生成；与 data-ai 条目一致。 |
| 重排器 | reranker | リランカー | 리랭커 | 对候选文档做二次排序，提高 RAG 相关性。 |
| 护栏 | guardrails | ガードレール | 가드레일 | 对输入 / 输出做策略与合规检查的中间层。 |
| 提示词注入 | prompt injection | プロンプトインジェクション | 프롬프트 인젝션 | 攻击者让模型忽略系统指令的手法。 |
| 间接提示词注入 | indirect prompt injection | 間接プロンプトインジェクション | 간접 프롬프트 인젝션 | 恶意指令藏在被检索 / 被浏览的内容里。 |
| 越狱 | jailbreak | ジェイルブレイク | 탈옥 / 제일브레이크 | 绕过模型安全对齐的提示技巧。 |
| 事实化 | grounding | グラウンディング | 그라운딩 | 让回答锚定在外部事实或可引用材料上。 |
| LLM 作评审 | LLM-as-a-judge | LLM as a judge | LLM 판정 | 用 LLM 自动对其他模型输出打分 / 评估。 |
| 评测基准 | benchmark | ベンチマーク | 벤치마크 | 任务+数据集+指标三元组。 |
| MCP | Model Context Protocol (MCP) | MCP | MCP | Anthropic 提出的模型-工具/数据源连接协议。 |
| LangChain | LangChain | LangChain | LangChain | 主流 LLM 应用编排框架。 |
| LangGraph | LangGraph | LangGraph | LangGraph | 基于有向图的 agent 编排框架（LangChain 生态）。 |
| LlamaIndex | LlamaIndex | LlamaIndex | LlamaIndex | 面向检索与数据接入的 LLM 框架。 |
| Semantic Kernel | Semantic Kernel | Semantic Kernel | Semantic Kernel | 微软的 LLM 应用编排 SDK。 |
| AutoGen | AutoGen | AutoGen | AutoGen | 微软的多 agent 协作框架。 |
| CrewAI | CrewAI | CrewAI | CrewAI | 以"角色 + 任务"编排的多 agent 框架。 |

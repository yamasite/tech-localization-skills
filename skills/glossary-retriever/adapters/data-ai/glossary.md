# Data & AI 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| LLM | large language model (LLM) | LLM / 大規模言語モデル | LLM / 거대 언어 모델 | 大语言模型。 |
| 基础模型 | foundation model | 基盤モデル | 파운데이션 모델 | 在大规模通用数据上预训练、可适配多任务的模型。 |
| 预训练 | pre-training | 事前学習 | 사전 학습 | 在大规模语料上学习通用表示。 |
| 微调 | fine-tuning | ファインチューニング | 파인튜닝 | 用特定任务数据再训练的过程。 |
| SFT | supervised fine-tuning (SFT) | SFT | SFT | 监督微调：用高质量输入-输出对训练。 |
| RLHF | reinforcement learning from human feedback (RLHF) | RLHF | RLHF | 基于人类反馈的强化学习对齐。 |
| DPO | direct preference optimization (DPO) | DPO | DPO | 直接偏好优化，替代 RLHF 的轻量对齐方法。 |
| LoRA | low-rank adaptation (LoRA) | LoRA | LoRA | 低秩微调，只训练少量新增参数。 |
| MoE | mixture of experts (MoE) | MoE | MoE | 混合专家模型，推理时只激活部分专家。 |
| 注意力 | attention | アテンション | 어텐션 | 模型在序列内加权关注相关位置的机制。 |
| 多头注意力 | multi-head attention | マルチヘッドアテンション | 멀티헤드 어텐션 | 多组并行注意力投影。 |
| Transformer | Transformer | Transformer | Transformer | 基于自注意力的神经网络架构。 |
| 分词器 | tokenizer | トークナイザー | 토크나이저 | 把文本切成 token 的模块（BPE / SentencePiece 等）。 |
| 上下文窗口 | context window | コンテキスト長 | 컨텍스트 창 | 模型一次能看到的最大 token 数。 |
| KV 缓存 | KV cache | KVキャッシュ | KV 캐시 | 推理时缓存注意力的 Key/Value，提高后续 token 速度。 |
| 推理 | inference | 推論 | 추론 | 模型在线生成/预测的运行阶段（区别于训练）。 |
| 提示词 | prompt | プロンプト | 프롬프트 | 给模型的输入指令/上下文。 |
| 系统提示 | system prompt | システムプロンプト | 시스템 프롬프트 | 定义模型角色/规则的顶层提示。 |
| 少样本 | few-shot | few-shot / 少数ショット | few-shot / 퓨샷 | 在提示里给几条示例引导输出。 |
| 思维链 | chain-of-thought (CoT) | 思考の連鎖 (CoT) | 사고의 연쇄(CoT) | 让模型显式展开推理步骤。 |
| 幻觉 | hallucination | ハルシネーション | 환각 | 模型自信地生成错误事实。 |
| 对齐 | alignment | アラインメント | 얼라인먼트 | 让模型输出符合人类意图与安全要求。 |
| 嵌入 | embedding | 埋め込み | 임베딩 | 把文本/图像映射为稠密向量。 |
| 向量数据库 | vector database | ベクトルデータベース | 벡터 데이터베이스 | 支持向量相似度检索的数据库。 |
| 近似最近邻 | approximate nearest neighbor (ANN) | ANN / 近似最近傍 | ANN / 근사 최근접 이웃 | 在高维向量中快速查相似项。 |
| 检索增强生成 | retrieval-augmented generation (RAG) | RAG | RAG | 先检索再让模型基于结果生成。 |
| 智能体 | agent | エージェント | 에이전트 | 能规划并调用工具完成任务的模型系统。 |
| 工具调用 | tool use / function calling | ツール呼び出し / Function Calling | 도구 호출 / Function Calling | 模型按结构化格式请求调用外部函数。 |
| 数据仓库 | data warehouse | データウェアハウス | 데이터 웨어하우스 | 面向分析的结构化数据集中存储。 |
| 数据湖 | data lake | データレイク | 데이터 레이크 | 存放各种原始/半结构化数据的低成本存储。 |
| 湖仓一体 | lakehouse | レイクハウス | 레이크하우스 | 兼具数据湖弹性与数仓事务/性能的架构。 |
| 特征存储 | feature store | フィーチャーストア | 피처 스토어 | ML 特征的统一管理与在线/离线服务。 |
| ETL | extract-transform-load (ETL) | ETL | ETL | 抽取-转换-加载的数据集成范式。 |
| MLOps | MLOps | MLOps | MLOps | 面向机器学习生命周期的工程化实践。 |
| 评估集 | evaluation set / eval set | 評価セット | 평가 세트 | 用于衡量模型效果的数据集。 |

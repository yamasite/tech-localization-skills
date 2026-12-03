# Adapter: Data & AI（ML / LLM / Data）

## 1. Metadata

- id: `data-ai`
- name: Data & AI（机器学习 / 大模型 / 数据平台）
- version: v0.1
- scope: 覆盖机器学习与大语言模型相关术语、数据仓 / 湖 / 湖仓一体、特征工程、评估指标、RAG / Agent / Fine-tuning。**不覆盖**统计学本科课程级的基本概念（如"均值 / 方差"）。

## 2. Detection

- **Strong signals**：`LLM` / `RAG` / `embedding` / `vector database` / `fine-tuning` / `prompt engineering` / `transformer` / `attention` / `tokenization` / `context window` / `data warehouse` / `data lake` / `lakehouse` / `feature store`。
- **Weak signals**：`model` / `training` / `inference` / `dataset` / `accuracy` / `loss` / `epoch` / `batch`。
- **Anti-signals**：`model`（时装模特 / 数据模型 UML）、`agent`（房产中介）、`embedding`（UI 嵌入式）。

## 3. Translation Policy

- **保留英文**：`LLM / RAG / MoE / RLHF / DPO / LoRA / SFT / PPO / CoT / ReAct / embedding / transformer` 不翻译。
- **中文习惯**：
  - `prompt` → "提示词"（不是"提示"，避免与 UI toast 混淆）。
  - `fine-tuning` → "微调"。
  - `grounding` → "事实化 / 接地"（看上下文）。
  - `hallucination` → "幻觉"。
  - `context window` → "上下文窗口"（不是"语境窗口"）。
  - `inference` → "推理"（部署/运行场景）；`reasoning` 也是"推理"（推断链场景），注意区分。
- **禁用译法**：
  - `agent` → 尽量不用"代理"（和 network proxy 冲突），可用"智能体"或保留英文。
  - `attention` → "注意力"，别译成"关注"。
  - `head`（multi-head attention）→ "注意力头"。
- **数据平台**：`data warehouse / data lake / lakehouse` 已有稳定中文："数据仓库 / 数据湖 / 湖仓一体"。

## 4. Clarification

- `model`：ML 模型？数据模型（ER 图）？时装模特？
- `agent`：AI Agent？OS process agent？销售代理？
- `pipeline`：数据管道？CI/CD 流水线？
- `embedding`：向量嵌入？UI embed？
- `instance`：训练样本？VM 实例？

## 5. Output Notes

- Type 枚举：
  `model-family / training / inference / evaluation / retrieval / agent-pattern / data-infra / feature / prompt / other`
- Confidence：命中原始论文标题或厂商官方博客 `high`；社区转述 `medium`。

## 6. Sources（权威来源）

- arXiv：https://arxiv.org/
- Hugging Face Docs：https://huggingface.co/docs
- OpenAI Cookbook / API Docs：https://platform.openai.com/docs
- Anthropic Docs：https://docs.anthropic.com/
- Google Research Blog：https://research.google/blog/
- Google DeepMind：https://deepmind.google/
- Microsoft Research：https://www.microsoft.com/en-us/research/
- PyTorch / TensorFlow 中文文档：https://pytorch.org/docs/stable/ / https://www.tensorflow.org/?hl=zh-cn

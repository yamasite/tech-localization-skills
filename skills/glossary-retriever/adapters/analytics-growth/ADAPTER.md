# Adapter: Analytics & Growth（埋点 / 漏斗 / 留存 / A/B）

## 1. Metadata

- id: `analytics-growth`
- name: Analytics & Growth（数据分析 / 用户增长 / 实验）
- version: v0.1
- scope: 覆盖产品分析、埋点（event tracking）、漏斗、留存、cohort、归因、AARRR / RARRA、A/B 测试、多臂老虎机、MDE / 统计显著性、增长模型、用户画像、会话与属性、MAU/DAU/WAU、LTV/CAC、主流工具（Mixpanel / Amplitude / GA4 / PostHog）。**不覆盖** 可观测性指标 p99/SLO（走 `observability`）、ML 模型评估指标（走 `data-ai`）。

## 2. Detection

- **Strong signals**：`funnel` / `cohort analysis` / `retention` / `churn` / `AARRR` / `RARRA` / `pirate metrics` / `north star metric` / `attribution` / `last-click` / `first-click` / `multi-touch attribution` / `MTA` / `A/B test` / `AB test` / `split test` / `holdout` / `treatment group` / `control group` / `variant` / `MDE` / `minimum detectable effect` / `statistical significance` / `p-value` / `confidence interval` / `power analysis` / `SRM` / `sample ratio mismatch` / `multi-armed bandit` / `MAB` / `Thompson sampling` / `epsilon-greedy` / `MAU` / `DAU` / `WAU` / `LTV` / `CAC` / `ARPU` / `ARPDAU` / `CLV` / `funnel drop-off` / `event property` / `super property` / `user property` / `Mixpanel` / `Amplitude` / `GA4` / `Google Analytics 4` / `PostHog` / `Heap` / `Segment` / `RudderStack` / `mParticle`。
- **Weak signals**：`event` / `property` / `attribute` / `session` / `user` / `active user` / `conversion` / `acquisition` / `activation` / `referral` / `revenue` / `engagement` / `stickiness` / `funnel step` / `dashboard` / `segment` / `cohort` / `bucket` / `experiment`。
- **Anti-signals**：`event`（JS/DOM 事件 frontend-web / 系统事件 observability）、`session`（TCP/HTTP 会话 networking / 登录会话 security-identity）、`user`（linux user / DB user）、`segment`（音视频切片 multimedia / 网络分段 TCP segment / 数据分段）、`bucket`（S3 bucket cloud-services / 哈希桶）、`funnel`（物理漏斗）、`conversion`（单位换算 / 类型转换）。

## 3. Translation Policy

- **保留英文**：`Mixpanel / Amplitude / GA4 / PostHog / Heap / Segment / RudderStack / AARRR / RARRA / MAU / DAU / WAU / LTV / CAC / ARPU / ARPDAU / CLV / MTA / MDE / SRM / MAB` 不翻译。
- **中文习惯**：
  - `funnel` → "漏斗"。
  - `cohort` → "同期群 / cohort"（行业多保留英文 cohort）。
  - `cohort analysis` → "同期群分析"。
  - `retention` → "留存"；`retention rate` → "留存率"；`D1/D7/D30 retention` → "次日 / 七日 / 三十日留存"。
  - `churn` → "流失"；`churn rate` → "流失率"。
  - `attribution` → "归因"。
    - `last-click attribution` → "末次点击归因"
    - `first-click attribution` → "首次点击归因"
    - `multi-touch attribution (MTA)` → "多触点归因（MTA）"
  - `A/B test` → "A/B 测试"；不要写"AB 测试"（中间要斜杠，行业约定）。
  - `split test` → "分流测试"（A/B 测试的别称）。
  - `treatment` / `control` → "实验组 / 对照组"。
  - `variant` → "变体 / 实验变体"。
  - `holdout` → "保留组 / holdout"（行业多保留英文）。
  - `minimum detectable effect (MDE)` → "最小可检测效应（MDE）"。
  - `statistical significance` → "统计显著性"；`p-value` → "p 值"；`confidence interval` → "置信区间"。
  - `power analysis` → "功效分析"。
  - `sample ratio mismatch (SRM)` → "样本比例不匹配（SRM）"。
  - `multi-armed bandit (MAB)` → "多臂老虎机（MAB）"；不要译"多臂匪徒"。
  - `epsilon-greedy` → "ε-贪心"（保留希腊字母）。
  - `north star metric` → "北极星指标"；不要译"北极星度量"。
  - `AARRR` → "AARRR / 海盗指标"（Acquisition / Activation / Retention / Referral / Revenue）。
  - `DAU / MAU / WAU` → "日活 / 月活 / 周活"（DAU/MAU/WAU 英文缩写行业通用）。
  - `ARPU` → "每用户平均收入（ARPU）"；`ARPDAU` → "每日活用户平均收入（ARPDAU）"。
  - `LTV / CLV` → "用户终身价值（LTV）"。
  - `CAC` → "用户获取成本（CAC）"。
  - `LTV/CAC ratio` → "LTV/CAC 比"。
  - `conversion` → "转化"；`conversion rate` → "转化率"；**不要译"换算率"**。
  - `acquisition` → "获取 / 拉新"；`activation` → "激活"；`engagement` → "参与度"；`stickiness` → "粘性"（DAU/MAU）。
  - `event tracking` → "埋点 / 事件追踪"（"埋点"是中文行业黑话但很标准）。
  - `event property` → "事件属性"；`user property` → "用户属性"；`super property` → "超级属性（Mixpanel）"。
  - `user journey` → "用户旅程"。
  - `segment` → "用户分群"（不是"分段"——segment 在增长语境的专指）。
  - `bucket` → "分桶"（哈希分流）；实验里的 `bucketing` → "分桶分流"。
  - `dashboard` → "看板 / 仪表盘"。
- **禁用译法**：
  - 不要把 `funnel` 译成"过滤器"。
  - 不要把 `churn` 译成"搅拌"。
  - 不要把 `MAB` 译成"多臂匪徒"。
  - 不要把 `cohort` 译成"队列"（那是 queue）。
  - 不要把 `segment` 在增长语境译成"分段"。

## 4. Clarification

- `event`：埋点事件？DOM 事件（frontend-web）？OTel 事件（observability）？
- `session`：访问会话？TCP 会话（networking）？登录会话（security-identity）？
- `segment`：用户分群？网络 segment（networking）？音视频切片（multimedia）？
- `retention`：用户留存？数据保留策略（合规）？
- `conversion`：转化（增长）？类型转换（编程）？货币换算（fintech-payments）？
- `attribution`：归因？版权署名？
- `bucket`：分流桶？S3 bucket？哈希桶？

## 5. Output Notes

- Type 枚举：
  `metric / funnel-stage / experiment-design / attribution-model / growth-framework / tool / statistical-concept / event-schema / other`
- Confidence：命中工具官方文档（Mixpanel / Amplitude / GA4 / PostHog）或 A/B 测试学术来源（Kohavi 等）给 `high`；命中行业博客给 `medium`。

## 6. Sources（权威来源）

- Mixpanel Docs：https://docs.mixpanel.com/
- Amplitude Docs：https://amplitude.com/docs
- Google Analytics 4：https://support.google.com/analytics/
- PostHog Docs：https://posthog.com/docs
- Segment Docs：https://segment.com/docs/
- Ron Kohavi A/B Testing Book（参考）：https://experimentguide.com/
- Exp-Platform（Kohavi 团队 A/B 论文）：https://exp-platform.com/
- Reforge（增长框架）：https://www.reforge.com/blog
- Growth Hackers：https://growthhackers.com/

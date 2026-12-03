# Analytics & Growth 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 埋点 | event tracking | イベントトラッキング | 이벤트 트래킹 | 记录用户行为事件的工程实践；"埋点"是中文行业通用词。 |
| 事件 | event | イベント | 이벤트 | 产品中被记录的一次用户/系统行为。 |
| 事件属性 | event property | イベントプロパティ | 이벤트 속성 | 附在事件上的键值对（如 page、button_id）。 |
| 用户属性 | user property | ユーザープロパティ | 사용자 속성 | 描述用户的键值对（plan、country）。 |
| 超级属性 | super property | スーパープロパティ | 슈퍼 속성 | Mixpanel 中自动附加到所有后续事件的属性。 |
| 漏斗 | funnel | ファネル | 퍼널 | 按步骤顺序转化率分析的模型。 |
| 漏斗流失 | funnel drop-off | ファネル離脱 | 퍼널 이탈 | 某一步之后用户未继续到下一步。 |
| 转化率 | conversion rate | コンバージョン率 | 전환율 | 完成目标行为的用户占比。 |
| 同期群 | cohort | コホート | 코호트 | 按共同起点（如注册周）划分的用户群；行业多保留 cohort。 |
| 同期群分析 | cohort analysis | コホート分析 | 코호트 분석 | 按 cohort 观察留存/消费等随时间的变化。 |
| 留存 | retention | リテンション / 継続 | 리텐션 | 用户在 T 时间后仍活跃的比例。 |
| 留存率 | retention rate | リテンション率 / 継続率 | 리텐션율 | 同上，量化指标。 |
| 次日留存 | D1 retention | 翌日継続率 | D1 리텐션 | 注册后第 1 天仍活跃。 |
| 七日留存 | D7 retention | 7日継続率 | D7 리텐션 | 注册后第 7 天仍活跃。 |
| 三十日留存 | D30 retention | 30日継続率 | D30 리텐션 | 注册后第 30 天仍活跃。 |
| 流失 | churn | チャーン / 解約 | 처지 / 이탈 | 用户不再使用/付费。 |
| 流失率 | churn rate | チャーン率 | 이탈율 | 周期内流失用户占比。 |
| 日活 | daily active user (DAU) | DAU / デイリーアクティブユーザー | DAU | 单日活跃用户数。 |
| 月活 | monthly active user (MAU) | MAU / マンスリーアクティブユーザー | MAU | 单月活跃用户数。 |
| 周活 | weekly active user (WAU) | WAU | WAU | 单周活跃用户数。 |
| 粘性 | stickiness (DAU/MAU) | スティッキネス | 고착도 | DAU/MAU 比值；用户多频繁回访。 |
| 北极星指标 | North Star Metric (NSM) | ノーススターメトリック | 노스 스타 메트릭 | 公司/产品唯一最核心的指标。 |
| AARRR | AARRR | AARRR | AARRR | 获取/激活/留存/推荐/收入 海盗漏斗框架。 |
| RARRA | RARRA | RARRA | RARRA | AARRR 的留存优先重排框架。 |
| 用户获取 | acquisition | 獲得 / アクイジション | 획득 | 吸引新用户到产品。 |
| 激活 | activation | アクティベーション | 활성화 | 新用户完成关键首次价值动作（Aha Moment）。 |
| 参与度 | engagement | エンゲージメント | 참여도 | 用户在产品内行为的深度与频率。 |
| 推荐 | referral | リファラル | 추천 | 老用户拉来新用户。 |
| 收入 | revenue | 収益 | 수익 | 产品创造的货币价值。 |
| 归因 | attribution | アトリビューション | 어트리뷰션 | 把转化归因到某次触达/渠道的方法。 |
| 末次点击归因 | last-click attribution | ラストクリック帰属 | 라스트 클릭 어트리뷰션 | 归因给最后一次可归属点击。 |
| 首次点击归因 | first-click attribution | ファーストクリック帰属 | 퍼스트 클릭 어트리뷰션 | 归因给第一次可归属点击。 |
| 多触点归因 | multi-touch attribution (MTA) | マルチタッチ帰属 | 멀티터치 어트리뷰션 | 分权重归因给多个触达。 |
| 媒体组合建模 | media mix modeling (MMM) | メディアミックスモデリング | 미디어 믹스 모델링 | 用宏观回归衡量各渠道对总销售的贡献。 |
| A/B 测试 | A/B test | A/Bテスト | A/B 테스트 | 并行对照实验比较变体效果；行业写法含斜杠。 |
| 分流测试 | split test | スプリットテスト | 스플릿 테스트 | A/B 测试的别称。 |
| 多变量测试 | multivariate test (MVT) | マルチバリアントテスト / MVT | 다변량 테스트 / MVT | 多因子同时实验。 |
| 实验组 | treatment group | 実験群 / トリートメント群 | 실험군 | 接受变体的用户群。 |
| 对照组 | control group | 対照群 | 대조군 | 接受基线的用户群。 |
| 保留组 | holdout | ホールドアウト | 홀드아웃 | 长期不接受任何实验以衡量总收益的用户群。 |
| 变体 | variant | バリアント | 변이 | A/B 测试中的某个实验版本。 |
| 最小可检测效应 | minimum detectable effect (MDE) | 最小検出可能効果 | 최소 탐지 가능 효과 | 在给定样本量与功效下能检出的最小差异。 |
| 统计显著性 | statistical significance | 統計的有意性 | 통계적 유의성 | 观察到的差异不太可能是偶然的。 |
| p 值 | p-value | p値 | p-값 | 零假设下观察到该结果或更极端的概率。 |
| 置信区间 | confidence interval (CI) | 信頼区間 | 신뢰 구간 | 参数真值按置信度落在的区间。 |
| 功效分析 | power analysis | 検出力分析 | 검정력 분석 | 计算达到指定 MDE 所需样本量。 |
| 样本比例不匹配 | sample ratio mismatch (SRM) | サンプル比の不一致 | 샘플 비율 불일치 | 实验分流比与预期显著偏离，警告实验污染。 |
| 多臂老虎机 | multi-armed bandit (MAB) | 多腕バンディット | 다중 슬롯머신 | 动态分配流量最大化收益的在线实验方法。 |
| Thompson 采样 | Thompson sampling | Thompsonサンプリング | 톰슨 샘플링 | 贝叶斯 MAB 常用策略。 |
| ε-贪心 | epsilon-greedy | ε-greedy | ε-greedy | 简单的 MAB 策略，ε 概率探索。 |
| 用户终身价值 | lifetime value (LTV / CLV) | ライフタイムバリュー / LTV | LTV / CLV | 用户整个生命周期带来的净收入。 |
| 获客成本 | customer acquisition cost (CAC) | 顧客獲得コスト / CAC | CAC | 获取一个付费用户的平均成本。 |
| LTV/CAC 比 | LTV/CAC ratio | LTV/CAC 比率 | LTV/CAC 비율 | 判断单位经济模型健康度；> 3 常被认为健康。 |
| ARPU | average revenue per user (ARPU) | ARPU | ARPU | 每用户平均收入。 |
| ARPDAU | average revenue per DAU (ARPDAU) | ARPDAU | ARPDAU | 每日活用户平均收入（游戏常用）。 |
| 用户分群 | segment | セグメント | 세그먼트 | 按属性/行为切出的子集人群；不是"分段"。 |
| 分桶 | bucket / bucketing | バケット | 버킷 | 实验把用户按哈希分入不同桶的过程。 |
| 看板 | dashboard | ダッシュボード | 대시보드 | 指标可视化面板。 |
| 用户旅程 | user journey | ユーザージャーニー | 사용자 여정 | 用户在产品内的完整路径与关键节点。 |
| 功能开关 | feature flag / feature toggle | フィーチャーフラグ | 피처 플래그 | 按条件动态启用/关闭功能的机制。 |
| 灰度发布 | canary rollout / gradual rollout | カナリアリリース | 카나리 출시 | 小流量先放量再逐步扩大；与 devops-infra 一致。 |
| Mixpanel | Mixpanel | Mixpanel | Mixpanel | 产品分析工具，超级属性系概念来源。 |
| Amplitude | Amplitude | Amplitude | Amplitude | 产品分析工具，强在用户旅程。 |
| Google Analytics 4 | Google Analytics 4 (GA4) | GA4 | GA4 | Google 基于事件的新一代分析工具。 |
| PostHog | PostHog | PostHog | PostHog | 开源产品分析与实验平台。 |
| Segment | Segment | Segment | Segment | CDP（客户数据平台）常用集成层。 |

# Observability 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 可观测性 | observability | オブザーバビリティ | 관측 가능성 | 从外部输出推断系统内部状态的能力。 |
| 遥测 | telemetry | テレメトリ | 텔레메트리 | 系统上报给观测平台的数据（日志 / 指标 / 追踪）。 |
| 日志 | log | ログ | 로그 | 系统/应用运行时输出的事件文本。 |
| 指标 | metric | メトリクス | 메트릭 | 数值型时序测量值（Counter / Gauge / Histogram）。 |
| 追踪 | trace | トレース | 트레이스 | 一次请求在分布式系统内跨服务的调用链。 |
| 跨度 | span | スパン | 스팬 | 一次 trace 中的单个操作节点。 |
| Trace ID | trace ID | トレースID | 트레이스 ID | 贯穿一次请求的唯一标识。 |
| OpenTelemetry | OpenTelemetry (OTel) | OpenTelemetry | OpenTelemetry | CNCF 的遥测数据收集标准。 |
| OTLP | OTLP | OTLP | OTLP | OpenTelemetry 的统一传输协议。 |
| 采集器 | collector / agent | コレクター | 컬렉터 | 接收、处理、导出遥测数据的进程。 |
| 导出器 | exporter | エクスポーター | 익스포터 | 把数据推送到后端（Prometheus / Jaeger 等）。 |
| Prometheus | Prometheus | Prometheus | Prometheus | 开源指标监控与时序数据库。 |
| PromQL | PromQL | PromQL | PromQL | Prometheus 的查询语言。 |
| 计数器 | counter | カウンター | 카운터 | 只增不减的累积指标（如请求总数）。 |
| 仪表盘值 | gauge | ゲージ | 게이지 | 可增可减的瞬时值（如当前连接数）。 |
| 直方图 | histogram | ヒストグラム | 히스토그램 | 分桶统计分布（常用于延迟）。 |
| 基数 | cardinality | カーディナリティ | 카디널리티 | 一个标签可能取值的数量；过高会撑爆存储。 |
| 采样 | sampling | サンプリング | 샘플링 | 只保留部分追踪以控制量级。 |
| 头部采样 | head sampling | ヘッドサンプリング | 헤드 샘플링 | 在 trace 起点决定是否保留。 |
| 尾部采样 | tail sampling | テールサンプリング | 테일 샘플링 | 等 trace 结束后再决定，常保留错误/慢请求。 |
| 告警 | alert | アラート | 알림 | 命中阈值/规则时的通知。 |
| 告警规则 | alerting rule | アラートルール | 알림 규칙 | 何时触发告警的条件定义。 |
| 错误预算 | error budget | エラーバジェット | 에러 버짓 | 1 − SLO，用于衡量可接受的错误量。 |
| 四大黄金信号 | four golden signals | 4大ゴールデンシグナル | 4대 골든 시그널 | 延迟 / 流量 / 错误 / 饱和度（SRE Book）。 |
| RED 方法 | RED method | RED メソッド | RED 메서드 | 请求速率 / 错误率 / 持续时间三大指标。 |
| USE 方法 | USE method | USE メソッド | USE 메서드 | 利用率 / 饱和度 / 错误三大指标（资源视角）。 |
| p99 延迟 | p99 latency | p99レイテンシ | p99 지연 | 99 分位的延迟值。 |
| APM | application performance monitoring (APM) | APM | APM | 面向应用性能的监控体系。 |
| 真实用户监控 | real user monitoring (RUM) | RUM | RUM | 采集真实用户浏览器端性能数据。 |
| 合成监控 | synthetic monitoring | 合成監視 | 합성 모니터링 | 用探针主动模拟用户访问。 |
| 故障事件 | incident | インシデント | 인시던트 | 影响用户体验的异常状况。 |
| 事后复盘 | postmortem | ポストモーテム | 포스트모템 | 事件结束后对根因与改进项的总结。 |
| 运行手册 | runbook | ランブック | 런북 | 标准化处置步骤文档。 |
| 值班 | on-call | オンコール | 온콜 | 轮值响应告警的职责。 |
| 事件响应 | incident response | インシデントレスポンス | 인시던트 대응 | 从发现到恢复的整套处置流程。 |

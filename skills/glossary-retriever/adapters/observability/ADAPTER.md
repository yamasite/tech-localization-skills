# Adapter: Observability

## 1. Metadata

- id: `observability`
- name: Observability（日志 / 指标 / 追踪 / APM）
- version: v0.1
- scope: 覆盖可观测性三支柱（Logs / Metrics / Traces）、APM、SLO / SLI、告警与事件响应。

## 2. Detection

- **Strong signals**：`OpenTelemetry` / `OTLP` / `distributed tracing` / `span` / `trace ID` / `Prometheus` / `PromQL` / `cardinality` / `histogram` / `heatmap` / `APM` / `SLO`。
- **Weak signals**：`log` / `metric` / `trace` / `alert` / `dashboard` / `incident` / `on-call`。
- **Anti-signals**：`log`（伐木 / 日志本）、`trace`（痕迹一般含义）。

## 3. Translation Policy

- **保留英文**：`OpenTelemetry / OTLP / Prometheus / PromQL / eBPF / APM / RED / USE / p99 / p50` 不翻译。
- **中文习惯**：
  - `observability` → "可观测性"（不是"可见性"）。
  - `telemetry` → "遥测"。
  - `span` → "跨度"（带英文括注）。
  - `trace` → "调用链 / 追踪"（根据语境）；`trace ID` 保留英文。
  - `cardinality` → "基数"（高基数问题）。
  - `incident` → "故障事件"（不是"事故"，避免法律含义）。
  - `on-call` → "值班"。
- **禁用译法**：`histogram` → "直方图"，不要"柱状图"（条形图意思不同）。

## 4. Clarification

- `trace`：分布式追踪？栈 trace？调试打印？
- `event`：遥测事件？业务事件？DOM 事件？
- `log`：日志文件？数学 log？
- `metric`：指标？度量衡？

## 5. Output Notes

- Type 枚举：
  `pillar / protocol / metric-type / tracing / alerting / incident / reliability / other`
- Confidence：命中 OpenTelemetry 规范、Prometheus 文档、SRE Book 给 `high`。

## 6. Sources（权威来源）

- OpenTelemetry Docs：https://opentelemetry.io/docs/
- OTLP 协议：https://opentelemetry.io/docs/specs/otlp/
- Prometheus Docs：https://prometheus.io/docs/
- Grafana Docs：https://grafana.com/docs/
- Google SRE Books（golden signals / SLO）：https://sre.google/books/
- OpenMetrics：https://openmetrics.io/
- CNCF Observability Whitepaper：https://github.com/cncf/tag-observability/
- W3C Trace Context：https://www.w3.org/TR/trace-context/

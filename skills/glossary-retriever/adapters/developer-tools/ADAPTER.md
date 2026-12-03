# Adapter: Developer Tools（SDK / CLI / API）

## 1. Metadata

- id: `developer-tools`
- name: Developer Tools（SDK / CLI / API / Package / Release）
- version: v0.1
- scope: 覆盖 SDK 文档、CLI 使用说明、API Reference、包管理与发布相关术语。**不覆盖**具体编程语言的语法术语。

## 2. Detection

- **Strong signals**：`SDK` / `CLI` / `REST API` / `GraphQL` / `gRPC` / `webhook` / `pagination` / `idempotency` / `rate limit` / `semver`。
- **Weak signals**：`endpoint` / `client` / `server` / `request` / `response` / `auth` / `token` / `status code` / `retry` / `timeout` / `package`。
- **Anti-signals**：`client`（业务客户含义）、`package`（物流含义）。

## 3. Translation Policy

- **保留英文**：`SDK / CLI / API / HTTP / JSON / YAML / OAuth / JWT / CRUD / semver / webhook / polyfill` 不翻译。
- **中文习惯**：`endpoint` → "端点"；`rate limit` → "速率限制"（不是"频率限制"）；`idempotent` → "幂等"；`pagination` → "分页"（不是"页码"）。
- **版本号**：`v1.2.3` 保留英文；首次提 SemVer 说明"语义化版本 (Semantic Versioning, SemVer)"。
- **禁用译法**：`deprecated` → "已弃用"（不要"废弃"），`breaking change` → "破坏性变更"（不要"不兼容变更"，语义范围更广）。
- **JA/KO**：多数保留英文或片假名（`エンドポイント` / `엔드포인트`）。

## 4. Clarification

- `client`：SDK 客户端？API 消费方？业务客户？
- `service`：后端服务？产品 SaaS？
- `header`：HTTP header？邮件 header？文档标题？
- `method`：HTTP method？类方法？
- `resource`：REST resource？系统资源？

## 5. Output Notes

- Type 枚举：
  `api-pattern / auth / transport / data-format / versioning / lifecycle / error / throttling / tooling / other`
- Confidence：命中 RFC / OpenAPI / 厂商 API 规范的 `high`；仅来自某 SDK README 的 `medium`。

## 6. Sources（权威来源）

- OpenAPI Specification：https://spec.openapis.org/
- GraphQL 规范：https://spec.graphql.org/
- gRPC 官方文档：https://grpc.io/docs/
- REST API 设计（Microsoft）：https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
- Semantic Versioning：https://semver.org/lang/zh-CN/
- MDN Web Docs（中文）：https://developer.mozilla.org/zh-CN/
- Stripe API Reference（API 设计参考实现）：https://stripe.com/docs/api

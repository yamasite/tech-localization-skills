# Adapter: Cloud Services（IaaS / PaaS / SaaS）

## 1. Metadata

- id: `cloud-services`
- name: Cloud Services（IaaS / PaaS / SaaS / FaaS / BaaS）
- version: v0.1
- scope: 覆盖云服务分层、计算 / 存储 / 网络 / 身份 / 计费的通用术语；特指三大云（AWS / Azure / GCP）及国内云（阿里云 / 腾讯云 / 火山引擎 / 华为云）共享的抽象概念。**不覆盖**具体产品名的一对一翻译（那类应由厂商术语表负责）。

## 2. Detection

- **Strong signals**：`IaaS` / `PaaS` / `SaaS` / `FaaS` / `BaaS` / `region` / `availability zone` / `VPC` / `subnet` / `IAM` / `serverless` / `managed service`。
- **Weak signals**：`cloud` / `instance` / `cluster` / `tenant` / `SLA` / `RPO` / `RTO` / `autoscaling` / `load balancer`。
- **Anti-signals**：`cloud`（云朵天气）、`instance`（"一个实例"在 OOP 语境）。

## 3. Translation Policy

- **中文术语**：遵循各厂商中文门户的公开译法；冲突时优先用**描述性译名 + 英文括注**：`可用区 (Availability Zone, AZ)`。
- **保留英文**：`VPC / IAM / SLA / RPO / RTO / SRE / CDN / DNS / TLS / TCP / UDP / QPS / TPS` 首次出现给中文解释，之后保留缩写。
- **JA/KO**：几乎全借英文或片假名（`インスタンス` / `리전`），不要硬翻成"事例 / 인스턴스"之外的说法。
- **禁用译法**：
  - `instance` → 不译为"事例"（除非明确是 OOP 上下文），云语境统一"实例"。
  - `region` → 统一"区域"（不是"地域"；"地域"更偏向地理学）。
  - `deploy` → "部署"，不要"展开"。
- **层级名**：IaaS / PaaS / SaaS 首次出现加展开：基础设施即服务 / 平台即服务 / 软件即服务。

## 4. Clarification

- `instance`：云实例？类实例？
- `tenant`：多租户的租户？房屋承租人？
- `node`：Kubernetes 节点？区块链节点？DOM 节点？
- `service`：SaaS 产品？微服务？Kubernetes Service？systemd service？
- `zone`：Availability Zone？DNS zone？时区？
- `region`：云区域？一般地理地区？

## 5. Output Notes

- Type 枚举：
  `service-tier / compute / storage / network / identity / observability / billing / compliance / region-topology / other`
- Confidence：命中厂商官方中文文档给 `high`；仅命中 IETF/ISO 标准（如 `RFC 6749` 对 OAuth 2.0）给 `high`；行业口语给 `medium`。

## 6. Sources（权威来源）

- AWS 中文文档：https://docs.aws.amazon.com/zh_cn/
- Azure 中文文档：https://learn.microsoft.com/zh-cn/azure/
- Google Cloud 中文文档：https://cloud.google.com/docs?hl=zh-cn
- 阿里云文档：https://help.aliyun.com/
- 华为云文档：https://support.huaweicloud.com/
- 腾讯云文档：https://cloud.tencent.com/document
- CNCF Landscape：https://landscape.cncf.io/

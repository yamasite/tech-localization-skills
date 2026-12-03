# Adapter: DevOps & Infrastructure

## 1. Metadata

- id: `devops-infra`
- name: DevOps & Infrastructure（CI/CD / K8s / 容器 / IaC / Service Mesh）
- version: v0.1
- scope: 覆盖构建、发布、容器编排、基础设施即代码、配置管理、服务网格、部署策略。**不覆盖**具体厂商产品的内部概念（那些应进入各云厂商或该产品的专属 adapter）。

## 2. Detection

- **Strong signals**：`Kubernetes` / `K8s` / `container` / `Docker` / `Helm` / `Istio` / `Envoy` / `kubectl` / `CRD` / `operator` / `GitOps` / `IaC` / `Terraform` / `CloudFormation` / `Ansible` / `CI/CD` / `pipeline`。
- **Weak signals**：`pod` / `node` / `cluster` / `namespace` / `deployment` / `rollout` / `canary` / `blue/green`。
- **Anti-signals**：`pod`（耳机盒 / 豆荚）、`node`（DOM / 区块链）、`pipeline`（石油管道）。

## 3. Translation Policy

- **保留英文**：`Kubernetes / Docker / Helm / Istio / Envoy / Terraform / Ansible / Prometheus / Grafana / Jenkins / GitHub Actions / GitLab CI / ArgoCD / Flux` 保留品牌原名；品牌大小写严格。
- **中文习惯**：
  - `container` → "容器"。
  - `pod` → 保留英文，首次出现给"Pod（Kubernetes 的最小调度单元）"。
  - `namespace` → "命名空间"。
  - `cluster` → "集群"。
  - `deployment` → "部署（Deployment）"，既是资源类型也是过程，靠上下文。
  - `rollout` → "发布"或"滚动更新"。
  - `rollback` → "回滚"。
  - `canary` → "金丝雀（灰度）"，首次给双括注。
  - `blue/green` → "蓝绿（部署）"。
  - `sidecar` → "边车"。
  - `service mesh` → "服务网格"。
  - `infrastructure as code` → "基础设施即代码 (IaC)"。
- **禁用译法**：`pod` 不译为"豆荚"；`service` 在 K8s 语境不译为"服务产品"。

## 4. Clarification

- `service`：K8s Service？微服务？systemd service？SaaS 产品？
- `node`：K8s Node？DOM Node？区块链节点？
- `ingress`：K8s Ingress？一般"入口"？
- `deployment`：K8s Deployment 资源？部署动作？
- `secret`：K8s Secret 资源？一般"秘密"？

## 5. Output Notes

- Type 枚举：
  `container / orchestration / networking / storage / config / iac / ci-cd / release-strategy / service-mesh / other`
- Confidence：命中 CNCF 官方文档、Kubernetes 官网、Terraform Registry 给 `high`。

## 6. Sources（权威来源）

- Kubernetes 中文文档：https://kubernetes.io/zh-cn/docs/
- Helm Docs：https://helm.sh/docs/
- Istio Docs：https://istio.io/latest/docs/
- Terraform Docs：https://developer.hashicorp.com/terraform/docs
- Argo CD：https://argo-cd.readthedocs.io/
- CNCF Landscape：https://landscape.cncf.io/
- The Twelve-Factor App（中文）：https://12factor.net/zh_cn/
- GitLab / GitHub Actions 文档：https://docs.gitlab.com/ee/ci/ / https://docs.github.com/en/actions

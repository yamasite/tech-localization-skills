# DevOps & Infrastructure 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 容器 | container | コンテナ | 컨테이너 | 通过 namespace / cgroups 隔离的轻量运行单元。 |
| 容器镜像 | container image | コンテナイメージ | 컨테이너 이미지 | 打包好的只读文件系统与元数据。 |
| 镜像仓库 | image registry | レジストリ | 레지스트리 | 托管容器镜像的远程仓库（Docker Hub / GHCR 等）。 |
| OCI 规范 | Open Container Initiative (OCI) | OCI | OCI | 容器镜像与运行时的开放标准。 |
| Kubernetes | Kubernetes (K8s) | Kubernetes | Kubernetes | 容器编排与运行时平台。 |
| kubectl | kubectl | kubectl | kubectl | 与 K8s API 交互的命令行工具。 |
| 集群 | cluster | クラスター | 클러스터 | 一组被共同控制平面管理的节点。 |
| 节点 | node | ノード | 노드 | 集群中的一台工作机。 |
| Pod | Pod | Pod | Pod | K8s 最小调度单元，含 1+ 容器。 |
| 命名空间 | namespace | ネームスペース | 네임스페이스 | 集群内的逻辑资源分组。 |
| Deployment | Deployment | Deployment | Deployment | 声明式管理 Pod 副本集合的资源。 |
| StatefulSet | StatefulSet | StatefulSet | StatefulSet | 有状态工作负载的编排资源。 |
| DaemonSet | DaemonSet | DaemonSet | DaemonSet | 让每个节点都跑一个 Pod 的资源。 |
| Job / CronJob | Job / CronJob | Job / CronJob | Job / CronJob | 一次性 / 定时任务资源。 |
| Service | Service | Service | Service | K8s 中的稳定虚拟 IP + 负载均衡入口。 |
| Ingress | Ingress | Ingress | Ingress | 集群外到内的 HTTP/HTTPS 路由规则。 |
| ConfigMap | ConfigMap | ConfigMap | ConfigMap | 非敏感配置数据对象。 |
| Secret | Secret | Secret | Secret | 敏感数据对象（默认只做 Base64，非加密）。 |
| 持久卷 | persistent volume (PV) | 永続ボリューム (PV) | 영구 볼륨(PV) | 独立于 Pod 生命周期的存储资源。 |
| 持久卷声明 | persistent volume claim (PVC) | PVC | PVC | Pod 申领持久卷的请求。 |
| 自定义资源定义 | custom resource definition (CRD) | CRD / カスタムリソース定義 | CRD / 사용자 정의 리소스 정의 | 扩展 K8s API 的自定义资源类型。 |
| Operator 模式 | Operator pattern | Operator パターン | 오퍼레이터 패턴 | 用 CRD + 控制器封装领域知识，自动运维。 |
| Helm | Helm | Helm | Helm | Kubernetes 的包管理器（Chart）。 |
| Helm Chart | Helm chart | Helm チャート | Helm 차트 | Kubernetes 资源模板与默认值的打包。 |
| Kustomize | Kustomize | Kustomize | Kustomize | K8s 原生的声明式叠加/覆盖工具。 |
| 服务网格 | service mesh | サービスメッシュ | 서비스 메시 | 通过边车代理统一治理服务间通信。 |
| 边车 | sidecar | サイドカー | 사이드카 | 与主容器同 Pod 运行的辅助容器。 |
| Envoy | Envoy | Envoy | Envoy | 高性能 L7 代理，常作为 sidecar。 |
| Istio | Istio | Istio | Istio | 基于 Envoy 的服务网格控制平面。 |
| 基础设施即代码 | infrastructure as code (IaC) | Infrastructure as Code (IaC) | 인프라 코드화(IaC) | 用版本化代码声明式管理基础设施。 |
| Terraform | Terraform | Terraform | Terraform | HashiCorp 的跨云 IaC 工具。 |
| 状态文件 | state file | ステートファイル | 상태 파일 | Terraform 保存现实世界资源与配置映射的文件。 |
| Ansible | Ansible | Ansible | Ansible | 基于 SSH 的配置管理与编排工具。 |
| 流水线 | pipeline | パイプライン | 파이프라인 | CI/CD 的编排流程定义。 |
| 阶段 | stage | ステージ | 스테이지 | 流水线内的一个执行环节（build / test / deploy）。 |
| 构建产物 | artifact | 成果物 / アーティファクト | 아티팩트 | 构建阶段产出的二进制 / 镜像等。 |
| 金丝雀发布 | canary release | カナリアリリース | 카나리 배포 | 仅放量小部分流量到新版本以验证。 |
| 蓝绿部署 | blue-green deployment | ブルーグリーンデプロイメント | 블루-그린 배포 | 同时维护两套环境并切流实现零宕机。 |
| 滚动更新 | rolling update | ローリングアップデート | 롤링 업데이트 | 逐步替换旧实例的发布策略。 |
| 回滚 | rollback | ロールバック | 롤백 | 把版本回退到上一个可用状态。 |
| 特性开关 | feature flag | フィーチャーフラグ | 기능 플래그 | 用配置控制功能开启/关闭，解耦部署与发布。 |
| GitOps | GitOps | GitOps | GitOps | 以 Git 仓库为单一真实源来驱动运维变更。 |

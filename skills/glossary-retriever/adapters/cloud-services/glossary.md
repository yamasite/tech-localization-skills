# Cloud Services 术语表（种子 MVP）

说明：面向"云服务用户手册 / API 文档 / 架构白皮书"类文本。JA/KO 大量使用片假名借词。

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| IaaS | Infrastructure as a Service (IaaS) | IaaS | IaaS | 基础设施即服务：租用虚拟机/网络/存储等底层资源。 |
| PaaS | Platform as a Service (PaaS) | PaaS | PaaS | 平台即服务：租用运行时/中间件/托管数据库。 |
| SaaS | Software as a Service (SaaS) | SaaS | SaaS | 软件即服务：直接租用完整软件功能。 |
| FaaS | Function as a Service (FaaS) | FaaS | FaaS | 函数即服务：事件触发、按调用计费的无服务器计算。 |
| BaaS | Backend as a Service (BaaS) | BaaS | BaaS | 后端即服务：封装好的认证/数据库/推送等后端能力。 |
| 区域 | region | リージョン | 리전 | 云服务的地理大区，一个 region 含多个 AZ。 |
| 可用区 | availability zone (AZ) | アベイラビリティーゾーン (AZ) | 가용 영역(AZ) | region 内部物理/电力隔离的独立机房域。 |
| 边缘节点 | edge location / PoP | エッジロケーション | 엣지 로케이션 | 靠近用户的网络接入点（常用于 CDN）。 |
| 虚拟私有云 | virtual private cloud (VPC) | VPC | VPC | 逻辑隔离的虚拟网络，用户自控 IP / 子网 / 路由。 |
| 子网 | subnet | サブネット | 서브넷 | VPC 内的 IP 段划分单元。 |
| 安全组 | security group | セキュリティグループ | 보안 그룹 | 虚拟防火墙规则集合，控制进出流量。 |
| 负载均衡 | load balancer | ロードバランサー | 로드 밸런서 | 把流量分发到多个后端实例。 |
| 弹性伸缩 | auto scaling | オートスケーリング | 오토 스케일링 | 根据指标自动增减实例数。 |
| 实例 | instance | インスタンス | 인스턴스 | 一台虚拟机 / 托管资源的运行副本。 |
| 对象存储 | object storage | オブジェクトストレージ | 오브젝트 스토리지 | 按"桶 + 对象"组织的海量非结构化存储（如 S3）。 |
| 块存储 | block storage | ブロックストレージ | 블록 스토리지 | 可挂载为磁盘的裸块设备。 |
| 文件存储 | file storage | ファイルストレージ | 파일 스토리지 | NFS/SMB 协议共享的托管文件系统。 |
| 冷存储 | cold / archival storage | コールドストレージ | 콜드 스토리지 | 低频访问、低成本、恢复慢的存储层。 |
| CDN | content delivery network (CDN) | CDN | CDN | 内容分发网络，用边缘缓存加速静态资源。 |
| DNS | domain name system (DNS) | DNS | DNS | 域名解析服务。 |
| TLS | transport layer security (TLS) | TLS | TLS | 传输层加密协议（HTTPS 的基础）。 |
| IAM | identity and access management (IAM) | IAM | IAM | 身份与访问管理：用户/角色/策略。 |
| RBAC | role-based access control (RBAC) | RBAC | RBAC | 基于角色的访问控制。 |
| SLA | service level agreement (SLA) | SLA | SLA | 服务等级协议，对可用性/延迟等的承诺。 |
| SLO | service level objective (SLO) | SLO | SLO | 内部服务等级目标（通常比 SLA 更严）。 |
| SLI | service level indicator (SLI) | SLI | SLI | 服务等级的实际指标测量（成功率/时延等）。 |
| RPO | recovery point objective (RPO) | RPO | RPO | 灾难恢复可接受的数据丢失时间窗口。 |
| RTO | recovery time objective (RTO) | RTO | RTO | 灾难恢复可接受的停机时长。 |
| 多租户 | multi-tenant | マルチテナント | 멀티 테넌트 | 多用户共享同一套基础设施但逻辑隔离。 |
| 按量计费 | pay-as-you-go / on-demand | 従量課金 | 종량제 | 按实际用量付费，不预付。 |
| 预留实例 | reserved instance | リザーブドインスタンス | 예약 인스턴스 | 预付 + 折扣锁定长期容量。 |
| 竞价实例 | spot instance | スポットインスタンス | 스팟 인스턴스 | 使用闲置容量，价格低但可能被回收。 |
| 托管服务 | managed service | マネージドサービス | 관리형 서비스 | 厂商负责运维的即用型服务。 |
| 无服务器 | serverless | サーバーレス | 서버리스 | 开发者不关心服务器，按调用/资源计费。 |
| 控制平面 | control plane | コントロールプレーン | 컨트롤 플레인 | 负责下发配置/决策的管理面。 |
| 数据平面 | data plane | データプレーン | 데이터 플레인 | 实际处理请求/数据的转发面。 |
| 配额 | quota / limit | クォータ | 할당량 | 账户级的资源上限。 |
| 账单 | billing | 請求 | 청구 | 计费与账单。 |

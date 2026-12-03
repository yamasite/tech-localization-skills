# Security & Identity 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 认证 | authentication | 認証 | 인증 | 确认"你是谁"。 |
| 授权 | authorization | 認可 | 인가 | 确认"你能做什么"。 |
| 凭证 | credential | 資格情報 | 자격 증명 | 用于认证的密钥 / 密码 / Token。 |
| 主体 | principal | プリンシパル | 주체 | 被认证和授权的实体（用户 / 服务）。 |
| OAuth 2.0 | OAuth 2.0 | OAuth 2.0 | OAuth 2.0 | 授权委托的行业标准协议（RFC 6749）。 |
| OIDC | OpenID Connect (OIDC) | OIDC | OIDC | 在 OAuth 2.0 之上的身份认证层。 |
| SAML | Security Assertion Markup Language (SAML) | SAML | SAML | 企业 SSO 常用的 XML 身份断言协议。 |
| JWT | JSON Web Token (JWT) | JWT | JWT | 基于 JSON 的签名令牌（RFC 7519）。 |
| 访问令牌 | access token | アクセストークン | 액세스 토큰 | 用于访问资源的短期凭证。 |
| 刷新令牌 | refresh token | リフレッシュトークン | 리프레시 토큰 | 用于换取新访问令牌的长期凭证。 |
| ID 令牌 | ID token | IDトークン | ID 토큰 | OIDC 中承载用户身份信息的 JWT。 |
| PKCE | Proof Key for Code Exchange (PKCE) | PKCE | PKCE | 公开客户端的授权码保护扩展（RFC 7636）。 |
| 授权码 | authorization code | 認可コード | 인증 코드 | OAuth 授权码模式中临时换 token 的中间码。 |
| 客户端凭证 | client credentials | クライアントクレデンシャル | 클라이언트 자격 증명 | 机器到机器的授权模式。 |
| 单点登录 | single sign-on (SSO) | シングルサインオン | 싱글 사인온 | 一次登录通达多个系统。 |
| 多因素认证 | multi-factor authentication (MFA) | 多要素認証 (MFA) | 다중 인증(MFA) | 组合"你知道/你拥有/你是"多种因素。 |
| 动态口令 | time-based one-time password (TOTP) | TOTP | TOTP | 基于时间生成的一次性密码。 |
| 通行密钥 | passkey | パスキー | 패스키 | 基于公钥加密的无密码凭证（WebAuthn/FIDO2）。 |
| 双向 TLS | mutual TLS (mTLS) | 相互TLS | mTLS | 客户端与服务端互相验证证书。 |
| 公钥基础设施 | public key infrastructure (PKI) | 公開鍵基盤 (PKI) | 공개 키 기반 구조(PKI) | 证书签发与信任体系。 |
| 证书 | X.509 certificate | 証明書 | 인증서 | 绑定公钥与身份的签名文档。 |
| 吊销列表 | certificate revocation list (CRL) | CRL | CRL | 已作废证书清单。 |
| 密钥管理服务 | key management service (KMS) | KMS | KMS | 托管生成 / 存储 / 轮换加密密钥。 |
| 硬件安全模块 | hardware security module (HSM) | HSM | HSM | 加密操作专用硬件，密钥不可导出。 |
| 信封加密 | envelope encryption | エンベロープ暗号化 | 봉투 암호화 | 用主密钥加密数据密钥，再用数据密钥加密数据。 |
| 散列 | hash | ハッシュ | 해시 | 单向摘要函数输出。 |
| HMAC | HMAC | HMAC | HMAC | 基于散列与密钥的消息认证码。 |
| 基于角色访问控制 | role-based access control (RBAC) | RBAC | RBAC | 通过角色绑定权限。 |
| 基于属性访问控制 | attribute-based access control (ABAC) | ABAC | ABAC | 根据用户 / 资源 / 环境属性决策。 |
| 零信任 | zero trust | ゼロトラスト | 제로 트러스트 | "从不信任，始终验证"的网络安全范式。 |
| 身份提供者 | identity provider (IdP) | IdP / 認証プロバイダー | IdP / 자격 증명 공급자 | 负责认证用户并签发身份断言的系统。 |
| 服务提供者 | service provider (SP) | サービスプロバイダー | 서비스 공급자 | 信任 IdP 以接入用户的应用方。 |
| SCIM | SCIM | SCIM | SCIM | 系统间用户与组自动同步的标准。 |
| 密钥轮换 | key rotation | 鍵ローテーション | 키 회전 | 定期替换密钥以缩小泄露影响面。 |
| 威胁模型 | threat model | 脅威モデル | 위협 모델 | 系统化分析系统面临的威胁。 |

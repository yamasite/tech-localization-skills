# Adapter: Security & Identity

## 1. Metadata

- id: `security-identity`
- name: Security & Identity（身份 / 权限 / 加密 / 合规）
- version: v0.1
- scope: 覆盖认证授权协议、加密与签名、密钥管理、零信任、合规标准。**不覆盖**具体漏洞 CVE 描述。

## 2. Detection

- **Strong signals**：`OAuth 2.0` / `OIDC` / `SAML` / `JWT` / `mTLS` / `PKI` / `KMS` / `HSM` / `SSO` / `MFA` / `zero trust` / `IAM` / `RBAC` / `ABAC` / `SCIM`。
- **Weak signals**：`token` / `signature` / `certificate` / `private key` / `audit` / `compliance`。
- **Anti-signals**：`key`（物理钥匙 / keyboard 按键）。

## 3. Translation Policy

- **保留英文**：`OAuth / OIDC / SAML / JWT / JWS / JWE / JWK / PKI / KMS / HSM / mTLS / HMAC / RSA / ECDSA / HKDF / SSO / MFA / TOTP / SCIM` 不翻译。
- **中文习惯**：
  - `authentication` → "认证"；`authorization` → "授权"；两词**不可互换**。
  - `credential` → "凭证"。
  - `nonce` → "随机串"/"nonce"，首次出现保留 nonce 加说明。
  - `principal` → "主体"。
  - `subject` → 看协议语境：SAML 里 = 主体；证书里 = 主题。
  - `scope` → "授权范围"。
- **禁用译法**：`grant` 在 OAuth 里不译成"赠予"，用"授权类型（grant type）"。
- **合规**：`SOC 2 / ISO 27001 / GDPR / HIPAA / PCI DSS` 保留原名。

## 4. Clarification

- `token`：OAuth token？CSRF token？session token？API key？
- `key`：加密密钥？API key？字典 key？
- `signature`：数字签名？手写签名？函数签名？
- `subject`：SAML 主体？证书主题？消息主题？
- `policy`：IAM 策略？保险政策？

## 5. Output Notes

- Type 枚举：
  `auth-protocol / token / crypto / key-management / policy / compliance / threat / identity-provisioning / other`
- Confidence：命中 RFC（6749 / 7519 / 8252 等）或 ISO 标准给 `high`；厂商定义给 `medium`。

## 6. Sources（权威来源）

- IETF OAuth 2.0：https://datatracker.ietf.org/doc/html/rfc6749
- OpenID Connect：https://openid.net/developers/specs/
- SAML 2.0：https://docs.oasis-open.org/security/saml/v2.0/
- JWT / RFC 7519：https://datatracker.ietf.org/doc/html/rfc7519
- PKCE / RFC 7636：https://datatracker.ietf.org/doc/html/rfc7636
- WebAuthn：https://www.w3.org/TR/webauthn-2/
- FIDO Alliance：https://fidoalliance.org/specifications/
- NIST SP 800-63：https://pages.nist.gov/800-63-3/
- OWASP：https://owasp.org/

# Adapter: Fintech & Payments

## 1. Metadata

- id: `fintech-payments`
- name: Fintech & Payments（支付 / 金融 / 合规）
- version: v0.1
- scope: 覆盖收单、对账、风控、清结算、身份核验、卡组织与支付协议。**不覆盖**具体会计准则条款与宏观金融市场术语。

## 2. Detection

- **Strong signals**：`PCI DSS` / `3-D Secure` / `SCA` / `PSD2` / `merchant of record` / `MoR` / `acquirer` / `issuer` / `chargeback` / `reconciliation` / `KYC` / `KYB` / `AML` / `CTF` / `CVV` / `PAN` / `PSP` / `interchange fee`。
- **Weak signals**：`payment` / `card` / `wallet` / `refund` / `settlement` / `fraud` / `risk`。
- **Anti-signals**：`card`（实体贺卡）、`wallet`（实体钱包）。

## 3. Translation Policy

- **保留英文**：`PCI DSS / 3-D Secure / SCA / PSD2 / KYC / KYB / AML / CTF / BIN / MCC / ISO 8583 / ISO 20022 / SWIFT / IBAN / SEPA / ACH / RTP` 不翻译。
- **中文习惯**：
  - `acquirer` → "收单机构"；`issuer` → "发卡机构"。
  - `merchant` → "商户"（不是"商家"，支付语境里"商户"更正式）。
  - `settlement` → "清结算"（含清算 clearing + 结算 settlement 语义，按场景细分）。
  - `chargeback` → "拒付"（银行发起的退款争议）。
  - `refund` → "退款"（商户主动）。
  - `reconciliation` → "对账"。
  - `authorization` 在支付语境 → "授权（预授权）"，与 security 里的"授权"区分。
  - `risk rules` → "风控规则"。
- **金额**：遵循 [i18n-formats 的货币约定]（无小数币种注意 JPY / KRW / VND）。
- **禁用译法**：`float`（在途资金）不要译成"浮动"。

## 4. Clarification

- `authorization`：支付预授权？IAM 授权？
- `capture`：捕获图像？支付扣款？
- `wallet`：电子钱包？加密钱包？实体钱包？
- `card`：信用卡？借记卡？礼品卡？
- `network`：卡组织网络？计算机网络？

## 5. Output Notes

- Type 枚举：
  `payment-method / player / flow / risk-compliance / fee / protocol / reconciliation / dispute / regulation / other`
- Confidence：命中卡组织（Visa / Mastercard / UnionPay）、监管（PBOC / EU / FinCEN）、ISO 标准的 `high`。

## 6. Sources（权威来源）

- EMVCo（含 3-D Secure 规范）：https://www.emvco.com/
- PCI Security Standards Council：https://www.pcisecuritystandards.org/
- ISO 20022：https://www.iso20022.org/
- ISO 8583：https://www.iso.org/standard/31628.html
- Stripe Docs：https://stripe.com/docs
- Adyen Docs：https://docs.adyen.com/
- Visa Developer：https://developer.visa.com/
- Mastercard Developers：https://developer.mastercard.com/
- FATF（反洗钱框架）：https://www.fatf-gafi.org/

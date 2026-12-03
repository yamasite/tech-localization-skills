# Fintech & Payments 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 收单机构 | acquirer | アクワイアラ | 매입사 | 为商户处理收款的银行/机构。 |
| 发卡机构 | issuer | イシュア | 발급사 | 为持卡人发卡并承担信用风险的银行。 |
| 卡组织 | card network / scheme | カードネットワーク | 카드 네트워크 | Visa / Mastercard / UnionPay / JCB 等清算网络。 |
| 支付服务提供商 | payment service provider (PSP) | PSP / 決済サービスプロバイダー | PSP / 결제 서비스 제공자 | 为商户整合多种支付方式的中介。 |
| 支付网关 | payment gateway | 決済ゲートウェイ | 결제 게이트웨이 | 把商户订单转发给卡组织/银行的技术节点。 |
| 名义收款方 | merchant of record (MoR) | マーチャント・オブ・レコード | MoR / 마스터 머천트 | 对外合同/票据上的收款主体，常承担合规与税务。 |
| 交换费 | interchange fee | インターチェンジフィー | 인터체인지 수수료 | 收单向发卡支付的卡组织规则费。 |
| 商户扣率 | merchant discount rate (MDR) | 加盟店手数料 | 가맹점 수수료 | 商户每笔交易被扣的手续费率。 |
| 主卡号 | primary account number (PAN) | カード番号 (PAN) | 기본 계좌번호(PAN) | 印在卡面的 13–19 位卡号。 |
| BIN | bank identification number (BIN/IIN) | BIN | BIN | 卡号前 6–8 位，标识发卡机构。 |
| CVV | card verification value (CVV/CVC) | セキュリティコード | 보안 코드(CVV) | 卡背签名栏数字，防盗刷。 |
| 3-D Secure | 3-D Secure (3DS) | 3Dセキュア | 3D 시큐어 | 卡组织的发卡行身份验证层（短信/APP 等）。 |
| 强客户认证 | strong customer authentication (SCA) | 強力な顧客認証 (SCA) | 강력한 고객 인증(SCA) | 欧盟 PSD2 要求的多因素验证。 |
| PCI DSS | Payment Card Industry Data Security Standard | PCI DSS | PCI DSS | 卡组织制定的持卡人数据保护标准。 |
| 支付预授权 | authorization | オーソリ / オーソリゼーション | 오쏘리 / 승인 | 冻结资金但未实际扣款。 |
| 扣款 | capture | キャプチャ | 캡처 | 对已授权金额的真实扣款。 |
| 撤销 | void | 取消 / Void | 무효 처리 / Void | 取消尚未入账的授权。 |
| 冲正 | reversal | リバーサル | 역처리 | 因异常回滚已发生的交易。 |
| 退款 | refund | 返金 | 환불 | 商户主动把款项退回持卡人。 |
| 拒付 | chargeback | チャージバック | 지불 거절 | 持卡人向发卡行发起的争议，资金先退后审。 |
| 争议申诉 | representment | 再提示 / リプリゼントメント | 재제출(representment) | 商户对拒付提交证据以追回款项。 |
| 清算 | clearing | クリアリング | 청산 | 机构间核对交易并确定应收应付。 |
| 结算 | settlement | 決済 / セトルメント | 정산 | 资金实际完成转移到商户账户。 |
| 对账 | reconciliation | 照合 / リコンシリエーション | 대사 / 정산 대조 | 核对订单 / 支付 / 银行流水的三方一致。 |
| 在途资金 | float | フロート | 플로트 | 已收到但尚未结算给商户的资金。 |
| 拨付 | payout | ペイアウト | 지급 | 把结算资金拨到商户银行账户。 |
| 定期扣款 | recurring / subscription billing | 定期課金 | 정기 결제 | 按周期自动扣款，常需 CoF。 |
| 保存卡 | card on file (CoF) | 保存済みカード | 저장된 카드 | 商户保存卡片信息以便二次/定期扣款。 |
| KYC | know your customer (KYC) | KYC | KYC | 客户身份核验。 |
| KYB | know your business (KYB) | KYB | KYB | 商户主体资质核验。 |
| AML | anti-money laundering (AML) | アンチマネーロンダリング | 자금세탁 방지 | 反洗钱合规体系。 |
| 名单筛查 | sanctions screening | 制裁スクリーニング | 제재 대상자 스크리닝 | 比对 OFAC / UN / EU 等制裁名单。 |
| 风控规则 | risk rules | リスクルール | 리스크 규칙 | 拒绝 / 挑战 / 放行交易的判断逻辑。 |
| 交易欺诈 | fraud | 不正利用 | 사기 | 非授权/盗卡/伪冒交易。 |
| ISO 8583 | ISO 8583 | ISO 8583 | ISO 8583 | 卡交易报文的经典国际标准。 |
| ISO 20022 | ISO 20022 | ISO 20022 | ISO 20022 | 新一代金融电文标准，用于 SWIFT/SEPA/RTP。 |
| IBAN | international bank account number (IBAN) | IBAN | IBAN | 国际银行账户号码。 |
| SWIFT / BIC | SWIFT code / BIC | SWIFTコード / BIC | SWIFT / BIC | 全球银行标识代码。 |

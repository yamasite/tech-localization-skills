# Blockchain & Web3 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 区块链 | blockchain | ブロックチェーン | 블록체인 | 通过密码学和共识维护的分布式账本。 |
| 区块 | block | ブロック | 블록 | 打包交易的基本数据单元。 |
| 交易 | transaction | トランザクション | 트랜잭션 | 链上发起的一次状态变更；首次出现可写"链上交易"与数据库事务区分。 |
| Ethereum | Ethereum | イーサリアム | 이더리움 | 支持智能合约的 L1 公链。 |
| EVM | Ethereum Virtual Machine (EVM) | EVM | EVM | 以太坊虚拟机，事实标准智能合约执行环境。 |
| Solidity | Solidity | Solidity | Solidity | EVM 最主流的智能合约语言。 |
| Bitcoin | Bitcoin | ビットコイン | 비트코인 | 首个去中心化数字货币与公链。 |
| Solana | Solana | Solana | Solana | 高吞吐 L1 公链，使用 PoH + PoS。 |
| L1 | layer one (L1) | レイヤー1 | L1 | 底层主链（如以太坊、比特币）。 |
| L2 | layer two (L2) | レイヤー2 | L2 | 构建在 L1 之上、复用 L1 安全性的扩展层。 |
| rollup | rollup | ロールアップ | 롤업 | 把大量交易汇总到 L1 的扩容方案；行业多保留英文。 |
| 乐观 rollup | optimistic rollup | オプティミスティックロールアップ | 옵티미스틱 롤업 | 默认有效，依赖欺诈证明挑战。 |
| 零知识 rollup | ZK rollup | ZKロールアップ | ZK 롤업 | 提交有效性证明保证状态正确。 |
| 欺诈证明 | fraud proof | フラウドプルーフ | 사기 증명 | 挑战方提交证明声明状态更新不合法。 |
| 有效性证明 | validity proof | バリディティプルーフ | 유효성 증명 | 以零知识证明一次性证明状态更新合法。 |
| 零知识证明 | zero-knowledge proof (ZKP) | ゼロ知識証明 | 영지식 증명 | 不泄露信息本身即可证明知道的证明系统。 |
| zk-SNARK | zk-SNARK | zk-SNARK | zk-SNARK | 简洁非交互式零知识证明族。 |
| zk-STARK | zk-STARK | zk-STARK | zk-STARK | 基于哈希的零知识证明，抗量子。 |
| Merkle 树 | Merkle tree | マークルツリー | 머클 트리 | 用哈希汇总大量数据、可按叶子给出成员证明。 |
| 共识 | consensus | コンセンサス | 합의 | 分布式节点就状态达成一致的机制。 |
| 工作量证明 | Proof of Work (PoW) | プルーフ・オブ・ワーク | 작업 증명 | 以算力竞赛出块的共识（Bitcoin 原始 Ethereum）。 |
| 权益证明 | Proof of Stake (PoS) | プルーフ・オブ・ステーク | 지분 증명 | 以质押额决定出块权；与销售终端 PoS 撞名，首次出现务必展开。 |
| 验证者 | validator | バリデーター | 검증자 | PoS 网络中质押并参与共识的节点。 |
| 质押 | staking | ステーキング | 스테이킹 | 锁定代币参与 PoS 以获得收益。 |
| 流动性质押 | liquid staking | リキッドステーキング | 리퀴드 스테이킹 | 质押同时获得可转让的衍生代币（如 stETH）。 |
| 再质押 | restaking | リステーキング | 리스테이킹 | 把已质押的 ETH 再度委托到其他验证服务；EigenLayer 代表。 |
| 罚没 | slashing | スラッシング | 슬래싱 | 对作恶验证者扣除部分质押。 |
| 最终性 | finality | ファイナリティ | 최종성 | 交易不再被回滚的状态。 |
| 分叉 | fork | フォーク | 포크 | 链分裂为两条；硬分叉/软分叉依兼容性区分。 |
| 硬分叉 | hard fork | ハードフォーク | 하드 포크 | 非向后兼容的协议升级。 |
| 软分叉 | soft fork | ソフトフォーク | 소프트 포크 | 向后兼容的协议升级。 |
| 智能合约 | smart contract | スマートコントラクト | 스마트 컨트랙트 | 在链上执行的可验证程序。 |
| Gas | gas | ガス | 가스 | 执行合约消耗的计量单位；不要译"汽油"。 |
| gwei | gwei | gwei | gwei | 10⁻⁹ ETH，常用 Gas 价单位。 |
| 基础费用 | base fee | ベースフィー | 베이스 피 | EIP-1559 引入的按需销毁部分。 |
| 优先费 | priority fee / tip | プライオリティフィー | 우선순위 수수료 | 给验证者的小费，加速打包。 |
| nonce | nonce | nonce | nonce | 交易序号或挖矿随机数，保留英文。 |
| mempool | mempool | メムプール | 멤풀 | 未打包交易的内存池；行业多保留英文。 |
| MEV | maximal extractable value (MEV) | MEV | MEV | 通过重排序/插入/审查交易提取的价值。 |
| 账户抽象 | account abstraction (AA) | アカウント抽象化 | 계정 추상화 | 用智能合约实现账户逻辑（ERC-4337）。 |
| ERC-20 | ERC-20 | ERC-20 | ERC-20 | 以太坊同质化代币标准。 |
| ERC-721 | ERC-721 | ERC-721 | ERC-721 | NFT 代币标准。 |
| ERC-1155 | ERC-1155 | ERC-1155 | ERC-1155 | 多代币标准（同时含 FT 与 NFT）。 |
| ERC-4337 | ERC-4337 | ERC-4337 | ERC-4337 | 账户抽象标准，不修改共识层。 |
| ERC-4626 | ERC-4626 | ERC-4626 | ERC-4626 | 金库（vault）代币标准。 |
| NFT | NFT / non-fungible token | NFT | NFT | 非同质化代币；中文多保留 NFT。 |
| SBT | soulbound token (SBT) | ソウルバウンドトークン | 소울바운드 토큰 | 不可转让的 NFT，用于身份/凭证。 |
| DAO | decentralized autonomous organization (DAO) | DAO | DAO | 去中心化自治组织；多保留英文。 |
| 钱包 | wallet | ウォレット | 지갑 | 管理私钥与签名的工具。 |
| 冷钱包 | cold wallet / hardware wallet | コールドウォレット | 콜드 월렛 | 离线存储私钥的钱包。 |
| 热钱包 | hot wallet | ホットウォレット | 핫 월렛 | 联网的钱包。 |
| 助记词 | seed phrase / mnemonic | シードフレーズ / ニーモニック | 시드 구문 / 니모닉 | BIP-39 规范的 12/24 词恢复短语。 |
| 私钥 | private key | 秘密鍵 / プライベートキー | 개인 키 | 用于签名的秘密密钥。 |
| 公钥 | public key | 公開鍵 | 공개 키 | 由私钥派生，用于推导地址与验签。 |
| 地址 | address | アドレス | 주소 | 由公钥哈希而来的账户标识。 |
| 预言机 | oracle | オラクル | 오라클 | 把链下数据送上链的中间层；不要译"甲骨文"。 |
| Chainlink | Chainlink | Chainlink | Chainlink | 最主流的去中心化预言机网络。 |
| AMM | automated market maker (AMM) | 自動マーケットメーカー | 자동 시장 조성자 | 基于公式的链上做市模式。 |
| 流动性池 | liquidity pool (LP) | 流動性プール | 유동성 풀 | 存入代币提供交易深度的智能合约账户。 |
| 无常损失 | impermanent loss (IL) | インパーマネントロス | 무상 손실 | LP 因价格波动相对持币产生的相对损失。 |
| TVL | total value locked (TVL) | TVL / 総ロック額 | TVL | 协议/生态锁定的总资产价值。 |
| 借贷协议 | lending protocol | レンディングプロトコル | 대출 프로토콜 | 超额抵押借贷系统（Aave / Compound）。 |
| 清算 | liquidation | 清算 | 청산 | 抵押率不足时强制卖出抵押物还债。 |
| 稳定币 | stablecoin | ステーブルコイン | 스테이블코인 | 锚定法币或一篮子资产的代币。 |
| USDT / USDC / DAI | USDT / USDC / DAI | USDT / USDC / DAI | USDT / USDC / DAI | 主流美元稳定币。 |
| 跨链桥 | cross-chain bridge | クロスチェーンブリッジ | 크로스체인 브릿지 | 在不同链之间转移资产/消息的协议。 |
| 包装代币 | wrapped token | ラップドトークン | 래핑된 토큰 | 用另一条链上的合约代表原始资产（如 wBTC）。 |
| 全节点 | full node | フルノード | 풀 노드 | 存全部区块并验证所有规则的节点。 |
| 轻客户端 | light client | ライトクライアント | 라이트 클라이언트 | 只验证区块头的节点；用于移动端 / 浏览器。 |

# Adapter: Blockchain & Web3（链 / L2 / DeFi / ZK / 钱包）

## 1. Metadata

- id: `blockchain-web3`
- name: Blockchain & Web3（区块链 / Web3）
- version: v0.1
- scope: 覆盖公链 L1 / L2（Ethereum / Bitcoin / Solana / Cosmos / Polkadot / Arbitrum / Optimism / Base / zkSync）、共识（PoW / PoS / BFT）、智能合约（Solidity / Vyper / Rust / Move）、钱包、DeFi（AMM / lending / staking）、NFT / SBT、rollup（Optimistic / ZK）、账户抽象、跨链桥、稳定币、治理。**不覆盖** 传统银行支付（走 `fintech-payments`）、PoS 销售终端（会与 Proof-of-Stake 冲突，见 §4）。

## 2. Detection

- **Strong signals**：`Ethereum` / `ETH` / `Bitcoin` / `BTC` / `EVM` / `Solidity` / `Vyper` / `Solana` / `Cosmos` / `Polkadot` / `Arbitrum` / `Optimism` / `Base` / `zkSync` / `Starknet` / `Polygon` / `Avalanche` / `L1` / `L2` / `rollup` / `optimistic rollup` / `ZK rollup` / `fraud proof` / `validity proof` / `zk-SNARK` / `zk-STARK` / `Plonk` / `Groth16` / `MPT` / `Merkle Patricia Trie` / `Merkle tree` / `consensus` / `PoW` / `PoS` / `proof of work` / `proof of stake` / `BFT` / `Byzantine Fault Tolerance` / `Tendermint` / `HotStuff` / `slashing` / `validator` / `staking` / `liquid staking` / `LST` / `LRT` / `restaking` / `EigenLayer` / `MEV` / `maximal extractable value` / `flashbots` / `mempool` / `gas` / `gwei` / `EIP-1559` / `nonce` / `ERC-20` / `ERC-721` / `ERC-1155` / `ERC-4337` / `account abstraction` / `AA` / `smart wallet` / `seed phrase` / `mnemonic` / `private key` / `public key` / `AMM` / `LP` / `liquidity pool` / `Uniswap` / `impermanent loss` / `IL` / `TVL` / `yield farming` / `lending` / `oracle` / `Chainlink` / `SBT` / `soulbound token` / `NFT` / `bridge` / `wrapped token` / `stablecoin` / `USDT` / `USDC` / `DAI`。
- **Weak signals**：`chain` / `block` / `transaction` / `wallet` / `token` / `smart contract` / `address` / `signature` / `hash` / `fork` / `finality` / `epoch` / `slot` / `light client` / `full node` / `decentralization` / `permissionless` / `trustless`。
- **Anti-signals**：`chain`（锁链 / 其他 chain 一般意义 / LangChain 走 prompt-agent-engineering）、`block`（HTML 块 / 内存块）、`fork`（进程 fork / 叉子 / Git fork）、`node`（K8s node / DOM node）、`transaction`（数据库事务 databases / 支付交易 fintech-payments）、`PoS`（Point of Sale 销售终端走 fintech-payments）、`gas`（燃气）、`mint`（薄荷 / 造币厂通用）、`oracle`（Oracle 数据库 databases）、`bridge`（网桥 networking / 桥接模式）。

## 3. Translation Policy

- **保留英文**：`Ethereum / Bitcoin / EVM / Solidity / Vyper / Solana / Cosmos / Polkadot / Arbitrum / Optimism / Base / zkSync / Starknet / Polygon / Avalanche / rollup / zk-SNARK / zk-STARK / Plonk / Groth16 / EigenLayer / MEV / Flashbots / Uniswap / Chainlink / USDT / USDC / DAI / ERC-20 / ERC-721 / ERC-1155 / ERC-4337 / EIP-1559` 不翻译。
- **中文习惯**：
  - `blockchain` → "区块链"。
  - `block` → "区块"；`block height` → "区块高度"；`block time` → "出块时间"。
  - `transaction` → "交易"（链上语境，和数据库事务区分）；首次出现可写"链上交易 / transaction"。
  - `fork` → "分叉"（链分叉）；`hard fork` → "硬分叉"；`soft fork` → "软分叉"。
  - `consensus` → "共识"。
  - `Proof of Work (PoW)` → "工作量证明（PoW）"。
  - `Proof of Stake (PoS)` → "权益证明（PoS）"——**注意与销售终端 PoS 区分**，首次出现务必展开。
  - `validator` → "验证者 / Validator"（行业多保留英文 validator）。
  - `staking` → "质押"；`slashing` → "罚没 / slashing"。
  - `liquid staking` → "流动性质押"。
  - `restaking` → "再质押"。
  - `finality` → "最终性 / 终局性"。
  - `mempool` → "内存池 / mempool"（行业多保留）。
  - `gas` → "Gas / 燃料费"（首次出现可给"燃料费"，后续保留 Gas）。
  - `gwei` → "gwei"，保留英文（10⁻⁹ ETH）。
  - `wei` → "wei"，保留英文。
  - `nonce` → "nonce"，保留英文（交易序号 / 工作量证明随机数）。
  - `L1 / L2` → "一层网络 / 二层网络（L1/L2）"首次出现，后续用 L1/L2。
  - `rollup` → "rollup / 汇总"（行业多保留英文 rollup）。
  - `optimistic rollup` → "乐观 rollup（OP Rollup）"。
  - `ZK rollup` → "零知识 rollup（ZK Rollup）"。
  - `fraud proof` → "欺诈证明"；`validity proof` → "有效性证明"。
  - `zero-knowledge proof` → "零知识证明（ZKP）"。
  - `smart contract` → "智能合约"。
  - `wallet` → "钱包"；`hot wallet` → "热钱包"；`cold wallet` → "冷钱包"。
  - `seed phrase / mnemonic` → "助记词"。
  - `private key / public key` → "私钥 / 公钥"；`address` → "地址"。
  - `gas fee` → "Gas 费"；`gas limit` → "Gas 上限"；`base fee` → "基础费用（EIP-1559）"；`priority fee` → "小费 / 优先费"。
  - `account abstraction (AA)` → "账户抽象（AA）"；`ERC-4337` 保留原文。
  - `AMM` → "自动做市商（AMM）"。
  - `liquidity pool (LP)` → "流动性池"。
  - `impermanent loss (IL)` → "无常损失"。
  - `yield farming` → "收益耕作 / yield farming"（多保留英文）。
  - `lending protocol` → "借贷协议"。
  - `stablecoin` → "稳定币"。
  - `oracle`（区块链语境）→ "预言机"——**不要译"甲骨文"**。
  - `bridge` → "跨链桥"。
  - `wrapped token` → "包装代币"；`wBTC` → "wBTC（包装比特币）"。
  - `NFT` → "NFT / 非同质化代币"（中文多保留 NFT）。
  - `SBT` → "SBT / 灵魂绑定代币"。
  - `DAO` → "DAO / 去中心化自治组织"（多保留 DAO）。
  - `MEV` → "最大可提取价值（MEV）"；不要译"矿工可提取价值"（已泛化）。
  - `TVL` → "总锁仓量（TVL）"。
- **禁用译法**：
  - 不要把 `oracle` 在区块链语境译成"甲骨文"。
  - 不要把 `mint`（铸造 NFT/代币）译成"薄荷"。
  - 不要把 `gas` 译成"汽油"。
  - 不要把 `liquidity` 译成"液体"。
  - 不要把 `burn`（销毁代币）译成"燃烧"不带引号——直接"销毁 / burn"。

## 4. Clarification

- `PoS`：Proof of Stake（权益证明）？Point of Sale（销售终端 → `fintech-payments`）？
- `transaction`：链上交易？数据库事务？法币支付交易？
- `chain`：区块链？LangChain（`prompt-agent-engineering`）？锁链？
- `node`：区块链节点？K8s 节点？DOM 节点？
- `oracle`：预言机？Oracle 数据库？
- `bridge`：跨链桥？网桥（networking）？桥接模式？
- `fork`：分叉？进程 fork？Git fork？
- `token`：代币？OAuth token（`security-identity`）？词元（`data-ai`）？
- `wallet`：加密钱包？支付钱包（`fintech-payments` Apple Pay / 微信钱包）？

## 5. Output Notes

- Type 枚举：
  `chain / layer / consensus / primitive / token-standard / wallet / defi-primitive / scaling / cryptography / governance / infrastructure / stablecoin / other`
- Confidence：命中 EIP / BIP 规范、Ethereum.org / Bitcoin.org 官方文档给 `high`；命中项目官方文档（Uniswap / Chainlink 等）给 `high`；社区博客给 `medium`。
- 每次涉及 `PoS`，在 `Notes` 明确是 Proof of Stake 还是 Point of Sale，消除歧义。

## 6. Sources（权威来源）

- Ethereum.org（中文）：https://ethereum.org/zh/
- Ethereum Improvement Proposals (EIPs)：https://eips.ethereum.org/
- Bitcoin.org / BIPs：https://bitcoin.org/ / https://github.com/bitcoin/bips
- Solana Docs：https://docs.solana.com/
- Cosmos SDK Docs：https://docs.cosmos.network/
- Polkadot Wiki：https://wiki.polkadot.network/
- OpenZeppelin Contracts：https://docs.openzeppelin.com/contracts/
- Uniswap Docs：https://docs.uniswap.org/
- Chainlink Docs：https://docs.chain.link/
- L2Beat（L2 数据与研究）：https://l2beat.com/
- Vitalik Buterin 博客：https://vitalik.eth.limo/

# Adapter: Databases（关系 / NoSQL / NewSQL / Vector）

## 1. Metadata

- id: `databases`
- name: Databases（数据库系统）
- version: v0.1
- scope: 覆盖关系型数据库（PostgreSQL / MySQL / Oracle / SQL Server）、NoSQL（MongoDB / Redis / Cassandra / DynamoDB / Elasticsearch）、NewSQL（TiDB / CockroachDB / Spanner）、向量库（pgvector / Milvus / Pinecone / Weaviate）的事务、索引、分片、复制、隔离级别、查询优化与 SQL 方言。**不覆盖** 数据仓 / 数据湖 / 特征库（走 `data-ai`）、K/V 缓存的运维（走 `devops-infra`）。

## 2. Detection

- **Strong signals**：`PostgreSQL` / `Postgres` / `MySQL` / `MongoDB` / `Redis` / `Cassandra` / `DynamoDB` / `Elasticsearch` / `TiDB` / `CockroachDB` / `Spanner` / `SQLite` / `MariaDB` / `pgvector` / `Milvus` / `Pinecone` / `B-tree` / `LSM tree` / `WAL` / `MVCC` / `serializable` / `snapshot isolation` / `read committed` / `foreign key` / `JOIN` / `INNER JOIN` / `LEFT JOIN` / `EXPLAIN` / `query plan` / `index scan` / `seq scan` / `hash index` / `GIN` / `GiST` / `two-phase commit` / `2PC` / `Raft` / `Paxos` / `sharding` / `replication lag` / `hot standby`。
- **Weak signals**：`database` / `table` / `row` / `column` / `index` / `primary key` / `transaction` / `commit` / `rollback` / `lock` / `deadlock` / `query` / `SQL` / `ACID` / `BASE` / `schema` / `migration` / `replica` / `leader` / `follower` / `partition`。
- **Anti-signals**：`index`（数组下标 / 搜索引擎站点地图）、`query`（URL query string / 一般询问）、`lock`（并发锁 / 物理锁）、`transaction`（金融交易，该走 `fintech-payments`）、`schema`（JSON Schema / OpenAPI Schema，该走 `developer-tools`）、`replication`（生物学复制）。

## 3. Translation Policy

- **保留英文**：`PostgreSQL / MySQL / MongoDB / Redis / Cassandra / DynamoDB / Elasticsearch / TiDB / CockroachDB / Spanner / ACID / BASE / MVCC / WAL / CDC / LSM tree / B-tree / Raft / Paxos / gRPC` 不翻译。
- **中文习惯**：
  - `database` → "数据库"；`table` → "表"；`row` → "行"；`column` → "列"。
  - `index` → "索引"（数据库语境；不要译"指数"）。
  - `primary key` → "主键"；`foreign key` → "外键"；`unique key` → "唯一键"。
  - `transaction` → "事务"（不要译"交易"，避免与支付冲突）。
  - `commit` → "提交"；`rollback` → "回滚"。
  - `isolation level` → "隔离级别"。
    - `read uncommitted` → "读未提交"
    - `read committed` → "读已提交"
    - `repeatable read` → "可重复读"
    - `serializable` → "可串行化"（不是"序列化"，避免和 serialization 冲突）
  - `snapshot isolation` → "快照隔离"。
  - `deadlock` → "死锁"；`livelock` → "活锁"。
  - `query plan / execution plan` → "查询计划 / 执行计划"。
  - `EXPLAIN` → 保留英文（是 SQL 关键字）。
  - `seq scan / index scan / bitmap heap scan` → "顺序扫描 / 索引扫描 / 位图堆扫描"。
  - `sharding` → "分片"（不是"切片"，后者是 multimedia 的 segment）。
  - `partition` → "分区"。
  - `replica` → "副本"；`leader` / `follower` → "主节点 / 从节点"（或"Leader / Follower"保留英文）。
  - `replication lag` → "复制延迟 / 主从延迟"。
  - `failover` → "故障转移 / failover"；`split-brain` → "脑裂"。
  - `write amplification` → "写放大"；`read amplification` → "读放大"。
  - `vacuum`（PostgreSQL）→ "VACUUM 清理"，保留英文关键字。
  - `collation` → "排序规则 / collation"。
  - `character set / encoding` → "字符集 / 编码"。
  - `connection pool` → "连接池"。
  - `ORM` → "对象关系映射（ORM）"首次出现。
- **禁用译法**：
  - 不要把 `transaction` 在数据库语境译成"交易"。
  - 不要把 `serializable` 译成"可序列化"（那是 serialization）。
  - 不要把 `index` 译成"指数"（那是金融/数学）。
- **大小写**：`PostgreSQL`（不是 `Postgresql`）、`MongoDB`（不是 `Mongodb`）、`MySQL`（不是 `Mysql`）、`DynamoDB`、`ElasticSearch → Elasticsearch`（官方无大写 S）。

## 4. Clarification

- `transaction`：数据库事务？金融交易？
- `index`：数据库索引？数组索引？Google 索引？
- `schema`：数据库 schema？JSON Schema？SaaS tenant schema？
- `lock`：并发锁？表锁 / 行锁？物理锁？
- `replica`：数据库副本？一般意义的复制品？
- `partition`：表分区？硬盘分区？K8s 分区？

## 5. Output Notes

- Type 枚举：
  `db-engine / storage-engine / index-type / isolation / replication / consensus / query-feature / performance-metric / sql-dialect / vector-feature / other`
- Confidence：命中 PostgreSQL / MySQL / MongoDB 等官方文档或 ISO/IEC 9075（SQL 标准）给 `high`；仅命中社区博客给 `medium`。
- Note 建议挂官方文档锚点（如 PostgreSQL 文档的 sql-select 页）。

## 6. Sources（权威来源）

- PostgreSQL 中文文档：https://www.postgresql.org/docs/
- MySQL 中文文档：https://dev.mysql.com/doc/
- MongoDB Docs：https://www.mongodb.com/docs/
- Redis Docs：https://redis.io/docs/
- Elasticsearch Docs：https://www.elastic.co/guide/index.html
- TiDB Docs：https://docs.pingcap.com/
- ISO/IEC 9075（SQL 标准）：https://www.iso.org/standard/76583.html
- Jepsen（分布式数据库正确性分析）：https://jepsen.io/analyses
- Designing Data-Intensive Applications（参考书）：https://dataintensive.net/

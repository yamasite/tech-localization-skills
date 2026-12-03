# Databases 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 关系型数据库 | relational database (RDBMS) | リレーショナルデータベース | 관계형 데이터베이스 | 以表结构存储、支持 SQL 的数据库。 |
| NoSQL | NoSQL | NoSQL | NoSQL | 非关系型数据库统称。 |
| NewSQL | NewSQL | NewSQL | NewSQL | 兼具 SQL 与水平扩展能力的新型数据库。 |
| 事务 | transaction | トランザクション | 트랜잭션 | 数据库里的一组原子操作；不要译"交易"。 |
| ACID | ACID | ACID | ACID | Atomicity / Consistency / Isolation / Durability。 |
| 原子性 | atomicity | 原子性 | 원자성 | 事务要么全成要么全败。 |
| 一致性 | consistency | 整合性 | 일관성 | 事务前后数据满足约束。 |
| 隔离性 | isolation | 分離性 | 격리성 | 并发事务互不干扰的程度。 |
| 持久性 | durability | 永続性 | 지속성 | 已提交事务数据不丢失。 |
| 隔离级别 | isolation level | 分離レベル | 격리 수준 | 按并发冲突强弱分 4 档。 |
| 读未提交 | read uncommitted | リードアンコミット | 커밋되지 않은 읽기 | 最低隔离，可见脏数据。 |
| 读已提交 | read committed | リードコミット | 커밋된 읽기 | 只看得到已提交数据。 |
| 可重复读 | repeatable read | リピータブルリード | 반복 가능한 읽기 | 同一事务内读一致。 |
| 可串行化 | serializable | 直列化可能 / シリアライザブル | 직렬화 가능 | 最严格隔离；不是"可序列化"。 |
| 快照隔离 | snapshot isolation (SI) | スナップショット分離 | 스냅샷 격리 | 基于 MVCC 的隔离实现。 |
| MVCC | multi-version concurrency control (MVCC) | MVCC | MVCC | 多版本并发控制，PostgreSQL/Oracle 核心机制。 |
| 提交 | commit | コミット | 커밋 | 持久化事务结果。 |
| 回滚 | rollback | ロールバック | 롤백 | 撤销事务。 |
| 主键 | primary key | 主キー | 기본 키 | 表中唯一标识一行的列。 |
| 外键 | foreign key | 外部キー | 외래 키 | 指向另一表主键的引用约束。 |
| 索引 | index | インデックス | 인덱스 | 加速查询的辅助结构；不是"指数"。 |
| B+ 树 | B+ tree | B+ツリー | B+ 트리 | 关系库最常见索引结构。 |
| LSM 树 | LSM tree / log-structured merge tree | LSMツリー | LSM 트리 | Cassandra/RocksDB 核心结构。 |
| WAL | write-ahead log (WAL) | 先行書き込みログ / WAL | WAL | 先写日志再改数据页，支撑崩溃恢复。 |
| 死锁 | deadlock | デッドロック | 데드락 | 事务互相持有对方要的锁。 |
| 行锁 | row lock | 行ロック | 행 잠금 | 细粒度锁定单行。 |
| 表锁 | table lock | テーブルロック | 테이블 잠금 | 粗粒度锁定整表。 |
| 乐观锁 | optimistic lock | 楽観的ロック | 낙관적 잠금 | 提交时才检测冲突。 |
| 悲观锁 | pessimistic lock | 悲観的ロック | 비관적 잠금 | 读写前就上锁。 |
| 查询计划 | query plan / execution plan | 実行計画 | 실행 계획 | 数据库优化器给出的执行方案。 |
| 执行计划 | execution plan | 実行計画 | 실행 계획 | 同查询计划。 |
| 顺序扫描 | sequential scan / seq scan | シーケンシャルスキャン | 순차 스캔 | 全表扫描。 |
| 索引扫描 | index scan | インデックススキャン | 인덱스 스캔 | 通过索引定位行。 |
| 分片 | sharding | シャーディング | 샤딩 | 按 key 横向切分数据到多节点。 |
| 分区 | partitioning | パーティショニング | 파티셔닝 | 按范围/哈希拆分表。 |
| 副本 | replica | レプリカ | 복제본 | 主节点数据的备份节点。 |
| 主从复制 | primary-replica replication | プライマリ-レプリカ レプリケーション | 주-복제 복제 | 写入主、同步到从。 |
| 复制延迟 | replication lag | レプリケーション遅延 | 복제 지연 | 从节点落后于主节点的时间差。 |
| 故障转移 | failover | フェイルオーバー | 페일오버 | 主节点挂了自动切到备。 |
| 脑裂 | split-brain | スプリットブレイン | 스플릿 브레인 | 集群分区后多主并存。 |
| 两阶段提交 | two-phase commit (2PC) | 2フェーズコミット | 2 단계 커밋 | 跨节点事务协调协议。 |
| Raft | Raft | Raft | Raft | 共识算法，etcd/Consul/TiDB 使用。 |
| Paxos | Paxos | Paxos | Paxos | 经典分布式共识算法。 |
| 连接池 | connection pool | コネクションプール | 커넥션 풀 | 复用数据库连接，降低开销。 |
| 预编译语句 | prepared statement | プリペアドステートメント | 프리페어드 스테이트먼트 | 预解析 SQL，防注入并提速。 |
| 存储过程 | stored procedure | ストアドプロシージャ | 저장 프로시저 | 在数据库内运行的过程化代码。 |
| 触发器 | trigger | トリガー | 트리거 | 表变更时自动执行的过程。 |
| 视图 | view | ビュー | 뷰 | 基于查询的虚拟表。 |
| 物化视图 | materialized view | マテリアライズドビュー | 구체화 뷰 | 持久化查询结果的"表视图"。 |
| 窗口函数 | window function | ウィンドウ関数 | 윈도우 함수 | OVER/PARTITION 的聚合族。 |
| 公共表表达式 | common table expression (CTE) | CTE / 共通テーブル式 | CTE | WITH 子句，临时命名查询。 |
| VACUUM | VACUUM | VACUUM | VACUUM | PostgreSQL 回收死元组空间，保留英文。 |
| 膨胀 | bloat | ブロート | 블로트 | 未回收的死元组占空间。 |
| 写放大 | write amplification | 書き込み増幅 | 쓰기 증폭 | 一次逻辑写触发多次物理写。 |
| 向量索引 | vector index | ベクトルインデックス | 벡터 인덱스 | 支持 ANN 的索引；pgvector/HNSW/IVF。 |
| ORM | object-relational mapping (ORM) | ORM | ORM | 对象-关系映射层。 |
| 数据库迁移 | database migration | データベースマイグレーション | 데이터베이스 마이그레이션 | 可版本化的 schema 变更。 |
| 字符集 | character set / charset | 文字セット | 문자 집합 | 如 utf8mb4。 |
| 排序规则 | collation | 照合順序 / コレーション | 데이터 정렬 / 콜레이션 | 字符比较与排序规则。 |

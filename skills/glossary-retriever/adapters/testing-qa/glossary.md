# Testing & QA 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 单元测试 | unit test | 単体テスト / ユニットテスト | 단위 테스트 | 隔离测试最小代码单元（函数/类）。 |
| 集成测试 | integration test | 統合テスト | 통합 테스트 | 测试多个组件的协作。 |
| 端到端测试 | end-to-end (E2E) test | E2Eテスト | E2E 테스트 | 从 UI 或入口完整走通业务流程。 |
| 系统测试 | system test | システムテスト | 시스템 테스트 | 把系统作为黑盒整体验证。 |
| 验收测试 | acceptance test | 受入れテスト | 인수 테스트 | 根据验收标准确认交付可接受。 |
| 冒烟测试 | smoke test | スモークテスト | 스모크 테스트 | 快速验证基本功能可用，不深入。 |
| 回归测试 | regression test | 回帰テスト | 회귀 테스트 | 修改后确认原有功能未破坏；不是统计回归。 |
| 健全性检查 | sanity check | サニティチェック | 새니티 체크 | 快速确认上一次修改没引入明显错误。 |
| 契约测试 | contract test | 契約テスト | 컨트랙트 테스트 | 验证服务提供方与消费方的接口契约。 |
| 消费者驱动契约 | consumer-driven contract (CDC) | コンシューマ駆動契約 | 소비자 주도 계약 | 由消费方定义期望，提供方据此测试；Pact 流派。 |
| 测试金字塔 | test pyramid | テストピラミッド | 테스트 피라미드 | 单元多、集成中、E2E 少的测试结构建议。 |
| 测试替身 | test double | テストダブル | 테스트 더블 | mock/stub/spy/fake/dummy 的总称（Gerard Meszaros）。 |
| mock | mock | モック | 모크 | 能验证"被如何调用"的对象；行业多保留英文。 |
| stub | stub | スタブ | 스텁 | 预置固定返回值的替身；行业多保留英文。 |
| spy | spy | スパイ | 스파이 | 记录调用信息的替身；保留英文。 |
| fake | fake | フェイク | 페이크 | 有简化实现的替身（如内存数据库）。 |
| dummy | dummy | ダミー | 더미 | 仅用于填参数、不被调用的替身。 |
| 夹具 | fixture | フィクスチャ | 픽스처 | 测试前置数据/环境；多保留英文 fixture。 |
| 断言 | assertion | アサーション | 어서션 | 验证预期条件是否成立。 |
| 匹配器 | matcher | マッチャー | 매처 | 用于灵活断言（`toBe` / `toMatch`）的函数族。 |
| 快照测试 | snapshot test | スナップショットテスト | 스냅샷 테스트 | 将输出与保存的参考快照比对。 |
| 基于属性的测试 | property-based testing | プロパティベーステスト | 속성 기반 테스트 | 随机生成输入验证性质（如 Hypothesis / fast-check）。 |
| 模糊测试 | fuzz testing | ファジングテスト | 퍼즈 테스팅 | 用随机/变异输入寻找崩溃；AFL / libFuzzer。 |
| 变异测试 | mutation testing | ミューテーションテスト | 뮤테이션 테스팅 | 主动修改代码验证测试能否抓住错误。 |
| 覆盖率 | code coverage | カバレッジ | 커버리지 | 测试覆盖代码的比例指标。 |
| 行覆盖率 | line coverage | ラインカバレッジ | 라인 커버리지 | 被执行过的代码行占比。 |
| 分支覆盖率 | branch coverage | ブランチカバレッジ | 브랜치 커버리지 | 被执行过的条件分支占比。 |
| 语句覆盖率 | statement coverage | ステートメントカバレッジ | 스테이트먼트 커버리지 | 被执行过的语句占比。 |
| 函数覆盖率 | function coverage | ファンクションカバレッジ | 함수 커버리지 | 被调用过的函数占比。 |
| flaky 测试 | flaky test | Flakyテスト / 不安定テスト | 플래키 테스트 | 同样代码时而通过时而失败的测试；保留 flaky。 |
| TDD | test-driven development (TDD) | テスト駆動開発 | 테스트 주도 개발 | 先写测试再写实现。 |
| BDD | behavior-driven development (BDD) | 振る舞い駆動開発 | 행위 주도 개발 | 用自然语言描述行为（Given-When-Then）。 |
| ATDD | acceptance test-driven development (ATDD) | 受入れテスト駆動開発 | 인수 테스트 주도 개발 | 从验收测试反向驱动开发。 |
| Given-When-Then | Given-When-Then | Given-When-Then | Given-When-Then | BDD 的场景描述句式。 |
| AAA | arrange-act-assert (AAA) | AAA | AAA | 测试用例组织范式：准备-执行-断言。 |
| Jest | Jest | Jest | Jest | Facebook 出品的 JS 测试框架，零配置常用。 |
| Vitest | Vitest | Vitest | Vitest | 基于 Vite 的 JS 测试框架，兼容 Jest API。 |
| Pytest | Pytest | Pytest | Pytest | Python 主流测试框架，轻量且插件丰富。 |
| JUnit | JUnit | JUnit | JUnit | Java 事实标准测试框架；JUnit 5 为现行版本。 |
| Playwright | Playwright | Playwright | Playwright | Microsoft 的跨浏览器 E2E 自动化框架。 |
| Cypress | Cypress | Cypress | Cypress | 面向前端的 E2E 测试框架，跑在浏览器内。 |
| Selenium | Selenium | Selenium | Selenium | 老牌跨语言 Web 自动化工具。 |
| Appium | Appium | Appium | Appium | 跨平台移动 App 自动化框架。 |
| XCTest | XCTest | XCTest | XCTest | Apple 原生测试框架（iOS/macOS）。 |
| Espresso | Espresso | Espresso | Espresso | Google 的 Android UI 测试框架。 |
| Pact | Pact | Pact | Pact | 消费者驱动契约测试主流工具。 |
| 测试套件 | test suite | テストスイート | 테스트 스위트 | 一组组织在一起的测试用例。 |
| 用例 | test case | テストケース | 테스트 케이스 | 单个可执行的测试单元。 |
| 负测试 | negative test | ネガティブテスト | 네거티브 테스트 | 验证错误/异常路径。 |
| 边界值 | boundary value | 境界値 | 경계값 | 取值区间的临界输入。 |

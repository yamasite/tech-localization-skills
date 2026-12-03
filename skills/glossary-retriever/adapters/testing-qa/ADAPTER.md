# Adapter: Testing & QA（测试 / 质量保障）

## 1. Metadata

- id: `testing-qa`
- name: Testing & QA（软件测试 / 质量保障）
- version: v0.1
- scope: 覆盖单元测试、集成测试、端到端（E2E）、契约测试、mock 族（mock/stub/spy/fake/dummy）、覆盖率、mutation testing、fuzz、BDD/TDD、test double、flaky test、property-based testing、快照测试、主流框架（Jest / Vitest / Pytest / JUnit / Playwright / Cypress / Selenium / WebdriverIO）。**不覆盖** 性能压测（与 observability 有交集但归此处）、安全渗透（走 `security-identity`）。

## 2. Detection

- **Strong signals**：`Jest` / `Vitest` / `Mocha` / `Chai` / `Pytest` / `JUnit` / `TestNG` / `RSpec` / `Cypress` / `Playwright` / `Selenium` / `WebdriverIO` / `Puppeteer` / `Appium` / `XCTest` / `Espresso` / `unit test` / `integration test` / `E2E test` / `end-to-end` / `contract test` / `Pact` / `mock` / `stub` / `spy` / `fake` / `dummy` / `test double` / `fixture` / `snapshot test` / `property-based testing` / `fuzz testing` / `fuzzer` / `mutation testing` / `Stryker` / `PIT` / `code coverage` / `line coverage` / `branch coverage` / `statement coverage` / `BDD` / `TDD` / `ATDD` / `Gherkin` / `Cucumber` / `flaky test` / `test pyramid`。
- **Weak signals**：`test` / `testing` / `assertion` / `assert` / `expect` / `matcher` / `setup` / `teardown` / `before` / `after` / `describe` / `it` / `suite` / `scenario` / `given` / `when` / `then` / `fixture` / `coverage` / `regression` / `smoke test` / `sanity check` / `negative test`。
- **Anti-signals**：`mock`（一般"模仿" / 模拟演习）、`spy`（间谍 / 监视）、`coverage`（保险覆盖 / 新闻报道）、`test`（考试 / 体检）、`scenario`（剧本 / 商业场景）、`regression`（统计回归）、`stub`（树桩 / 存根短语）。

## 3. Translation Policy

- **保留英文**：`Jest / Vitest / Mocha / Chai / Pytest / JUnit / Cypress / Playwright / Selenium / WebdriverIO / Puppeteer / Appium / XCTest / Espresso / Pact / Stryker / BDD / TDD / ATDD / Gherkin / Cucumber` 不翻译。
- **中文习惯**：
  - `unit test` → "单元测试"；`integration test` → "集成测试"；`E2E test` → "端到端测试 / E2E 测试"；`system test` → "系统测试"；`acceptance test` → "验收测试"。
  - `test double` → "测试替身"（总称 mock/stub/spy/fake/dummy 的学术词）。
  - `mock` → "mock / 模拟对象"（行业多保留英文 mock）。
  - `stub` → "stub / 桩"（行业多保留英文 stub）。
  - `spy` → "spy / 监听"（保留英文）。
  - `fake` → "fake / 伪对象"。
  - `dummy` → "dummy / 哑对象"。
  - `fixture` → "fixture / 测试夹具"（行业多保留 fixture）。
  - `assertion` → "断言"。
  - `matcher` → "匹配器"。
  - `setup / teardown` → "初始化 / 清理"（或 setup/teardown 保留）。
  - `snapshot test` → "快照测试"。
  - `property-based testing` → "基于属性的测试 / 属性测试"（首次出现给英文）。
  - `fuzz testing` → "模糊测试 / fuzz"（行业多保留 fuzz）。
  - `mutation testing` → "变异测试"（首次出现给英文）。
  - `code coverage` → "代码覆盖率"。
    - `line coverage` → "行覆盖率"
    - `branch coverage` → "分支覆盖率"
    - `statement coverage` → "语句覆盖率"
    - `function coverage` → "函数覆盖率"
  - `regression test` → "回归测试"（和统计回归区分）。
  - `smoke test` → "冒烟测试"。
  - `sanity check` → "健全性检查"。
  - `flaky test` → "不稳定测试 / flaky 测试"（保留 flaky 更常见）。
  - `test pyramid` → "测试金字塔"。
  - `contract test` → "契约测试"。
  - `given-when-then` → "Given-When-Then / 给定-当-那么"（BDD 句式）。
  - `arrange-act-assert` / `AAA` → "准备-执行-断言（AAA）"。
- **禁用译法**：
  - 不要把 `mock` 在测试语境译成"模仿"。
  - 不要把 `regression test` 译成"退化测试"。
  - 不要把 `flaky` 译成"片状"。

## 4. Clarification

- `mock`：mock 对象？一般"模仿"？模拟面试？
- `coverage`：代码覆盖率？保险覆盖？测试覆盖范围？
- `regression`：回归测试？统计回归（data-ai）？
- `scenario`：测试场景？业务场景？
- `stub`：测试桩？代码存根（RPC stub）？短存根？
- `suite`：测试套件？套件（UI）？套房？

## 5. Output Notes

- Type 枚举：
  `test-level / test-type / test-double / assertion / framework / coverage-metric / methodology / bug-pattern / other`
- Confidence：命中 xUnit Patterns / Martin Fowler / 框架官方文档给 `high`；博客给 `medium`。

## 6. Sources（权威来源）

- xUnit Test Patterns（Gerard Meszaros）：http://xunitpatterns.com/
- Martin Fowler Articles：https://martinfowler.com/tags/testing.html
- Jest Docs：https://jestjs.io/docs/getting-started
- Vitest Docs：https://vitest.dev/guide/
- Pytest Docs：https://docs.pytest.org/
- JUnit 5 User Guide：https://junit.org/junit5/docs/current/user-guide/
- Playwright Docs：https://playwright.dev/docs/intro
- Cypress Docs：https://docs.cypress.io/
- Pact（契约测试）：https://docs.pact.io/
- Stryker Mutator：https://stryker-mutator.io/

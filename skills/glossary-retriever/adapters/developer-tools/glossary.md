# Developer Tools 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| SDK | software development kit (SDK) | SDK | SDK | 软件开发工具包。 |
| CLI | command-line interface (CLI) | CLI | CLI | 命令行界面工具。 |
| API | application programming interface (API) | API | API | 应用程序编程接口。 |
| REST | representational state transfer (REST) | REST | REST | 基于 HTTP 资源模型的 API 风格。 |
| GraphQL | GraphQL | GraphQL | GraphQL | 由 Meta 开源的查询语言型 API。 |
| gRPC | gRPC | gRPC | gRPC | Google 基于 HTTP/2 的 RPC 框架。 |
| OpenAPI | OpenAPI Specification (OAS) | OpenAPI | OpenAPI | API 描述规范（前身 Swagger）。 |
| 端点 | endpoint | エンドポイント | 엔드포인트 | API 的一个可访问地址（含方法 + 路径）。 |
| 路由 | route | ルート | 라우트 | 请求路径映射到处理器的配置。 |
| HTTP 方法 | HTTP method | HTTPメソッド | HTTP 메서드 | GET / POST / PUT / PATCH / DELETE 等动词。 |
| 请求头 | request header | リクエストヘッダー | 요청 헤더 | HTTP 请求附带的键值元数据。 |
| 请求体 | request body / payload | ペイロード | 페이로드 | 请求携带的数据主体。 |
| 响应码 | status code | ステータスコード | 상태 코드 | HTTP 结果码（200 / 404 / 500 等）。 |
| 身份凭证 | credential | 資格情報 | 자격 증명 | 用于认证的密钥 / 密码 / Token 等。 |
| API 密钥 | API key | APIキー | API 키 | 简单的字符串凭证，需视为敏感信息。 |
| 令牌 | token | トークン | 토큰 | 短期或长期授权凭证（OAuth、JWT 等）。 |
| Webhook | webhook | Webhook | 웹훅 | 服务端主动回调的 HTTP POST 事件。 |
| 轮询 | polling | ポーリング | 폴링 | 客户端周期性请求以获取更新。 |
| 流式响应 | streaming / SSE | ストリーミング | 스트리밍 | 服务端持续推送数据片段。 |
| 速率限制 | rate limit | レート制限 | 속도 제한 | 单位时间内请求次数上限。 |
| 配额 | quota | クォータ | 할당량 | 账户级总量上限。 |
| 退避重试 | exponential backoff | 指数バックオフ | 지수 백오프 | 重试间隔指数递增以减轻服务压力。 |
| 幂等 | idempotent | 冪等 | 멱등 | 重复调用不会改变结果，常配合 Idempotency-Key。 |
| 分页 | pagination | ページネーション | 페이지네이션 | 结果分批返回机制。 |
| 游标分页 | cursor pagination | カーソルページネーション | 커서 페이지네이션 | 用 token/cursor 标识下一页位置。 |
| 偏移分页 | offset pagination | オフセットページネーション | 오프셋 페이지네이션 | 用 offset + limit 翻页（深度大会慢）。 |
| 语义化版本 | semantic versioning (SemVer) | セマンティックバージョニング | 시맨틱 버저닝 | `MAJOR.MINOR.PATCH` 约定。 |
| 已弃用 | deprecated | 非推奨 | 지원 중단 예정 | 建议不再使用，将在未来移除。 |
| 破坏性变更 | breaking change | 破壊的変更 | 호환성 변경 | 会让既有调用方代码失效的变更。 |
| 依赖 | dependency | 依存関係 | 종속성 | 被引入的第三方库。 |
| 锁文件 | lockfile | ロックファイル | 잠금 파일 | 固定依赖版本的解析文件。 |
| 包管理器 | package manager | パッケージマネージャー | 패키지 매니저 | npm / pip / Maven / Go modules 等。 |
| 响应示例 | response example | レスポンス例 | 응답 예시 | API 参考里的示例返回值。 |

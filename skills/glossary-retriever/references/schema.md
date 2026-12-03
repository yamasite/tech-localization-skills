# 输出字段（跨 Adapter 通用）

默认输出为 Markdown 表格。适用于所有 adapter；各 adapter 可在 `ADAPTER.md` 的 `Output Notes` 小节**覆盖** Type 枚举。

## 支持的语种（6 种）

| 列名 | 语种 | BCP 47 | 典型翻译策略 |
|---|---|---|---|
| `ZH` | 简体中文 | `zh-CN` / `zh-Hans` | 大陆 IT 行业通用译名；优先厂商 `zh-cn` 官方文档 |
| `ZH-TW` | 繁体中文 | `zh-TW` / `zh-Hant` | **必须**以台湾 IT 用语为准，**不能**用简体机转；优先厂商 `zh-tw` 官方文档 / 台湾维基 / 香港繁中 |
| `EN` | 英语 | `en` | 英文标准写法（必要时保留英文原词） |
| `JA` | 日语 | `ja` | 片假名 / 日文术语 / 保留英文借词 |
| `KO` | 韩语 | `ko` | 韩文 / 保留英文借词 |
| `ID` | 印尼语 | `id` | 印尼 IT 圈大量保留英文；**保留借词优先级高于硬译** |

## 列定义

必选：
- `#`：序号
- `Term`：术语（原文形态或归一化后的形态）
- `Type`：adapter 特定的 Type 枚举；若 adapter 未定义，默认用 `acronym / hardware / metric / feature / tracking / rendering / protocol / role / policy / other`
- `Adapter`：命中的 adapter id（如 `arvr` / `cloud-services` / `data-ai`）；未命中为 `unknown`
- `EN`：英文标准写法（必要时保留英文）
- `ZH`：简体中文（大陆）
- `ZH-TW`：繁体中文（台湾）
- `JA`：日文常用写法（片假名 / 日文术语 / 保留英文）
- `KO`：韩文常用写法（韩文 / 借词 / 保留英文）
- `ID`：印尼语常用写法（多保留英文借词）
- `ZH Note`：中文解释（1 句，解释"是什么 / 像什么 / 用于什么"）
- `Confidence`：`high` / `medium` / `low`（参考对应 adapter 的判定规则）
- `Notes`：歧义点、需要问的关键信息、或建议提供的上下文句；有官方来源时附链接

## 规则

### 通用

- 不确定就标 `low`，并在 `Notes` 里提出最少追问。
- 同一术语全篇保持一致（大小写、连字符、空格）。
- 多个 adapter 同时命中时：以 `Adapter` 列保留**主命中**，次命中写入 `Notes`，并简要说明为什么选主。
- 跨 adapter 有冲突的译法：优先走更窄 / 更专业的 adapter（例如 "authorization" 在 `fintech-payments` 里表示"支付预授权"，优先于 `security-identity` 的"授权"）。
- 缺某语种时允许**留空**，禁止为了凑齐而瞎填。

### 语种专属

- **ZH-TW（必读，错误率最高的一项）**
  - **禁止**直接用 ZH 简体做机械转换（如 OpenCC `s2t`），必须验证是否有台湾 IT 圈实际用语。
  - 常见必区分：`服务器 → 伺服器`、`视频 → 影片`、`质量 → 品質`、`插件 → 外掛`、`字体 → 字型`、`软件 → 軟體`、`数据库 → 資料庫`、`数据 → 資料`、`文件 → 檔案`、`程序 → 程式`、`登录 → 登入`、`缓存 → 快取`、`队列 → 佇列`、`指针 → 指標`、`线程 → 執行緒`、`位 → 位元`、`字节 → 位元組`、`网络 → 網路`、`打印 → 列印`、`默认 → 預設`、`屏幕 → 螢幕`、`视图 → 檢視`、`鼠标 → 滑鼠`、`菜单 → 選單`、`数组 → 陣列`、`变量 → 變數`、`函数 → 函式`、`列表 → 清單`、`项目 → 專案`、`对象 → 物件`、`继承 → 繼承`、`引用 → 參照 / 參考`、`优化 → 最佳化`、`同步 → 同步 (相同)`、`端口 → 連接埠`、`用户 → 使用者`、`账号 → 帳號`、`密码 → 密碼`、`密钥 → 金鑰`、`证书 → 憑證`、`数字签名 → 數位簽章`。
  - L3 源优先级：官方 zh-TW（`developer.apple.com/tw`、`learn.microsoft.com/zh-tw`、`cloud.google.com/?hl=zh-tw`）> `zh.wikipedia.org` 选择繁体 variant > 香港繁中 > 社区来源。

- **ID（印尼语）**
  - **保留英文借词**在印尼 IT 圈是常态，强于 ja/ko；不要硬翻如 `database → basis data` 这类学院派译法，除非官方文档就是这么用。
  - 常见保留英文：`server / client / request / response / database / cache / token / endpoint / deploy / commit / merge / branch / queue / thread / pointer / stream / socket / cookie / session / proxy`。
  - 常见确有本地译法的：`user → pengguna`、`account → akun`、`password → kata sandi`、`network → jaringan`、`security → keamanan`、`update → pembaruan`、`backup → cadangan`、`file → berkas / file（两者并用，互联网场景更常见 file）`。
  - L3 源优先级：官方 `-id` 站点（`cloud.google.com/?hl=id`、`learn.microsoft.com/id-id`、`developers.google.com/?hl=id`）> `id.wikipedia.org` > 社区博客。

- **JA/KO**
  - 行业通用英文借词时**保留借词**而不是硬翻。
  - 日语片假名与原英文拼写同时可接受时，与官方 `ja` 文档的写法保持一致（例 `ストリーミング` vs `streaming` 并存，看厂商怎么写）。
  - 韩语空格（띄어쓰기）按国立国语院 + 官方本地化约定；术语缩写通常保留英文（`API / SDK / GPU` 不转谚文）。

## 写回约定（给 L3 自动写回使用）

- `adapters/<id>/glossary.auto.md` 的表头固定为：
  ```
  | # | Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note | Notes |
  ```
- 空语种列保留空字符串，不要写 `N/A` / `-`；导出脚本会把空值过滤掉。

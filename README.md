# 技术内容翻译与本地化技能合集

覆盖术语准备、中文技术文档译前编辑和 UI 多语言翻译，帮助统一译名、减少源文歧义，并检查界面资源的占位符与长度约束。

## 技能索引

| 技能 | 导入版本 | 用途 |
| --- | --- | --- |
| [glossary-retriever](skills/glossary-retriever/SKILL.md) | 1.0.2 | 按领域提取术语，通过内置表、项目表和在线核验生成六语种术语表；附 18 个领域 adapter。 |
| [zh-techdoc-preediting](skills/zh-techdoc-preediting/SKILL.md) | 1.0.0 | 在翻译前消除中文技术文档的歧义、统一术语，输出编辑后的源文、问题清单与改写说明。 |
| [ui-polyglot-translator](skills/ui-polyglot-translator/SKILL.md) | 1.0.0 | 从 UI 资源键恢复上下文，按术语和布局约束翻译，检查占位符、长度与缺失键，并整理人工语言质量评审反馈。 |

术语技能覆盖简体中文、繁体中文、英语、日语、韩语和印度尼西亚语。译前编辑面向英语、日语、韩语和印度尼西亚语；UI 技能另覆盖法语、德语、西班牙语和阿拉伯语。

## 选择与配合

技术文档翻译前，可以先用 `glossary-retriever` 准备术语，再用 `zh-techdoc-preediting` 整理中文源文。界面资源翻译使用 `ui-polyglot-translator`，提供产品上下文、目标语言、术语和控件长度要求。

术语提取技能要求用户确认领域 adapter。其在线核验脚本生成检索计划，实际查证由 Agent 完成；内置词表之外的译名需保留可核验来源。

## 使用

下载合集 ZIP，或克隆仓库：

```bash
git clone https://github.com/yamasite/tech-localization-skills.git
```

按所用 Agent 的技能安装方式导入需要的完整目录。每个技能以 `SKILL.md` 为入口，复制时保留 `references/`、`scripts/`、`assets/`、`adapters/` 和 `tests/` 等配套目录。

也可以让 Agent 直接读取入口并处理提供的材料，例如：

```text
读取 skills/zh-techdoc-preediting/SKILL.md，
将以下中文 API 文档整理为面向英语翻译的源文。
使用我提供的术语表，保留代码、命令、路径和占位符；缺失信息列入问题清单。
```

## 配套脚本

脚本使用 Node.js，具体参数见各技能的 `SKILL.md`。

| 所属技能 | 脚本能力 |
| --- | --- |
| glossary-retriever | 候选术语抽取、在线核验计划、多格式术语表导出，附回归测试。 |
| zh-techdoc-preediting | 扫描译前编辑风险，生成 Markdown 与 JSON 问题清单。 |
| ui-polyglot-translator | 生成 UI 上下文矩阵、检查缺失键与占位符及长度预算、将评审反馈导出为术语和禁用表达 CSV。 |

运行随附的术语回归测试：

```bash
node skills/glossary-retriever/tests/run.cjs
```

UI 脚本的检查结果用于定位工程风险；真实布局、语言质量和审校结论仍需结合产品界面验证。

## 内容范围

合集保留三个导入 ZIP 中的 91 个有效技能文件，过滤 macOS 的 `__MACOSX` 与 `._*` 附带文件，另附合集索引和使用说明。

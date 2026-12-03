# 译前编辑问题清单

- targets: en,ja,ko,id
- glossary: assets/sample-glossary.csv
- max_sentence_len: 40

## TERM_INCONSISTENT

- L1: 检测到术语别名“作业”，建议统一为术语表推荐写法“任务”。
  sentence: 创建作业后，可在 Job 列表中查看该任务。
  suggestion: 将“作业”统一替换为“任务”，并检查全文是否还有同类写法。
- L1: 检测到术语别名“Job”，建议统一为术语表推荐写法“任务”。
  sentence: 创建作业后，可在 Job 列表中查看该任务。
  suggestion: 将“Job”统一替换为“任务”，并检查全文是否还有同类写法。
- L2: 检测到术语别名“Console”，建议统一为术语表推荐写法“控制台”。
  sentence: 请登录管理台，在 Console 中完成配置。
  suggestion: 将“Console”统一替换为“控制台”，并检查全文是否还有同类写法。
- L2: 检测到术语别名“管理台”，建议统一为术语表推荐写法“控制台”。
  sentence: 请登录管理台，在 Console 中完成配置。
  suggestion: 将“管理台”统一替换为“控制台”，并检查全文是否还有同类写法。
- GLOBAL: 检测到术语可能混用：任务 / 作业 / Job
  sentence: 任务 / 作业 / Job
  suggestion: 建议在全文统一为一个中文术语（必要时首次出现加括注）。
- GLOBAL: 检测到术语可能混用：Console / 管理台
  sentence: Console / 管理台
  suggestion: 建议在全文统一为一个中文术语（必要时首次出现加括注）。

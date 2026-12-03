# 译前编辑问题清单

- targets: en,ja,ko,id
- max_sentence_len: 40

## AMBIGUOUS_REFERENCE

- L2: 包含指代词“其”，可能指代不明。
  sentence: 修改其参数后重试。
  suggestion: 将指代替换为具体对象（例如：该配置项 -> 日志采集配置项）。

## SCOPE

- L3: 使用“等”可能导致范围不清。
  sentence: 支持 JSON 等格式。
  suggestion: 列出完整列表，或改为“例如/包括”，并说明是否穷尽。

## TONE

- L1: 包含压缩表达（即可/并可等），英语翻译时容易歧义或缺主语。
  sentence: 创建完成后即可查看。
  suggestion: 补主语与宾语，改成更明确的 SVO 表达。

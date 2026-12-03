# Constraints And LQA

UI localization should be constrained by product reality, not only by language quality.

## Length Control

Different controls tolerate different expansion:

- buttons and tabs: very low tolerance
- menu items: low tolerance
- dialog titles: medium tolerance
- helper text and descriptions: higher tolerance

Use a budget configuration file instead of one global rule whenever possible.

## Placeholder Safety

Preserve exactly:

- `{name}`
- `{{count}}`
- `%s`, `%d`, `%1$s`
- ICU plural/select expressions
- rich-text wrappers such as `<0>...</0>`

## LQA Feedback Loop

After human review:

- convert approved preferred wording into glossary rows
- convert explicitly rejected wording into banned phrasing rows
- capture control-specific notes when the issue is contextual rather than lexical

This turns review effort into reusable system memory.

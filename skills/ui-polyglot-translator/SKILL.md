---
name: ui-polyglot-translator
description: Engineering-safe UI localization for app and web products. Use when translating UI resource files while restoring page structure and nearby semantics from flat keys, enforcing length and layout budgets, preventing placeholder and plural-form breakage, and feeding human LQA decisions back into glossary and banned-phrasing assets.
---

# UI Polyglot Translator

Translate UI strings with product context, engineering constraints, and review feedback as first-class inputs.

This skill assumes the hardest UI L10n problems are not “how to translate better” but “how to ensure the translated result remains usable”. It therefore focuses on:

- spatial context recovery
- predictable length control
- placeholder and plural safety
- human LQA as reusable feedback data

## Core Workflow

1. Parse locale resources into a normalized entry list.
2. Recover context from key paths, namespaces, siblings, and screen grouping.
3. Start from the built-in glossary and built-in style guide, then overlay user-provided terminology or style rules when available.
4. Translate with terminology, layout budget, and runtime constraints.
5. Run guard checks for placeholder safety and length overflow risk.
6. Route risky entries to LQA and import review outcomes back into reusable assets.

## Why This Skill Exists

UI localization often fails in three ways:

1. No spatial context:
   Flat key-value resources hide page structure and neighboring semantics.
2. No length control:
   Translations may be linguistically correct but unusable in constrained UI surfaces.
3. No placeholder immunity:
   A single broken interpolation token or plural branch can cause rendering or runtime failures.

## Input Types

Common inputs:

- nested locale JSON
- ARB
- YAML locale files
- exported key-value tables

## Supported Languages

This skill supports these source or target languages:

- Simplified Chinese (`zh-CN`)
- Traditional Chinese, Taiwan (`zh-TW`)
- English (`en`)
- Japanese (`ja`)
- Korean (`ko`)
- Indonesian (`id`)
- French (`fr`)
- German (`de`)
- Spanish (`es`)
- Arabic (`ar`)

## Quick Commands

Flatten nested UI resources into reviewable entries:

```bash
node scripts/build-context-matrix.cjs --input ./locales/zh-CN/common.json --output ./common.context.json
```

Check translated output against source locale and control-specific budgets:

```bash
node scripts/ui-budget-guard.cjs --source ./locales/zh-CN/common.json --target ./locales/ar/common.json --budget ./assets/length-budget.example.json --locale ar
```

Import LQA review feedback and convert it into glossary / banned phrasing assets:

```bash
node scripts/import-lqa-feedback.cjs --input ./assets/lqa-feedback.example.json --glossary-out ./derived-glossary.csv --banned-out ./banned-phrasing.csv
```

Start from the built-in terminology and style references before translating:

```text
assets/builtin-glossary.csv
references/builtin-style-guide.md
references/mvp-translation-examples.md
assets/mvp-translation-examples.json
```

## Context Recovery Rules

- Do not translate short strings as isolated text when key hierarchy already implies screen location or feature intent.
- Restore “space” from namespace, key path, sibling keys, module group, and visible control role.
- Distinguish identical surface strings used in different intents, such as a destructive action versus a benign navigation label.

Read [context-restoration.md](references/context-restoration.md).

## Constraint Rules

- Treat length overflow as a blocking engineering event when it affects buttons, tabs, chips, menus, dialogs, and headers.
- Preserve placeholders, plural branches, and rich-text wrappers exactly.
- Prefer shorter formulations on small controls and longer explanatory phrasing only in panels, helper text, or docs.
- Apply `assets/length-budget.example.json` as a starting point and tune it by language when German, French, Spanish, or Arabic text expands differently on the same control.

Read [constraints-and-lqa.md](references/constraints-and-lqa.md).

## Terminology And Style Defaults

- Use `assets/builtin-glossary.csv` as the default multi-language terminology base for `zh-CN`, `zh-TW`, `en`, `ja`, `ko`, `id`, `fr`, `de`, `es`, and `ar`.
- Use `references/builtin-style-guide.md` as the fallback language style guide when the user has not provided product-specific guidance.
- Use `references/mvp-translation-examples.md` and `assets/mvp-translation-examples.json` as the minimum translation baseline for short UI strings, placeholders, destructive actions, and helper text.
- Ask for user glossary, banned phrasing, and style overrides before translating high-visibility UI.

## LQA Feedback Flywheel

- Human review is not a one-off cost; it should generate reusable data.
- Convert approved review decisions into glossary entries, banned phrasing, or context notes.
- Reuse these artifacts in later batches so each review round makes the system more stable.

## Bundled Resources

- `scripts/build-context-matrix.cjs`: Flatten nested UI resources and retain path-based context.
- `scripts/ui-budget-guard.cjs`: Check placeholder parity and control-specific length expansion risk.
- `scripts/import-lqa-feedback.cjs`: Convert reviewed LQA items into glossary and banned phrasing CSV outputs.
- `references/context-restoration.md`: How to recover page structure and neighboring semantics from flat resources.
- `references/constraints-and-lqa.md`: Length control, placeholder safety, and review feedback loop.
- `references/builtin-style-guide.md`: Built-in writing preferences and UI tone guidance for the 10 supported languages.
- `references/mvp-translation-examples.md`: Minimal UI translation examples the agent can reuse as a baseline.
- `assets/builtin-glossary.csv`: Built-in UI and cloud terminology for the 10 supported languages.
- `assets/length-budget.example.json`: Example control-level length budget configuration.
- `assets/lqa-feedback.example.json`: Example LQA feedback input covering multiple supported languages.
- `assets/mvp-translation-examples.json`: Minimal translation matrix covering common UI controls and placeholder-safe patterns.

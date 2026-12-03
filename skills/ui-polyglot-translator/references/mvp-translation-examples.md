# MVP Translation Examples

Use this file as the minimum translation baseline when the agent needs a fast reference for the 10 supported languages.

## What These Examples Cover

- short action buttons
- destructive actions
- settings and menu wording
- placeholder-safe greeting text
- input hints
- short status and recovery text

## How To Use

- Match the control type before copying tone or length.
- Reuse the built-in glossary first when a term already exists there.
- Preserve placeholders exactly, such as `{name}`.
- Prefer these examples as style anchors, not as a substitute for product context.

## Example Asset

Read `assets/mvp-translation-examples.json`.

The JSON contains:

- `key`: sample UI key
- `control_type`: expected UI surface
- `source`: English source text
- `translations`: translations for `zh-CN`, `zh-TW`, `en`, `ja`, `ko`, `id`, `fr`, `de`, `es`, `ar`
- `note`: what the agent should preserve, such as compactness or placeholder safety

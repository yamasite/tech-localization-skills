# Builtin Style Guide

Use this built-in style guide when the user does not provide a project-specific style guide. If the user provides one, treat the user guide as higher priority.

## Shared Rules

- Prefer short, stable UI wording over literary phrasing.
- Keep button, tab, menu, and table-header strings compact.
- Preserve placeholders, markup wrappers, variable names, and ICU branches exactly.
- Keep destructive actions explicit. Do not soften `Delete`, `Remove`, or `Reset` when the action is irreversible.
- Reuse built-in glossary terms before inventing synonyms.

## Language Rules

### zh-CN

- Tone: concise, product-style, modern Simplified Chinese.
- Buttons: prefer two to four Han characters when possible.
- Avoid: overly spoken forms and unnecessary pronouns.

### zh-TW

- Tone: concise Traditional Chinese used in Taiwan products.
- Buttons: prefer common Taiwan product wording such as `儲存`, `設定`, `刪除`.
- Avoid: mixing Mainland China terminology into shared UI labels.

### en

- Tone: concise product English.
- Buttons: prefer verb-first labels such as `Save`, `Delete`, `Retry`.
- Avoid: verbose helper-text tone on compact controls.

### ja

- Tone: neutral and professional.
- Buttons: keep labels short and avoid redundant politeness.
- Avoid: mixing sentence-ending politeness into button text.

### ko

- Tone: standard product Korean, concise and clear.
- Buttons: prefer short action labels.
- Avoid: overly conversational endings in compact UI controls.

### id

- Tone: formal but natural Indonesian for software products.
- Buttons: prefer short action forms such as `Simpan`, `Batal`, `Hapus`.
- Avoid: slang and English borrowing when a common Indonesian UI term exists.

### fr

- Tone: concise product French.
- Buttons: keep labels short and direct.
- Avoid: long explanatory phrases on compact controls unless space allows.

### de

- Tone: precise and compact product German.
- Buttons: choose shorter approved wording where meaning stays exact.
- Avoid: long noun phrases on tabs, buttons, and table headers.

### es

- Tone: neutral international product Spanish.
- Buttons: prefer concise verb labels such as `Guardar`, `Eliminar`, `Buscar`.
- Avoid: regional slang unless the product requires a specific locale.

### ar

- Tone: Modern Standard Arabic for software products.
- Buttons: keep labels compact and action-oriented.
- Avoid: ambiguous wording that weakens destructive or security-sensitive actions.

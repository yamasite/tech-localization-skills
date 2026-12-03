# Context Restoration

The model must recover UI “space” before translation.

Flat resource keys often discard the information a translator needs: what page the string belongs to, what control it appears on, which labels surround it, and whether the action is risky.

## Restore Context From Structure

- namespace or locale file name
- key hierarchy such as `billing.invoice.download_button`
- sibling keys in the same subtree
- repeated prefixes that imply one page, dialog, or flow

## Restore Context From Runtime Artifacts

- screenshots
- product pages
- storybook previews
- design specs
- previous trusted translations

## High-Risk Ambiguous Strings

These require extra context whenever possible:

- Open
- Apply
- Run
- Enable
- Sync
- Reset
- Delete

The same source string may require different target wording depending on action severity, object type, or page function.

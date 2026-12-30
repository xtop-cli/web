# Changelog

## 2026-12-30

- Extracted the xtop asset catalog (`catalog.json`) and theme JSONC sources
  from the kernel repository into the standalone `xtop-cli/themes` repository.
- Catalog version `1.1.0`: theme URLs now point at
  `https://raw.githubusercontent.com/xtop-cli/themes/main/themes/`; layout
  entries continue to point at `xtop-cli/layouts` (and the kernel's embedded
  `Base` layout).
- Added validation script and license note: Xscriptor-authored themes for
  xtop are GPL-3.0-or-later; user/third-party themes keep their own licenses.

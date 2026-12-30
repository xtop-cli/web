# Changelog

## 2026-12-30

- Synced all documentation mirrors (xtop, api, layouts, plugins, widgets,
  effects, extensions, themes and xtop-layers) for the local 0.1.3 kernel,
  protocol APIs 0.0.1, layers, wasm provider, license clarifications and
  publication state.
- Added the themes repository mirror and the xtop benchmark document.
- Added the home-page Benchmarks section with TUI, CLI, snapshot and
  footprint tables, plus a nav link; Spanish and English copy included.

## 2026-12-11

- Synced all English and Spanish docs to `xtop-cli 0.1.2` (published on
  crates.io), the self-contained kernel with `sinf 0.1.1`, runtime addons
  and the typed `xtop plugin|effect|widget|extension install` commands.
- Corrected the previous 2026-12-10 note: the kernel has no `xtop-*` or
  `xtop-addon-api` dependency; `xtop-addon-api` does not exist and is not
  pending publication. The four author APIs remain at `0.1.1`.
- Updated the landing copy and removed stale samurai/MCP/fade/compile-time
  feature claims.

## 2026-12-10

- Synced the native `base` renderer, the `Base`/`x` embedded assets and widget addons loaded as `wasm_v1` modules.
- Historical note, superseded by the 2026-12-11 entry: the layout engine and WASM widget host are internal, `default = []`; the final kernel has no `xtop-*` or `xtop-addon-api` dependency, and `xtop-cli 0.1.2` is published.

## 0.1.1 - 2026-12-09

- Documented the runtime addon system: the `xtop-addon-api` contract, the
  `xtop addon` source/binary install and execute/remove/path commands, addon
  directories and the effect frame protocol, in English and Spanish.
- Synced the English docs with the sinf extended data: API data model,
  xtop provider/commands/core, widgets memory/network/storage and the WASM
  contract `Snapshot.details`.
- Updated the Spanish mirrors for the API, xtop, widgets and plugins docs,
  including the new `hardware`/`connections` commands and `status
  routes|dns`.
- Synced the xtop mirrors for the 0.1.2 composition-root, provider-cache,
  CLI platform and audit updates.
- Regenerated the client-side search index; changelogs and API change logs
  are excluded from it.

## 2026-11-21

- Synced documentation for external assets, addon commands, self-update and
  the interactive command bar.
- Updated licensing under GPL-3.0-or-later and refreshed site metadata.

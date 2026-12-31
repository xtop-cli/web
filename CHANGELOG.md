# Changelog

## 2026-12-31

- Synced the English docs mirror with the current kernel sources: `sinf`
  `0.1.4` (rscluster) integration, updated architecture/core/features/usage,
  changelog entries, and the macOS (Apple M4) and Windows benchmark sections.
- Updated the Spanish docs mirror across api, xtop, widgets, layouts, plugins,
  extensions, effects, themes and xtop-layers, adding the missing
  `layer-contract.md`, `architecture.md`, `benchmarks.md`, layer docs and
  changelogs.
- Reworked the landing page in both locales: sinf by rscluster is presented
  as the system data source (safe API, broad coverage, parallel-friendly
  snapshots); the themes section is now a compact strip around the embedded,
  customizable `x` theme; added a dedicated layers/extensibility section
  linking `github.com/xtop-layers` with a welcome note for addon and layer
  authors.
- Updated landing stats, feature cards, install panels (prebuilt
  installers), first-run note, ecosystem descriptions and repository metadata
  for the current 0.1.3 local kernel, protocol APIs 0.0.1, layers and native
  pack.
- Added the `xtop-layers` documentation hub page and refreshed the web
  README and docs home in English and Spanish.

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

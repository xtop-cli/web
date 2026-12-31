<span class="kicker">xtop-cli / documentation</span>

# Documentation

All the **xtop-cli** ecosystem documentation, in one place. These pages are a
faithful mirror of the `README.md` and `docs/` files of every repository —
nothing here has been rewritten: if a repo changes, its documentation
changes. A translated Spanish mirror lives at [/docs/es](/docs/es/).

The local source tree is **`xtop-cli 0.1.3`** (latest published:
`xtop-cli 0.1.2` on crates.io, 2026-12-11). It links the two protocol-only
APIs `xtop-addon-api` and `xtop-layer-api` (`0.0.1`, published on crates.io
2026-12-30) and `sinf 0.1.4` from
[rscluster](https://github.com/rscluster/sinf) for system metrics, and
never links `wasmi`; the base build (`default = []`) ships the native pack,
one embedded layout (`Base`), the embedded `x` theme, the built-in `system`
layer, runtime addon hosting and the generic provider bridge.

The four legacy **author SDKs remain at `0.1.1`**:
`xtop-plugin-api`, `xtop-widget-api`, `xtop-effect-api` and
`xtop-extension-api`; the kernel does not link them. `xtop-layout` is not a
public API and is not published.

Layers are first-class installables (`xtop layer install|list|use|remove|info|run|config`
and `xtop <layer> ...`): built-in `system` keeps the native pack and JSONC
layouts; external layers (`net`, `dev`, ...) render responsive declarative
scenes with a controlled `Draw` escape, actions, config schemas and English
`--help` at every level. Layers are the dedicated extensibility surface of
xtop and live in the [`xtop-layers` organization](https://github.com/xtop-layers/):
addon and layer authors are welcome to contribute and cover any monitoring
need. Plugins, effects, extensions and widgets run as
`process_json_v1` processes or `wasm_v1` guests; WASM guests are routed
through the optional `wasm` provider layer (`xtop layer install wasm`, repo
`xtop-layers/wasm`). Without it they are skipped with a clear install hint.
Every hand-written source, test and script/installer file is limited to 100
physical lines (`scripts/structure.sh`, empty allowlist).

| Repo | Role | Content |
|---|---|---|
| [`xtop`](/docs/en/xtop/) | kernel | single-crate binary, native pack, `system` layer, addon/layer hosts, protocol APIs, provider bridge |
| [`api`](/docs/en/api/) | contracts | `xtop-addon-api` · `xtop-layer-api` (`0.0.1`, linked by kernel) + legacy `0.1.1` SDKs |
| [`xtop-layers`](/docs/en/xtop-layers/) | layers / extensibility | `catalog`, `net`, `dev`, `wasm` provider (org `github.com/xtop-layers`) |
| [`widgets`](/docs/en/widgets/) | renderers | legacy compile-time reference packs over `xtop-widget-api` |
| [`layouts`](/docs/en/layouts/) | arrangement | JSONC layout assets; kernel owns model/loader and embeds `Base` |
| [`themes`](/docs/en/themes/) | themes | 12 JSONC themes + `catalog.json` for downloadable themes/layouts; Xscriptor themes GPL-3.0-or-later, others keep their license |
| [`plugins`](/docs/en/plugins/) | functionality | guest SDK/contract sources; former `xtop-wasm-host` source absorbed by the `wasm` provider |
| [`extensions`](/docs/en/extensions/) | extension addons | runtime extension addons plus legacy standalone `xtop-extension-mcp` |
| [`effects`](/docs/en/effects/) | animation | runtime effect addons plus legacy `xtop-effect-fade` |

Samurai, the standalone MCP server, the fade effect, the widget packs and the
compile-time hosts are **legacy**: the standard kernel does not link them.

## Start here

If you are new to the code, the natural order is:

1. **What it is** → [features](/docs/en/xtop/docs/features/) and the
   [kernel README](/docs/en/xtop/)
2. **Install it** → [installation](/docs/en/xtop/docs/installation/) — Linux,
   Windows, macOS and building from source
3. **Use it** → [usage](/docs/en/xtop/docs/usage/) — keybindings, modules,
   command bar, responsive layouts
4. **Commands** → [commands](/docs/en/xtop/docs/commands/) — the full CLI
   reference, including runtime addons
5. **Configure it** → [configuration](/docs/en/xtop/docs/configuration/) and
   [customization](/docs/en/xtop/docs/customization/) (JSONC themes and layouts)
6. **Colors** → [colors](/docs/en/xtop/docs/colors/) — the 12 palettes
7. **Develop** → author contracts in [api](/docs/en/api/), runtime widget
   addons in [widgets authoring](/docs/en/widgets/docs/authoring/), runtime
   plugins in [plugin](/docs/en/xtop/docs/plugin/), layers in
   [xtop-layers](/docs/en/xtop-layers/) and the
   [layer contract](/docs/en/api/docs/layer-contract/), and the legacy MCP
   protocol in [extensions](/docs/en/extensions/docs/mcp-protocol/)

> Note: links between files are resolved automatically to the equivalent
> local route when the target is mirrored here; everything else points to the
> real `blob` on GitHub.

## Mirrors

| Repository | Files |
|---|---|
| `xtop-cli/api` | `README.md`, `docs/*.md` |
| `xtop-cli/effects` | `README.md`, `docs/*.md` |
| `xtop-cli/extensions` | `README.md`, `docs/*.md`, `extensions/xtop-extension-mcp/README.md` |
| `xtop-cli/layouts` | `README.md`, `docs/*.md`, `layouts/custom/README.md` |
| `xtop-cli/themes` | `README.md`, `CHANGELOG.md` |
| `xtop-cli/plugins` | `README.md`, `docs/*.md`, `plugins/xtop-plugin-samurai/README.md`, `CHANGELOG.md` |
| `xtop-layers/*` | `README.md`, `docs/*.md` for `catalog`, `dev`, `net`, `wasm` |
| `xtop-cli/widgets` | `README.md`, `docs/*.md`, `custom/README.md` |
| `xtop-cli/xtop` | `README.md`, `docs/*.md` (including `architecture.md`, `commands.md`, `core.md` and `benchmarks.md`), `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md` |
| `xtop-layers` hub | `README.md` (authored here) plus the per-repo mirrors above |

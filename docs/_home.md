<span class="kicker">xtop-cli / documentation</span>

# Documentation

All the **xtop-cli** ecosystem documentation, in one place. These pages are a
faithful mirror of the `README.md` and `docs/` files of every repository —
nothing here has been rewritten: if a repo changes, its documentation
changes. A translated Spanish mirror lives at [/docs/es](/docs/es/).

The current kernel is **`xtop-cli 0.1.2`** (branch `release/v0.1.2`,
published on crates.io on 2026-12-11; `release/v0.1.1` is its historical
base). It is self-contained: it has no `xtop-*` crate dependencies, does not
link `wasmi`, and uses `sinf 0.1.1`. The base build ships the native `base`
widget, one embedded layout (`Base`) and the embedded `x` theme
(`default = []`).

The four **author-facing API crates are published at `0.1.1`**:
`xtop-plugin-api`, `xtop-widget-api`, `xtop-effect-api` and
`xtop-extension-api`. The kernel does not link them; it keeps internal
copies of the same model, render contract and addon protocol. There is no
`xtop-addon-api` crate and no fifth API. `xtop-layout` is not a public API
and is not published: the kernel internalizes the layout model, JSONC loader
and modes, and user layouts are JSONC files.

Plugins, effects and extensions run as runtime `process_json_v1` addons;
widgets run as `wasm_v1` addons served by the external `xtop-wasm-host`
helper from the plugins repository (`XTOP_WASM_HOST`, next to `xtop`, or on
`PATH`; if it is missing, WASM widgets are skipped). Install them with
`xtop plugin|effect|widget|extension install` (and `list`/`remove`), or use
the generic `xtop addon` interface.

| Repo | Role | Content |
|---|---|---|
| [`xtop`](/docs/en/xtop/) | kernel | the app: single-crate binary, self-contained, native `base` renderer and runtime addon host |
| [`api`](/docs/en/api/) | author contracts | `xtop-plugin-api` · `xtop-widget-api` · `xtop-effect-api` · `xtop-extension-api` (`0.1.1`, not linked by the kernel) |
| [`widgets`](/docs/en/widgets/) | renderers | compile-time reference packs over `xtop-widget-api`; runtime widgets are `wasm_v1` addons |
| [`layouts`](/docs/en/layouts/) | arrangement | JSONC layout assets; the historical `xtop-layout` crate is neither published nor a public API, and the kernel owns the layout model and loader |
| [`plugins`](/docs/en/plugins/) | functionality | source of `xtop-wasm-host` (`xtop-plugin-wasm`), the guest SDK and the legacy compile-time `xtop-plugin-samurai` |
| [`extensions`](/docs/en/extensions/) | extension addons | runtime `process_json_v1` extensions plus the legacy standalone `xtop-extension-mcp` server |
| [`effects`](/docs/en/effects/) | animation | runtime `process_json_v1` effects plus the legacy compile-time `xtop-effect-fade` reference |

Samurai, the standalone MCP server, the fade effect, the widget packs and the
compile-time plugin/widget hosts are **legacy**: the standard kernel does not
link them. `xtop mcp`, the old compile-time ecosystem features and
`xtop-addon-api` no longer exist.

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
   plugins in [plugin](/docs/en/xtop/docs/plugin/), and the legacy MCP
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
| `xtop-cli/plugins` | `README.md`, `docs/*.md`, `plugins/xtop-plugin-samurai/README.md`, `CHANGELOG.md` |
| `xtop-cli/widgets` | `README.md`, `docs/*.md`, `custom/README.md` |
| `xtop-cli/xtop` | `README.md`, `docs/*.md` (including `commands.md` and `core.md`), `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md` |

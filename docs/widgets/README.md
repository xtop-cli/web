<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Widgets</h1>

Widget pack source for the [xtop](https://github.com/xtop-cli/xtop) TUI.

Widgets are pure renderers: they draw inside a `Rect` receiving only the
read-only [`xtop-widget-api`](https://github.com/xtop-cli/api) `WidgetState`
contract — never kernel types. `xtop-widget-api` `0.1.1` is the author
contract. The standard kernel links no widget pack and ships only the native
`base` renderer, so the packs in this repository are compile-time reference
sources (legacy host embedding), not kernel dependencies. Runtime widgets are
separate `wasm_v1` guest modules built with `xtop-wasm-guest` from the
plugins repository, served by the optional `wasm` provider layer
(`xtop layer install wasm`) and installed with `xtop widget install`; widget
names beyond `base` come from those runtime addons or from plugins, resolved
by name at render time.

## Layout (UX9.3: one crate per widget)

```
xtop-cli/widgets/
  xtop-widget-core/              shared engine for every widget crate
                                 (chart/, processes/, options.rs, util/: formatting,
                                 palette roles, frames, the Painter; the
                                 `testkit` cargo feature carries the
                                 WidgetState test double)
  xtop-widget-header/            the widget crates — the installable unit a
  xtop-widget-cpu/               user designs: each depends on the contract
  xtop-widget-memory/            crates + xtop-widget-core and exposes
  xtop-widget-storage/             `pub fn render(f, state, area)`
  xtop-widget-network/
  xtop-widget-processes/
  xtop-widget-disk_io/
  xtop-widget-battery/
  xtop-widget-gpu/
  xtop-widget-summary/
  xtop-widget-sensors/
  xtop-widget-blocks/            alternate pack (ascii blocks look for
                                 cpu/memory/processes/network/storage/disk_io
                                 + summary/sensors), consuming the same
                                 xtop-widget-core engine
  src/                           xtop-widgets — the aggregator pack: depends
                                 on the 11 widget crates and builds the
                                 reference registry (same 11 names)
  custom/                        community packs (see custom/README.md)
  docs/                          authoring guide + widget reference
```

## Widget names (default layouts)

`header`, `cpu`, `memory`, `storage`, `network`, `processes`, `disk_io`,
`summary`, `sensors`, `battery`, `gpu`. Layouts reference widgets by these
names; the aggregator registers the widget crates under the same names.
`battery` and `gpu` are not part of the default layouts — the kernel reaches
them through fullscreen mode. `summary` (aggregate loads/gauges/process
counts) and `sensors` (per-core temperatures; honest empty state without
sensor data) are the UX8.4 additions for the dense layouts.

## Selecting a pack (compile-time hosts; legacy)

```json
{
  "style": {
    "pack": "blocks",
    "widgets": { "cpu": { "pack": "default" } }
  }
}
```

- Global `style.pack` applies to every name without a per-widget override.
- Per-widget `style.widgets.<name>.pack` wins over the global choice.
- The standard kernel resolves only the native `base` renderer; runtime
  widget addons are referenced by their manifest name.
- Plugin widgets keep precedence over the internal renderer.

There are no widget-pack Cargo features in the kernel and no compile-time
pack wiring. The ASCII blocks pack is a source pack for a host that links it;
it is not a kernel feature and it is not installable through
`xtop widget install` (that command expects a `wasm_v1` guest module).

## Designing a widget

1. Copy a widget crate (`xtop-widget-<name>/`) — the crate is the
   designable unit.
2. Implement `pub fn render(f, state, area)` in `src/lib.rs` against
   `xtop-widget-core` (frame, roles, charts) and the contract.
3. Register the crate under a widget name in the hosting pack
   (`xtop-widgets::registry` for this repo).
4. Write tests next to the widget with the `testkit` double.

These crates are not loadable by the standard kernel. To run a widget there
without recompiling it, write a WASM guest against `xtop-wasm-guest` /
`xtop-wasm-contract` from the plugins repository, package it as a
`kind = widget`, `protocol = wasm_v1` addon (`manifest.json` plus module) and
install it with `xtop widget install <path|git-url>` or
`xtop widget install --binary <url> --manifest <path|url>`. The kernel does
not link this repository or edit its manifest.

Glyph mapping (colors, borders, chart markers) comes from the canonical
helpers in `xtop_widget_api::glyph` — see
[`docs/authoring.md`](docs/authoring.md) for the full contract walkthrough.

## Documentation

- [`docs/authoring.md`](docs/authoring.md) — how a widget crate is built and
  registered: `render`, `registry()`, `WidgetRenderer`/`WidgetRegistration`,
  the `WidgetState` view, the shared engine, the canonical glyph helpers,
  pack-selection semantics and the kernel install flow.
- [`docs/widgets.md`](docs/widgets.md) — reference of every registered
  widget name (base pack + fullscreen-only extras), the full per-widget
  layout-options schema (keys, defaults, examples, fallback rules), and how
  the blocks pack differs.

## License

GPL-3.0-or-later. See [LICENSE](LICENSE). Xscriptor-authored material is
GPL; contributions to this repository remain under the license chosen by
their authors; see the license note. Third-party widget packs, WASM widgets
and addons created outside this repository are independent works that speak
the documented protocols and may use whatever license their authors choose;
they are not bound by xtop's or this repository's license.

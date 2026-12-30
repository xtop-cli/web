<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Plugins</h1>

Official repository for Xtop plugin and runtime-widget sources. The standard
kernel links none of these crates: `xtop-plugin-samurai` and
`xtop-plugin-external` are legacy compile-time components, while
`xtop-plugin-wasm` is the former source of the `xtop-wasm-host` helper whose
host logic is now absorbed by the `wasm` provider layer in
`https://github.com/xtop-layers/wasm`. `xtop-wasm-contract`,
`xtop-wasm-guest` and `xtop-widget-replay` remain the wire contract, guest
SDK and host-side replay tooling; the kernel's widget wire types live in
`xtop-addon-api::widget`.

## Workspace

Every crate lives under `plugins/`:

```
plugins/
  xtop-plugin-samurai/     legacy compile-time plugin (xtop-plugin-api; not linked by the kernel)
  xtop-plugin-wasm/        legacy `xtop-wasm-host` source: sandboxed WASM modules
  xtop-plugin-external/    legacy helper-process widget host (in-repo component)
  xtop-wasm-contract/      serializable state/draw-list contract
  xtop-widget-replay/      host-side draw-list replay + state conversion
  xtop-wasm-guest/         Rust guest SDK for wasm32 widgets
```

Examples live under `examples/` (`wasm/` and `external/`). Changes are
recorded in [CHANGELOG.md](CHANGELOG.md); design decisions in
[docs/decisions.md](docs/decisions.md).

## How plugins work

- Each plugin crate is independent; the legacy compile-time ones target the
  author-facing `xtop-plugin-api` contract.
- The kernel is self-contained: it keeps an internal copy of the plugin
  protocol and does not link `xtop-plugin-api` or these crates. A plain
  `xtop` build never requires this repo.
- Install a runtime plugin addon from a local path or git URL with
  `xtop plugin install <path|git-url>` (or `--binary --manifest`). It lands
  under `<config>/plugin/<id>/` and never edits the kernel source or
  `Cargo.toml`.

## Runtime widgets

Runtime widget addons are **not** compiled into the kernel; they register
widgets through the normal plugin path and take precedence over the internal
pack table:

- `xtop-plugin-wasm` is the source of the former `xtop-wasm-host` helper
  that served one sandboxed `*.wasm` module over line-delimited JSON. The
  host logic is now implemented by the optional `wasm` provider layer in the
  `xtop-layers/wasm` repository, installed with `xtop layer install wasm`
  and routed through the kernel's generic provider bridge. The standard
  kernel neither links wasmi nor calls `xtop-wasm-host`. Guest modules still
  use the same `xtop-wasm-contract` wire shapes (`xtop-addon-api::widget`
  mirrors them). Installed widget addons live in `<config>/widget/<id>/`
  with `manifest.json` (`kind = widget`, `protocol = wasm_v1`) and an
  entrypoint module. See [docs/wasm-widgets.md](docs/wasm-widgets.md) for
  the ABI and install steps.
- `xtop-plugin-external` is the legacy helper-process host implemented in
  this repo. Neither it nor its examples are linked or launched by the
  standard kernel. See [docs/external-widgets.md](docs/external-widgets.md).

Install runtime widget addons with the typed command
(`xtop widget install <path|git-url>` or
`xtop widget install --binary <url> --manifest <path|url>`); the generic
`xtop addon install` form keeps working, and both validate
`manifest.kind == widget` before staging. Without an installed `wasm`
provider the kernel reports
`no runtime provider for 'wasm'; install one with 'xtop layer install wasm'`.

The legacy `xtop-plugin-wasm` crate can still be built from this repo root
for standalone inspection of guests:

```sh
cargo build --release -p xtop-plugin-wasm
# target/release/xtop-wasm-host (legacy helper, not used by current kernels)
```

The helper is separate from the native `base` widget: the base renderer is
always native and never goes through WASM. Working examples live in
[`examples/`](examples/): Rust/C WASM guests in
[`examples/wasm/`](examples/wasm/) and Lua/Python/Node helper processes in
[`examples/external/`](examples/external/) (legacy external host). Demo
layouts that arrange these widgets live in the `xtop-cli/layouts` repo under
`layouts/custom/` and install with `xtop layout download <name>` (or the
`install` alias). The rationale and trade-offs are recorded in
[docs/decisions.md](docs/decisions.md) (ADR-001, historical).

## Getting started (development)

From this repo root:

```bash
cargo build --workspace
```

During active development all repos live side by side and use local path
dependencies:

```
xtop/           kernel
api/            API crates
plugins/        this repo
effects/
extensions/
```

## License

GPL-3.0-or-later. See [LICENSE](LICENSE). Xscriptor-authored material is
GPL; contributions to this repository remain under the license chosen by
their authors; see the license note. Third-party plugins, widgets, guests,
effects and extensions created outside this repository are independent works
that speak the documented protocols and may use whatever license their
authors choose; they are not bound by xtop's or this repository's license.

<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Plugins</h1>

Official repository for Xtop plugin and runtime-widget sources. The standard
kernel links none of these crates: `xtop-plugin-samurai` and
`xtop-plugin-external` are legacy compile-time components, while
`xtop-plugin-wasm` is the source of the external `xtop-wasm-host` helper that
the kernel starts at runtime. `xtop-wasm-contract`, `xtop-wasm-guest` and
`xtop-widget-replay` remain the wire contract, guest SDK and host-side replay
tooling.

## Workspace

Every crate lives under `plugins/`:

```
plugins/
  xtop-plugin-samurai/     legacy compile-time plugin (xtop-plugin-api; not linked by the kernel)
  xtop-plugin-wasm/        external `xtop-wasm-host` binary: sandboxed WASM modules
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

- `xtop-plugin-wasm` builds **`xtop-wasm-host`**, an external helper binary
  that serves one sandboxed `*.wasm` module over line-delimited JSON. The
  kernel no longer links wasmi or `xtop-plugin-wasm`: it starts the helper
  per widget and speaks `manifest` / `render` / `shutdown` requests. Installed
  widget addons live in `<config>/widget/<id>/` with a `manifest.json`
  (`kind = widget`, `protocol = wasm_v1`) and an entrypoint module. The legacy
  bare `wasm/` directory (or `XTOP_WASM_DIR`) is still scanned. See
  [docs/wasm-widgets.md](docs/wasm-widgets.md) for the build, install,
  discovery and wire protocol.
- `xtop-plugin-external` is the legacy helper-process host implemented in
  this repo. It is not linked by the standard kernel; the kernel's runtime
  widget path is the external WASM host. See
  [docs/external-widgets.md](docs/external-widgets.md).

Install runtime widget addons with the typed command
(`xtop widget install <path|git-url>` or
`xtop widget install --binary <url> --manifest <path|url>`); the generic
`xtop addon install` form keeps working, and both validate
`manifest.kind == widget` before staging.

Build the WASM helper from this repo root:

```sh
cargo build --release -p xtop-plugin-wasm
# target/release/xtop-wasm-host
```

Install `xtop-wasm-host` next to the `xtop` binary or on `PATH`.
`XTOP_WASM_HOST` overrides the path; discovery order is the environment
variable, the directory of the running `xtop` binary, then `PATH`. If the
helper is missing, WASM widgets are skipped with one warning and the base
keeps running.

The helper is separate from the native `base` widget: the base renderer is
always native and never goes through WASM. Working examples live in
[`examples/`](examples/): Rust WASM guests in
[`examples/wasm/`](examples/wasm/) and Lua/Python/Node helper processes in
[`examples/external/`](examples/external/). Demo layouts that arrange these
widgets live in the `xtop-cli/layouts` repo under `layouts/custom/` and
install with `xtop layout download <name>` (or the `install` alias). The
rationale and trade-offs are recorded in
[docs/decisions.md](docs/decisions.md) (ADR-001).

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

GPL-3.0-or-later. See [LICENSE](LICENSE). User contributions remain under the license chosen by their authors; see the license note.

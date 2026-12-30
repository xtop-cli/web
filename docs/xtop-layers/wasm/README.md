# xtop-layer-wasm

WebAssembly guest runtime provider layer for
[xtop](https://github.com/xtop-cli/xtop). This native layer owns the wasmi
engine; the xtop kernel links no WASM engine and speaks the generic provider
bridge (`xtop-layer-api`) to this process.

## Install

```bash
xtop layer install wasm
xtop layer install /path/to/wasm
```

Manifest highlights: `provides: ["wasm"]`, `guest_runtime: { id: "wasm",
protocol: 1, extensions: ["wasm"], magic_hex: "0061736d" }`.

## Routing

Without this layer installed, `runtime: wasm` layers and `wasm_v1` addons do
not run and xtop reports:

```text
no runtime provider for 'wasm'; install one with 'xtop layer install wasm'
```

With the layer installed, xtop routes WASM guests through the provider:

- widget guests: `xtop-addon-api::widget` ABI (`manifest`/`render`) via
  provider `Execute` method `request` (widget wire `Request`/`Response`);
- layers, plugins, effects, extensions and commands: generic JSON `request`
  ABI (`alloc`, `dealloc`, `result_len`, `request`).

Guests are cached per kind + module path, run with 64 MiB memory cap and
100M fuel per call; reload happens automatically when the file mtime changes.

## Provider operations

Implemented: `detect`, `describe`, `execute`, `name_from_path` (and
`shutdown` as `Execute` method `shutdown`). Install operations
(`install_file`, `download_install`, `install_source`, `prebuilt_resolve`,
`prebuilt_install`) are handled by the xtop installer (`xtop layer install` /
`xtop addon install`) and return a clear error if called directly.

## Development

```bash
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test
```

## License

GPL-3.0-or-later. See [LICENSE](LICENSE). Xscriptor-authored material is
GPL; user contributions remain under the license chosen by their authors.
Third-party layers, runtime providers and addons are independent works that
speak the documented protocols and may use whatever license their authors
choose.

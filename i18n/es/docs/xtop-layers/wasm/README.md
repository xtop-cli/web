# xtop-layer-wasm

Layer proveedor nativo de runtime WebAssembly para xtop. Posee el motor
wasmi; el kernel no enlaza ningún motor WASM y habla con este proceso a través
del bridge genérico de providers (`xtop-layer-api`).

- `provides: ["wasm"]` y `guest_runtime` (`id: wasm`, `protocol: 1`,
  `extensions: ["wasm"]`, `magic_hex: 0061736d`).
- Instalación: `xtop layer install wasm`.
- Sin proveedor, los layers `runtime: wasm` y addons `wasm_v1` no se ejecutan
  y xtop indica `xtop layer install wasm`.
- Guests widget: ABI `manifest`/`render` vía peticiones widget;
  layers/plugins/effects/extensions/commands: ABI genérico `request`.
- Caché de guests por kind+ruta, 64 MiB de memoria, 100M de fuel por llamada,
  recarga por mtime.

Build y tests: `cargo build --release`, `cargo test`.

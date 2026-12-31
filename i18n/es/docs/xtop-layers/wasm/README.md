# xtop-layer-wasm

Layer proveedor de runtime para guests WebAssembly de
[xtop](https://github.com/xtop-cli/xtop). Este layer nativo posee el motor
wasmi; el kernel de xtop no enlaza ningún motor WASM y habla con este proceso a
través del bridge genérico de providers (`xtop-layer-api`).

## Instalación

```bash
xtop layer install wasm
xtop layer install /path/to/wasm
```

Aspectos destacados del manifiesto: `provides: ["wasm"]`,
`guest_runtime: { id: "wasm", protocol: 1, extensions: ["wasm"], magic_hex:
"0061736d" }`.

## Enrutado

Sin este layer instalado, los layers `runtime: wasm` y los addons `wasm_v1` no
se ejecutan y xtop informa:

```text
no runtime provider for 'wasm'; install one with 'xtop layer install wasm'
```

Con el layer instalado, xtop enruta los guests WASM a través del provider:

- guests widget: ABI `xtop-addon-api::widget` (`manifest`/`render`) vía el
  método `Execute` `request` del provider (wire widget `Request`/`Response`);
- layers, plugins, effects, extensions y commands: ABI genérico JSON `request`
  (`alloc`, `dealloc`, `result_len`, `request`).

Los guests se cachean por tipo + ruta del módulo, se ejecutan con un límite de
memoria de 64 MiB y 100M de fuel por llamada; la recarga ocurre
automáticamente cuando cambia el mtime del fichero.

## Operaciones del provider

Implementadas: `detect`, `describe`, `execute`, `name_from_path` (y `shutdown`
como método `Execute` `shutdown`). Las operaciones de instalación
(`install_file`, `download_install`, `install_source`, `prebuilt_resolve`,
`prebuilt_install`) las gestiona el instalador de xtop (`xtop layer install` /
`xtop addon install`) y devuelven un error claro si se llaman directamente.

## Desarrollo

```bash
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test
```

## Licencia

GPL-3.0-or-later. Ver [LICENSE](LICENSE). El material creado por Xscriptor es
GPL; las contribuciones de usuarios permanecen bajo la licencia elegida por
sus autores. Los layers, runtime providers y addons de terceros son obras
independientes que hablan los protocolos documentados y pueden usar la
licencia que elijan sus autores.

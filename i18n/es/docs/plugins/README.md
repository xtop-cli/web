<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Plugins</h1>

Repositorio oficial de las fuentes de plugins y widgets runtime de Xtop. El
kernel estándar no enlaza ninguno de estos crates: `xtop-plugin-samurai` y
`xtop-plugin-external` son componentes legacy en tiempo de compilación,
mientras que `xtop-plugin-wasm` es la fuente del helper externo
`xtop-wasm-host` que el kernel arranca en runtime. `xtop-wasm-contract`,
`xtop-wasm-guest` y `xtop-widget-replay` siguen siendo el contrato wire, el SDK
de invitados y el replay del lado del host.

## Workspace

Cada crate vive bajo `plugins/`:

```
plugins/
  xtop-plugin-samurai/     plugin legacy en tiempo de compilación (xtop-plugin-api; el kernel no lo enlaza)
  xtop-plugin-wasm/        binario externo `xtop-wasm-host`: módulos WASM en sandbox
  xtop-plugin-external/    host legacy de widgets por procesos auxiliares (componente in-repo)
  xtop-wasm-contract/      contrato serializable de estado/draw-list
  xtop-widget-replay/      replay de draw-list del lado del host + conversión de estado
  xtop-wasm-guest/         SDK de invitados Rust para widgets wasm32
```

Los ejemplos viven bajo `examples/` (`wasm/` y `external/`). Los cambios se
registran en [CHANGELOG.md](CHANGELOG.md); las decisiones de diseño en
[docs/decisions.md](docs/decisions.md).

## Cómo funcionan los plugins

- Cada crate de plugin es independiente; los legacy en tiempo de compilación
  apuntan al contrato orientado a autores `xtop-plugin-api`.
- El kernel es autocontenido: mantiene una copia interna del protocolo de
  plugins y no enlaza `xtop-plugin-api` ni estos crates. Una compilación normal
  de `xtop` nunca requiere este repo.
- Instala un addon de plugin runtime desde una ruta local o URL git con
  `xtop plugin install <path|git-url>` (o `--binary --manifest`). Aterriza bajo
  `<config>/plugin/<id>/` y nunca edita el código del kernel ni
  `Cargo.toml`.

## Widgets runtime

Los addons de widget runtime **no** se compilan en el kernel; registran
widgets por la ruta normal de plugins y tienen precedencia sobre la tabla de
packs interna:

- `xtop-plugin-wasm` construye **`xtop-wasm-host`**, un binario auxiliar
  externo que sirve un módulo `*.wasm` en sandbox sobre JSON delimitado por
  líneas. El kernel ya no enlaza wasmi ni `xtop-plugin-wasm`: arranca el helper
  por widget y habla peticiones `manifest` / `render` / `shutdown`. Los addons
  de widget instalados viven en `<config>/widget/<id>/` con un `manifest.json`
  (`kind = widget`, `protocol = wasm_v1`) y un módulo entrypoint. El directorio
  legacy `wasm/` sin id (o `XTOP_WASM_DIR`) todavía se escanea. Consulta
  [docs/wasm-widgets.md](docs/wasm-widgets.md) para build, instalación,
  descubrimiento y protocolo wire.
- `xtop-plugin-external` es el host legacy de procesos auxiliares implementado
  en este repo. El kernel estándar no lo enlaza; la ruta runtime de widgets del
  kernel es el host WASM externo. Consulta
  [docs/external-widgets.md](docs/external-widgets.md).

Instala addons de widget runtime con el comando tipado
(`xtop widget install <path|git-url>` o
`xtop widget install --binary <url> --manifest <path|url>`); la forma genérica
`xtop addon install` sigue funcionando, y ambas validan
`manifest.kind == widget` antes de preparar nada.

Compila el helper WASM desde la raíz de este repo:

```sh
cargo build --release -p xtop-plugin-wasm
# target/release/xtop-wasm-host
```

Instala `xtop-wasm-host` junto al binario `xtop` o en `PATH`.
`XTOP_WASM_HOST` sobrescribe la ruta; el orden de descubrimiento es la variable
de entorno, el directorio del binario `xtop` en ejecución y luego `PATH`. Si
falta el helper, los widgets WASM se omiten con un aviso y la base sigue
funcionando.

El helper es independiente del widget nativo `base`: el renderer base siempre
es nativo y nunca pasa por WASM. Hay ejemplos funcionales en
[`examples/`](examples/): guests WASM de Rust en
[`examples/wasm/`](examples/wasm/) y procesos auxiliares Lua/Python/Node en
[`examples/external/`](examples/external/). Los layouts de demostración que
organizan estos widgets viven en el repo `xtop-cli/layouts` bajo
`layouts/custom/` y se instalan con `xtop layout download <name>` (o el alias
`install`). La justificación y los compromisos se registran en
[docs/decisions.md](docs/decisions.md) (ADR-001).

## Para empezar (desarrollo)

Desde la raíz de este repo:

```bash
cargo build --workspace
```

Durante el desarrollo activo todos los repos viven lado a lado y usan
dependencias por ruta local:

```
xtop/           kernel
api/            API crates
plugins/        this repo
effects/
extensions/
```

## Licencia

GPL-3.0-or-later. Consulta [LICENSE](LICENSE). Las contribuciones de usuario
permanecen bajo la licencia elegida por sus autores; consulta la nota de
licencia.

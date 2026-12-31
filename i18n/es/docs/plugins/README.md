<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Plugins</h1>

Repositorio oficial de las fuentes de plugins y widgets runtime de Xtop. El
kernel estándar no enlaza ninguno de estos crates: `xtop-plugin-samurai` y
`xtop-plugin-external` son componentes legacy en tiempo de compilación,
mientras que `xtop-plugin-wasm` es la antigua fuente del helper
`xtop-wasm-host`, cuya lógica de host ahora está absorbida por la capa de
proveedor `wasm` en `https://github.com/xtop-layers/wasm`.
`xtop-wasm-contract`, `xtop-wasm-guest` y `xtop-widget-replay` siguen siendo
el contrato wire, el SDK de invitados y las herramientas de replay del lado del
host; los tipos wire de widgets del kernel viven en
`xtop-addon-api::widget`.

## Workspace

Cada crate vive bajo `plugins/`:

```
plugins/
  xtop-plugin-samurai/     legacy compile-time plugin (xtop-plugin-api; not linked by the kernel)
  xtop-plugin-wasm/        legacy `xtop-wasm-host` source: sandboxed WASM modules
  xtop-plugin-external/    legacy helper-process widget host (in-repo component)
  xtop-wasm-contract/      serializable state/draw-list contract
  xtop-widget-replay/      host-side draw-list replay + state conversion
  xtop-wasm-guest/         Rust guest SDK for wasm32 widgets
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
widgets a través de la ruta normal de plugins y tienen precedencia sobre la
tabla de packs interna:

- `xtop-plugin-wasm` es la fuente del antiguo helper `xtop-wasm-host` que
  servía un módulo `*.wasm` en sandbox sobre JSON delimitado por líneas. La
  lógica de host ahora la implementa la capa de proveedor `wasm` opcional del
  repositorio `xtop-layers/wasm`, instalada con `xtop layer install wasm` y
  enrutada a través del puente genérico de proveedores del kernel. El kernel
  estándar no enlaza wasmi ni llama a `xtop-wasm-host`. Los módulos guest
  siguen usando las mismas formas wire de `xtop-wasm-contract`
  (`xtop-addon-api::widget` las refleja). Los addons de widget instalados
  viven en `<config>/widget/<id>/` con `manifest.json` (`kind = widget`,
  `protocol = wasm_v1`) y un módulo entrypoint. Consulta
  [docs/wasm-widgets.md](docs/wasm-widgets.md) para la ABI y los pasos de
  instalación.
- `xtop-plugin-external` es el host legacy de procesos auxiliares implementado
  en este repo. Ni él ni sus ejemplos los enlaza o lanza el kernel estándar.
  Consulta [docs/external-widgets.md](docs/external-widgets.md).

Instala addons de widget runtime con el comando tipado
(`xtop widget install <path|git-url>` o
`xtop widget install --binary <url> --manifest <path|url>`); la forma genérica
`xtop addon install` sigue funcionando, y ambas validan
`manifest.kind == widget` antes de preparar nada. Sin un proveedor `wasm`
instalado, el kernel informa
`no runtime provider for 'wasm'; install one with 'xtop layer install wasm'`.

El crate legacy `xtop-plugin-wasm` todavía se puede compilar desde la raíz de
este repo para inspección standalone de guests:

```sh
cargo build --release -p xtop-plugin-wasm
# target/release/xtop-wasm-host (legacy helper, not used by current kernels)
```

El helper es independiente del widget nativo `base`: el renderer base siempre
es nativo y nunca pasa por WASM. Hay ejemplos funcionales en
[`examples/`](examples/): guests WASM de Rust/C en
[`examples/wasm/`](examples/wasm/) y procesos auxiliares Lua/Python/Node en
[`examples/external/`](examples/external/) (host externo legacy). Los layouts
de demostración que organizan estos widgets viven en el repo
`xtop-cli/layouts` bajo `layouts/custom/` y se instalan con
`xtop layout download <name>` (o el alias `install`). La justificación y los
compromisos se registran en [docs/decisions.md](docs/decisions.md) (ADR-001,
histórico).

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

GPL-3.0-or-later. Consulta [LICENSE](LICENSE). El material escrito por
Xscriptor es GPL; las contribuciones a este repositorio permanecen bajo la
licencia elegida por sus autores; consulta la nota de licencia. Los plugins,
widgets, guests, efectos y extensiones de terceros creados fuera de este
repositorio son obras independientes que hablan los protocolos documentados y
pueden usar la licencia que elijan sus autores; no están sujetos a la licencia
de xtop ni de este repositorio.

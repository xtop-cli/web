<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Widgets</h1>

Fuente de packs de widgets para la TUI [xtop](https://github.com/xtop-cli/xtop).

Los widgets son renderizadores puros: dibujan dentro de un `Rect` recibiendo
únicamente el contrato de solo lectura [`xtop-widget-api`](https://github.com/xtop-cli/api)
`WidgetState` — nunca tipos del kernel. `xtop-widget-api` `0.1.1` es el
contrato de autor. El kernel estándar no enlaza ningún pack de widgets e
incluye solo el renderer nativo `base`, así que los packs de este repositorio
son fuentes de referencia en tiempo de compilación (embedding legacy del host),
no dependencias del kernel. Los widgets runtime son módulos invitados `wasm_v1`
separados, construidos con `xtop-wasm-guest` del repositorio de plugins,
servidos por la capa proveedora opcional `wasm` (`xtop layer install wasm`) e
instalados con `xtop widget install`; los nombres de widget más allá de `base`
vienen de esos addons runtime o de plugins, y se resuelven por nombre en
tiempo de render.

## Estructura (UX9.3: un crate por widget)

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

## Nombres de widget (diseños por defecto)

`header`, `cpu`, `memory`, `storage`, `network`, `processes`, `disk_io`,
`summary`, `sensors`, `battery`, `gpu`. Los diseños referencian los widgets
por estos nombres; el agregador registra los crates de widget bajo los
mismos nombres. `battery` y `gpu` no forman parte de los diseños por
defecto — el kernel llega a ellos mediante el modo de pantalla completa.
`summary` (cargas/medidores/recuentos de procesos agregados) y `sensors`
(temperaturas por núcleo; estado vacío honesto sin datos de sensores) son
las adiciones de UX8.4 para los diseños densos.

## Selección de un pack (hosts en tiempo de compilación; legacy)

```json
{
  "style": {
    "pack": "blocks",
    "widgets": { "cpu": { "pack": "default" } }
  }
}
```

- El `style.pack` global se aplica a todo nombre sin una anulación por
  widget.
- El `style.widgets.<name>.pack` por widget gana sobre la elección global.
- El kernel estándar resuelve solo el renderer nativo `base`; los addons de
  widget runtime se referencian por el nombre de su manifiesto.
- Los widgets de plugins conservan precedencia sobre el renderer interno.

No hay features Cargo de packs de widgets en el kernel ni cableado en tiempo
de compilación. El pack ASCII de bloques es un pack fuente para un host que lo
enlace; no es una feature del kernel ni se instala con `xtop widget install`
(ese comando espera un módulo invitado `wasm_v1`).

## Diseñar un widget

1. Copia un crate de widget (`xtop-widget-<name>/`) — el crate es la unidad
   diseñable.
2. Implementa `pub fn render(f, state, area)` en `src/lib.rs` contra
   `xtop-widget-core` (marco, roles, gráficos) y el contrato.
3. Registra el crate bajo un nombre de widget en el pack que lo aloja
   (`xtop-widgets::registry` en este repo).
4. Escribe pruebas junto al widget con el doble `testkit`.

Estos crates no los puede cargar el kernel estándar. Para ejecutar un widget
allí sin recompilarlo, escribe un invitado WASM contra `xtop-wasm-guest` /
`xtop-wasm-contract` del repositorio de plugins, empaquétalo como addon
`kind = widget`, `protocol = wasm_v1` (`manifest.json` más módulo) e instálalo
con `xtop widget install <path|git-url>` o
`xtop widget install --binary <url> --manifest <path|url>`. El kernel no
enlaza este repositorio ni edita su manifiesto.

El mapeo de glifos (colores, bordes, marcadores de gráfico) proviene de los
helpers canónicos en `xtop_widget_api::glyph` — ver
[`docs/authoring.md`](docs/authoring.md) para el recorrido completo del
contrato.

## Documentación

- [`docs/authoring.md`](docs/authoring.md) — cómo se construye y registra un
  crate de widget: `render`, `registry()`, `WidgetRenderer`/`WidgetRegistration`,
  la vista `WidgetState`, el motor compartido, los helpers canónicos de
  glifos, la semántica de selección de pack y el flujo de instalación del
  kernel.
- [`docs/widgets.md`](docs/widgets.md) — referencia de cada nombre de
  widget registrado (pack base + extras solo de pantalla completa), el
  esquema completo de opciones de diseño por widget (claves, valores por
  defecto, ejemplos, reglas de fallback) y en qué difiere el pack de
  bloques.

## Licencia

GPL-3.0-or-later. Consulta [LICENSE](LICENSE). El material creado por
Xscriptor es GPL; las contribuciones a este repositorio permanecen bajo la
licencia elegida por sus autores; consulta la nota de licencia. Los packs de
widgets de terceros, los widgets WASM y los addons creados fuera de este
repositorio son obras independientes que hablan los protocolos documentados y
pueden usar la licencia que sus autores elijan; no están ligados a la licencia
de xtop ni de este repositorio.

# Guía de autoría: layouts personalizados

Guía paso a paso para escribir un layout personalizado para xtop, validarlo y
ponerlo a disposición — localmente o como layout de la comunidad. La
descripción autoritativa del formato es `docs/layout-schema.md`; esta guía se
centra en el flujo de trabajo y en los ids, modos y el flujo de
instalación/validación tal como se implementan en el kernel
(`xtop/src/cli/commands/layout.rs`, `xtop/src/tui/layout/engine.rs`,
`xtop/src/tui/screen.rs`). El crate histórico `xtop-layout` no está publicado
ni es una API de consumidor; el kernel posee el modelo, loader y modos
internos en `xtop/src/core/layout`.

## 1. Dónde viven los layouts

El kernel solo embebe el layout nativo `Base`. Los diez ficheros que
distribuye este repositorio (Dashboard, seis layouts ligados a modos y tres
extras de preset: `detail_dashboard`, `detail_network`, `detail_processes`,
DR-UX6) son assets externos del catálogo instalados con
`xtop layout download <name>` o `xtop config download --all`. Desde UX8.5 los
extras son páginas densas de cobertura completa: `Detail Dashboard` es la
página de monitor completo (`cpu` alto con columna lateral de
`summary`/`sensors` + `processes` de ancho completo), `Detail Network` enfoca
la caja de `network` por interfaz con una columna lateral de
`summary`/`disk_io`/`memory` y una tira inferior de `processes`, y
`Detail Processes` es una tira compacta de estadísticas (`summary` +
`cpu`/`memory`/`storage`/`network`) sobre una tabla de `processes` de altura
completa. Los layouts personalizados y descargados se cargan desde el
**directorio de layouts del usuario** al arrancar. El
`core::bootstrap::load_layout_defs` del kernel fusiona el `Base` embebido con
todo lo que encuentra el loader interno `core/layout`:

| Plataforma | Directorio de configuración del usuario | Directorio de layouts del usuario |
|---|---|---|
| Linux | `$XDG_CONFIG_HOME/xtop`, si no, `~/.config/xtop` | `<config>/layouts` |
| macOS | `~/Library/Application Support/xtop` | `<config>/layouts` |
| Windows | `%APPDATA%\xtop` | `<config>\layouts` |

El kernel posee las rutas de arriba (`xtop/src/config/platform/`); la fuente
histórica del crate `xtop-layout` nunca leyó ni escribió los directorios de
layouts del usuario.

## 2. Escribir un layout

Crea un fichero `.jsonc` que contenga exactamente un layout:

```jsonc
{
  // My Layout: header, CPU chart and process list stacked
  "name": "My Layout",
  "root": {
    "direction": "vertical",
    "areas": [
      { "widget": "header", "size": 3 },
      { "widget": "cpu", "size": "60%" },
      { "widget": "processes", "size": "*" }
    ]
  }
}
```

Reglas prácticas (gramática completa: `docs/layout-schema.md`):

- `"name"` debe ser único. La fusión es por nombre exacto y sensible a
  mayúsculas: un fichero cuyo nombre iguala a un layout instalado (incluido el
  `Base` embebido) *lo reemplaza en su sitio*; cualquier otro fichero se añade
  después de la base. Los layouts descargados y de usuario comparten el mismo
  directorio y la misma regla de fusión por nombre. Ver
  `docs/layout-schema.md`, "Base y defaults del catálogo".
- Usa un widget `header` de 3 filas arriba, como todos los defaults.
- En una división `"vertical"` los hijos se apilan de arriba a abajo; en
  `"horizontal"` se sientan lado a lado. Los porcentajes se refieren a la
  división contenedora.
- Comenta libremente con `//` o `/* */`; **las comas finales no se aceptan**.
- Cada instancia de widget puede tomar un objeto `options` opcional que ajusta
  cómo se dibuja *esa instancia* — p. ej.
  `{ "widget": "processes", "options": { "cpu": "total" } }`. Las opciones son
  passthrough: el formato de layout solo las almacena y reenvía, los renderers
  las interpretan (gramática y ejemplos: `docs/layout-schema.md`, sección
  "`options` de widget"). Sin `options` significa el comportamiento por
  defecto del widget.
- Valida el fichero antes de publicarlo (siguiente sección).

### Guía de densidad: sin bandas huérfanas, sin cajas famélicas

Los presets UX8.5 son densos: cada fila de layout está cubierta por una caja y
cada caja es bastante alta para que su contenido crezca (los gráficos/listas
llenan su caja — la ola de widgets UX8.4). El motor de renderizado
(`xtop/src/tui/layout/engine.rs`) alimenta las restricciones a ratatui, donde
los porcentajes miden la división **completa** y Fill toma el sobrante, así
que escribe divisiones que embaldosan por construcción:

- **Pilas de porcentaje puro**: hijos con tamaño `"p1%"`, `"p2%"`, ... con
  `p1 + p2 + ... = 100` embaldosan la división exactamente en cada tamaño de
  terminal (no se necesita Fill).
- **Cabecera fija + Fill**: pon una cabecera fija `size: 3` (o una tira
  `size: 8`) junto a un hermano `"*"`/Fill, nunca junto a un porcentaje — los
  porcentajes medirían la división completa (incluidas las filas de la
  cabecera) y se pasarían de reclamar. Por eso cada raíz por defecto es
  `header (3)` + cuerpo `"*"`, con los porcentajes de embaldosado viviendo
  *dentro* del cuerpo.
- **Fill junto a porcentajes**: bien cuando los porcentajes suman menos de
  100 — el Fill absorbe el resto (p. ej. una columna `"*"` de cpu junto a una
  columna lateral `"36%"`). Mantén la demanda de porcentajes bajo 100 o el
  Fill muere de hambre.
- Una división sin hermano Fill ni porcentajes que sumen 100 deja una banda
  huérfana; las pruebas del loader
  (`test_detail_presets_split_coverage_full_tiling`) hacen cumplir la regla en
  cada división de cada preset de detalle.

Presupuesto de filas en los tamaños comunes (cuerpo = filas de terminal − 3
filas de cabecera):

| Widget | Contenido que absorbe filas con | Caja cómoda (filas) | Mantener bajo |
|---|---|---|---|
| `cpu` | rejilla de núcleos + freq/temp por núcleo + historial de varias filas | 12–22 | — |
| `processes` | lista de procesos | 9–30 | — |
| `summary` | líneas de carga/uptime/recuento de proc + sparklines | 6–9 | ~10 |
| `sensors` | vista de calor de temperatura por núcleo (fallback de una línea sin temps) | 7–12 | ~14 |
| `memory` | filas RAM/SWP + secciones + gráfico de historial | 6–10 | ~12 |
| `network` | filas por interfaz + gráfico dual agregado | 6–26 | — |
| `disk_io` | filas por disco + gráfico r/w | 6–12 | — |
| `storage` | barras por disco | 5–9 | ~10 |

Números aproximados a 100x34 (31 filas de cuerpo): `Detail Dashboard` = banda
de monitor de 18 filas (cpu 64 cols × 18 filas, summary 8 filas, sensors 10
filas) sobre 13 filas de procesos; `Detail Network` = caja de network de 22
filas + columna lateral de summary/disk_io/memory de 7/8/7 sobre 9 filas de
procesos; `Detail Processes` = tira de 8 filas sobre una tabla de procesos de
23 filas. Los mismos árboles dan a 80x24 (21 filas de cuerpo) divisiones 12/9,
15/6 y 8/13 y a 120x40 (37) 21/16, 26/11 y 8/29 — siempre cobertura completa,
porque cada división es exacta en porcentaje o absorbida por Fill.

## 3. Validación

El kernel expone `xtop layout check` (`xtop/src/cli/commands/layout.rs`), que
ejecuta el parser interno del kernel en `xtop/src/core/layout` (el mismo
formato que implementaba el crate histórico `xtop-layout`):

```sh
xtop layout check my_layout.jsonc
# OK  my_layout.jsonc -> layout "My Layout" is valid
# (invalid files fail with an "Error: INVALID <path> -> <reason>" line
#  and a non-zero exit code)
```

La fuente histórica del crate `xtop-layout` expone `parse_layout` y
`parse_layout_err`, pero el crate no está publicado y no es una API pública de
Rust; usa `xtop layout check` como validador soportado.

Mientras desarrollas, prefiere un directorio que el kernel ya lee — pero
recuerda cómo se manejan los ficheros *inválidos*: el loader interno del kernel
se salta cualquier fichero que falle al analizarse e imprime
`[xtop] skipping invalid layout file: <path>` en stderr, así que un fichero
roto nunca mata la aplicación — simplemente no aparece en la paleta. Es fácil
pasarlo por alto, por eso existe `xtop layout check`.

## 4. Ponerlo en activo

- **Layout personal**: pon el fichero directamente en el directorio de layouts
  del usuario (tabla superior), luego ejecuta `xtop layout set <name>` o
  reinicia xtop. La TUI sondea el nombre de layout persistido y recarga el
  directorio de layouts cuando el nombre aún no está cargado, así que una
  instancia en ejecución puede recoger un fichero nuevo después de `set`. El
  nombre del layout activo se persiste en la configuración y se restaura en la
  siguiente ejecución.
- **Layout base**: solo el layout nativo `Base` está embebido. El kernel lo
  escribe como `layouts/base.jsonc` al inicializar assets o cuando corre
  `xtop --gen-config` (`xtop/src/core/assets`). Los ficheros existentes nunca
  se sobrescriben. Las anulaciones coinciden por `"name"`.
- **Layouts del catálogo**: cualquier otro layout se descarga del catálogo
  oficial al directorio de layouts del usuario con metadatos de versión, autor,
  licencia y checksum. El fichero descargado es un JSONC editable normal.
- **Anulaciones frente a layouts nuevos**: mismo nombre → reemplazo en su
  sitio. Nombre nuevo → añadido como layout extra.

## 5. Ids de widget

Los ficheros de layout referencian widgets por ids de cadena simples; no hay
lista blanca en tiempo de compilación, la resolución ocurre en tiempo de render
(`xtop/src/tui/layout/engine.rs`). Lo que referencian los presets hoy:

| Id | Dónde | Notas |
|---|---|---|
| `header`, `cpu`, `memory`, `storage`, `network`, `processes`, `disk_io` | Nombres de widget de layouts del catálogo | Proporcionados por addons de widget runtime o plugins; el kernel no los enlaza |
| `summary`, `sensors` | Nombres de widget de layouts del catálogo (adiciones UX8.4) | Referenciados por los presets de detalle desde UX8.5: `summary` es el panel de carga/uptime/recuento de procesos con sparklines, `sensors` la vista de calor de temperatura por núcleo (fallback honesto de una línea cuando no hay datos de temp). Se resuelven en tiempo de render como cualquier otro nombre — un fichero de layout es válido antes de que un addon proporcione el nombre |
| `battery`, `gpu` | Nombres de widget de layouts del catálogo | Seleccionables en modo de pantalla completa, no usados por ningún default. Sus providers de datos dependen de la plataforma, así que espera valores vacíos donde no exista fuente |
| `base` | Renderer nativo del kernel | El único nombre integrado en el kernel; el layout `Base` embebido lo usa |
| `samurai` (widgets de plugin) | Plugins con la capacidad `RenderWidgets` (kernel `plugins/manager.rs`) | Referenciable cuando un addon de plugin runtime lo registra. Los renderers de plugin tienen precedencia sobre el renderer interno para el mismo nombre |

Orden de referencia en tiempo de render: primero los widgets runtime/plugin,
luego la tabla de packs interna (solo `base`), luego un área vacía para nombres
desconocidos. Un id con errores tipográficos o no disponible **no renderiza
nada** en esa zona (queda en blanco); el kernel imprime una advertencia única
en stderr por nombre desconocido (`xtop: layout '<name>' references unknown
widget '<name>'` — `xtop/src/tui/layout/engine.rs`), y la vista de pantalla
completa muestra `No widget registered for '<name>'` en su lugar. Por eso,
`xtop layout check` es solo validación estructural: no puede saber si un id se
resolverá.

## 6. Modos y umbrales

El módulo interno de modos del kernel calcula cómo degrada el modo solicitado
con el tamaño de terminal (`xtop/src/core/layout/mode.rs`,
`detect_effective_layout`). Umbrales exactos:

| Modo solicitado | Tamaño de terminal | Layout efectivo |
|---|---|---|
| cualquiera | ancho < 60 **o** alto < 14 | `Minimal` (renderer mínimo, sin fichero de layout) |
| `Dashboard` | ancho < 80 | `Vertical` |
| `Dashboard` | 80 ≤ ancho < 100 **o** alto < 28 | `Compact` (visuales de Dashboard, menos padding) |
| `Dashboard` | ancho ≥ 100 y alto ≥ 28 | `Dashboard` |
| `Vertical` / `Horizontal` / modos de enfoque | ≥ 60×14 | el propio modo solicitado |

(Piso de UI del kernel: por debajo de 40×8 la pantalla muestra un aviso de
"Terminal too small" antes de que corra cualquier lógica de layout —
`xtop/src/tui/screen.rs`.)

Resolución de modo y layout:

- El kernel solo embebe el layout nativo `Base`. La fuente histórica del crate
  `xtop-layout` todavía contiene un `Dashboard` embebido en `src/loader.rs`,
  pero el kernel no enlaza ese crate. Los seis layouts de modo son assets del
  catálogo con los nombres `Vertical`, `Horizontal`, `CPU Focus`,
  `Memory Focus`, `Network Focus` y `Process Focus`.
- El kernel resuelve layouts por nombre visible. `mode_from_layout_index` es un
  helper legacy para listas ordenadas por modo; no se usa para inferir el modo
  de layouts descargados. Un layout cuyo nombre coincide con un modo integrado
  selecciona ese modo; cualquier otra cosa conserva el modo anterior.
- El kernel recorre la lista efectiva en orden de fichero y da la vuelta. El
  orden absoluto de los layouts descargados no es un contrato de
  compatibilidad; los usuarios seleccionan por nombre o recorren lo instalado.
- El kernel restaura un layout por `config.layout_name` primero y cae a
  `layout_index_from_mode(config.layout_mode, ...)` cuando el nombre guardado
  desapareció (p. ej. se eliminó un fichero de anulación).

## 7. Compartir un layout (flujo de la comunidad)

El kernel instala los layouts por defecto y de la comunidad **desde el catálogo
oficial**:

```sh
xtop layout download <name>     # or: xtop layout install <name>
xtop layout download --all
```

Qué hace el kernel (`xtop/src/cli/commands/layout.rs`):

1. Obtiene `catalog.json` del repositorio `xtop-cli/themes` (o `XTOP_CATALOG_URL`).
2. Encuentra el layout por id de catálogo o nombre visible (sin distinguir
   mayúsculas).
3. Descarga el fichero JSONC raw, verifica el SHA-256 del catálogo, lo valida
   con el parser interno de layouts del kernel y lo escribe de forma atómica en
   el directorio de layouts del usuario bajo su nombre de fichero de catálogo.
4. Registra versión, autor y licencia en `assets.json`.

Los ficheros existentes se omiten salvo que se use `--force`.

Así que para compartir un layout: pon `my_layout.jsonc` en `layouts/custom/`
de este repositorio (`"name"` único, validado con `xtop layout check`), añádelo
a `catalog.json` en el repositorio `xtop-cli/themes` con su versión, autor,
licencia, URL y SHA-256, y abre los PRs. Después de que aterricen, cualquiera puede
`xtop layout download <name>`.

También puedes saltarte el catálogo: copia el fichero tú mismo al directorio de
layouts del usuario — la aplicación lo carga después de `xtop layout set` o en
el siguiente arranque. Los ficheros de la comunidad de este repositorio *no*
los lee el kernel en runtime; solo se vuelven vivos tras la descarga (o una
copia manual).

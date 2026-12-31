<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Layouts</h1>

Definiciones de **layout** dirigidas por datos para el monitor de sistema TUI
[xtop](https://github.com/xtop-cli/xtop).

Los layouts son ficheros **JSONC** planos: un árbol recursivo de divisiones y
hojas de widget. El modelo de layout, el loader JSONC y los modos viven dentro
del kernel de xtop (`xtop/src/core/layout`). El crate histórico `xtop-layout`
bajo `src/` es el crate de implementación alrededor del cual creció este
repositorio: **no está publicado** y **no es una API pública de Rust**. El
kernel no lo enlaza, y los consumidores nunca añaden una dependencia
`xtop-layout`; los layouts de usuario son ficheros JSONC cargados desde el
directorio de configuración de la plataforma.

El kernel solo embebe el layout nativo `Base` (un único widget `base`
dibujado con datos sinf). Cada layout que distribuye este repositorio es un
asset del catálogo instalado bajo demanda con `xtop layout download <name>`
(alias `xtop layout install <name>`).

## Estructura de layouts

```
xtop-cli/layouts/
  src/                  historical xtop-layout crate source (not published, not an API)
  layouts/
    default/            10 shipped catalog JSONC layouts: Dashboard, six modes,
                        three detail presets (none embedded by the kernel)
    custom/             community layouts (catalog assets, via PR)
```

### Ficheros del catálogo por defecto

| Fichero | `"name"` | Composición a 100x34 (31 filas de cuerpo) | Widgets |
|---|---|---|---|
| `dashboard.jsonc` | `Dashboard` | header → banda de monitor de dos columnas → procesos | header, cpu, memory, storage, network, processes |
| `vertical.jsonc` | `Vertical` | header, cpu, memory, storage, network, processes apilados | header, cpu, memory, storage, network, processes |
| `horizontal.jsonc` | `Horizontal` | header → cpu/memory/storage/network lado a lado | header, cpu, memory, storage, network |
| `cpu_focus.jsonc` | `CPU Focus` | header → cpu alto → procesos | header, cpu, processes |
| `memory_focus.jsonc` | `Memory Focus` | header → memory alto → procesos | header, memory, processes |
| `network_focus.jsonc` | `Network Focus` | header → network + disk_io → procesos | header, network, disk_io, processes |
| `process_focus.jsonc` | `Process Focus` | header → tira de estadísticas → procesos | header, cpu, memory, storage, network, processes |
| `detail_dashboard.jsonc` | `Detail Dashboard` | header → banda de monitor de 18 filas (cpu a la izquierda, columna lateral del 36% de summary/sensors) → procesos de ancho completo de 13 filas | header, cpu, summary, sensors, processes |
| `detail_network.jsonc` | `Detail Network` | header → banda de 22 filas (caja de network por interfaz + columna de summary/disk_io/memory) → procesos de 9 filas | header, network, disk_io, summary, memory, processes |
| `detail_processes.jsonc` | `Detail Processes` | header → tira de estadísticas de 8 filas (summary/cpu/memory/storage/network) → procesos de altura completa de 23 filas | header, summary, cpu, memory, storage, network, processes |

Los tres presets Detail muestran `options` por widget (DR-UX6). `summary`
(panel de carga/uptime/recuento de procesos) y `sensors` (vista de calor de
temperatura por núcleo) son las llegadas de la ola de widgets UX8.4 colocadas
por los presets UX8.5; los nombres se resuelven en tiempo de render como
cualquier otro id de widget, así que un layout puede referenciarlos antes de
que un addon de widget runtime los proporcione. El catálogo registra el id,
nombre visible, categoría, versión, autor, licencia, URL y SHA-256 de cada
fichero.

## Uso

Los layouts son datos, no una dependencia de Rust. Instala uno desde el
catálogo oficial, o copia un fichero JSONC en el directorio de layouts del
usuario:

```sh
xtop layout download "Dashboard"     # or any catalog id/display name
xtop layout set "Dashboard"
xtop layout check my_layout.jsonc
```

```jsonc
{
  "name": "My Layout",
  "root": {
    "direction": "vertical",
    "areas": [
      { "widget": "header", "size": 3 },
      { "widget": "cpu", "size": "45%" },
      { "widget": "processes", "size": "*" }
    ]
  }
}
```

`size` acepta un número fijo de filas/columnas, un porcentaje (`"45%"`) o
`"*"`/omisión para el espacio restante. Los widgets se referencian por
nombre; el kernel decide a qué renderer se mapea cada nombre en tiempo de
render.

## Documentación

- `docs/layout-schema.md` — esquema formal de layout JSONC (estructura del
  documento, gramática de áreas, sintaxis de restricciones, dialecto de
  comentarios, assets base y del catálogo).
- `docs/authoring.md` — guía paso a paso: escribir, validar e instalar
  layouts, ids de widget, modos y umbrales de tamaño de terminal.
- `docs/decisions.md` — registro histórico de decisiones de diseño (DR-3, ids
  de widget no validados, fusión por nombre).

## Modelo de personalización

1. **Base**: solo el layout nativo `Base` está embebido en el kernel. Se
   siembra como `layouts/base.jsonc` en el primer arranque (o con
   `xtop --gen-config`) y puede anularse con un fichero que use el mismo
   `"name"`.
2. **Assets del catálogo**: cada layout de este repositorio — Dashboard, los
   seis layouts de modo y los tres presets Detail — es externo. Instala uno
   con `xtop layout download <name>` (o `xtop config download --all`); el
   fichero aterriza en el directorio de layouts del usuario con metadatos de
   versión, autor y licencia registrados en `assets.json`.
3. **Anulaciones**: edita un fichero cuyo `"name"` coincida con un layout
   instalado y lo reemplaza en su sitio; `--force` es necesario para
   reemplazar un fichero descargado mediante la CLI.
4. **Layouts nuevos**: cualquier fichero JSONC extra en el directorio aparece
   como layout adicional.
5. **Comunidad**: comparte layouts vía PR a `layouts/custom/`; los usuarios
   los instalan por nombre de catálogo.

## Licencia

GPL-3.0-or-later. Consulta [LICENSE](LICENSE). El material creado por
Xscriptor es GPL; las contribuciones a este repositorio permanecen bajo la
licencia elegida por sus autores; consulta la nota de licencia. Los layouts y
addons de terceros creados fuera de este repositorio son obras independientes
instaladas como ficheros de datos y pueden usar la licencia que sus autores
elijan; no están ligados a la licencia de xtop ni de este repositorio.

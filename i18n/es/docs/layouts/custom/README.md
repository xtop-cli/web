# Layouts de la comunidad (instalables)

Los layouts de esta carpeta **no se compilan en el binario**: son layouts extra
que cualquiera puede instalar o compartir. Cada fichero aquí tiene una entrada
correspondiente en el `catalog.json` oficial del repositorio
`xtop-cli/themes`, así que se puede instalar por nombre.

- Suelta un fichero de layout aquí, añade su entrada de catálogo en el
  repositorio `xtop-cli/themes` (versión, autor, licencia, URL y SHA-256) y
  abre ambos PRs.
- Cada fichero debe seguir el formato de layout (ver el `README.md` raíz y el
  esquema formal en `docs/layout-schema.md`) y usar un `"name"` único (no
  colisiones con los nombres de `default/` ni con otros ficheros de aquí).
- Convención de nombres de archivo: `my_layout.jsonc` (el nombre dentro del
  fichero es lo que muestra la TUI; el id/stem de catálogo y el nombre visible
  se aceptan como claves de búsqueda).
- Valida antes de compartir: `xtop layout check <file>`.

## Usar un layout de la comunidad

El kernel instala los layouts de la comunidad en el directorio de configuración
del usuario. De cualquier manera el fichero aterriza en la carpeta de layouts
del usuario y se carga en el siguiente arranque de la TUI (y pasa a formar
parte de la paleta de layouts `l`):

```sh
# 1. Fetch and install from the official catalog:
xtop layout download <name>       # or the older alias: xtop layout install <name>

# 2. ...or copy the file yourself:
mkdir -p ~/.config/xtop/layouts          # Linux; see docs/authoring.md for macOS/Windows
cp my_layout.jsonc ~/.config/xtop/layouts/
```

`xtop layout download` coincide con un id de catálogo o nombre visible (sin
distinguir mayúsculas), verifica el SHA-256 y el parser de layouts, y escribe
el fichero en el directorio de layouts del usuario. Omite un fichero existente
salvo que se pase `--force`. Los ficheros personalizados anulan un layout
instalado reutilizando su `"name"` o aparecen como layouts extra con un
`"name"` nuevo; ver `docs/authoring.md` para el flujo completo.

## Layouts de widgets runtime

Algunos layouts de esta carpeta apuntan a **widgets runtime** en lugar de a un
pack en tiempo de compilación:

| Archivo | Nombre del layout | Widgets necesarios |
|---|---|---|
| `wasm_demo.jsonc` | WASM Demo | `wasm-clock`, `wasm-cpu`, `wasm-procs`, `lua-clock`, `py-cpu` |
| `polyglot_dashboard.jsonc` | Polyglot Dashboard | los anteriores más `c-ticker`, más addons de widget runtime que proporcionen `header`/`network`/`storage` |
| `wasm_procs_focus.jsonc` | WASM Procs Focus | `wasm-cpu`, `py-cpu`, `wasm-procs` |
| `cpu_stats.jsonc` | CPU Stats | `py-cpu-chart`, `py-cpu`, `wasm-cpu`, `wasm-procs` |
| `math_lab.jsonc` | Math Lab | `py-mem-regression`, `lua-histogram`, `wasm-load-stats`, `c-cpu-avg` |

Los invitados `wasm-*` son la ruta runtime estándar: constrúyelos con
`xtop-wasm-guest`, empaqueta un addon `kind = widget` / `protocol = wasm_v1` e
instálalo con `xtop widget install`, con la capa proveedora opcional `wasm`
instalada mediante `xtop layer install wasm` (fuente en `xtop-layers/wasm`).
Los helpers `lua-*`, `py-*` y node apuntan al host **legacy**
`xtop-plugin-external`, que el kernel estándar no enlaza; esos nombres solo
resuelven con un host que lo embeba. Sin los widgets, los nombres referenciados
dejan áreas vacías y el kernel avisa una vez por nombre desconocido; consulta
la documentación del repo de plugins (`docs/wasm-widgets.md`,
`docs/external-widgets.md`).

# xtop-layers catalog

Catálogo central de descubrimiento y enrutado de layers de xtop
(`https://github.com/xtop-layers`, propietario Xscriptor <x@xscriptor.com>).

Este repositorio no contiene implementaciones de layers. Asigna entradas de
enrutado ordenadas a los repositorios de layers (`dev`, `net`, `wasm`, ...).
Cada repositorio de layer es dueño de un bundle instalable con
`xtop-layer.json` y un `index.json`.

## Enrutado

Las rutas se buscan por `priority` ascendente:

| Categoría | Prioridad | Repositorio |
|---|---|---|
| `dev` | 0 | `https://github.com/xtop-layers/dev.git` |
| `net` | 10 | `https://github.com/xtop-layers/net.git` |
| `wasm` | 20 | `https://github.com/xtop-layers/wasm.git` |

`xtop layer install <name>` obtiene este catálogo y los índices de los
repositorios enrutados, y luego instala la entrada correspondiente desde su
repositorio de origen. Usa `--repo <path|url>` para saltar el enrutado en una
instalación concreta. El kernel lee la URL del catálogo de
`XTOP_LAYERS_CATALOG_URL` o de la URL raw anterior por defecto.

## Validación

Ejecuta `python3 scripts/validate.py` para comprobar `schema_version == 1`,
categorías únicas, URLs `repo`/`index` no vacías y prioridad de rutas
ascendente.

## Licencia

GPL-3.0-or-later. Ver [LICENSE](LICENSE). El material creado por Xscriptor es
GPL; las contribuciones de usuarios permanecen bajo la licencia elegida por
sus autores. Los layers, runtime providers y addons de terceros son obras
independientes que hablan los protocolos documentados y pueden usar la
licencia que elijan sus autores.

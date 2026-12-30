# xtop-layers catalog

Catálogo central de descubrimiento y enrutado de layers para xtop
(`https://github.com/xtop-layers`, owner Xscriptor <x@xscriptor.com>).

Este repositorio no contiene implementaciones. Contiene la tabla ordenada de
rutas (`index.json`) hacia los repositorios `dev`, `net` y `wasm`. Cada repo
de layer es dueño de su bundle instalable con `xtop-layer.json` e `index.json`.

`xtop layer install <nombre>` lee este catálogo y los índices enrutados; usa
`--repo <ruta|url>` para saltar el enrutado en una instalación. La URL se
puede sobrescribir con `XTOP_LAYERS_CATALOG_URL`.

Valida con `python3 scripts/validate.py`.

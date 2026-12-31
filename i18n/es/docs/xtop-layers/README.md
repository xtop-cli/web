# xtop-layers

Organización dedicada a extender [xtop](https://github.com/xtop-cli/xtop):
layers instalables que añaden comandos de nivel superior, escenas TUI
continuas, acciones, esquemas de configuración y proveedores de runtime
opcionales.

La fuente de verdad es [github.com/xtop-layers](https://github.com/xtop-layers/).
Cada layer vive en su propio repositorio; `catalog` enruta las instalaciones y
el manifiesto (`xtop-layer.json`) e índice de cada layer alimentan
`xtop layer install`, `xtop layer info` y `xtop <layer> ...`.

| Repositorio | Rol | Docs |
|---|---|---|
| `catalog` | enrutado ordenado a los repositorios de layers | [catalog/README.md](catalog/README.md) |
| `net` | layer de monitor de red continuo | [net/README.md](net/README.md) · [net/docs/NET.md](net/docs/NET.md) |
| `dev` | layer de monitor de herramientas de desarrollo | [dev/README.md](dev/README.md) · [dev/docs/DEV.md](dev/docs/DEV.md) |
| `wasm` | layer proveedora de runtime nativo (`provides: ["wasm"]`) | [wasm/README.md](wasm/README.md) · [wasm/docs/WASM.md](wasm/docs/WASM.md) |

## Contribuir

El ecosistema de layers está abierto a nuevas ideas: autores de addons y
layers son bienvenidos a contribuir con layers que cubran cualquier necesidad
de monitoreo, desde nuevos dominios hasta proveedores de runtime. Consulta el
protocolo de layers en el
[contrato de layers](/docs/api/docs/layer-contract/) (espejado desde
`xtop-cli/api`).

# api — arquitectura

El repositorio `api` aloja los contratos del ecosistema xtop. Hoy tiene dos
crates solo de protocolo enlazados por el kernel y cuatro SDK de autor
anteriores mantenidos como legacy:

| Crate | Paquete | Versión | Rol |
|---|---|---|---|
| `addon-api` | `xtop-addon-api` | `0.0.1` | modelo serde compartido, manifest/kinds/protocolos de addon, peticiones `process_json_v1`, frames de efecto, wire de widgets (`widget::*`); enlazado por el kernel |
| `layer-api` | `xtop-layer-api` | `0.0.1` | manifest de capa, escena + `Draw`, esquemas de acciones/config/estado, peticiones/respuestas de capa, puente de provider runtime; depende de `xtop-addon-api`; enlazado por el kernel |
| `plugin-api` | `xtop-plugin-api` | `0.1.1` | contrato de autor nativo legacy (traits/modelo) |
| `widget-api` | `xtop-widget-api` | `0.1.1` | contrato legacy de renderizador de widgets |
| `effect-api` | `xtop-effect-api` | `0.1.1` | contrato legacy de trait de efectos |
| `extension-api` | `xtop-extension-api` | `0.1.1` | contrato legacy de extensión estilo servidor |

Los cuatro crates legacy están congelados en `0.1.1`: no son dependencias del
kernel, no reciben versiones nuevas y siguen disponibles para autores externos.
El kernel enlaza siempre las dos APIs nuevas; los puntos de extensión (capas,
addons, providers) se instalan en runtime con comandos CLI.

## Estructura del workspace

```
api/
  Cargo.toml              workspace root
  crates/
    addon-api/            xtop-addon-api  0.0.1 (protocol only)
    layer-api/            xtop-layer-api  0.0.1 (protocol only; depends on addon-api)
    plugin-api/           xtop-plugin-api 0.1.1 (legacy)
    widget-api/           xtop-widget-api 0.1.1 (legacy)
    effect-api/           xtop-effect-api 0.1.1 (legacy)
    extension-api/        xtop-extension-api 0.1.1 (legacy)
  scripts/ci.sh           fmt | clippy | check | test
```

## Grafo de dependencias

```
xtop-addon-api -> serde, serde_json
xtop-layer-api -> serde, serde_json, xtop-addon-api (path in workspace)

legacy (unchanged):
xtop-plugin-api -> ratatui, serde
xtop-widget-api -> ratatui, serde, xtop-plugin-api
xtop-effect-api -> ratatui
xtop-extension-api -> nothing
```

`xtop-addon-api` posee el modelo de datos compartido con derives serde/default y
los formatos wire de addon/efecto/widget. `xtop-layer-api` lo extiende con el
protocolo de capas y el puente genérico de provider runtime; también reutiliza
las ops de dibujo de widgets para los nodos `Draw`. Ningún crate depende del
kernel.

## Consumo del kernel

| Consumidor | Aristas de contrato |
|---|---|
| `xtop` (kernel, local `0.1.3`, el publicado `0.1.2` es anterior) | enlaza `xtop-addon-api` y `xtop-layer-api` (`0.0.1`, path+versión durante el desarrollo local); no enlaza `wasmi` ni ningún crate legacy |
| `xtop-layers/{net,dev,wasm}` | las capas locales dependen de `xtop-addon-api`/`xtop-layer-api` (path en el workspace local) |
| `xtop-cli/plugins` | los crates legacy usan `xtop-plugin-api`/`xtop-widget-api` `0.1.1`; el SDK de invitado wasm usa `xtop-wasm-contract` |
| `widgets`, `extensions`, `effects` | consumidores legacy sin cambios de los contratos `0.1.1` |

Las dependencias de path temporales o las secciones `[patch]` son solo de
desarrollo y deben restaurarse antes de hacer commit/push. Los crates de la API
nueva ya están publicados en `0.0.1` en crates.io, así que los consumidores
pueden cambiar de deps de path locales a los crates versionados en `api`.

## Estado de publicación

- Legacy: los cuatro crates de autor `0.1.1` se publicaron con anterioridad.
- Nuevo: `xtop-addon-api 0.0.1` y `xtop-layer-api 0.0.1` se publicaron en
  crates.io el 2026-12-30, en ese orden de dependencia. El siguiente en el
  orden planificado cuando se solicite es `xtop-cli 0.1.3`.
- Kernel: `xtop-cli 0.1.2` está publicado; la release local `0.1.3` no está
  publicada.

## CI local

```
./scripts/ci.sh          # fmt, clippy -D warnings, check, test
```

Documentación: [addon-contract.md](addon-contract.md),
[layer-contract.md](layer-contract.md), guías legacy
[data-model.md](data-model.md), [plugin-contract.md](plugin-contract.md),
[widget-contract.md](widget-contract.md),
[extension-contract.md](extension-contract.md),
[effect-contract.md](effect-contract.md), [changes.md](changes.md).

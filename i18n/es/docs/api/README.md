# xtop api

Crates de API compartidos para el ecosistema xtop. Son los contratos
orientados a autores para plugins, widgets, efectos y extensiones; el kernel
`xtop` es autocontenido y ya no los consume, mantiene copias internas del
mismo modelo, contrato de render y protocolo de addons.

## Workspace

```
crates/
  plugin-api      -> xtop-plugin-api
  widget-api      -> xtop-widget-api
  effect-api      -> xtop-effect-api
  extension-api   -> xtop-extension-api
```

## Crates

| Crate | Package | Propósito |
|---|---|---|
| `plugin-api` | `xtop-plugin-api` | Protocolo de plugins: manifest, capacidades, errores, eventos del ciclo de vida; el modelo de datos compartido (instantáneas del sistema, `AlertThresholds`, ...) |
| `widget-api` | `xtop-widget-api` | Contrato del renderizador de widgets: `WidgetState` de solo lectura, registro de renderizadores y los mapeos canónicos de glifos/estilos (`to_color`, `border_for`, `marker_for`) |
| `effect-api` | `xtop-effect-api` | Contrato de efectos: efectos de frame con estado sobre el buffer de ratatui ya renderizado (`Effect`, `EffectManifest`) |
| `extension-api` | `xtop-extension-api` | Protocolo de extensiones: hooks alrededor de la configuración, el layout, el tema y el pipeline de renderizado |

## Documentación

Guías detalladas y ancladas al código en [`docs/`](docs/):

- [`docs/architecture.md`](docs/architecture.md) — estructura del workspace, grafo de dependencias entre crates, propiedad de DR-1..DR-5, consumo del ecosistema y patrón temporal de path-dep
- [`docs/data-model.md`](docs/data-model.md) — cada struct de `model::*`, qué rellena el provider del kernel, ciclo de vida de la instantánea, la eliminación de Docker, el contrato serde de `AlertThresholds`
- [`docs/plugin-contract.md`](docs/plugin-contract.md) — `Plugin`, `PluginManifest`, aplicación de capacidades de `PluginContext`, `HostState`, `PluginError`, `SystemDataProvider`, autoría de plugins paso a paso
- [`docs/widget-contract.md`](docs/widget-contract.md) — `WidgetState`, `WidgetRenderer`/`WidgetRegistration`, enums de glifos + helpers canónicos, reglas de los packs
- [`docs/extension-contract.md`](docs/extension-contract.md) — `Extension`, `ExtensionHost`, `ExtensionContext`, modelo tipo servidor
- [`docs/effect-contract.md`](docs/effect-contract.md) — `Effect`/`EffectManifest` y el contrato del host
- [`docs/changes.md`](docs/changes.md) — registro de decisiones (DR-1..DR-7, D1..D8) y cambios incompatibles para consumidores

## Publicación y consumo

Los cuatro contratos orientados a autores `0.1.1` están publicados en
crates.io: `xtop-plugin-api`, `xtop-widget-api`, `xtop-effect-api` y
`xtop-extension-api`. El kernel `xtop` no enlaza ninguno; mantiene copias
internas bajo `xtop/src/core/{plugin_contract,render,addons/contract}`. No hay
crate `xtop-addon-api` que publicar, y el protocolo runtime de addons no forma
parte de este workspace. El paquete del kernel `xtop-cli 0.1.2` (rama
`release/v0.1.2`) está publicado en crates.io (2026-12-11);
`release/v0.1.1` es su base histórica. El kernel sigue siendo autocontenido:
no enlaza ninguno de estos cuatro crates.

Consumidores:

- `widgets` y `plugins`: usan `xtop-plugin-api`/`xtop-widget-api` `0.1.1`
  desde crates.io;
- `extensions`: usa `xtop-extension-api` `0.1.1` desde crates.io;
- `effects`: hoy consume `xtop-effect-api` mediante una git dependency
  flotante; el crate publicado `0.1.1` está disponible para fijarlo;
- `layouts`: sin dependencia de api; el kernel posee el modelo y el loader de
  layouts.

```toml
xtop-plugin-api = "0.1.1"
```

## CI local

Ejecutar desde la raíz del repo:

```
./scripts/ci.sh            # run every stage
./scripts/ci.sh fmt        # run one stage: fmt | clippy | check | test
```

Solo local: este repo no conserva flujos de trabajo de GitHub.

## Licencia

GPL-3.0-or-later

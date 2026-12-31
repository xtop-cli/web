<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Api</h1>

Contratos para el ecosistema xtop. Dos crates solo de protocolo (`xtop-addon-api`
y `xtop-layer-api`, `0.0.1`) están enlazados por el kernel de xtop; los cuatro
SDK de autor anteriores permanecen en `0.1.1` como legacy.

## Workspace

```
crates/
  addon-api       -> xtop-addon-api  0.0.1  (protocol: model, addons, widget wire, effects)
  layer-api       -> xtop-layer-api  0.0.1  (protocol: layers, scenes, provider bridge)
  plugin-api      -> xtop-plugin-api 0.1.1  (legacy author SDK)
  widget-api      -> xtop-widget-api 0.1.1  (legacy author SDK)
  effect-api      -> xtop-effect-api 0.1.1  (legacy author SDK)
  extension-api   -> xtop-extension-api 0.1.1 (legacy author SDK)
```

## Crates de protocolo nuevos

| Crate | Propósito |
|---|---|
| `addon-api` | Modelo de datos serde compartido (`SystemSnapshot`, procesos, detalles, contadores de paquetes/enlaces de red), `AddonManifest`/`AddonKind`/`AddonProtocol`, `ProcessRequest`/`ProcessResponse`, `EffectFrame`/`EffectPatch`, wire de widgets (`State`, `DrawList`, `Op`, `Request`, `Response`, ...). Sin traits de host ni interfaces de renderizador. |
| `layer-api` | `LayerManifest` (`xtop-layer.json`), `LayerRequest`/`LayerResponse`, `LayerDescription`, árbol de escena (`Split`, `Panel`, `Text`, `Gauge`, `Bar`, `Sparkline`, `Chart`, `Table`, `ProcessTable`, `Widget`, `Draw`), acciones/config/estado/tema, puente genérico de provider runtime (`ProviderRequest`/`ProviderResponse`, `GuestRuntime`, `GuestDescriptor`). Depende de `addon-api` para el modelo. |

Ambos crates de protocolo están publicados en crates.io en `0.0.1` (2026-12-30),
en orden de dependencia: `xtop-addon-api` y después `xtop-layer-api`.

## Crates legacy

`xtop-plugin-api`, `xtop-widget-api`, `xtop-effect-api` y
`xtop-extension-api` permanecen en `0.1.1` y no son dependencias del kernel. El
kernel de xtop conserva solo sus interfaces internas de host/render
(`core/plugins/runtime`, `core/pack`) y ninguna copia de los protocolos públicos.

## Documentación

- [docs/architecture.md](docs/architecture.md) — workspace, grafo de dependencias, consumo y estado de publicación
- [docs/addon-contract.md](docs/addon-contract.md) — superficie del protocolo `xtop-addon-api`
- [docs/layer-contract.md](docs/layer-contract.md) — manifest, escena/Draw y puente de provider de `xtop-layer-api`
- [docs/data-model.md](docs/data-model.md), [docs/plugin-contract.md](docs/plugin-contract.md), [docs/widget-contract.md](docs/widget-contract.md), [docs/extension-contract.md](docs/extension-contract.md), [docs/effect-contract.md](docs/effect-contract.md) — guías legacy `0.1.1`
- [docs/changes.md](docs/changes.md) — registro de decisiones y cambios incompatibles

## CI local

```
./scripts/ci.sh            # run every stage
./scripts/ci.sh fmt        # run one stage: fmt | clippy | check | test
```

## Licencia

GPL-3.0-or-later. Ver [LICENSE](LICENSE). Los addons y layers de terceros
creados fuera de los repositorios oficiales son obras independientes que hablan
los protocolos JSON documentados o dependen de estos crates y pueden elegir su
propia licencia; no están obligados por GPL-3.0-or-later.

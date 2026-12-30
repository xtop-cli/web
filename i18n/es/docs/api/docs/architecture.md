# api — arquitectura

El repo `api` aloja los crates de contrato orientados a autores del
ecosistema xtop. Los repos hermanos (`widgets`, `plugins`, `extensions`,
`effects`) compilan contra ellos; el kernel `xtop` es autocontenido y
mantiene copias internas en lugar de enlazarlos. Nada redefine los tipos
orientados a autores que poseen (ROADMAP del workspace, DR-1..DR-5), y el
repo nunca depende del kernel.

Este documento cubre la estructura del workspace, el grafo de dependencias
entre los cuatro crates, qué posee cada crate y cómo consumen hoy los crates
los repos hermanos. Las guías de contrato viven en los documentos hermanos
de esta carpeta:

| Documento | Alcance |
|---|---|
| [data-model.md](data-model.md) | structs de `xtop_plugin_api::model`, providers, ciclo de vida de la instantánea, `AlertThresholds` |
| [plugin-contract.md](plugin-contract.md) | `Plugin`, `PluginManifest`, `PluginContext`, `HostState`, capacidades, `SystemDataProvider` |
| [widget-contract.md](widget-contract.md) | `WidgetState`, registro de renderizadores, helpers de glifos (módulo `glyph`) |
| [extension-contract.md](extension-contract.md) | `Extension`, `ExtensionHost`, modelo tipo servidor |
| [effect-contract.md](effect-contract.md) | `Effect`, `EffectManifest`, contrato del host |
| [changes.md](changes.md) | Registro de decisiones (DR-1..DR-7, decisiones M1 D1..D8) y cambios incompatibles |

## Estructura del workspace

```
api/
  Cargo.toml              workspace root (shared deps, rust-version)
  crates/
    plugin-api/           -> xtop-plugin-api   (data model + plugin protocol)
    widget-api/           -> xtop-widget-api   (widget render contract + glyphs)
    effect-api/           -> xtop-effect-api   (frame-effect contract)
    extension-api/        -> xtop-extension-api (extension protocol)
  scripts/ci.sh           local CI: fmt | clippy | check | test
```

Hechos del workspace (`Cargo.toml`):

- `resolver = "2"`; los miembros son los cuatro crates anteriores.
- `[workspace.package]`: `version = "0.1.1"`, `edition = "2021"`,
  `license = "GPL-3.0-or-later"`, `rust-version = "1.87"`. La edition se mantiene en 2021
  a propósito (la migración a 2024 está diferida, ROADMAP §7).
- `[workspace.dependencies]` (DR-7): `ratatui = "0.30.2"`,
  `serde = { version = "1", features = ["derive"] }`, `serde_json = "1"`.
  Sin tokio/clap/chrono en ningún lugar del repo.
- Cada miembro declara `rust-version.workspace = true` (y hereda
  version/edition/license), de modo que el MSRV 1.87 se aplica de verdad por
  paquete (decisión D6).

Dependencias por crate (manifests de los miembros):

| Crate | Dependencias | Dev-dependencies | Notas |
|---|---|---|---|
| `xtop-plugin-api` | ratatui (workspace), serde (workspace) | serde_json | model + plugin protocol |
| `xtop-widget-api` | ratatui, serde, `xtop-plugin-api = { path = "../plugin-api" }` | serde_json | la path dep es la forma dentro del workspace |
| `xtop-effect-api` | ratatui | — | la única dependencia es ratatui |
| `xtop-extension-api` | — | — | cero dependencias hoy |

Los cuatro paquetes declaran `repository = "https://github.com/xtop-cli/api"`.

## Grafo de dependencias entre crates

```
xtop-plugin-api  ──► (ratatui, serde)                    # data model, plugin protocol
      ▲
      │ path = "../plugin-api"
      │
xtop-widget-api  ──► (ratatui, serde, xtop-plugin-api)   # render contract, glyphs

xtop-effect-api  ──► (ratatui)                            # standalone
xtop-extension-api ─► (nothing)                           # standalone
```

Solo existe una arista entre los cuatro crates: `widget-api` depende de
`plugin-api`, porque `WidgetState` nombra los tipos del modelo de datos
compartido (`xtop_plugin_api::model::{SystemSnapshot, SystemInfo, ProcessInfo}`
y `AlertThresholds`) en las firmas de sus métodos. El modelo de datos vive
deliberadamente en `plugin-api`, y no en un crate neutro aparte; los
consumidores de `widget-api`, `effect-api` o `extension-api` obtienen el
modelo a través de `plugin-api` (o no lo obtienen en absoluto, cuando su
contrato no lo necesita).

`effect-api` y `extension-api` son independientes: solo necesitan los tipos
`Buffer`/`Frame` de ratatui (effect-api) o nada (extension-api). Ninguno de
los cuatro crates depende del kernel ni de ningún repo hermano.

## Qué posee cada crate (DR-1..DR-5)

| Decisión | Superficie propiedad | Dónde vive |
|---|---|---|
| DR-1 — modelo de datos + contrato de plugins | `SystemSnapshot` y cada struct de `model::*`, `Plugin`, `HostState`, `PluginContext`, `PluginCapability`, `PluginError`, `PluginManifest`, `SystemDataProvider`, `AlertThresholds` (serde), `hex_to_rgb`, `RuntimeConfig`, `PluginWidget` | `crates/plugin-api/src/` (ver el [plugin contract](plugin-contract.md)) |
| DR-2 — contrato de render de widgets | `WidgetState`, `WidgetRenderer`, `WidgetRegistration`, `ChartCharset`, `WidgetBorders`, helpers canónicos de glifos (`to_color`, `marker_for`, `border_for`, `ASCII_BORDER` en `glyph`) | `crates/widget-api/src/` (ver el [widget contract](widget-contract.md)) |
| DR-4 — host de extensiones | `Extension`, `ExtensionHost`, `ExtensionContext`, `ExtensionManifest`, `ExtensionError` | `crates/extension-api/src/` (ver el [extension contract](extension-contract.md)) |
| DR-5 — efectos | `Effect` (sobre el `Buffer` de ratatui ya renderizado + tiempo transcurrido), `EffectManifest` | `crates/effect-api/src/` (ver el [effect contract](effect-contract.md)) |

El protocolo runtime de addons no es una superficie de `api`. El kernel lo
posee internamente en `xtop/src/core/addons/contract`; el contrato de
invitado para widgets es `xtop-wasm-contract`, en el repo `plugins`.

DR-2 también establece la regla de nombres: los widgets del lado del plugin
(renderizados sobre `&dyn HostState`) son el tipo distinto `PluginWidget`
exportado por `xtop-plugin-api`, mientras que `xtop-widget-api` posee el tipo
de registro de packs de widgets dibujado sobre `WidgetState`. Un gate de
grep del workspace (ROADMAP M7.4) comprueba que no exista ningún símbolo
`WidgetRegistration` fuera de `widget-api`.

Dos DR abarcan todo el ecosistema y no crean superficie de api: DR-3 mantiene
los nombres de widgets de layout como cadenas simples (el kernel posee el
modelo y loader en `core/layout`, y el repo `layouts` publica assets JSONC), y
DR-6 sitúa las constantes del ecosistema en el productor (cada addon exporta
su propio id y nombres de acción en su manifiesto), en lugar de en api.

## Cómo consume los crates el ecosistema

Los cuatro crates están publicados en `0.1.1` en crates.io. El kernel no los
consume: mantiene copias internas bajo
`xtop/src/core/{plugin_contract,render,addons/contract}` y no enlaza ninguna
crate `xtop-*`. Los demás repositorios consumen los contratos publicados:

| Repo | Aristas de contrato (desde su Cargo.toml) |
|---|---|
| `xtop` (kernel) | ninguna; copias internas del modelo, contrato de render y protocolo de addons |
| `widgets` | `xtop-widget-api`, `xtop-plugin-api` `0.1.1` |
| `plugins` (samurai legacy + helper WASM) | `xtop-plugin-api`, `xtop-widget-api` `0.1.1`; los crates wasm usan path deps dentro del repo |
| `extensions` (MCP legacy) | `xtop-extension-api` `0.1.1` |
| `effects` | `xtop-effect-api` mediante una git dependency flotante hoy; el `0.1.1` publicado está disponible para fijarlo |
| `layouts` | ninguna — los layouts referencian widgets por nombres de cadena simples (DR-3); no se necesitan tipos de contrato |

El protocolo runtime de addons no se consume desde este repo. El kernel lo
posee internamente, y los invitados de widgets usan `xtop-wasm-contract` del
repo `plugins`.

### Patrón temporal de path-dependency (desarrollo multi-repo local)

Los repos hermanos pueden validar contra el árbol de trabajo *local* de api
mediante path dependencies temporales (ROADMAP §5, M8.1/M8.2; AGENTS.md del
workspace):

```toml
# widgets/Cargo.toml — temporary (validate against the local api tree)
[patch."https://github.com/xtop-cli/api"]
xtop-widget-api  = { path = "../api/crates/widget-api" }
xtop-plugin-api  = { path = "../api/crates/plugin-api" }
```

Una path dep directa funciona igual cuando el consumidor no tiene una
declaración git que parchear:

```toml
xtop-plugin-api = { path = "../api/crates/plugin-api" }   # temporary
```

Las URLs absolutas `file://` a `api/crates/<crate>` son equivalentes. Los
repos están lado a lado en el workspace, así que las rutas relativas
`../api/...` son la norma. Un workspace de verificación combinada puede unir
todos los repos con path deps y ejecutar tests/clippy del ecosistema.

Las path dependencies y secciones `[patch]` son solo para desarrollo y deben
restaurarse antes de que el propietario haga push. Una sección `[patch]` es
la forma menos invasiva porque restaurar consiste en borrar la sección.

## Higiene del repo y CI local

- El CI es solo local: `./scripts/ci.sh [fmt|clippy|check|test]` desde la
  raíz del repo (check de fmt, clippy `-D warnings`, check/test del
  workspace). No existen ni se añaden flujos de trabajo de GitHub (regla del
  workspace).
- Los tests del workspace cubren el gating de capacidades, el orden de
  `top_processes`, el contrato serde de `AlertThresholds`, la disponibilidad
  de `Default` en el modelo, las tablas de mapeo de glifos y un test de
  efecto con frame falso.
  `cargo doc --workspace --no-deps` compila sin warnings.
- Gates de grep que deben permanecer verdes (ROADMAP M7.4): ningún
  `WidgetRegistration` fuera de `widget-api`, ninguna definición de
  `AlertThresholds` fuera de `plugin-api`, ningún `PluginWidgetFn`, ningún
  `plugins_dir_tmp`. No existe ningún símbolo "docker" en este repo (M1.4).

## Estado de publicación

Los cuatro contratos orientados a autores están publicados en `0.1.1` en
crates.io. El paquete del kernel `xtop-cli 0.1.2` (rama `release/v0.1.2`) está
publicado en crates.io (2026-12-11); `release/v0.1.1` es la base histórica. El
kernel no enlaza estos crates. No hay crate de contrato de addons en este
workspace.

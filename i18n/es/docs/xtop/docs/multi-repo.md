# Arquitectura multi-repo (organización xtop-cli)

> Estado: **vigente** (actualizado 2026-12-30). RFC de arquitectura, división de
> repositorios, dirección de dependencias y modos de integración. La
> documentación por área vive en la carpeta `docs/` de cada repositorio.

## Organizaciones y repositorios

| Org / repo | Rol | Contenido |
|---|---|---|
| `xtop-cli/xtop` | **Kernel** | una librería + un binario: `core` (providers, estado, tema, layout, interfaz de render de packs, runtime de plugins, addons, layers, config, assets), `cli` (dispatch y comandos), `tui` (packs, renderer de escena de layers, entrada, overlays, backends de terminal). Enlaza `xtop-addon-api` y `xtop-layer-api`; sin `wasmi`. |
| `xtop-cli/api` | **APIs de protocolo** | nuevos crates solo de protocolo `xtop-addon-api` (modelo serde compartido, manifiestos/kinds/protocolos de addon, peticiones de proceso, frames de efecto, wire de widgets) y `xtop-layer-api` (manifiesto/escena/Draw de layer, acciones/config/estado, petición/respuesta, puente de providers) en `0.0.1`; SDKs legacy de autor `xtop-plugin-api`, `xtop-widget-api`, `xtop-effect-api`, `xtop-extension-api` congelados en `0.1.1` |
| `xtop-cli/xtop-layers` | **Ecosistema de layers** | `catalog` central + un repo por layer: `dev`, `net`, provider `wasm`, y layers futuros. Workspace local en `../xtop-layers/<name>/`; cada subcarpeta se sube como su propio repo, no como monorepo. |
| `xtop-cli/web` | **Sitio/docs** | Sitio Next.js y espejo de documentación |
| `xtop-cli/widgets` | Renderers | packs de referencia legacy en tiempo de compilación contra `xtop-widget-api` (no enlazados por el kernel) |
| `xtop-cli/layouts` | Layouts | assets de layout JSONC; el kernel posee el modelo/loader de layouts y embebe `Base` |
| `xtop-cli/themes` | Temas + catálogo de assets | 12 temas JSONC y `catalog.json` (URL de descarga para temas/layouts descargables); los temas de Xscriptor son GPL-3.0-or-later, otros autores conservan sus licencias |
| `xtop-cli/plugins` | Fuentes de autores | samurai/ hosts externos legacy, SDK de invitados wasm (`xtop-wasm-guest`), `xtop-wasm-contract`; la fuente de `xtop-wasm-host` queda absorbida por la capa provider `wasm` |
| `xtop-cli/extensions` | Hooks del kernel | servidor MCP legacy contra `xtop-extension-api` legacy; los addons de extensión runtime usan el protocolo de addons |
| `xtop-cli/effects` | Animación | referencia legacy de fade; los addons de efecto runtime usan el protocolo de addons |

Disposición local:

```
xtop-cli/
  api/  xtop/  xtop-layers/{catalog,dev,net,wasm}/  web/  context/
  widgets/  layouts/  themes/  plugins/  extensions/  effects/
```

## Dirección de dependencias

```
xtop-addon-api <-------- xtop-layer-api
      ^                        ^
      |                        |
      +---------- xtop --------+
             (links both always)

xtop-layers/{net,dev,wasm} -> xtop-addon-api, xtop-layer-api (layer protocol)
```

- El kernel enlaza las dos APIs solo de protocolo (`0.0.1`) como única fuente
  del modelo de datos compartido y de los formatos wire. Las interfaces internas
  del kernel son `core/plugins/runtime` (traits del host de plugins) y
  `core/pack` (interfaz de render del pack nativo); no hay copias internas de
  los protocolos públicos.
- `xtop-layer-api` depende de `xtop-addon-api` para el modelo. La API de
  layers posee manifiestos/escenas/config/estado/acciones/peticiones/respuestas
  y el puente genérico de providers en runtime (`provides`, `guest_runtime`,
  operaciones de provider).
- Los cuatro crates de autor antiguos permanecen en `0.1.1` como SDKs legacy,
  no enlazados por el kernel y sin ampliarse con versiones nuevas.
- `xtop` nunca enlaza `wasmi`/`wasmtime`. La capa provider `wasm` es una capa
  nativa (`provides: ["wasm"]`) que posee el motor y sirve módulos invitados
  para widgets, layers, plugins, efectos y extensiones. Un puente genérico de
  providers en el kernel habla líneas JSON con los providers instalados; si no
  hay ningún provider instalado, los invitados fallan o se omiten con
  `xtop layer install wasm`.
- Los layers se instalan desde el catálogo `xtop-layers`, una ruta local, una
  URL git o un binario precompilado (`--binary`, `--manifest`, `--sha256`); la
  CLI nunca recompila xtop. La capa incorporada `system` usa el pack nativo y
  layouts JSONC.

## Modos de integración

| Modo | Mecanismo | Uso actual |
|---|---|---|
| Addons runtime | `<config>/{plugin,effect,widget,layout,theme,extension}/<id>/`; procesos `process_json_v1` o invitados `wasm_v1` vía provider | plugins, efectos, widgets, extensiones, temas/layouts |
| Layers | `<config>/layers/<name>/`; `xtop layer ...` + `xtop <layer> ...`; proceso nativo persistente o invitado wasm vía provider; escena + `Draw` | `system` incorporado; provider `net`, `dev`, `wasm` instalable, layers futuros |
| SDKs legacy de autor | crates en tiempo de compilación contra APIs `0.1.1` | solo autores externos; no enlazados por el kernel |

La compilación base (`default = []`) es nativa: pack nativo, layout `Base`
embebido, tema `x`, capa system incorporada, host de addons de proceso y
puente de providers. No se embebe ningún motor WASM.

## Licencias

Los repositorios oficiales bajo `xtop-cli` y `xtop-layers` son
GPL-3.0-or-later; el material creado por Xscriptor es GPL y las contribuciones
de usuarios permanecen bajo la licencia elegida por sus autores (consulta la
nota `LICENSE` de cada repositorio). Los addons y layers de terceros creados
fuera de estos repositorios son obras independientes que se comunican a través
de los protocolos JSON documentados (y como procesos separados para el código
nativo). Sus autores eligen su propia licencia y no están sujetos a la GPL de
xtop. Esto se aplica por igual a addons (plugins, widgets, efectos,
extensiones, temas, layouts) y a layers.

## Estado de publicación

Publicado: `xtop-cli 0.1.2` (crates.io), los crates legacy de autor `0.1.1` y
las APIs de protocolo `xtop-addon-api 0.0.1` + `xtop-layer-api 0.0.1`
(crates.io, 2026-12-30, en ese orden). El código fuente local es
`xtop-cli 0.1.3` (que consume `xtop-addon-api`/`xtop-layer-api` `0.0.1` de
crates.io) con los repos de layers `0.0.1` (solo código fuente, aún sin
binarios precompilados); `xtop-cli 0.1.3` y los repos de layers `0.0.1` aún no
están publicados.

# Contrato de capas — `xtop-layer-api`

`xtop-layer-api` (`crates/layer-api`, versión `0.0.1`) es el contrato solo de
protocolo para capas y providers runtime de xtop. Depende de `xtop-addon-api`
para el modelo de datos compartido y no contiene traits de renderizador ni de
host.

## Manifest (`xtop-layer.json`)

`LayerManifest` (`manifest_version = 1`, `kind = "layer"`) porta `name`,
`version`, `description`, `runtime` (`native` o `wasm`), `entry`,
`sdk_version`, `min_xtop_version`, `limits` (`render_timeout_ms`,
`describe_timeout_ms`, `command_timeout_ms`, `memory_mb`, `output_kb`,
`max_scene_nodes`, `max_draw_ops`), `provides` (p. ej. `["wasm"]`), `commands`
(con flags y subcomandos por comando para la ayuda por capas), `actions` (id,
title, description, claves por defecto, params opcionales), esquema `config`
(campos `ConfigSchema` con kind/default/options), campos `state` declarados
(`focus`, `selection`, `search`, `sort`, `fullscreen`) y `guest_runtime`
opcional (`id`, `protocol = 1`, `extensions`, `magic_hex`).
`LayerManifest::validate()` comprueba esquema, identidad, punto de entrada,
límites y declaraciones duplicadas de comando/acción/config.

## Peticiones, respuestas y descripción

`LayerRequest` es una petición JSON de una línea con protocolo `version = 1`,
eco de `id`, `kind = "layer"`, `layer`, `operation` (`describe`, `render`,
`command`, `shutdown`), `command`, `args`, `cwd`, `env`, `snapshot`
(`SystemSnapshot`), `state` (`LayerState`), `size` (`Size`), `config`
(objeto JSON de config), `tick`, `unix_time`, `theme` (`LayerTheme` con
background/foreground/accent/dim/palette resueltos) y metadatos `admin`.
`LayerResponse` hace eco de `id` y puede portar `exit_code`, `stdout`, `stderr`,
`error`, `scene`, `description` y un `state` actualizado.

`LayerDescription` es el resultado de `describe`: identidad, uso, comandos,
acciones, esquema de config y campos de estado declarados.

## Escena y `Draw`

`Scene` (`version = 1`) envuelve un árbol `SceneNode`:

- `Split` (`SplitNode`: `direction`, hijos con `Size` = `fixed` /
  `percent` / `fill`, `min`/`max` opcionales);
- `Panel` (título, borde, estilo, un nodo de contenido);
- `Text` (spans con estilo usando roles del tema, alineación, wrapping);
- `Gauge`, `Bar`, `Sparkline`, `Chart` (los datasets son la primitiva del
  wire de widgets);
- `Table` (columnas con tamaños/alineación, filas/celdas, fila seleccionada);
- `ProcessTable` (filas nativas de procesos de la instantánea de la petición por
  pid, pid seleccionado, columnas, ordenación, límite);
- `Widget` (widget nativo/de plugin embebido por nombre con opciones);
- `Draw` (`DrawNode { version = 1, ops: Vec<widget::Op> }`): escape controlado
  con ops versionadas del wire de widgets relativas al rect del nodo, recortadas
  y limitadas por el host, sin ANSI ni acceso directo al terminal.

`SceneStyle` usa roles `ThemeColor` (`foreground`, `background`, `accent`,
`dim`, ranura de paleta `indexed`) para que las capas sigan el tema activo de
xtop; las ops `Draw` sin procesar usan colores RGB explícitos del tema de la
petición. `Scene::validate` aplica la versión de escena, los topes de nodos y
los topes de ops/versión de Draw.

## Puente de provider runtime

`ProviderRequest` / `ProviderResponse` son el puente genérico JSON-line entre
el kernel y las capas proveedoras instaladas (`provides: ["wasm"]`,
`guest_runtime`). Operaciones: `detect`, `describe`, `execute`, `install_file`,
`download_install`, `install_source`, `name_from_path`, `prebuilt_resolve`,
`prebuilt_install`. `GuestDescriptor` porta `kind` (widget, plugin, effect,
extension, layer, command), `runtime`, `path`, `entry` opcional y manifest;
`execute` reenvía `method` y `params`. El kernel nunca enlaza un motor WASM: la
capa proveedora `wasm` (repo `xtop-layers/wasm`) sirve las peticiones de
invitado. Cuando no hay provider disponible el kernel informa
`no runtime provider for 'wasm'; install one with 'xtop layer install wasm'`.

## Licencia

Los repositorios y crates oficiales de `api` son GPL-3.0-or-later (material de
Xscriptor; las contribuciones de usuarios permanecen bajo la licencia elegida
por el autor, ver `LICENSE`). Las capas y providers runtime de terceros que
implementan `xtop-layer-api` o el protocolo JSON-line son obras independientes y
pueden licenciarse como sus autores elijan; usar el protocolo o los tipos de
contrato no exige GPL-3.0-or-later.

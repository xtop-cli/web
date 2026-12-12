<span class="kicker">xtop-cli / documentación</span>

# Documentación

Toda la documentación del ecosistema **xtop-cli** concentrada en un solo
lugar. Estas páginas son un espejo fiel de los `README.md` y los ficheros
`docs/` de cada repositorio, traducido al español; el original en inglés
vive en [/docs/en](/docs/en/). Nada de este espejo se ha reescrito: si
cambia un repo, cambia su documentación.

El kernel actual es **`xtop-cli 0.1.2`** (rama `release/v0.1.2`, publicado
en crates.io el 2026-12-11; `release/v0.1.1` es su base histórica). Es
autocontenido: no tiene dependencias de crates `xtop-*`, no enlaza `wasmi`
y usa `sinf 0.1.1`. La compilación base incluye el widget nativo `base`, un
layout embebido (`Base`) y el tema embebido `x` (`default = []`).

Los cuatro **crates de API orientados a autores están publicados en
`0.1.1`**: `xtop-plugin-api`, `xtop-widget-api`, `xtop-effect-api` y
`xtop-extension-api`. El kernel no los enlaza; mantiene copias internas del
mismo modelo, contrato de render y protocolo de addons. No existe
`xtop-addon-api` ni una quinta API. `xtop-layout` no es una API pública ni
está publicado: el kernel internaliza el modelo, el loader JSONC y los
modos, y los layouts de usuario son ficheros JSONC.

Los plugins, efectos y extensiones se ejecutan como addons runtime
`process_json_v1`; los widgets son addons `wasm_v1` servidos por el helper
externo `xtop-wasm-host` del repositorio de plugins (`XTOP_WASM_HOST`, junto
a `xtop` o en `PATH`; si falta, los widgets WASM se omiten). Instálalos con
`xtop plugin|effect|widget|extension install` (y `list`/`remove`), o usa la
interfaz genérica `xtop addon`.

| Repo | Rol | Contenido |
|---|---|---|
| [`xtop`](/docs/es/xtop/) | kernel | la aplicación: binario de un solo crate, autocontenido, renderer nativo `base` y host de addons runtime |
| [`api`](/docs/es/api/) | contratos de autor | `xtop-plugin-api` · `xtop-widget-api` · `xtop-effect-api` · `xtop-extension-api` (`0.1.1`, no enlazados por el kernel) |
| [`widgets`](/docs/es/widgets/) | renderers | packs de referencia en tiempo de compilación sobre `xtop-widget-api`; los widgets runtime son addons `wasm_v1` |
| [`layouts`](/docs/es/layouts/) | disposición | assets de layout JSONC; el crate histórico `xtop-layout` no está publicado ni es API pública, y el kernel posee el modelo y el loader |
| [`plugins`](/docs/es/plugins/) | funcionalidad | fuente de `xtop-wasm-host` (`xtop-plugin-wasm`), el SDK de invitados y el plugin legacy en tiempo de compilación `xtop-plugin-samurai` |
| [`extensions`](/docs/es/extensions/) | addons de extensión | extensiones runtime `process_json_v1` más el servidor legacy standalone `xtop-extension-mcp` |
| [`effects`](/docs/es/effects/) | animación | efectos runtime `process_json_v1` más la referencia legacy en tiempo de compilación `xtop-effect-fade` |

Samurai, el servidor MCP standalone, el efecto fade, los packs de widgets y
los hosts de plugins/widgets en tiempo de compilación son **legacy**: el
kernel estándar no los enlaza. `xtop mcp`, las antiguas features de
ecosistema en tiempo de compilación y `xtop-addon-api` ya no existen.

## Por dónde empezar

Si vienes de fuera del código, el orden natural es:

1. **Qué es** → [features](/docs/es/xtop/docs/features/) y el
   [README del kernel](/docs/es/xtop/)
2. **Instalarlo** → [installation](/docs/es/xtop/docs/installation/) — Linux,
   Windows, macOS y build desde el código fuente
3. **Usarlo** → [usage](/docs/es/xtop/docs/usage/) — keybindings, módulos,
   barra de comandos, layouts adaptativos
4. **Comandos** → [commands](/docs/es/xtop/docs/commands/) — referencia
   completa de la CLI, incluidos los addons runtime
5. **Configurarlo** → [configuration](/docs/es/xtop/docs/configuration/) y
   [customization](/docs/es/xtop/docs/customization/) (temas y layouts JSONC)
6. **Colores** → [colors](/docs/es/xtop/docs/colors/) — las 12 paletas
7. **Programar** → contratos de autor en [api](/docs/es/api/), addons de
   widget runtime en [authoring de widgets](/docs/es/widgets/docs/authoring/),
   plugins runtime en [plugin](/docs/es/xtop/docs/plugin/), y el protocolo
   MCP legacy en [extensions](/docs/es/extensions/docs/mcp-protocol/)

> Nota: los enlaces entre ficheros se resuelven automáticamente hacia la
> ruta local equivalente cuando el destino está espejado aquí; el resto
> apunta al `blob` real en GitHub.

## Espejos

| Repositorio | Ficheros |
|---|---|
| `xtop-cli/api` | `README.md`, `docs/*.md` |
| `xtop-cli/effects` | `README.md`, `docs/*.md` |
| `xtop-cli/extensions` | `README.md`, `docs/*.md`, `extensions/xtop-extension-mcp/README.md` |
| `xtop-cli/layouts` | `README.md`, `docs/*.md`, `layouts/custom/README.md` |
| `xtop-cli/plugins` | `README.md`, `docs/*.md`, `plugins/xtop-plugin-samurai/README.md`, `CHANGELOG.md` |
| `xtop-cli/widgets` | `README.md`, `docs/*.md`, `custom/README.md` |
| `xtop-cli/xtop` | `README.md`, `docs/*.md` (incluidos `commands.md` y `core.md`), `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md` |

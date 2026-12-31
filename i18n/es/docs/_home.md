<span class="kicker">xtop-cli / documentación</span>

# Documentación

Toda la documentación del ecosistema **xtop-cli** concentrada en un solo
lugar. Estas páginas son un espejo fiel de los `README.md` y los ficheros
`docs/` de cada repositorio, traducido al español; el original en inglés
vive en [/docs/en](/docs/en/). Nada de este espejo se ha reescrito: si
cambia un repo, cambia su documentación.

El árbol local es **`xtop-cli 0.1.3`** (última publicación:
`xtop-cli 0.1.2` en crates.io, 2026-12-11). Enlaza las dos APIs solo de
protocolo `xtop-addon-api` y `xtop-layer-api` (`0.0.1`, publicadas en
crates.io el 2026-12-30) y `sinf 0.1.4` de
[rscluster](https://github.com/rscluster/sinf) para las métricas del sistema,
y no enlaza `wasmi`; la build base (`default = []`) incluye el pack nativo,
un layout embebido (`Base`), el tema `x` embebido, el layer integrado
`system`, hosting de addons runtime y el bridge genérico de providers.

Los cuatro **SDKs legacy de autor siguen en `0.1.1`**:
`xtop-plugin-api`, `xtop-widget-api`, `xtop-effect-api` y
`xtop-extension-api`; el kernel no los enlaza. `xtop-layout` no es una API
pública y no está publicado.

Los layers son instalables de primera clase (`xtop layer install|list|use|remove|info|run|config`
y `xtop <layer> ...`): el integrado `system` mantiene el pack nativo y los
layouts JSONC; los layers externos (`net`, `dev`, ...) dibujan escenas
declarativas adaptativas con escape controlado `Draw`, acciones, esquemas de
configuración y `--help` en inglés en todos los niveles. Los layers son la
superficie dedicada de extensibilidad de xtop y viven en la
[organización `xtop-layers`](https://github.com/xtop-layers/): autores de
addons y layers son bienvenidos a contribuir y cubrir cualquier necesidad de
monitoreo. Plugins, efectos, extensiones y widgets se ejecutan como procesos
`process_json_v1` o guests `wasm_v1`; los guests WASM pasan por el layer
proveedor opcional `wasm` (`xtop layer install wasm`, repo
`xtop-layers/wasm`). Sin él se omiten con un aviso claro de instalación. Cada
fichero de código, test y script/instalador escrito a mano tiene como máximo
100 líneas físicas (`scripts/structure.sh`, allowlist vacía).

| Repo | Rol | Contenido |
|---|---|---|
| [`xtop`](/docs/es/xtop/) | kernel | binario de un solo crate, pack nativo, layer `system`, hosts de addons/layers, APIs de protocolo, bridge de providers |
| [`api`](/docs/es/api/) | contratos | `xtop-addon-api` · `xtop-layer-api` (`0.0.1`, enlazadas por el kernel) + SDKs legacy `0.1.1` |
| [`xtop-layers`](/docs/es/xtop-layers/) | layers / extensibilidad | `catalog`, `net`, `dev`, proveedor `wasm` (org `github.com/xtop-layers`) |
| [`widgets`](/docs/es/widgets/) | renderers | packs de referencia legacy en compilación sobre `xtop-widget-api` |
| [`layouts`](/docs/es/layouts/) | disposición | assets JSONC; el kernel posee modelo/loader y embebe `Base` |
| [`themes`](/docs/es/themes/) | temas | 12 temas JSONC + `catalog.json` para temas/layouts descargables; temas de Xscriptor GPL-3.0-or-later, otros conservan su licencia |
| [`plugins`](/docs/es/plugins/) | funcionalidad | fuentes del SDK/contrato de guests; el antiguo `xtop-wasm-host` queda absorbido por el proveedor `wasm` |
| [`extensions`](/docs/es/extensions/) | addons de extensión | addons runtime de extensión más el servidor legacy standalone `xtop-extension-mcp` |
| [`effects`](/docs/es/effects/) | animación | addons runtime de efectos más la referencia legacy `xtop-effect-fade` |

Samurai, el servidor MCP standalone, el efecto fade, los packs de widgets y
los hosts en compilación son **legacy**: el kernel estándar no los enlaza.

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
   plugins runtime en [plugin](/docs/es/xtop/docs/plugin/), layers en
   [xtop-layers](/docs/es/xtop-layers/) y el
   [contrato de layers](/docs/es/api/docs/layer-contract/), y el protocolo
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
| `xtop-cli/themes` | `README.md`, `CHANGELOG.md` |
| `xtop-cli/plugins` | `README.md`, `docs/*.md`, `plugins/xtop-plugin-samurai/README.md`, `CHANGELOG.md` |
| `xtop-layers/*` | `README.md`, `docs/*.md` de `catalog`, `dev`, `net`, `wasm` |
| `xtop-cli/widgets` | `README.md`, `docs/*.md`, `CHANGELOG.md`, `custom/README.md` |
| `xtop-cli/xtop` | `README.md`, `docs/*.md` (incluidos `architecture.md`, `commands.md`, `core.md` y `benchmarks.md`), `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md` |
| hub `xtop-layers` | `README.md` (redactado aquí) más los espejos por repo anteriores |

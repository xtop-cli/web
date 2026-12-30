# Arquitectura multi-repo (organización xtop-cli)

> Estado: **vigente** (actualizado 2026-12-11). Este documento es la ubicación
> del RFC de arquitectura del ecosistema: describe cómo se divide la
> organización xtop-cli en repositorios, cómo dependen entre sí las piezas y
> hacia dónde va el diseño. La documentación detallada por área vive en la
> carpeta `docs/` de cada repositorio; el orden de publicación y el estado de
> los hitos viven en el `ROADMAP.md` del kernel.

## Organización

| Repo (xtop-cli) | Rol | Contenido |
|---|---|---|
| `api` | **Contratos** | workspace con los cuatro crates de contrato orientados a autores: `xtop-plugin-api` (modelo de datos, traits de plugin/host, `AlertThresholds`, `PluginWidget`), `xtop-widget-api` (registro de packs + helpers de glifos), `xtop-effect-api` (efectos de frame) y `xtop-extension-api` (protocolo de extensiones). Todos publicados en `0.1.1`; el protocolo runtime de addons ya no vive aquí |
| `xtop` | **Kernel** | la app: una librería y un binario, `src/` dividido en `core` (config, providers, state, theme, plugins, layout interno y cliente externo `xtop-wasm-host`), `cli` (dispatch y comandos) y `tui` (renderizado, entrada, backends de terminal por plataforma). Autocontenido: sin dependencias de crates `xtop-*` y sin `wasmi` |
| `widgets` | **Renderers** | packs de referencia en tiempo de compilación contra `xtop-widget-api` (embedding legacy; el kernel estándar no enlaza ningún pack y solo incluye el renderer nativo `base`). Los addons de widget runtime son módulos `wasm_v1` instalados con `xtop widget install` |
| `layouts` | **Disposición** | assets de layout JSONC: `layouts/default/` (10 ficheros JSONC, assets del catálogo) y `layouts/custom/` (assets de la comunidad). El crate histórico `xtop-layout` no está publicado y no es API pública. El modelo, el loader JSONC y los modos viven en `core/layout` del kernel, que solo embebe su layout nativo `Base` |
| `plugins` | **Funcionalidad** | implementaciones legacy de plugins en tiempo de compilación contra `xtop-plugin-api` (samurai), la fuente del helper externo `xtop-wasm-host` (`xtop-plugin-wasm`), el host legacy de procesos auxiliares (`xtop-plugin-external`), el SDK de invitados (`xtop-wasm-guest`) y los crates compartidos `xtop-wasm-contract`/`xtop-widget-replay`. El kernel mantiene una copia local del cliente y del replay |
| `extensions` | **Hooks del kernel** | el servidor MCP standalone legacy contra `xtop-extension-api`; los addons de extensión runtime son procesos `process_json_v1` instalados con `xtop extension install`. El kernel no aloja extensiones de tipo servidor |
| `effects` | **Animación** | la referencia legacy de fade en tiempo de compilación contra `xtop-effect-api`; el kernel solo selecciona addons de efecto runtime `process_json_v1` instalados con `xtop effect install` |

Disposición de desarrollo local (checkouts hermanos en una carpeta, como en
este workspace):

```
<workspace>/
  api/  xtop/  widgets/  layouts/  plugins/  extensions/  effects/
```

## Principio de dependencia: contratos de autor en `api`, kernel autocontenido

Los repos hermanos dependen solo de los crates de contrato de `api` — nunca del
kernel — así que cada repo compila de forma independiente. El kernel mantiene
copias internas de las mismas formas y no enlaza los crates de api:

```
                ┌────────────┐
                │    api     │  contratos de autor publicados
                └─────┬──────┘
          ┌───────────┼───────────────┬──────────────┐
          ▼           ▼               ▼              ▼
   ┌───────────┐ ┌───────────┐ ┌────────────┐ ┌──────────────┐
   │ widgets/  │ │ effects/  │ │ layouts/   │ │ plugins/     │
   │           │ │           │ │ extensions │ │ (plugins)    │
   └───────────┘ └───────────┘ └────────────┘ └──────────────┘

   ┌──────────────────────────────────────────────┐
   │ kernel xtop: copias internas + host externo  │
   └──────────────────────────────────────────────┘
```

- **`api`**: tipos y protocolos puros (manifests, capacidades, errores, modelo
  de instantáneas, contratos de provider/widget/extensión/efecto). Solo depende
  de `ratatui`/`serde`. Los cuatro crates están publicados en `0.1.1` como
  contratos para autores externos.
- **Kernel `xtop`**: ejecuta el ecosistema — implementa las copias internas de
  `HostState`/`WidgetState` para su estado vivo, ejecuta `PluginManager` y el
  provider compuesto, renderiza layouts resolviendo nombres de widget, maneja
  el helper externo `xtop-wasm-host` y los addons de efecto runtime. No enlaza
  ningún crate `xtop-*` ni crate de implementación.
- **`widgets` / `layouts` / `plugins` / `extensions` / `effects`**: consumen
  los tipos de `api`; cada repo compila standalone y nunca depende del kernel.

## Modos de integración

| Nivel | Mecanismo | Uso |
|---|---|---|
| Instalación runtime | los grupos tipados `xtop plugin` / `xtop effect` / `xtop widget` / `xtop extension` `install` (compilan e instalan bajo la raíz de configuración; `--binary` para entrypoints precompilados; validan el kind del manifiesto) | Primeros pasos con un repo de plugin, efecto, widget o extensión |
| Addons runtime (hoy) | addons `process_json_v1` de plugin/efecto/extensión en `plugin/<id>/`, `effect/<id>/` y `extension/<id>/`; helper externo `xtop-wasm-host` para addons de widget `wasm_v1` en `widget/<id>/` (legacy `wasm/` sin id) | Código de terceros sin recompilar el kernel — ver `customization.md` ("Runtime Widgets") |
| Runtime (futuro, RFC) | hosting de extensiones y descubrimiento binario/ABI de `xtop-plugin-*` / `xtop-effect-*` / `xtop-extension-*` en directorios de configuración + `XTOP_*_DEV_DIR` | Terceros sin recompilar — ver la lista diferida §7 del ROADMAP del kernel |

El kernel nunca requiere ningún repo externo en tiempo de ejecución. No enlaza
ningún crate `xtop-*` ni crate de implementación; el modelo de datos, el
contrato de render y el protocolo JSON de addons son copias internas del
kernel. Una compilación limpia no tiene dependencias git ni patches locales; el
loader de layouts interno y el helper externo `xtop-wasm-host` sustituyen a las
antiguas dependencias `xtop-layout`, `xtop-plugin-wasm` y `xtop-widget-replay`.
Los crates de packs de widgets son fuentes de referencia en tiempo de
compilación y nunca forman parte de la compilación base; los widgets runtime son
addons `wasm_v1`.

## Flujo de desarrollo

El kernel no tiene dependencia de path con el checkout hermano de `api`: no
consume ningún crate de api. El trabajo de contratos en `api` apunta a autores
externos, y las copias del kernel se mantienen sincronizadas por forma, no por
Cargo. El manifest del kernel no tiene secciones `[patch]` ni dependencias git.

## Por qué existe la división

El kernel era originalmente un workspace de crates propiedad del kernel
(`xtop-core`/`xtop-tui`/`xtop-cli`), luego un monocrate con los plugins dentro;
su disposición actual de paquete único mantiene la misma separación como capas
de módulos (`core`/`cli`/`tui`) sin dividir el paquete Cargo.
Cada eje de personalización creció a su propio repo para que:

- un colaborador pueda distribuir un addon de widget runtime, un layout, un
  plugin, una extensión o un efecto sin tocar el código del kernel;
- cada repo hermano compile solo contra los contratos de api (testeable de
  forma aislada, sin importar el kernel);
- el kernel siga siendo un host fino: sus copias internas definen el lado del
  host, mientras que los renderers de widgets, los layouts y los addons vienen
  del ecosistema.

Reglas de fuente única que mantienen honesta la división (ver la sección
"decisions" del ROADMAP raíz):

- el modelo de métricas orientado a autores y el protocolo de plugins viven en
  `xtop-plugin-api`; el kernel mantiene una copia interna de las mismas formas;
- el registro de widgets y el mapeo de glifos/estilo viven en
  `xtop-widget-api` (el widget del lado del plugin es
  `xtop_plugin_api::PluginWidget`); el kernel mantiene una copia interna del
  contrato de render;
- las constantes del ecosistema viven en el productor (cada addon exporta su
  propio id y nombres de acción en su manifiesto).

## Fases

1. **F0 (hecho)**: organización `xtop-cli`, repos creados, clones locales en
   una carpeta.
2. **F1 (hecho)**: crates de contrato `api` extraídos del modelo de dominio del
   kernel; kernel + hermanos los consumían.
3. **F2 (hecho)**: implementaciones de plugins movidas al repo `plugins`;
   extensiones de tipo servidor movidas a `extensions`.
4. **F3 (hecho)**: workspace `effects` con efectos de frame.
5. **F4 (hecho)**: contrato de host de extensiones + addons de extensión de
   acciones de proceso.
6. **F5 (hecho)**: el kernel internaliza el loader de layouts y el modelo de
   datos, el contrato de render y el protocolo de addons; el sandbox WASM se
   traslada al helper externo `xtop-wasm-host`. Se eliminan todas las
   dependencias, features y patches del ecosistema en tiempo de compilación, y
   el kernel no enlaza ningún crate `xtop-*`.
7. **F6 (hecho para los releases)**: los cuatro crates de api están publicados
   en `0.1.1` y el paquete del kernel `xtop-cli 0.1.2` está publicado en
   crates.io (rama `release/v0.1.2`, 2026-12-11; `release/v0.1.1` es la base
   histórica). Los elementos restantes de pinning de API y CI se siguen en el
   ROADMAP del kernel §6/§7.

## Temas RFC abiertos

- Descubrimiento dinámico en runtime (carga por ABI o por directorio) —
  explícitamente diferido en el ROADMAP raíz §7 hasta que se estabilicen la
  disposición de addons runtime y las reglas de descubrimiento.
- Publicación: el esquema de versionado de los crates de api publicados y la
  estrategia de pinning de cada consumidor.

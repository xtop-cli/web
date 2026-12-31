# Registro de cambios

## Sin publicar (0.1.3)

- Consume el release publicado `sinf` `0.1.4` en crates.io (eliminada la dependencia por ruta local); el rendimiento de refresh/capas y las correcciones del provider multiplataforma vienen de ese release.
- Optimizaciones de rendimiento/recursos: la enumeración de GPU por defecto usa ahora la ruta rápida PCI/solo-nombres de sinf (`Gpus::new_with_refreshed_names`) con detalles completos opt-in mediante `XTOP_GPU_DETAILS=1`; el refresco inicial de `System` ya no carga tareas para cada proceso (solo los procesos superiores); el refresco de temperatura de componentes se cachea con cadencia de 5 s; la instantánea `processes` solo mapea las filas top-N conservadas; el muestreo puntual usa un único refresco tras un calentamiento adaptativo en lugar de un retardo fijo de 200 ms más dos refrescos; `hardware` y `connections` llaman directamente a sinf en lugar de construir el provider completo. Medido: `status --json` ~720 -> ~320 ms y ~92 -> ~8 MB de RSS; `hardware` ~370 -> ~44 ms; `connections` ~320 -> ~26 ms; tick estable ~135 -> ~82 ms de CPU.
- Actualizado `sinf` a `0.1.3` y poblados los campos de red de paquetes/errores/drops/multicast/colisiones/MTU/velocidad de enlace más el estado operacional del enlace/portadora/dúplex en el modelo compartido; mapeada la contabilidad de red estilo TCP y los detalles de rutas/DNS para la capa net.
- Aplicada la regla de 100 líneas de código fuente para cada fichero fuente, de test y de script/instalador escrito a mano mediante `scripts/structure.sh` y una lista de permitidos vacía y solo reducible; dividida toda la deuda histórica de forma recursiva (incluidos los scripts instaladores, que ahora arrancan módulos auxiliares) y actualizados auditoría/docs.
- Añadidos `xtop-addon-api` y `xtop-layer-api` (`0.0.1`) solo de protocolo en el workspace `api`; el kernel enlaza ambos como única fuente del modelo compartido, los formatos wire de addons/widgets, el protocolo de capas y el puente de proveedores. Eliminadas las copias del kernel (`core/plugin_contract`, `core/render`, `core/addons/contract`); las interfaces internas viven en `core/plugins/runtime` y `core/pack`. Los cuatro crates de autor `0.1.1` siguen siendo SDKs legacy.
- Añadido el subsistema de capas: manifiestos, descubrimiento, esquema de config por capa, host nativo persistente de JSON por líneas con timeouts/límites y comportamiento de último frame bueno, instalación desde catálogo/ruta local/git/precompilado (`--repo`, `--binary`, `--manifest`, `--sha256`, `--force`), `xtop layer install|list|use|remove|info|run|config`, comandos directos `xtop <layer> ...`, `--help` en inglés en cada nivel, capa integrada `system`, vista de capas de la TUI con renderer declarativo de escena (`Split`, `Panel`, `Text`, `Gauge`, `Bar`, `Sparkline`, `Chart`, `Table`, `ProcessTable`, `Widget`) y escape `Draw` controlado y versionado, soporte de acciones/estado/tema.
- Añadido el puente genérico de proveedores de runtime en el kernel y la capa proveedora `wasm` (`xtop-layers/wasm`, wasmi) absorbiendo `xtop-wasm-host`; enrutados widgets/plugins/efectos/extensiones `wasm_v1` y capas `runtime: wasm` a través del proveedor con una indicación clara de `xtop layer install wasm` cuando falta; el kernel sigue libre de motores WASM.
- Añadido el workspace `xtop-layers/` con los repos `catalog`, `net`, `dev` y `wasm`: `net` (interfaces, tasas, tasas de paquetes, errores, rutas, DNS, procesos de red, layout compacto responsivo, sparklines Draw, comandos rápidos `summary|interfaces|processes|routes|dns`, acciones y config), `dev` (filtro de herramientas de desarrollo, gráfico histórico de CPU/memoria, detalles, acciones, comandos rápidos `summary|processes|tools`) y el proveedor `wasm`.
- Versión subida a `0.1.3` en local; no publicada.
- Discriminantes de Windows/plataforma en el provider sinf: los recuentos de hilos de proceso usan `Process::thread_count()` en lugar de enumerar todos los hilos del sistema por PID, el `state` de proceso queda vacío y un tiempo de inicio cero produce `run_time` 0, y los valores no disponibles de carga media y uso/temperatura de GPU son NaN y se renderizan como `n/a`/`null` en lugar de ceros falsos. Resolver ficheros abiertos en Windows cuesta ~60-80 ms por lote de procesos superiores, así que las listas de ficheros abiertos de Windows son opt-in mediante `XTOP_OPEN_FILES=1`; cuando se habilitan usan `System::open_files_lists` (una instantánea de tabla de handles de sinf por lote). Los detalles completos de GPU son opt-in mediante `XTOP_GPU_DETAILS=1` en todas las plataformas ahora que sinf expone una ruta de Windows solo-nombres. El comportamiento de Linux/macOS no cambia; los discriminantes viven por plataforma en `core/providers/sinf/platform/{linux,macos,windows,fallback}/`.
- Discriminantes de cadencia de la TUI/provider de Windows: se omite el refresco de tareas superiores solo de unix, las rutas/DNS de la instantánea usan una caché TTL de 15 s (`NetworkMetaCache`) alimentada por `routes_cached`/`dns_servers_cached` de sinf, y los detalles de CPU/componentes se refrescan cada 5 s/30 s en lugar de 2 s/5 s porque esas llamadas sinf cuestan milisegundos cada una en Windows (zona térmica WMI, consultas de esquema de energía/frecuencia, búsqueda DNS). Las cadencias y el comportamiento de Linux/macOS no cambian; los ticks en el host de test pasan de ~32 ms a ~22 ms y la media de CPU estable de la TUI de 2.79 % a 2.01 %.
- Integración de la actualización de sinf (`sinf 0.1.4`): xtop elimina su propio muestreador de CPU de Windows y cargador de GPU en segundo plano (`platform/windows/{cpu,gpus}/`), el `platform/shared/cpu_usage.rs` no-op, y los hooks `ensure_gpus_ready`/`wait_for_gpus` de GPU diferida. El uso de CPU por núcleo viene de sinf en todas las plataformas, las GPUs usan por defecto la enumeración solo-nombres de sinf (DXGI en Windows; detalles completos con `XTOP_GPU_DETAILS=1`), el uso TCP para procesos detallados se agrupa con `System::process_network_usages`, las temperaturas de componentes se refrescan con `Components::refresh_temperatures()`, y el tipo de refresco de CPU respeta el intervalo mínimo de tick de 100 ms de xtop mediante `CpuRefreshKind::with_min_interval`. En el host de test `status --json` baja de ~0.76 s a ~0.34 s, `status gpu` tarda ~60 ms por defecto (PDH solo se crea en la ruta completa opt-in, ~0.65-0.72 s), y los ticks estables de watch se mantienen en ~20-35 ms; `processes --json` tarda ~0.36-0.40 s por defecto y ~0.43 s con `XTOP_OPEN_FILES=1` (lote top-10).
- El aislamiento de tests de CLI de Windows también define `APPDATA`, y los imports de test con cfg más atributos de helper solo para tests mantienen `cargo clippy -D warnings` limpio en Windows.

- Añadido un pack de widgets nativo de Rust bajo `src/tui/packs/` que compila los renderers históricos `header`, `cpu`, `memory`, `storage`, `network`, `processes`, `summary`, `disk_io` y `sensors` junto a `base`. El pack es el predeterminado y no necesita WASM, API de addon ni dependencia `xtop-*`, así que los layouts históricos se renderizan sin widgets runtime. Los widgets WASM y de plugin siguen disponibles como sobrescrituras opcionales por nombre y mantienen precedencia.
- Este trabajo aterriza después del release publicado `0.1.2`; publicarlo requiere una nueva versión de release. Ningún release se publica con esta entrada.

## [0.1.2] - 2026-12-11

- El release 0.1.2 es autocontenido: `xtop-cli` no tiene dependencias
  `xtop-*` y usa `sinf 0.1.1` en lugar de `sysinfo`. La interfaz base es
  nativa; los plugins, efectos, widgets y extensiones se instalan en runtime
  con `xtop plugin|effect|widget|extension install`. El contrato JSON runtime
  es interno y no se publica ningún crate de API de addons; las cuatro APIs
  de autor siguen siendo independientes. Los widgets WASM usan el helper
  externo `xtop-wasm-host`.
- Publicado en crates.io como `xtop-cli 0.1.2` el 2026-12-11.
- Las viñetas de abajo registran el camino de desarrollo; las referencias
  intermedias a `xtop-addon-api`, un sandbox WASM interno o crates de API
  enlazados fueron sustituidas por el release autocontenido final descrito
  arriba.
- Las acciones de addon ahora son descubribles y usables sin MCP. Los
  manifiestos pueden declarar un array opcional `actions`; `xtop addon
  inspect`, `xtop addon actions` y `xtop addon run` (alias `execute`) las
  exponen y ejecutan, y `addon list` muestra los nombres declarados. La
  paleta de comandos añade páginas Addons/Effects/Widgets con filas
  clicables, cambio de efecto en vivo, previsualización de widgets y entrada
  de acción personalizada.
- Añadido el primer sistema de addons en tiempo de ejecución:
  `xtop-addon-api` es una dependencia y `core/addons` descubre addons bajo
  `<config>/<kind>/<id>/`, valida manifiestos y entrypoints, y lista addons
  plugin, effect, widget, layout, theme y extension. Los addons plugin
  `process_json_v1` se registran en el bootstrap como `AddonPlugin`,
  independientemente de las features de Cargo; los addons widget `wasm_v1`
  se cargan después mediante el host WASM, también independientemente.
- Añadido el host de procesos JSON por líneas: spawn directo sin shell,
  hilo lector, timeout de 5 s, kill/restart ante fallos y shutdown al
  soltar. `AddonPlugin` envía `tick`/`execute`/`shutdown`, mapea las
  capacidades del manifiesto, arranca de forma perezosa y se reinicia tras
  fallos.
- Ampliado `xtop addon`: `execute <id> <action>` ejecuta un plugin o
  extensión de proceso instalada, `list` muestra addons de ejecución, `path [kind]`
  imprime cada raíz de addons, `remove <id>` borra addons ejecutables e
  `install` incorpora `--source` (local/git, cargo build, rename atómico),
  `--binary` (curl, SHA-256 opcional) y `--force`, manteniendo iguales las
  instalaciones de temas/layouts del catálogo. Los entrypoints de proceso
  conservan el modo 0755 en unix; las fuentes de widgets WASM compilan con
  `cargo build --release --target wasm32-unknown-unknown`, copian el módulo
  producido (prefiriendo el stem del entrypoint del manifiesto) y lo
  instalan como dato sin bit ejecutable.
- Los addons de efecto ya se ejecutan. `xtop-addon-api` añade
  `EffectFrame`, `EffectCell`, `EffectColor` y `EffectPatch` más el método
  de proceso `frame` (petición de frame, patch de respuesta). La TUI convierte
  el buffer de ratatui renderizado, aplica los patches devueltos, usa un
  timeout de 200 ms, registra un frame fallido una vez y reintenta de forma
  perezosa. La TUI siempre selecciona un addon de efecto instalado por el id
  persistido en `effect`; no hay efecto de compilación.
- Los addons de widget ya se ejecutan. El host WASM interno expone
  `load_wasm(path) -> Result<Box<dyn Plugin>, String>` sobre la misma ruta
  `Guest::load` + `WasmWidgetPlugin` que usa `discover`. El bootstrap
  escanea `<config>/widget/<id>/` en busca de manifiestos
  `kind = widget` + `protocol = wasm_v1`, carga cada entrypoint y registra
  el host de widget resultante con `PluginManager`; los manifiestos o módulos
  inválidos se registran y se omiten. El descubrimiento legacy desnudo en
  `<config>/wasm/` se mantiene por compatibilidad hacia atrás. Los addons de
  extensión ejecutan acciones de proceso; MCP ya no forma parte del kernel.
- La interfaz base ahora es nativa: `src/tui/base/` implementa el contrato
  `xtop_widget_api::WidgetRenderer` bajo el nombre de widget `base`,
  dibujando cabecera (host/SO/kernel/uptime/load), uso/temperatura/spark de
  CPU por núcleo, memoria/swap, tasas/IPs de red, espacio de disco y procesos
  superiores directamente desde datos `WidgetState` respaldados por sinf.
  Sigue siendo legible a 40x8 y nunca necesita un widget pack, plugin ni host
  WASM. La vista mínima renderiza `base`; la pantalla completa conserva sus
  nombres de widget y muestra el mensaje existente "No widget registered"
  cuando ningún addon proporciona uno. Los tests cubren tamaños diminutos,
  estado vacío y las etiquetas/métricas clave.
- La compilación base es mínima pero incluye el lector de widgets addon:
  `Cargo.toml` usa `default = []`, y el pack base compilado es un registro
  estático interno con solo `base -> crate::tui::base::render`. El renderer
  nativo `base` nunca usa WASM; el host WASM integrado solo aloja addons de
  widget. Se eliminaron `xtop-widgets` y el pack opcional
  `xtop-widget-blocks` (feature, dependencia y fila de catálogo). Una
  compilación limpia distribuye el widget nativo `base`, un layout embebido
  (`Base`), el tema embebido `x` y el host de widgets addon WASM; los packs de
  widgets, plugins, efectos y layouts/temas extra siguen siendo addons.
- Internalizados el modelo y el cargador de layouts en `core/layout`; xtop
  ya no necesita el crate externo `xtop-layout`.
- Desacoplamiento final: internalizados el host WASM de widgets y el replay
  del draw-list en `core/addons/wasm/` (host, guest, tests, replay y state),
  sustituidos `xtop_wasm_contract` por `xtop_addon_api::widget` y
  `xtop_widget_replay` por el módulo de replay interno, y añadidos
  `wasmi = "2"` más un dev-dependency `wat = "1"`. El bootstrap carga addons
  `kind = widget` / `protocol = wasm_v1` mediante el `load_wasm` interno,
  mantiene el descubrimiento legacy `wasm/` y ya no registra widgets externos
  de proceso auxiliar ni un plugin samurai en tiempo de compilación.
  Eliminadas las dependencias restantes del ecosistema
  (`xtop-extension-api`, `xtop-extension-mcp`, `xtop-plugin-samurai`,
  `xtop-effect-api`, `xtop-effect-fade`, `xtop-plugin-wasm`,
  `xtop-plugin-external`), todas las features opcionales (`default = []`) y
  toda sección `[patch]`. Eliminado `core/state/extension_host.rs`, quitado el
  stub explícito de addon/runtime pendiente `xtop mcp`, y el host de efectos se
  mantiene solo con addons instalados. Docs, ayuda y completions ya no
  describen las features de compilación eliminadas; `cargo tree` contiene solo
  los crates de API publicados más `xtop-addon-api`.
- Los layouts embebidos se limitan a uno:
  `bootstrap::base_layout_defs` construye `Base` como un único nodo del
  widget `base` y `bootstrap::load_layout_defs` fusiona encima los layouts
  descargados/de usuario (sobrescriben por nombre, con el layout embebido
  primero/fallback). La base solo incluye el tema `x` y nunca elimina temas
  de usuario. Dashboard y los presets Detail son addons del catálogo; los
  demás nombres de widget quedan sin resolver hasta que un addon de widget
  o un plugin los proporcione (los widgets de plugin mantienen precedencia).
- Actualizados los tests de CLI y los docs para la base mínima:
  `xtop plugin list` no reporta plugins compilados; la CLI es la interfaz de
  agente status, y más temas/layouts se documentan como addons de catálogo.
- Movida la composición de `core/bootstrap.rs` a `src/bootstrap.rs`; `core`
  ya no referencia providers, plugins, extensiones ni efectos concretos.
- Roto el ciclo `core::state` <-> `core::plugins`: los métodos de
  `PluginManager` reciben `&mut dyn HostState`, y las implementaciones de
  `HostState`/`ExtensionHost` para `AppState` viven en
  `core/state/{host,extension_host}.rs`.
- `CompositeProvider::snapshot` superpone ahora `disk_io`, `batteries`, `gpus`
  y `sys_info` vacíos de providers extra.
- `SinfProvider::try_new()` devuelve errores que el bootstrap y la CLI
  propagan; `new()` es solo para tests. El filtrado y ordenación compartidos
  de procesos se movieron a `core/state/process_query.rs`.
- CI y la compuerta de release ejecutan cargo con `--locked` (el `Cargo.lock`
  versionado es autoritativo) en una matriz ubuntu/macos/windows; el smoke de
  release ejecuta `status --json`. La auditoría añade
  `plugins -> state = 0`, adaptadores concretos en `core = 0` y API/cfg de
  sistema operativo fuera de platform = 0, y avisa por encima de 250 líneas
  mientras falla por encima de 500.
- Divididos los ficheros de producción de widgets, plugins y api (como máximo
  300 líneas, tests separados): módulos de contrato WASM, límites de payload
  de guest, sin `Process.environ` en guest, fixture de contrato dorado, guarda
  de destructuring exhaustivo y modelo de api por módulo.
- Dividido `core/state/app.rs` en
  `state/app/{mod,plugins,settings,tick,processes,ui}.rs`; la API pública y el
  comportamiento de `AppState` no cambian.
- Movidos los tests del gestor de plugins a `core/plugins/manager_tests.rs` y
  los tests del motor de contraste a `core/theme/contrast_tests.rs`, manteniendo
  ambos ficheros de producción por debajo de 300 líneas.
- Dividida la superficie de comandos de la CLI en módulos enfocados: `update/`
  (options, medium, plan, execute, version, platform), `status/section.rs` más
  renderers `status/print/`, `monitor/` (status/process JSON, informe y formato
  de tabla), `help/` (theme, layout, config, addon) y `dev/widget/install/`
  (source, manifest, pack table, tests).
- Añadidos `cli::platform` (manejo de señales y helpers de rutas) y
  `cli::format` (helpers de bytes/uptime/JSON/finitos); `update/platform/` posee
  ahora la elección de instalador, flags de versión y elevación por SO.
- La autoactualización ya no escribe `/tmp/xtop-update-<pid>.(sh|ps1)`: el
  instalador se envía por streaming a `bash -s -- ...` o `powershell -Command -`
  por stdin. Los fallos de elevación de Windows ahora piden una terminal elevada
  en lugar de lanzar `sudo`, y la ruta 404 del release usa un error tipado.
- Las instalaciones de plugin/widget comparten helpers de URL, ruta, nombre de
  crate, escapado TOML y clonado, usan clones temporales únicos, expanden `~`
  mediante `HOME` o `USERPROFILE`, y reconocen rutas de unidad/UNC de Windows.
- Sustituido `tests/cli.rs` por una suite `tests/cli/` dividida por área y un
  constructor de fixture de catálogo compartido; el comportamiento de CLI y las
  claves JSON no cambian.
- Sustituida la dependencia `sysinfo` del kernel por `sinf` y renombrada el
  área del provider a `core/providers/sinf` (`SinfProvider`).
- Movidos governor de CPU/temperatura por núcleo/potencia del paquete a
  `System::cpu_details()`, identidad/uso/memoria de GPU a `sinf::gpu::Gpus`,
  opciones de montaje a `Disk::mount_options()`, direcciones de interfaz a
  `NetworkData::ip_networks()` y nombres de usuario a `sinf::user::Users`; las
  sondas de plataforma quedan como respaldos.
- Dividido `core/providers/sinf` en un árbol de ficheros pequeños: `provider/`
  (construcción, refresh, tasas, consultas, snapshot e implementación del
  trait) y `provider/details/` (común, memoria, discos, uso de disco, redes,
  procesos), con cada fichero en 100 líneas o menos. El mapeo GPU/disco-E/S se
  movió bajo `provider/snapshot/`, `sysinfo.rs` pasó a ser `system_info.rs`, y
  `sinf::platform` es ahora crate-private.
- Los datos extendidos ya no fabrican filas: los detalles de proceso solo
  incluyen procesos realmente recogidos dentro del presupuesto de detalle, y
  `SystemDetails.memory` es `None` salvo que sinf reporte memoria extendida
  significativa. Los detalles por CPU ahora se emparejan por `cpu_index`.
- Cacheadas las baterías (15 s), el respaldo de opciones de montaje de macOS y
  el respaldo de GPU nativa (30 s) para que `snapshot()` siga siendo barato; el
  respaldo de opciones de montaje solo corre cuando sinf no suministró opciones.
  Las sondas de escritorio/shell se movieron a `platform/shared/env.rs`, y se
  eliminaron las features no usadas de `windows-sys` más el helper muerto de
  cadenas anchas de Windows.
- Movido el código de terminal específico de cada SO de la TUI bajo
  `tui/platform/` (`unix`, `windows`, `fallback`); `tui/terminal.rs` es ahora una
  fachada sin `cfg`.
- Purgadas las sondas de plataforma: sinf cubre los detalles de CPU, las IPs de
  interfaz, los recuentos de hilos, las opciones de montaje en Linux/Windows y
  los nombres de usuario, así que solo quedan las baterías
  (Linux/macOS/Windows), el respaldo GPU compartido por nvidia-smi más sysfs en
  Linux, las opciones de montaje de macOS y el mapeo SID→RID de usuario de
  Windows.
- Reducido el árbol `core/providers/sinf/platform/` a `mod.rs`, `shared/`,
  `linux/`, `macos/`, `windows/` y `fallback.rs`.
- Corregidos los tiempos de inicio de proceso (sinf devuelve segundos epoch) y
  los contadores de red/disco (`total_*` acumulados frente a deltas por
  refresh), restaurando tasas de throughput reales.
- Añadido `SystemSnapshot::details` (`SystemDetails`) con memoria extendida
  (buffers/caché/compartida/slab, PSI, zram, NUMA), disco (tipo, inodos, salud
  SMART, particiones), red (MAC, SSID/señal wireless) y datos por proceso (E/S,
  prioridad/nice, afinidad, contexto de seguridad, límites de cgroup, uso TCP,
  tipo de hilo, ficheros abiertos, namespaces).
- Añadidos los comandos `xtop hardware` y `xtop connections`, las secciones
  `status routes` y `status dns`, y extendido el JSON de `status`/`processes`.
- Mantenido acotado el refresco de procesos por tick: sin contabilidad GPU por
  root o por proceso, detalles escalares limitados a los 50 procesos superiores
  y detalles TCP/ficheros abiertos a los pocos superiores.
- Los widgets de memoria, red y almacenamiento de la TUI ahora muestran caché de
  páginas/PSI, SSID/señal wireless y tipo de disco/uso de inodos cuando están
  disponibles.
- Añadidos fixtures de verificación de addons para un plugin `process_json_v1`
  de fuente, un patch `frame` de efecto y un módulo widget `wasm_v1` que se
  instala, carga y ejecuta. La CI está en verde (118 tests antes de los cambios
  de base nativa), y el host WASM de plugins se inspeccionó correctamente con el
  módulo de ejemplo en caché.
- La superficie de dependencias del kernel es ahora el stack de runtime (`sinf`,
  `ratatui`, `crossterm`, `anyhow`, `serde`, `serde_json`, `sha2`, `toml`,
  `wasmi`, `libc`/`windows-sys`) más `xtop-plugin-api 0.1.1`,
  `xtop-widget-api 0.1.1` y `xtop-addon-api 0.1.1`; `cargo tree` no contiene
  ningún crate de implementación, layout o helper WASM del ecosistema y
  `default = []`.
- Publicación: `xtop-plugin-api 0.1.1` y `xtop-widget-api 0.1.1` están en
  crates.io, y `cargo publish --dry-run -p xtop-addon-api` pasa. El dry-run de
  `xtop-cli 0.1.2` falla actualmente solo porque `xtop-addon-api 0.1.1` aún no
  está publicado; tras publicar el contrato de addons, `xtop-cli 0.1.2` es la
  única publicación restante.

## [0.1.1] - 2026-11-21

- Dividido el kernel en capas core, cli y tui con backends de terminal unix,
  windows y fallback.
- Añadidos assets externos de temas y layouts, el descargador de catálogo, la
  gestión de addons y el layout instalable Process Tree.
- Añadida la barra de comandos interactiva, la persistencia de
  habilitar/deshabilitar plugins, los comandos headless status/processes/watch,
  info/doctor, completions y la autoactualización con detección del medio de
  instalación.
- Actualizados la licencia GPL-3.0-or-later, los docs, los tests y la auditoría
  estructural.
- Corregido el dibujo de la barra de comandos sobre el dashboard en vivo; queda
  centrada y ahora limpia su frame y da a cada fila de lista un fondo explícito.
- Añadidas consultas enfocadas `xtop status <section>` (incluidas
  `memory`/`ram`) y un árbol de ayuda jerárquico: la ayuda global lista solo
  grupos, mientras que `xtop status --help` y las páginas de ayuda de grupo
  listan sus propias hojas.
- Los flags desconocidos de nivel superior ahora fallan con un error de uso en
  lugar de abrir la TUI interactiva.
- La TUI interactiva ahora comprueba que stdin/stdout son TTY antes de emitir
  secuencias de escape, revierte una entrada de terminal fallida y restaura la
  terminal ante errores de inicialización o del bucle de ejecución.

Pasada de endurecimiento de seguridad (rama release/v0.1.0):

- Endurecidos `plugin install` / `widget install`: validación de URL y nombre de
  crate, `--` antes de URLs git, escapado TOML y comprobaciones de nombre de
  fuente.
- Acotadas las lecturas FFI de procesos/hilos de Windows al buffer proporcionado
  por el kernel.
- `roadmap-sync` ahora abre una PR en lugar de empujar directamente a `main`.

## [0.1.0] - 2026-09-04

Nota de política de versiones: el ecosistema sigue en una fase temprana —
todo está en 0.1.0. La entrada de abajo consolida en una única lista
acumulativa el trabajo del kernel posterior al refactor de este ciclo
(formato de tema v2 + motor de contraste, extras de preset, dirección de
ordenación, chrome con colores de rol, externalización del ecosistema,
superficie de datos, densidad y legibilidad).

### Distribución e instalación
- Instaladores precompilados: `install-prebuilt.sh` e `install-prebuilt.ps1`
  descargan el archivo de release para la plataforma actual, verifican el
  `SHA256SUMS` del release y, cuando cosign está disponible, el bundle de firma
  keyless. Se cubren Linux glibc/musl, macOS Intel/Apple Silicon y Windows
  x86_64.
- Flujo de release disparado por tag (`.github/workflows/release.yml`):
  compuerta sobre ancestría del tag y la versión del crate, matriz de build de
  seis objetivos, validación de archivos, `SHA256SUMS`, firma cosign,
  atestaciones de procedencia y publicación de GitHub Release.
- Flujo de CI de PR (`.github/workflows/ci.yml`) ejecuta la compuerta local y la
  auditoría estructural.
- `scripts/audit.sh` presupuesta los árboles `platform/` por separado de su área
  padre, así que las sondas específicas de SO no consumen el presupuesto del
  área core.
- `SECURITY.md` documenta el reporte privado, el modelo de capacidades de
  plugins y la verificación de releases.
- `pkgver` de `PKGBUILD` actualizado al recuento de commits y hash actuales.

### Superficie de datos del kernel
- Formato de tema v2: los 12 ficheros de tema incluidos llevan claves
  explícitas `background`/`foreground` de las paletas propietarias canónicas
  (los ficheros heredados caen a slot0/slot7); semilla actualizada 4 → 5.
- Motor de contraste (luminancia WCAG): al cargar, los roles de texto (fg, dim,
  accent, cebra, marcas de series) se normalizan contra el fondo del tema
  con elevaciones que preservan el tono cuando están por debajo del mínimo;
  regresión fijada (el fg de París nunca es palette[7] cuando iguala el
  fondo).
- Superficie de datos: `CpuInfo.temp_c` (la sonda coretemp de Linux rellena
  las temperaturas por núcleo donde no hay ambigüedad; los stubs de
  macOS/Windows/respaldo devuelven None) e historiales acotados de
  WidgetState para las tasas agregadas de lectura/escritura de disco y la
  carga media.
- `CpuInfo.frequency`, `.governor`, `.name` (provider.rs) y otras métricas
  recopiladas (state, run_time, threads, open files, disk bytes, exe_path,
  cmd, cmd_full, parent_pid) siguen fluyendo por el snapshot para los widgets
  y los plugins.
- Widgets densos: las cajas escalan los gráficos a toda la altura; vista de
  temperatura por núcleo de cpu (`show_temp`); fila de memoria disponible;
  gráficos braille duales de varias filas para network/disk_io; nuevos
  widgets `summary` y `sensors` (ambos packs); presets `detail_*`
  reconstruidos como páginas de monitor completo sin filas huérfanas en los
  tamaños habituales (reglas de teselado documentadas).

### Presets, chrome y extras de layout
- Los tres extras de preset se llaman `detail_*` (nombres de fichero
  `detail_dashboard`, `detail_network`, `detail_processes`; nombres visibles
  `Detail Dashboard`, `Detail Network`, `Detail Processes`). Superposición de
  ayuda, docs, tests y comentarios actualizados; versión de semilla subida de
  3 → 4 para que las instalaciones existentes vuelvan a sembrar las plantillas
  de layout renombradas (los ficheros sembrados antiguos se dejan intactos,
  según la política de nunca-sobrescribir).
- Presets de layout como extras (DR-UX6): el kernel incrusta los tres layouts
  de preset de referencia de `xtop-cli/layouts` después de los siete layouts
  ligados a modos; la tecla de ciclo de layout los alcanza en orden de fichero
  y vuelve al inicio, la paleta de comandos los lista por nombre, y la siembra
  de assets del primer arranque los copia como plantillas editables (versión
  de semilla 2 → 3).
- El documento de diseño del ciclo de UX se reestructura en `docs/design.md`:
  una declaración neutral de las propias reglas de diseño de xtop (roles de
  tema, conjuntos de glifos, opciones de visualización por widget, respaldos
  de ancho mínimo, reglas de color de gráficos, funcionalidades diferidas),
  con las claves de opción reconocidas por widget referenciadas de forma
  cruzada a los docs del repo de widgets. Todos los enlaces actualizados.
- Pulido del chrome del kernel (arrastre de UX5, huecos cerrados): la
  superposición de búsqueda dibuja ahora su borde con el conjunto de glifos
  configurado `style.borders`, igual que los popups de ayuda y paleta; los
  títulos conservan el rol accent, los separadores el rol dim, y no quedan
  bordes de doble línea fijos en el chrome del kernel.
- El ciclo de dirección de ordenación y las opciones de visualización por
  widget se arrastran sin cambios desde el mismo ciclo; los cambios de
  renderizado del lado de los widgets (lenguaje visual v2) aterrizan en las
  notas del changelog del repo de widgets.

### Ordenación de procesos, paleta de comandos, colores de rol
- Dirección de ordenación de procesos: la tecla de ordenación (`s`,
  configurable) alterna entre invertir el orden en la columna actual
  (arranque por defecto: CPU% descendente, sin cambios) y avanzar a la
  siguiente columna (CPU% → Mem → PID → Name), que empieza descendente —
  una pulsación invierte `▲`/`▼`, la siguiente pulsación avanza. El orden
  realmente renderizado respeta la dirección, y `process_sort_desc()` (nuevo
  método aditivo de `WidgetState`, por defecto `false`) permite al widget de
  procesos dibujar el marcador de columna.
- La entrada "Sort" de la paleta muestra la columna actual con su marcador de
  dirección.
- Chrome del kernel con colores de rol (DR-UX3): nuevos accesores de rol de
  tema (`accent()` = ranura 6, `dim()` = ranura 8, documentados en
  `docs/colors.md`); la superposición de ayuda y los popups de búsqueda/paleta
  usan títulos/bordes accent, separadores dim y el conjunto de glifos
  `style.borders` configurado (la ayuda ya no fija bordes de doble línea); los
  medidores de la vista mínima conservan sus colores de rol con los roles
  documentados.
- Texto de la superposición de ayuda actualizado: se listan el comportamiento
  de dirección de ordenación y los layouts de preset; la sección "Layouts"
  refleja modos → presets → layouts de usuario.

### Externalización del ecosistema (ciclo monocrate completado)
- El kernel es ahora un host fino sobre el ecosistema externalizado. Consume
  los crates de contrato de `xtop-cli/api` (`xtop-plugin-api`,
  `xtop-widget-api`, `xtop-extension-api`), los packs de widgets de
  `xtop-cli/widgets`, los layouts de `xtop-cli/layouts`, el plugin samurai de
  `xtop-cli/plugins` y la extensión MCP de `xtop-cli/extensions` como
  dependencias git flotantes con feature flags opcionales.
- Eliminado el resto muerto y sin compilar `src/commands/plugins_dir_tmp/`
  del layout pre-monocrate. (Ruta escrita en scripts/audit.sh como guarda de
  ausencia.)
- `rust-version = "1.87"` declarado.

### CI solo local
- El flujo de CI de GitHub Actions (`.github/workflows/ci.yml`) se ha
  eliminado: el bloqueo es solo local (`scripts/ci.sh`, `scripts/audit.sh`) y
  no se volverá a habilitar hasta que el pipeline de releases esté 100%
  listo.

### Consolidación de contratos
- Eliminado `config::AlertThresholds`: la configuración persistida usa ahora
  `xtop_plugin_api::AlertThresholds` directamente (claves JSON idénticas
  `cpu_high`/`mem_high`/`disk_high`; valores por defecto 90/90/90 construidos
  en la capa de configuración). Código puente de marshalling manual eliminado
  de `plugins/host.rs` y `state/widget_state.rs`.
- Los registros de widgets de plugins usan `xtop_plugin_api::PluginWidget`;
  el alias duplicado `PluginWidgetFn` en `ui/layout/engine.rs` ha
  desaparecido.
- Restos de Docker eliminados (asignación `dockers: vec![]`, forwarding
  compuesto de `docker_info`) — el modelo de api ya no lleva datos de Docker.
- Las lecturas del contexto de plugin están restringidas por capacidad y son
  de tipo `Result` en el upstream; consumidores adaptados.

### Temas
- `miami` ya está incrustado y sembrado como los otros 11 temas (se
  distribuyen 12 ficheros de tema JSONC, todos en `DEFAULT_THEMES`); versión
  de semilla subida a "2" para que las instalaciones existentes reciban la
  nueva plantilla.
- Documentación y recuentos de temas corregidos en todas partes (12 temas;
  `x` compilado como respaldo de arranque).
- `theme::themes_dir()` enruta por el `config::config_dir()` consciente de la
  plataforma, así que los temas viven junto a `config.json` y los layouts
  también en macOS/Windows.

### Actualización de dependencias
- ratatui `0.29 -> 0.30.2` (API builder `Layout::vertical`/`Layout::horizontal`);
  crossterm alineado con el backend de ratatui (un único `crossterm 0.29` en
  el grafo vía `ratatui-crossterm`).

### Funcionalidades nuevas
- Los nombres de widget desconocidos en el layout activo producen una
  advertencia única en stderr por nombre (`xtop: layout '<layout>' references
  unknown widget '<name>'`).
- La feature opcional `effects` (apagada por defecto) cablea el
  `xtop-effect-fade` integrado a través de la clave de config `effect`
  ("fade" activa el fundido de entrada de 500 ms; ausente/desconocido lo
  desactiva). Las compilaciones sin la feature no arrastran dependencias
  extra.

### Docs y tubería de releases
- `docs/` refrescado: claves de configuración, arquitectura de plugins
  (plugins como crates separados, comportamiento real de
  `plugin list|install|scaffold`, extensión MCP), estado del RFC multi-repo,
  recuentos de features/temas; `colors.md` movido bajo `docs/`.
- Tabla de roles de la paleta de `docs/colors.md` corregida según el uso real
  del código (las ranuras 4/5 son el par lectura/escritura RX/TX, no
  "storage/TX"); opciones de visualización por widget documentadas en
  `docs/customization.md`; recuentos/ciclos de layouts actualizados en los
  docs.
- `install.sh` VERSION sincronizado con la versión del crate; eliminadas
  las afirmaciones de build-dep de OpenSSL (el crate no tiene dependencia
  openssl); comentario placeholder de `install.ps1` eliminado.
- `ROADMAP.md` del kernel sincronizado con el estado implementado (fases 4-6
  y los elementos de refactor R2/R3); `scripts/audit.sh` ampliado con las
  guardas de directorio muerto y de semillas de temas.
- Versión del crate fijada a `0.1.0` (`VERSION` del instalador sincronizado)
  según la política de versiones del ecosistema: mantenerse temprano, sin más
  subidas.

### Hosts de widgets en tiempo de ejecución (opt-in)
- Nuevas features opcionales `plugin-wasm` (widgets `.wasm` en sandbox vía wasmi)
  y `plugin-external` (un proceso auxiliar por widget sobre JSON delimitado por
  líneas); ambas no son por defecto y están ausentes del conjunto `default`, así
  que el sistema de plugins/packs compilados y una compilación normal quedan
  intactos. Los widgets en tiempo de ejecución se registran por la ruta de
  widgets de plugins (precedencia sobre cualquier pack), se descubren en
  `<config dir>/wasm/` y `<config dir>/external/` (`XTOP_WASM_DIR` /
  `XTOP_EXTERNAL_DIR`) y se referencian en los layouts por el `name` del
  manifest.
- Los hosts y los crates compartidos viven en `xtop-cli/plugins`
  (`xtop-plugin-wasm`, `xtop-plugin-external`, `xtop-wasm-contract`,
  `xtop-widget-replay`, `xtop-wasm-guest`) y se consumen como dependencias
  git, de modo que un clon limpio compila sin checkouts hermanos.
- Los instaladores pueden habilitar los hosts:
  `install.sh --with-runtime-widgets` e `install.ps1 -RuntimeWidgets` pasan
  `--features plugin-wasm,plugin-external` a la compilación; la instalación
  por defecto no cambia.
- `--all-features` ahora habilita también los hosts en tiempo de ejecución
  (wasmi más lanzamiento de procesos); `docs/installation.md` lo indica.
- Docs: `docs/customization.md` y `docs/plugin.md` incorporan una sección
  "Runtime Widgets"; los modos de integración de `docs/multi-repo.md` quedan
  actualizados. La justificación se registra como ADR-001 en el repo plugins
  (`plugins/docs/decisions.md`).

### Cambio de tema desde la CLI
- `xtop --ct <theme>` cambia el tema activo desde la línea de comandos y lo
  persiste en `config.json`; una instancia en ejecución sigue el cambio en vivo
  (el bucle de la TUI sondea el tema persistido en los límites de tick), de modo
  que herramientas externas de cambio de tema, como un conmutador de temas de
  Hyprland, pueden dirigirlo sin IPC. Los nombres desconocidos fallan con la
  lista de temas disponibles (`src/commands/theme.rs`, `docs/usage.md`,
  `docs/customization.md`).

## Historial anterior

### [0.0.1] - 2026-06-18

#### Config: Persistencia de Layouts Personalizados
- `Config` ahora tiene campo `layout_name` que almacena el nombre del layout seleccionado (soporta layouts mas alla de los 7 built-in `LayoutMode`)
- En configuraciones existentes, `layout_name` es opcional (`#[serde(default)]`) y se usa como respaldo `layout_mode`
- `save_config` guarda el nombre del layout actual por su indice en `layout_defs`, permitiendo restaurar layouts personalizados al reiniciar
- `AppState::new` prioriza `config.layout_name` si no es vacio, con fallback a `layout_index_from_mode`
- Config se guarda automaticamente al seleccionar tema o layout desde la paleta de comandos

#### Paleta de Comandos: Soporte macOS
- Agregada ruta directa para `ctrl+p` en el bucle de eventos, independiente del sistema de keybindings (soluciona problemas donde crossterm reporta la tecla con distinto casing o el keybinding no se resuelve)
- `key_event_to_str` aplica `to_ascii_lowercase()` al caracter cuando Ctrl esta activo, normalizando `"ctrl+P"` a `"ctrl+p"`
- Agregado `"ctrl+P"` como variante alternativa en el keybinding por defecto
- Debug output de teclas en compilaciones debug (`cargo build` sin `--release`) para diagnosticar problemas: `[key] 'ctrl+p'`

#### Plugins: Seguridad y Arquitectura
- `PluginContext` ahora verifica capabilities antes de ejecutar acciones sensibles: `kill_process`, `set_alert_thresholds`, `set_theme_by_name`, `set_layout_by_name`, `set_update_interval` requieren `KillProcesses` o `ModifyConfig` segun corresponda
- `PluginCapability::Custom` migrado de `&'static str` a `String` para flexibilidad
- `PluginManifest` usa `String` en vez de `&'static str`, permitiendo plugins que generen metadata dinamicamente
- `#[non_exhaustive]` agregado a `PluginCapability` para evolucion segura del enum

#### PluginManager: Robustez
- `with_plugin_manager_mut()` reemplaza el patron inseguro `take()` + `Some()` que podia perder el manager si una ruta de error no lo restauraba. Todos los callers migrados: `on_tick`, manejo de teclas, shutdown, y MCP server
- `register()` ahora devuelve `Result<(), PluginError>` en vez de `Result<(), String>`, consistente con el resto del sistema
- Metodo `build_context()` elimina la duplicacion de construccion de `PluginContext` en 5 metodos distintos
- `data_dir` del plugin ahora apunta al directorio del plugin (`plugins/<id>/`), no a `plugins/<id>/config.json`

#### Capabilities: Validacion Real
- `collect_widgets()` solo acepta widgets si el plugin declara `RenderWidgets`
- `collect_data_providers()` solo acepta providers si el plugin declara `ReadSystemInfo`
- `PluginContext` inyecta las capabilities declaradas y verifica en cada metodo sensible

#### MCP Server
- Migrado de `take()`/`Some()` a `with_plugin_manager_mut()` para seguridad
- Eliminado doble `tick_all()` innecesario en el handler de herramientas

#### Sistema de Providers
- `SystemDataProvider` ahora tiene metodo `add_extras()` con default no-op, eliminando la necesidad de `downcast_mut::<CompositeProvider>()`
- `kill_process()` verifica que el UID del proceso coincida con el usuario actual antes de enviar SIGTERM
- Limite de procesos configurable via `SysinfoProvider::max_processes` (default 200)
- Eliminados `NoopBatteryProvider`, `NoopGpuProvider`, `NoopDockerProvider` — codigo muerto no utilizado

#### Sentinel: Calidad de Datos
- Migracion completa de construccion manual de JSON (`format!` con strings escapados) a `serde_json::json!()` — elimina riesgo de inyeccion JSON y corrupcion por caracteres especiales

#### TUI
- `LayoutConstraint::Fill` mapeado correctamente a `ratatui::Constraint::Fill(1)` en vez de `Min(0)`

#### Infraestructura
- `config_dir()` centralizada en `xtop_core::infrastructure::config::config_dir()` — eliminada duplicacion en 5 modulos
- CI workflow creado en `.github/workflows/ci.yml`: `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test`

### [0.2.0] - 2026-06-03

#### Refactorizacion Total del Proyecto
- Migrado a workspace multi-crate: `xtop-core`, `xtop-tui`, `xtop-cli`
- Eliminado el monolito `src/` — ahora cada capa vive en su propio crate
- Eliminadas 5 dependencias muertas: `serde`, `serde_json`, `clap`, `chrono`, `tokio` (se redujo de ~84 a ~55 crates)
- Eliminado codigo muerto: `InputMode`, `show_help`, `swap_history`, `process_table_state`, `graph_colors()`
- Eliminados todos los `#[allow(dead_code)]`

#### Nueva Arquitectura Hexagonal
- Capa de Dominio (`xtop-core/domain/`): modelos de datos puros + trait `SystemDataProvider`
- Capa de Aplicacion (`xtop-core/application/`): `AppState`, `MetricsHistory` (con `VecDeque`), `LayoutMode`, `EffectiveLayout`
- Capa de Infraestructura (`xtop-core/infrastructure/`): `SysinfoProvider`, `theme_loader`, `config`, providers stub
- Capa de Presentacion (`xtop-tui/`): terminal, render widgets separados, format helpers
- Binary (`xtop-cli/`): entry point con inyeccion de dependencias

#### Layout Responsive
- `detect_effective_layout(width, height, mode)` adapta el layout automaticamente:
  - **Dashboard** (>100x30): layout completo 2-columnas
  - **Compact** (>80x24): mas compacto
  - **Vertical** (<80): todo apilado
  - **Minimal** (<60 ancho o <18 alto): solo CPU + Mem + procesos
  - **Too Small** (<40x8): mensaje de advertencia

#### Nuevos Layouts (7 modos, ciclo con `l`)
| Modo | Descripcion |
|------|-------------|
| Dashboard | Default, 2-columnas con graficos |
| Vertical | Apilado, para terminales estrechas |
| Horizontal | 4 columnas: CPU/Mem/Storage/Network |
| CPU Focus | CPU grande + procesos |
| Memory Focus | Memoria grande con chart + procesos |
| Network Focus | Network + Disk I/O lado a lado + procesos |
| Process Focus | Stats pequenos + procesos maximizados |

#### Full Screen (`f` / `F`)
- `f` activa/desactiva modo fullscreen
- `F` cicla entre widgets (CPU, Memory, Storage, Network, Processes, Disk I/O, GPU, Battery, salir)
- Widget seleccionado ocupa toda la terminal (menos header)

#### Busqueda de Procesos (`/`)
- Filtrado en tiempo real por nombre de proceso
- `Enter` confirma el filtro, `Esc` cancela, `Backspace` borra
- Overlay centrado con indicador `/query_`

#### Ayuda en Pantalla (`?`)
- Muestra todas las keybindings disponibles
- Cierra con `Esc` o `?` otra vez

#### Nuevas Metricas
- **Disk I/O**: velocidad de lectura/escritura por disco (bytes/s) con widget dedicado
- **Per-interface Network**: RX/TX y velocidad por interfaz de red
- **GPU**, **Battery**, **Docker** stubs preparados para implementacion futura

#### Alertas por Threshold
- **CPU > 90%**: color cambia a rojo
- **Memoria > 90%**: color rojo + icono de advertencia en el titulo
- Thresholds configurables en `AlertThresholds` (cpu_high, mem_high, disk_high)

#### Mejoras de Codigo
- `Vec` + `remove(0)` reemplazado por `VecDeque` con `pop_front()` (O(1))
- Helper `format_bytes()` elimina repeticion de `1024.0 / 1024.0 / 1024.0`
- Helper `format_uptime()` para formato legible de tiempo activo
- `MetricsHistory::set_max_points()` para configurar puntos del historico

#### Configuracion Persistente
- `~/.config/xtop/config.json`: guarda tema, layout, intervalo, history_points, alerts
- `~/.config/xtop/themes/*.json`: temas personalizados por el usuario
- Guardado automatico al salir con `q`
- Temas built-in (13) se fusionan con temas personalizados

#### Tests
- 39 tests unitarios (de 0): layout detection, history, themes, format helpers, config
- CI workflow `.github/workflows/ci.yml`: check, fmt, clippy, test, build

#### Keybindings Completos
| Tecla | Accion |
|-------|--------|
| `q` | Salir (guarda config) |
| `?` | Ayuda |
| `t` / `T` | Siguiente/anterior tema |
| `l` | Siguiente layout |
| `f` / `F` | Toggle fullscreen / ciclar widget |
| `/` | Buscar procesos |
| `Esc` | Cancelar busqueda / cerrar ayuda |

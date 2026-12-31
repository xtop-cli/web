<h1>Características</h1>

<p>Desglose detallado de las capacidades de monitorización e interfaz de xtop.</p>

<hr>

<h2 id="headless-cli">CLI headless</h2>

<ul>
  <li><code>xtop status</code> imprime una instantánea puntual del sistema, incluida la E/S de disco; <code>--json</code> emite un esquema estable.</li>
  <li><code>xtop status &lt;section&gt;</code> da una respuesta rápida y enfocada: <code>cpu</code>, <code>memory</code>/<code>ram</code>, <code>swap</code>, <code>load</code>, <code>uptime</code>, <code>disks</code>, <code>disk-io</code>, <code>network</code>, <code>battery</code> o <code>gpu</code>.</li>
  <li><code>xtop processes</code> imprime una lista de procesos ordenable y filtrable con salida JSON opcional.</li>
  <li><code>xtop watch</code> repite la instantánea con un intervalo configurable y puede emitir JSON Lines.</li>
  <li><code>xtop info</code> y <code>xtop doctor</code> informan sobre compilación, rutas, assets y requisitos locales sin abrir la TUI.</li>
  <li><code>xtop completions</code> imprime completions para bash, zsh, fish o PowerShell.</li>
</ul>

<hr>

<h2 id="system-monitoring">Monitorización del sistema</h2>

<h3 id="cpu">CPU</h3>

<ul>
  <li>Porcentaje de uso por núcleo y por hilo, mostrado como medidores horizontales.</li>
  <li>Lectura de temperatura máxima de CPU cuando hay sensores hardware disponibles.</li>
  <li>Barras codificadas por color que indican visualmente los niveles de carga.</li>
</ul>

<h3 id="memory">Memoria</h3>

<ul>
  <li>Medidor de uso de RAM que muestra la usada, la total y el porcentaje.</li>
  <li>Medidor de uso de Swap.</li>
  <li>Gráfico de líneas histórico que sigue el uso de RAM a lo largo del tiempo.</li>
  <li>Número de puntos de datos históricos configurable.</li>
</ul>

<h3 id="network">Red</h3>

<ul>
  <li>Seguimiento en tiempo real de la subida (TX) y la descarga (RX) por interfaz de red.</li>
  <li>Datos totales transferidos mostrados junto a las velocidades de transferencia actuales.</li>
</ul>

<h3 id="storage">Almacenamiento</h3>

<ul>
  <li>Medidores de uso de disco por punto de montaje con espacio usado, disponible y total.</li>
  <li>Barras de porcentaje visuales para cada sistema de ficheros montado.</li>
</ul>

<h3 id="disk-io">E/S de disco</h3>

<ul>
  <li>Seguimiento de la velocidad de lectura y escritura por dispositivo de disco.</li>
  <li>Mostrado en bytes por segundo con escalado automático de unidades.</li>
</ul>

<h3 id="processes">Procesos</h3>

<ul>
  <li>Lista desplazable de procesos en ejecución ordenados por uso de CPU.</li>
  <li>Filtro de búsqueda en vivo por nombre de proceso.</li>
  <li>Barra de comandos (<code>/</code> o <code>ctrl+p</code>) con páginas Themes, Layouts, Plugins y Processes; los plugins se pueden habilitar/deshabilitar y la elección persiste.</li>
  <li>Muestra nombre de proceso, uso de CPU y uso de memoria.</li>
  <li>Los campos de proceso no disponibles se renderizan como <code>?</code> en la TUI (usuario, línea de comandos y ruta del ejecutable cuando el SO no los expone, p. ej. procesos protegidos de Windows o procesos de otros usuarios sin privilegios); la tabla headless muestra <code>-</code> para un usuario ausente, y el estado de proceso de Windows queda vacío porque sinf no lo expone.</li>
</ul>

<h3 id="gpu">GPU</h3>

<ul>
  <li>Medidores de uso de GPU: datos reales en Linux (NVIDIA mediante <code>nvidia-smi</code>, AMD/Intel mediante <code>/sys/class/drm</code>); NVIDIA también se detecta mediante <code>nvidia-smi</code> en macOS y Windows. Las GPU AMD/Intel y las GPU de Apple no exponen una API pública de utilización, así que el widget queda vacío para ellas (sin lecturas fabricadas).</li>
</ul>

<h3 id="battery">Batería</h3>

<ul>
  <li>Medidores de nivel de carga de la batería: datos reales en Linux (<code>/sys/class/power_supply</code>), macOS (<code>pmset</code>) y Windows (<code>GetSystemPowerStatus</code>, batería agregada). Las máquinas sin batería muestran el estado vacío honesto.</li>
</ul>

<hr>

<h2 id="theming">Temas</h2>

<ul>
  <li>12 esquemas de color: el tema base <code>x</code> está embebido; los otros ficheros JSONC son assets del catálogo que se instalan con <code>xtop theme download &lt;name&gt;</code>.</li>
  <li>Temas personalizados como ficheros JSONC con par explícito background/foreground y una paleta de 16 colores hex (los ficheros legacy de solo 16 slots siguen cargando).</li>
  <li>Temas siempre legibles: cada tema se normaliza por contraste al cargar (suelos WCAG para roles de texto y marcas, UX8.2); los ficheros distribuidos permanecen canónicos.</li>
  <li>Cambio instantáneo de tema con <kbd>t</kbd> (siguiente) y <kbd>T</kbd> (anterior).</li>
  <li>Referencia de paletas en <a href="colors.md">colors.md</a>.</li>
</ul>

<hr>

<h2 id="layouts">Layouts</h2>

<ul>
  <li>Modos y presets de layout: el layout nativo <code>Base</code> está embebido; los layouts de modo (incluido <code>Dashboard</code>) y los presets <code>Detail Dashboard</code>, <code>Detail Network</code> y <code>Detail Processes</code> son assets del catálogo que se instalan con <code>xtop layout download &lt;name&gt;</code>.</li>
  <li>Pack de widgets nativo: <code>base</code> junto a los renderers históricos <code>header</code>, <code>cpu</code>, <code>memory</code>, <code>storage</code>, <code>network</code>, <code>processes</code>, <code>summary</code>, <code>disk_io</code> y <code>sensors</code> se compilan en el kernel como Rust plano, de modo que los layouts del catálogo y de usuario que usan esos nombres se renderizan sin WASM.</li>
  <li>Layouts personalizados como ficheros JSONC con un árbol recursivo de splits/widgets; cada instancia de widget puede llevar un objeto <code>options</code> (base de CPU, núcleos, interfaces, ...) definido por el fichero de layout.</li>
  <li>Modo de pantalla completa para cualquier widget con <kbd>f</kbd>.</li>
  <li>Diseño responsivo que se adapta automáticamente al ancho y alto de la terminal.</li>
  <li>Layout de respaldo mínimo para terminales muy pequeñas.</li>
</ul>

<hr>

<h2 id="alert-thresholds">Umbrales de alerta</h2>

<ul>
  <li>Avisos visuales cuando el uso de CPU, memoria o disco supera los límites configurables.</li>
  <li>Cambios de color a rojo e indicadores de aviso en los títulos de los widgets.</li>
</ul>

<hr>

<h2 id="persistence">Persistencia</h2>

<ul>
  <li>El tema, el layout, el intervalo de actualización, los puntos de histórico, los umbrales de alerta y el estilo de glifos actuales se guardan automáticamente al salir.</li>
  <li>La configuración se almacena como <code>config.json</code> en el directorio de configuración de la plataforma: <code>~/.config/xtop/</code> en Linux, <code>~/Library/Application Support/xtop/</code> en macOS, <code>%APPDATA%\xtop</code> en Windows.</li>
</ul>

<hr>

<h2 id="extensibility">Extensibilidad</h2>

<ul>
  <li>Los plugins, widgets runtime, extensiones y efectos son addons que se instalan con los grupos tipados <code>xtop plugin|widget|extension|effect install</code>; la compilación base no enlaza ninguna de sus crates de implementación.</li>
  <li>Los widgets runtime son sobrescrituras opcionales, no necesarias para los layouts históricos: la capa proveedora opcional <code>wasm</code> ejecuta addons de widget <code>wasm_v1</code> e invitados <code>runtime: wasm</code> como módulos <code>.wasm</code> en sandbox (wasmi, límites de fuel y memoria), mientras que los addons de plugin y efecto se ejecutan como procesos auxiliares JSON delimitados por líneas. El kernel no enlaza wasmi; sin la capa proveedora esos invitados se omiten con una indicación de <code>xtop layer install wasm</code>. Los widgets runtime se registran por la ruta de plugins, mantienen precedencia sobre el pack nativo compilado y se referencian en los layouts por nombre — consulta <a href="customization.md#runtime-widgets">customization.md</a>.</li>
  <li>Las capas son capacidades instalables separadas de los addons: <code>xtop layer install|list|use|remove|info|run|config</code> y comandos directos <code>xtop &lt;layer&gt; ...</code>; la capa integrada <code>system</code> mantiene el pack nativo y los layouts JSONC, y las capas externas como <code>net</code> y <code>dev</code> renderizan escenas continuas y responsivas (<code>Split</code>, <code>Panel</code>, <code>Text</code>, <code>Gauge</code>, <code>Bar</code>, <code>Sparkline</code>, <code>Chart</code>, <code>Table</code>, <code>ProcessTable</code>, <code>Widget</code> más un escape <code>Draw</code> controlado) con acciones, esquemas de configuración y <code>--help</code> en inglés en cada nivel.</li>
  <li>Herramientas externas de temas pueden cambiar el tema activo con <code>xtop --change-theme &lt;theme&gt;</code>; las instancias en ejecución siguen el cambio persistido dentro de un tick.</li>
</ul>

<hr>

<p align="center">
  <a href="../README.md">Volver al README</a>
</p>

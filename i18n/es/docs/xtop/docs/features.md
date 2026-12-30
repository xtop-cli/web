<h1>Características</h1>

<p>Desglose detallado de las capacidades de monitorización e interfaz de xtop.</p>

<hr>

<h2 id="headless-cli">CLI headless</h2>

<ul>
  <li><code>xtop status</code> imprime una instantánea puntual del sistema, incluida la E/S de disco; <code>--json</code> emite un esquema estable.</li>
  <li><code>xtop status &lt;section&gt;</code> responde a una consulta concreta: <code>cpu</code>, <code>memory</code>/<code>ram</code>, <code>swap</code>, <code>load</code>, <code>uptime</code>, <code>disks</code>, <code>disk-io</code>, <code>network</code>, <code>battery</code>, <code>gpu</code>, <code>routes</code> o <code>dns</code>.</li>
  <li><code>xtop processes</code> imprime una lista de procesos ordenable y filtrable con salida JSON opcional.</li>
  <li><code>xtop watch</code> repite la instantánea con un intervalo configurable y puede emitir JSON Lines.</li>
  <li><code>xtop hardware</code> y <code>xtop connections</code> exponen el inventario hardware y los sockets abiertos.</li>
  <li><code>xtop info</code> y <code>xtop doctor</code> informan sobre compilación, rutas, assets y requisitos locales sin abrir la TUI.</li>
  <li><code>xtop completions</code> imprime completions para bash, zsh, fish o PowerShell.</li>
</ul>

<hr>

<h2 id="system-monitoring">Monitorización del sistema</h2>

<h3 id="cpu">CPU</h3>

<ul>
  <li>Porcentaje de uso por núcleo y por hilo, mostrado como medidores horizontales.</li>
  <li>Temperatura máxima de la CPU, governor y potencia del paquete cuando el hardware lo expone.</li>
  <li>Barras codificadas por color que indican visualmente los niveles de carga.</li>
</ul>

<h3 id="memory">Memoria</h3>

<ul>
  <li>Medidor de uso de RAM que muestra la usada, la total y el porcentaje.</li>
  <li>Medidor de uso de Swap.</li>
  <li>Gráfico de líneas histórico que sigue el uso de RAM a lo largo del tiempo.</li>
  <li>Número de puntos de datos históricos configurable; caché de páginas, buffers y presión PSI cuando están disponibles.</li>
</ul>

<h3 id="network">Red</h3>

<ul>
  <li>Seguimiento en tiempo real de la subida (TX) y la descarga (RX) por interfaz de red.</li>
  <li>Datos totales transferidos, MAC, IPs y SSID/señal wireless cuando están disponibles.</li>
</ul>

<h3 id="storage">Almacenamiento</h3>

<ul>
  <li>Medidores de uso de disco por punto de montaje con espacio usado, disponible y total.</li>
  <li>Tipo de disco, inodos, particiones y salud SMART cuando la plataforma los expone.</li>
</ul>

<h3 id="disk-io">E/S de disco</h3>

<ul>
  <li>Seguimiento de la velocidad de lectura y escritura por dispositivo de disco.</li>
  <li>Mostrado en bytes por segundo con escalado automático de unidades.</li>
</ul>

<h3 id="processes">Procesos</h3>

<ul>
  <li>Lista desplazable de procesos con búsqueda en vivo, ordenación por CPU/Memoria/PID/Nombre y conmutación de dirección ▲/▼.</li>
  <li>La vista JSON incluye E/S por proceso, prioridad, contexto de seguridad, cgroups, uso TCP y namespaces cuando sinf los proporciona.</li>
  <li>La barra de comandos (<code>/</code> o <code>ctrl+p</code>) incluye páginas de Themes, Layouts, Plugins, Addons, Effects, Widgets y Processes; los plugins se pueden habilitar/deshabilitar y la elección persiste.</li>
</ul>

<h3 id="gpu">GPU</h3>

<ul>
  <li>Medidores de uso de GPU: datos reales en Linux (NVIDIA mediante <code>nvidia-smi</code>, AMD/Intel mediante <code>/sys/class/drm</code>); NVIDIA también se detecta mediante <code>nvidia-smi</code> en macOS y Windows. Las GPU AMD/Intel y las de Apple sin API pública de utilización quedan vacías (sin lecturas inventadas).</li>
</ul>

<h3 id="battery">Batería</h3>

<ul>
  <li>Nivel de carga con sondas reales en Linux (<code>/sys/class/power_supply</code>), macOS (<code>pmset</code>) y Windows (<code>GetSystemPowerStatus</code>, batería agregada). Las máquinas sin batería muestran un estado vacío honesto.</li>
</ul>

<hr>

<h2 id="theming">Temas</h2>

<ul>
  <li>12 esquemas de color: el tema base <code>x</code> está embebido; los otros ficheros JSONC son assets del catálogo que se instalan con <code>xtop theme download &lt;name&gt;</code>.</li>
  <li>Temas personalizados como ficheros JSONC con par explícito background/foreground y una paleta de 16 colores hex (los ficheros legacy de solo 16 slots siguen cargando).</li>
  <li>Todos los temas se normalizan por contraste al cargar (suelos WCAG para texto y roles de marca); los ficheros distribuidos no se reescriben.</li>
  <li>Cambio instantáneo de tema con <kbd>t</kbd> (siguiente) y <kbd>T</kbd> (anterior).</li>
</ul>

<hr>

<h2 id="layouts">Layouts</h2>

<ul>
  <li>El layout nativo <code>Base</code> está embebido; los layouts de modo (incluido <code>Dashboard</code>) y los presets <code>Detail Dashboard</code>, <code>Detail Network</code> y <code>Detail Processes</code> son assets del catálogo que se instalan con <code>xtop layout download &lt;name&gt;</code>.</li>
  <li>Layouts personalizados como ficheros JSONC con un árbol recursivo de splits/widgets; cada instancia de widget puede llevar un objeto <code>options</code> (base de CPU, núcleos, interfaces, ...) definido por el fichero de layout.</li>
  <li>Modo de pantalla completa para cualquier widget con <kbd>f</kbd>.</li>
  <li>Diseño responsivo que se adapta automáticamente al ancho y alto de la terminal, con fallback mínimo para terminales muy pequeñas.</li>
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
  <li>Plugins, widgets, extensiones y efectos son addons runtime; la compilación base no enlaza ninguna crate de implementación del ecosistema.</li>
  <li>Los widgets runtime son addons, no packs compilados: el helper externo <code>xtop-wasm-host</code> ejecuta addons de widget como módulos <code>.wasm</code> en sandbox (wasmi, límites de fuel y memoria), mientras que los addons de plugin/effect/extension son procesos auxiliares JSON delimitados por líneas. El kernel no enlaza wasmi; descubre el helper mediante <code>XTOP_WASM_HOST</code>, junto a <code>xtop</code> o en <code>PATH</code>, y omite los widgets WASM si falta. Los widgets runtime se registran por la ruta de plugins, mantienen precedencia sobre el renderer interno y se referencian en los layouts por nombre — consulta <a href="customization.md#runtime-widgets">customization.md</a>.</li>
  <li>Los addons se gestionan con <code>xtop addon</code> o con los grupos tipados <code>xtop plugin|effect|widget|extension install|list|remove</code>; <code>install</code> acepta una ruta/URL git posicional o <code>--binary --manifest</code> y nunca edita el código del kernel ni <code>Cargo.toml</code>.</li>
  <li>Herramientas externas pueden cambiar el tema activo con <code>xtop --change-theme &lt;theme&gt;</code>; las instancias en ejecución siguen el cambio persistido dentro de un tick.</li>
</ul>

<hr>

<p align="center">
  <a href="../README.md">Volver al README</a>
</p>

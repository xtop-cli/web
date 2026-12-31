<h1>Uso</h1>

<hr>

<h2 id="table-of-contents">Índice</h2>

<ul>
  <li><a href="#keybindings">Keybindings</a></li>
  <li><a href="#modules">Módulos</a></li>
  <li><a href="#help-overlay">Superposición de ayuda</a></li>
  <li><a href="#command-palette">Barra de comandos</a></li>
  <li><a href="#full-screen-mode">Modo de pantalla completa</a></li>
  <li><a href="#responsive-layouts">Layouts adaptativos</a></li>
  <li><a href="#command-line-commands">Comandos de terminal</a></li>
</ul>

<hr>

<h2 id="keybindings">Keybindings</h2>

<table>
  <thead>
    <tr>
      <th>Tecla</th>
      <th>Acción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><kbd>q</kbd></td>
      <td>Salir de la aplicación (guarda la configuración)</td>
    </tr>
    <tr>
      <td><kbd>?</kbd></td>
      <td>Alternar la superposición de ayuda</td>
    </tr>
    <tr>
      <td><kbd>t</kbd></td>
      <td>Siguiente tema de color</td>
    </tr>
    <tr>
      <td><kbd>T</kbd></td>
      <td>Tema de color anterior</td>
    </tr>
    <tr>
      <td><kbd>l</kbd></td>
      <td>Siguiente layout (recorre los layouts instalados: el <code>Base</code> embebido y luego los modos/presets/ficheros personalizados)</td>
    </tr>
    <tr>
      <td><kbd>f</kbd></td>
      <td>Alternar el modo de pantalla completa del widget actual</td>
    </tr>
    <tr>
      <td><kbd>F</kbd></td>
      <td>Recorrer el foco de pantalla completa por todos los widgets disponibles</td>
    </tr>
    <tr>
      <td><kbd>/</kbd> / <kbd>ctrl+p</kbd></td>
      <td>Abrir la barra de comandos</td>
    </tr>
    <tr>
      <td><kbd>ctrl+f</kbd></td>
      <td>Filtrar procesos</td>
    </tr>
    <tr>
      <td>Click</td>
      <td>Abrir la barra de comandos; clic en una fila para ejecutar/seleccionar; rueda para navegar</td>
    </tr>
    <tr>
      <td><kbd>Enter</kbd></td>
      <td>Confirmar el filtro / seleccionar comando</td>
    </tr>
    <tr>
      <td><kbd>Backspace</kbd></td>
      <td>Borrar un carácter / volver a la página anterior</td>
    </tr>
    <tr>
      <td><kbd>Esc</kbd></td>
      <td>Cancelar la búsqueda / cerrar la barra de comandos o la ayuda</td>
    </tr>
  </tbody>
</table>

<hr>

<h2 id="modules">Módulos</h2>

<ol>
  <li>
    <p><strong>Header</strong> -- Muestra el tiempo de actividad del sistema, la carga media, el nombre del tema actual y el modo de layout activo.</p>
  </li>
  <li>
    <p><strong>CPU</strong> -- Barras de uso horizontales para cada núcleo de la CPU. Si hay sensores de hardware disponibles, muestra la temperatura máxima de la CPU.</p>
  </li>
  <li>
    <p><strong>Memory</strong> -- Medidores de uso de RAM y Swap, más un gráfico de líneas que muestra el uso de RAM a lo largo de una ventana de histórico configurable.</p>
  </li>
  <li>
    <p><strong>Storage</strong> -- Medidores de uso de disco por punto de montaje que muestran la capacidad y el espacio usado.</p>
  </li>
  <li>
    <p><strong>Network</strong> -- Datos totales descargados (RX) y subidos (TX) por interfaz, con las tasas de transferencia actuales.</p>
  </li>
  <li>
    <p><strong>Disk I/O</strong> -- Velocidades de lectura y escritura por dispositivo de disco en bytes por segundo.</p>
  </li>
  <li>
    <p><strong>Processes</strong> -- Lista desplazable de procesos ordenados por uso de CPU (los 200 primeros por defecto; se puede cambiar con <code>XTOP_MAX_PROCESSES</code>), con búsqueda en vivo que filtra por nombre de proceso. Los valores de usuario, línea de comandos o ruta que el sistema operativo no expone (por ejemplo, procesos protegidos de Windows, o procesos de otros usuarios sin privilegios) se muestran como <code>?</code>; el estado de los procesos en Windows queda vacío.</p>
  </li>
  <li>
    <p><strong>GPU</strong> -- Medidores de uso de GPU (disponible en hardware compatible).</p>
  </li>
  <li>
    <p><strong>Battery</strong> -- Medidores de nivel de carga de la batería (disponible en hardware compatible).</p>
  </li>
</ol>

<hr>

<h2 id="help-overlay">Superposición de ayuda</h2>

<p>Pulsa <kbd>?</kbd> en cualquier momento para ver en pantalla la lista completa de
keybindings disponibles. Vuelve a pulsar <kbd>?</kbd> o pulsa <kbd>Esc</kbd> para
cerrar la superposición.</p>

<hr>

<h2 id="process-search">Filtro de procesos</h2>

<p>El filtro reduce la lista de procesos en tiempo real:</p>

<ul>
  <li>Pulsa <kbd>ctrl+f</kbd> para entrar en el filtro, o abre la barra de comandos con <kbd>/</kbd> / <kbd>ctrl+p</kbd> y elige <strong>Processes (filter) →</strong>.</li>
  <li>Escribe cualquier consulta: los resultados se filtran al instante por nombre de proceso.</li>
  <li>Pulsa <kbd>Enter</kbd> para confirmar el filtro, <kbd>Esc</kbd> para cancelarlo y <kbd>Backspace</kbd> para borrar caracteres.</li>
  <li>Una superposición centrada muestra la entrada actual <code>Filter: query_</code>.</li>
</ul>

<hr>

<h2 id="command-palette">Barra de comandos</h2>

<p>Pulsa <kbd>/</kbd> o <kbd>ctrl+p</kbd> para abrir la barra de comandos. Es una
vista de comandos centrada: su marco se limpia antes de dibujar, así que el
dashboard en vivo sigue visible alrededor pero nunca se transparenta a través
de la lista. Es una lista buscable y por capas de acciones y páginas:
<strong>Main</strong> (temas/layouts/plugins/procesos, pantalla completa,
ayuda, ordenación, tema aleatorio, salir), <strong>Themes</strong>,
<strong>Layouts</strong> y <strong>Plugins</strong>. La entrada Processes abre
el filtro interactivo de procesos. La página Plugins activa o desactiva cada
plugin habilitado con <kbd>Enter</kbd>; la elección se persiste en
<code>config.json</code>.</p>

<p>La barra de comandos es también la superficie de addons. <strong>Addons</strong>
lista los addons runtime instalados: los plugins y extensiones abren su lista
de acciones declaradas, los efectos se aplican al momento y los widgets abren
una previsualización a pantalla completa. <strong>Effects</strong> cambia el
efecto de frame activo en vivo y lo persiste; <strong>Widgets</strong>
previsualiza cualquier widget instalado. Usa la fila <strong>Custom action…</strong>
para escribir cualquier nombre de acción (y parámetros opcionales) de un plugin
o extensión.</p>

<p>Escribe para filtrar la página actual, usa <kbd>up</kbd>/<kbd>down</kbd> o la
rueda del ratón para moverte, <kbd>Enter</kbd> o un clic para ejecutar o
seleccionar, <kbd>Backspace</kbd> con el filtro vacío para volver a la página
anterior y <kbd>Esc</kbd> para cerrar. Un clic fuera de la barra la cierra; un
clic en una previsualización de widget o en un aviso lo descarta.</p>

<hr>

<h2 id="full-screen-mode">Modo de pantalla completa</h2>

<ul>
  <li>Pulsa <kbd>f</kbd> para alternar el modo de pantalla completa del widget con foco actual. El widget se expande hasta ocupar toda el área de la terminal (menos la barra de cabecera).</li>
  <li>Pulsa <kbd>F</kbd> para recorrer el foco de pantalla completa por los widgets en secuencia: CPU, Memory, Storage, Network, Processes, Disk I/O, GPU, Battery, y después salir.</li>
</ul>

<hr>

<h2 id="responsive-layouts">Layouts adaptativos</h2>

<p>La interfaz se adapta automáticamente al tamaño de la terminal:</p>

<table>
  <thead>
    <tr>
      <th>Tamaño de la terminal</th>
      <th>Comportamiento</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Modo Dashboard, 100+ columnas y 28+ filas</td>
      <td>Layout de dashboard completo con 2 columnas</td>
    </tr>
    <tr>
      <td>Modo Dashboard, 80&ndash;99 columnas o menos de 28 filas</td>
      <td>Layout compacto</td>
    </tr>
    <tr>
      <td>Modo Dashboard, con menos de 80 columnas</td>
      <td>Layout apilado en vertical</td>
    </tr>
    <tr>
      <td>Otros modos</td>
      <td>El layout del modo solicitado (Vertical, Horizontal, CPU/Memory/Network/Process Focus)</td>
    </tr>
    <tr>
      <td>Menos de 60 columnas o menos de 14 filas</td>
      <td>Vista nativa mínima: cabecera, CPU, memoria/swap, red, discos y procesos superiores</td>
    </tr>
    <tr>
      <td>Menos de 40 x 8</td>
      <td>Se muestra un mensaje de advertencia (terminal demasiado pequeña)</td>
    </tr>
  </tbody>
</table>

<hr>

<h2 id="command-line-commands">Comandos de terminal</h2>

<p>Además de la TUI, <code>xtop</code> incluye subcomandos de gestión. La ayuda
es por capas: <code>xtop --help</code> lista todos los comandos,
<code>xtop &lt;group&gt; --help</code> lista los comandos de un grupo y
<code>xtop &lt;group&gt; &lt;command&gt; --help</code> lista los argumentos y
notas de un comando. La ayuda se escribe en stdout; los errores de uso se
escriben en stderr y salen con estado 2. Consulta
<a href="commands.md">commands.md</a> para la referencia completa.</p>

<table>
  <thead>
    <tr><th>Comando</th><th>Descripción</th></tr>
  </thead>
  <tbody>
    <tr><td><code>xtop --help</code></td><td>Mostrar la ayuda global</td></tr>
    <tr><td><code>xtop status [section] [--json]</code></td><td>Instantánea completa o una sección: cpu, memory, swap, load, uptime, disks, disk-io, network, battery, gpu</td></tr>
    <tr><td><code>xtop processes [--json]</code></td><td>Lista de procesos puntual</td></tr>
    <tr><td><code>xtop watch [--jsonl]</code></td><td>Instantáneas periódicas del sistema</td></tr>
    <tr><td><code>xtop info</code> / <code>xtop doctor</code></td><td>Información de compilación/rutas y diagnóstico local</td></tr>
    <tr><td><code>xtop update</code></td><td>Actualizar a través de xpm, pacman, cargo o el instalador del binario del release</td></tr>
    <tr><td><code>xtop --gen-config</code></td><td>Crear <code>config.json</code>, <code>themes/x.jsonc</code> y <code>layouts/base.jsonc</code></td></tr>
    <tr><td><code>xtop --change-theme &lt;theme&gt;</code></td><td>Cambiar el tema activo (se persiste; las instancias en ejecución lo siguen en un tick)</td></tr>
    <tr><td><code>xtop theme ...</code></td><td>Gestionar temas instalados y descargables; ejecuta <code>xtop theme --help</code></td></tr>
    <tr><td><code>xtop layout ...</code></td><td>Gestionar layouts instalados y descargables; ejecuta <code>xtop layout --help</code></td></tr>
    <tr><td><code>xtop addon ...</code></td><td>Gestionar assets del catálogo y addons runtime; ejecuta <code>xtop addon --help</code></td></tr>
    <tr><td><code>xtop config ...</code></td><td>Gestionar configuración y rutas de assets; ejecuta <code>xtop config --help</code></td></tr>
    <tr><td><code>xtop plugin ...</code></td><td>Instalar y gestionar addons de plugin; ejecuta <code>xtop plugin --help</code></td></tr>
    <tr><td><code>xtop effect ...</code></td><td>Instalar y gestionar addons de efecto; ejecuta <code>xtop effect --help</code></td></tr>
    <tr><td><code>xtop widget ...</code></td><td>Instalar y gestionar addons de widget; ejecuta <code>xtop widget --help</code></td></tr>
    <tr><td><code>xtop extension ...</code></td><td>Instalar y gestionar addons de extensión; ejecuta <code>xtop extension --help</code></td></tr>
  </tbody>
</table>

<p>Los plugins, efectos, widgets y extensiones son addons runtime instalados
bajo el directorio de configuración; los grupos tipados nunca editan el código
del kernel ni <code>Cargo.toml</code>. Usa
<code>xtop plugin install &lt;path|git-url&gt;</code> o
<code>--binary</code> (y los grupos <code>effect</code>,
<code>widget</code> o <code>extension</code> equivalentes);
<code>xtop addon</code> es la interfaz genérica para todos los tipos. Los
detalles de los widgets viven en
<a href="customization.md#widget-packs">customization.md
(&ldquo;Widget Addons&rdquo;)</a>, los de los plugins en
<a href="plugin.md">plugin.md</a>. La compilación base renderiza los widgets
históricos mediante su pack nativo compilado dentro; también carga addons de
widget <code>wasm_v1</code> desde el directorio de configuración como
anulaciones opcionales — consulta
<a href="customization.md#runtime-widgets">customization.md
(&ldquo;Runtime Widgets&rdquo;)</a>.</p>

<hr>

<p align="center">
  <a href="../README.md">Volver al README</a>
</p>

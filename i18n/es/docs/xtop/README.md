<div align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="200px" alt="Xtop logo" />
</div>
<div align="center">

![Rust](https://img.shields.io/badge/Rust-1.95%2B-orange)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-blue)
![Platform](https://img.shields.io/badge/platform-linux%20%7C%20macos%20%7C%20windows-lightgrey)
![ratatui](https://img.shields.io/badge/built%20with-ratatui-red)

*Monitor de sistema TUI multiplataforma escrito en Rust. Usa ratatui para la interfaz de terminal y sinf 0.1.4 para las métricas del sistema en tiempo real.*

<p align="center">
  <a href="https://xtop-cli.github.io/web/img/previews/preview1.webp">
    <img src="https://xtop-cli.github.io/web/img/previews/preview1.webp" alt="Vista previa principal" width="900"/>
  </a>
</p>

</div>

<hr>

<h2>Contenidos</h2>

<ul>
  <li><a href="#features">Características</a></li>
  <li><a href="#previews">Capturas</a></li>
  <li><a href="#quick-install">Instalación rápida</a></li>
  <li><a href="#quick-start">Inicio rápido</a></li>
  <li><a href="#documentation">Documentación</a></li>
  <li><a href="#contributing">Contribución</a></li>
  <li><a href="#license">Licencia</a></li>
  <li><a href="#x">X</a></li>
</ul>

<hr>

<h2 id="features">Características</h2>

<ul>
  <li>Uso de CPU por núcleo con detección de temperatura, governor y potencia del paquete</li>
  <li>Monitorización de RAM y Swap con gráfico histórico, caché de páginas/buffers y presión PSI</li>
  <li>Seguimiento de red RX/TX por interfaz con MAC, IPs y SSID/señal wireless</li>
  <li>Visualización de almacenamiento y E/S de disco con tipo de disco, uso de inodos, particiones y salud SMART</li>
  <li>Lista de procesos con búsqueda en vivo, ordenación por CPU/Memoria/PID/Nombre y conmutación de dirección ▲/▼; E/S, prioridad, contexto de seguridad, cgroups, uso TCP y namespaces por proceso en la vista JSON</li>
  <li>Monitorización de la batería (sondas reales en Linux, macOS y Windows)</li>
  <li>Monitorización de la GPU mediante <code>sinf</code>, con respaldos sysfs y <code>nvidia-smi</code> en Linux</li>
  <li>Inventario hardware: BIOS/placa/chasis, módulos RAM, dispositivos PCI/USB, sensores y pantallas</li>
  <li>Pack de widgets nativo: el kernel compila el widget <code>base</code> respaldado por sinf junto a los renderers históricos <code>header</code>, <code>cpu</code>, <code>memory</code>, <code>storage</code>, <code>network</code>, <code>processes</code>, <code>summary</code>, <code>disk_io</code> y <code>sensors</code> como Rust plano, sin WASM ni dependencia de API de runtime; un layout embebido (<code>Base</code>) y el tema embebido <code>x</code> se distribuyen junto a él, mientras que los layouts y temas extra siguen siendo addons runtime</li>
  <li>12 temas de color, con <code>x</code> embebido y los otros once instalables desde el catálogo oficial</li>
  <li>Modos de layout y presets Detail como addons, con el layout nativo <code>Base</code> embebido y el resto instalable desde el catálogo oficial</li>
  <li>Modo de pantalla completa para cualquier widget</li>
  <li>Umbrales de alerta configurables</li>
  <li>Configuración persistente</li>
  <li>Vistas nativas: el pack por defecto renderiza <code>base</code> y los nombres históricos de widget (<code>header</code>, <code>cpu</code>, <code>memory</code>, <code>storage</code>, <code>network</code>, <code>processes</code>, <code>summary</code>, <code>disk_io</code>, <code>sensors</code>) directamente desde datos sinf, de modo que los layouts históricos funcionan sin WASM</li>
  <li>Widgets runtime: los addons de widget opcionales sobrescriben el pack nativo por nombre y se distribuyen como módulos WASM en sandbox servidos por la capa proveedora de runtime opcional <code>wasm</code> (los límites de fuel y memoria de wasmi quedan fuera del kernel); los addons de plugin, efecto y extensión se ejecutan como procesos auxiliares o mediante el mismo proveedor</li>
  <li>Capas: capacidades instalables de primera clase (<code>xtop layer install|list|use|remove|info|run|config</code>) que pueden añadir comandos (<code>xtop net ...</code>, <code>xtop dev ...</code>), renderizar escenas TUI continuas con layout responsivo y un escape <code>Draw</code> controlado, declarar acciones/atajos y esquemas de configuración; la capa integrada <code>system</code> mantiene el layout/pack nativo y las capas externas como <code>net</code>, <code>dev</code> y el proveedor <code>wasm</code> se instalan desde <code>xtop-layers</code></li>
  <li>APIs solo de protocolo: el kernel enlaza <code>xtop-addon-api</code> y <code>xtop-layer-api</code> (<code>0.0.1</code>) como única fuente del modelo de datos compartido, los formatos wire de addons/widgets, los manifiestos/escenas de capas y el puente genérico de proveedores de runtime; los cuatro crates de autor <code>0.1.1</code> siguen siendo SDKs legacy</li>
  <li>Regla de 100 líneas de código fuente: cada fichero fuente, de test y de script/instalador escrito a mano tiene como máximo 100 líneas físicas, aplicada por <code>scripts/structure.sh</code> con una lista de permitidos vacía</li>
  <li>Addons runtime: instala código fuente o precompilado bajo <code>~/.config/xtop/{plugin,effect,widget,layout,theme,extension}</code> con <code>xtop addon install</code> o los grupos tipados <code>xtop plugin|effect|widget|extension install</code>; las instalaciones tipadas verifican el kind del manifiesto antes de preparar nada. Los addons de plugin, efecto y extensión se ejecutan como procesos (<code>process_json_v1</code>) o invitados WASM (<code>wasm_v1</code> mediante la capa proveedora <code>wasm</code>), y los addons de widget se ejecutan como módulos WASM en sandbox a través del mismo proveedor; sin él esos invitados se omiten con una indicación clara de <code>xtop layer install wasm</code></li>
  <li>Acciones de addon descubribles: los manifiestos declaran una lista opcional <code>actions</code>; <code>xtop addon inspect</code>, <code>actions</code> y <code>run</code> las exponen, y la barra de comandos clicable de la TUI ejecuta acciones de plugins/extensiones, aplica efectos en vivo y previsualiza widgets</li>
  <li>Autoactualización a través del medio de instalación detectado: <code>xtop update</code></li>
  <li>Monitorización headless por CLI: <code>status</code> (completo o por sección, incluidas rutas/DNS), <code>processes</code>, <code>watch</code>, <code>hardware</code>, <code>connections</code>, <code>info</code> y <code>doctor</code> con salida JSON</li>
  <li>Gestión de tema y layout desde la CLI (<code>xtop theme</code>, <code>xtop layout</code>, <code>--change-theme</code>, <code>--gen-config</code>), seguida en vivo por las instancias en ejecución</li>
</ul>

<p>Consulta <a href="docs/features.md">docs/features.md</a> para un desglose detallado de las funcionalidades.</p>

<hr>

<h2 id="previews">Capturas</h2>

  <p align="center">
    <a href="https://xtop-cli.github.io/web/img/previews/preview2.webp">
      <img src="https://xtop-cli.github.io/web/img/previews/preview2.webp" alt="xtop preview 2" width="100%"/>
    </a>
  </p>

<details>
  <summary><strong>Más...</strong></summary>


  <p align="center">
    <a href="https://xtop-cli.github.io/web/img/previews/preview3.webp">
      <img src="https://xtop-cli.github.io/web/img/previews/preview3.webp" alt="xtop preview 3" width="100%"/>
    </a>
  </p>

  <p align="center">
    <a href="https://xtop-cli.github.io/web/img/previews/preview4.webp">
      <img src="https://xtop-cli.github.io/web/img/previews/preview4.webp" alt="xtop preview 4" width="100%"/>
    </a>
  </p>

  <p align="center">
    <a href="https://xtop-cli.github.io/web/img/previews/preview5.webp">
      <img src="https://xtop-cli.github.io/web/img/previews/preview5.webp" alt="xtop preview 5" width="100%"/>
    </a>
  </p>

  <p align="center">
    <a href="https://xtop-cli.github.io/web/img/previews/preview6.webp">
      <img src="https://xtop-cli.github.io/web/img/previews/preview6.webp" alt="xtop preview 6" width="100%"/>
    </a>
  </p>

  <p align="center">
    <a href="https://xtop-cli.github.io/web/img/previews/preview7.webp">
      <img src="https://xtop-cli.github.io/web/img/previews/preview7.webp" alt="xtop preview 7" width="100%"/>
    </a>
  </p>

  <p align="center">
    <a href="https://xtop-cli.github.io/web/img/previews/preview8.webp">
      <img src="https://xtop-cli.github.io/web/img/previews/preview8.webp" alt="xtop preview 8" width="100%"/>
    </a>
  </p>
</details>

<hr>

<h2 id="quick-install">Instalación rápida</h2>

<p>Se publican binarios precompilados para Linux (x86_64 glibc/musl y aarch64 glibc), macOS (x86_64 y aarch64) y Windows (x86_64). No hace falta un toolchain de Rust. El último kernel publicado es <code>xtop-cli</code> <code>0.1.2</code> (rama <code>release/v0.1.2</code>, 2026-12-11); el árbol de código local lleva ahora <code>0.1.3</code> con las APIs de protocolo, las capas, el proveedor wasm y la compuerta de 100 líneas descritas aquí (no publicado por este workspace).</p>

<h3>Linux / macOS (precompilado)</h3>

<pre><code>curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.sh | bash</code></pre>

<h3>Windows (precompilado, PowerShell)</h3>

<pre><code>irm https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.ps1 | iex</code></pre>

<p>Fija una versión publicada con <code>--version 0.1.2</code> (o <code>-Version 0.1.2</code> en Windows). Los instaladores verifican el <code>SHA256SUMS</code> del release y, cuando cosign está disponible, la firma keyless. Consulta <a href="docs/installation.md">docs/installation.md</a> para prefijos y flags de verificación.</p>

<h3>Desde el código fuente</h3>

<h4>Linux</h4>

<pre><code>curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install.sh | bash</code></pre>

<h4>Windows (requiere Rust)</h4>

<pre><code>irm https://raw.githubusercontent.com/xtop-cli/xtop/main/install.ps1 | iex</code></pre>

<p>macOS desde el código fuente: <code>cargo install xtop-cli</code> (o <code>cargo install --git https://github.com/xtop-cli/xtop</code>) incluye el pack de widgets nativo (<code>base</code> junto a los renderers históricos de widgets), la capa nativa <code>system</code> y el host de addons de proceso de runtime. Los invitados WASM necesitan la capa proveedora opcional instalada con <code>xtop layer install wasm</code>; sin ella esos invitados se omiten con una indicación clara de instalación y el pack nativo sigue funcionando. Los plugins, efectos, widgets y extensiones se instalan como addons runtime con los grupos tipados <code>xtop plugin|effect|widget|extension</code>, y las capas con <code>xtop layer install</code>.</p>

<p>El kernel enlaza los dos crates de API solo de protocolo
<code>xtop-addon-api</code> y <code>xtop-layer-api</code> (<code>0.0.1</code>)
como única fuente del modelo de datos compartido, los formatos wire de
addons/widgets, los manifiestos/escenas de capas y el puente genérico de
proveedores de runtime. No enlaza <code>wasmi</code>: la capa <code>wasm</code>
opcional posee el motor WASM. Los cuatro crates de autor antiguos
<code>0.1.1</code> (<code>xtop-plugin-api</code>, <code>xtop-widget-api</code>,
<code>xtop-effect-api</code>, <code>xtop-extension-api</code>) siguen siendo
SDKs legacy y no son dependencias del kernel. <code>default = []</code>, y el
manifiesto no tiene crate de implementación, sección <code>[patch]</code> ni
dependencia git.</p>

<h3>Compilar desde el código fuente</h3>

<pre><code>git clone https://github.com/xtop-cli/xtop.git
cd xtop
cargo run --release</code></pre>

<p>Para instrucciones de instalación detalladas, consulta <a href="docs/installation.md">docs/installation.md</a>.</p>

<hr>

<h2 id="quick-start">Inicio rápido</h2>

<p>Ejecuta <code>xtop</code> después de la instalación. Controles principales:</p>

<table>
  <thead>
    <tr><th>Tecla</th><th>Acción</th></tr>
  </thead>
  <tbody>
    <tr><td><kbd>q</kbd></td><td>Salir (guarda la configuración)</td></tr>
    <tr><td><kbd>?</kbd></td><td>Alternar la superposición de ayuda</td></tr>
    <tr><td><kbd>t</kbd> / <kbd>T</kbd></td><td>Siguiente / tema anterior</td></tr>
    <tr><td><kbd>l</kbd></td><td>Siguiente modo de layout</td></tr>
    <tr><td><kbd>f</kbd> / <kbd>F</kbd></td><td>Alternar / recorrer la pantalla completa</td></tr>
    <tr><td><kbd>/</kbd> / <kbd>ctrl+p</kbd></td><td>Abrir la barra de comandos</td></tr>
    <tr><td>Click</td><td>Abrir la barra de comandos; clic en una fila para ejecutar/seleccionar</td></tr>
    <tr><td><kbd>ctrl+f</kbd></td><td>Filtrar procesos</td></tr>
  </tbody>
</table>

<p>Para todos los detalles de uso, consulta <a href="docs/usage.md">docs/usage.md</a>.</p>

<hr>

<h2 id="documentation">Documentación</h2>

<ul>
  <li><a href="docs/architecture.md">Arquitectura</a> -- capas, estructura de módulos y la regla de 100 líneas por fichero</li>
  <li><a href="docs/features.md">Características</a> -- desglose detallado de las funcionalidades</li>
  <li><a href="docs/installation.md">Instalación</a> -- guía completa de instalación y desinstalación</li>
  <li><a href="docs/usage.md">Uso</a> -- keybindings, módulos, superposición de ayuda</li>
  <li><a href="docs/commands.md">Comandos</a> -- referencia completa de la CLI y ayuda por comando</li>
  <li><a href="docs/core.md">Núcleo del kernel</a> -- arquitectura y responsabilidades del core reutilizable</li>
  <li><a href="docs/configuration.md">Configuración</a> -- referencia del fichero de configuración y sus ajustes</li>
  <li><a href="docs/customization.md">Personalización</a> -- temas y layouts personalizados</li>
  <li><a href="docs/colors.md">Colores</a> -- referencia de paletas de los 12 temas incluidos</li>
  <li><a href="docs/benchmarks.md">Benchmarks</a> -- xtop frente a monitores de recursos (arranque, CPU, RSS, huella)</li>
  <li><a href="docs/plugin.md">Plugins</a> -- arquitectura de plugins y su creación</li>
  <li><a href="docs/multi-repo.md">Arquitectura multi-repo</a> -- RFC y estructura del ecosistema</li>
  <li><a href="ROADMAP.md">Roadmap</a></li>
  <li><a href="CHANGELOG.md">Registro de cambios</a></li>
  <li><a id="contributing" href="CONTRIBUTING.md">Contribución</a></li>
  <li><a id="license" href="LICENSE">Licencia</a></li>
</ul>

<hr>

<h2 id="license">Licencia</h2>

<p>GPL-3.0-or-later. Consulta <a href="LICENSE">LICENSE</a>.</p>

<div id="x" align="center">
<h2>X</h2>

<a href="https://www.xscriptor.io">Dev</a>
 & 
<a href="https://github.com/xscriptor">Perfil de GitHub</a>
 & 
<a href="https://www.xscriptor.com">Xscriptor</a>
</div>

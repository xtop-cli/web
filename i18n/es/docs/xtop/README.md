<div align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="200px" alt="Xtop logo" />
</div>
<div align="center">

![Rust](https://img.shields.io/badge/Rust-1.95%2B-orange)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-blue)
![Platform](https://img.shields.io/badge/platform-linux%20%7C%20macos%20%7C%20windows-lightgrey)
![ratatui](https://img.shields.io/badge/built%20with-ratatui-red)

*Monitor de sistema TUI multiplataforma escrito en Rust. Usa ratatui para la interfaz de terminal y sinf 0.1.1 para las métricas del sistema en tiempo real.*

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
  <li>Uso de CPU por núcleo con temperatura, governor y potencia del paquete</li>
  <li>Monitorización de RAM y Swap con gráfico histórico, caché de páginas/buffers y presión PSI</li>
  <li>Seguimiento de red RX/TX por interfaz con MAC, IPs y SSID/señal wireless</li>
  <li>Visualización de almacenamiento y E/S de disco con tipo de disco, inodos, particiones y salud SMART</li>
  <li>Lista de procesos con búsqueda en vivo y ordenación por CPU/Memoria/PID/Nombre con conmutación de dirección ▲/▼; I/O, prioridad, contexto de seguridad, cgroups, uso TCP y namespaces por proceso en la vista JSON</li>
  <li>Monitorización de la batería (sondas reales en Linux, macOS y Windows)</li>
  <li>Monitorización de la GPU mediante <code>sinf</code>, con respaldos sysfs y <code>nvidia-smi</code> en Linux</li>
  <li>Inventario hardware: BIOS/placa/chasis, módulos RAM, dispositivos PCI/USB, sensores y pantallas</li>
  <li>Compilación base mínima: un widget nativo <code>base</code> respaldado por sinf, un layout embebido (<code>Base</code>) y el tema embebido <code>x</code>; los plugins, efectos, widgets, layouts y temas extra son addons runtime</li>
  <li>12 temas de color, con <code>x</code> embebido y los otros once instalables desde el catálogo oficial</li>
  <li>Modos de layout y presets Detail como addons, con el layout nativo <code>Base</code> embebido y el resto instalable desde el catálogo oficial</li>
  <li>Modo de pantalla completa para cualquier widget</li>
  <li>Umbrales de alerta configurables</li>
  <li>Configuración persistente</li>
  <li>Vista base nativa: el widget <code>base</code> dibuja cabecera, CPU, memoria/swap, red, discos y procesos superiores directamente desde datos sinf, sin ningún pack de widgets compilado</li>
  <li>Widgets runtime: los addons de widget son módulos WASM en sandbox servidos por el helper externo <code>xtop-wasm-host</code> (los límites de fuel y memoria de wasmi quedan fuera del kernel); los addons de plugin, efecto y extensión se ejecutan como procesos auxiliares</li>
  <li>Addons runtime: instala código fuente o precompilado bajo <code>~/.config/xtop/{plugin,effect,widget,layout,theme,extension}</code> con <code>xtop addon install</code> o los grupos tipados <code>xtop plugin|effect|widget|extension install|list|remove</code>; las instalaciones tipadas validan el <code>kind</code> del manifiesto antes de preparar nada. Los addons de plugin, efecto y extensión se ejecutan como procesos, y los de widget como módulos WASM en sandbox mediante <code>xtop-wasm-host</code></li>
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
</details>

<hr>

<h2 id="quick-install">Instalación rápida</h2>

<p>Se publican binarios precompilados para Linux (x86_64 glibc/musl y aarch64 glibc), macOS (x86_64 y aarch64) y Windows (x86_64). No hace falta un toolchain de Rust. El crate del kernel está publicado en crates.io como <code>xtop-cli</code> <code>0.1.2</code> (rama <code>release/v0.1.2</code>, 2026-12-11); <code>release/v0.1.1</code> es su base histórica.</p>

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

<p>macOS desde el código fuente: <code>cargo install xtop-cli</code> (o <code>cargo install --git https://github.com/xtop-cli/xtop</code>) incluye la base nativa y el host de addons de proceso. Los addons de widget WASM necesitan el helper externo <code>xtop-wasm-host</code>, compilado desde el repositorio de plugins; sin él esos widgets se omiten y la base sigue funcionando. Los plugins, efectos, widgets y extensiones se instalan como addons runtime con los grupos tipados <code>xtop plugin|effect|widget|extension</code>.</p>

<p>El kernel es autocontenido: no tiene dependencias de crates <code>xtop-*</code>
y no enlaza <code>wasmi</code>. El modelo de datos, el contrato de render y el
protocolo JSON de addons son copias internas bajo <code>src/core/</code>. Los
crates publicados <code>xtop-plugin-api</code>, <code>xtop-widget-api</code>,
<code>xtop-effect-api</code> y <code>xtop-extension-api</code> <code>0.1.1</code>
siguen siendo los contratos públicos para autores externos; el kernel no los
consume. Los widgets WASM se sirven con el helper externo
<code>xtop-wasm-host</code> del repositorio de plugins, descubierto mediante
<code>XTOP_WASM_HOST</code>, junto a <code>xtop</code> o en <code>PATH</code>.
<code>default = []</code>, y el manifest no tiene crates de implementación del
ecosistema, secciones <code>[patch]</code> ni dependencias git.</p>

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
  <li><a href="docs/features.md">Características</a> — desglose detallado de las funcionalidades</li>
  <li><a href="docs/installation.md">Instalación</a> — guía completa de instalación y desinstalación</li>
  <li><a href="docs/usage.md">Uso</a> — keybindings, módulos, superposición de ayuda</li>
  <li><a href="docs/commands.md">Comandos</a> — referencia completa de la CLI y ayuda por comando</li>
  <li><a href="docs/core.md">Núcleo del kernel</a> — arquitectura y responsabilidades del core reutilizable</li>
  <li><a href="docs/configuration.md">Configuración</a> — referencia del fichero de configuración y sus ajustes</li>
  <li><a href="docs/customization.md">Personalización</a> — temas y layouts personalizados</li>
  <li><a href="docs/colors.md">Colores</a> — referencia de paletas de los 12 temas incluidos</li>
  <li><a href="docs/plugin.md">Plugins</a> — arquitectura de plugins y su creación</li>
  <li><a href="docs/multi-repo.md">Arquitectura multi-repo</a> — RFC y estructura del ecosistema</li>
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

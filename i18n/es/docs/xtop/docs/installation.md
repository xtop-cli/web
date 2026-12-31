<h1>Guía de instalación</h1>

<hr>

<h2 id="table-of-contents">Índice</h2>

<ul>
  <li><a href="#prebuilt">Binarios precompilados (recomendado)</a></li>
  <li><a href="#linux-macos-prebuilt">Linux y macOS</a></li>
  <li><a href="#windows-prebuilt">Windows</a></li>
  <li><a href="#prebuilt-options">Opciones del instalador y verificación</a></li>
  <li><a href="#release-assets">Assets del release</a></li>
  <li><a href="#build-from-source">Instalar desde el código fuente</a></li>
  <li><a href="#uninstall">Desinstalación</a></li>
  <li><a href="#supported-distributions">Distribuciones compatibles</a></li>
</ul>

<hr>

<h2 id="prebuilt">Binarios precompilados (recomendado)</h2>

<p>El flujo de release publica binarios precompilados. Instalarlos no necesita
toolchain de Rust ni compilación. Los instaladores descargan el archivo de la
plataforma actual, verifican el <code>SHA256SUMS</code> del release y, cuando
<code>cosign</code> está disponible, la firma keyless.</p>

<p>Targets precompilados soportados:</p>

<ul>
  <li>Linux x86_64, glibc (<code>x86_64-unknown-linux-gnu</code>)</li>
  <li>Linux x86_64, musl (<code>x86_64-unknown-linux-musl</code>), detectado automáticamente en Alpine y otros sistemas musl</li>
  <li>Linux aarch64, glibc (<code>aarch64-unknown-linux-gnu</code>)</li>
  <li>macOS x86_64 (<code>x86_64-apple-darwin</code>)</li>
  <li>macOS aarch64 / Apple Silicon (<code>aarch64-apple-darwin</code>)</li>
  <li>Windows x86_64 (<code>x86_64-pc-windows-msvc</code>)</li>
</ul>

<hr>

<h2 id="linux-macos-prebuilt">Linux y macOS</h2>

<pre><code>curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.sh | bash</code></pre>

<p>O con wget:</p>

<pre><code>wget -qO- https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.sh | bash</code></pre>

<p>Fija una versión, elige un prefijo o instala para todo el sistema:</p>

<pre><code># Versión concreta
curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.sh | bash -s -- --version 0.1.2

# Prefijo de usuario (por defecto: ~/.local; binario en ~/.local/bin)
bash install-prebuilt.sh --prefix "$HOME/.local" --yes

# Para todo el sistema (requiere permiso de escritura en /usr/local/bin)
bash install-prebuilt.sh --prefix /usr/local --yes

# Directorio de binarios personalizado
bash install-prebuilt.sh --bin-dir "$HOME/bin"
</code></pre>

<p>Si el directorio de binarios no está en <code>PATH</code>, el instalador
imprime la línea que hay que añadir al perfil del shell.</p>

<hr>

<h2 id="windows-prebuilt">Windows</h2>

<p>Ejecuta en PowerShell:</p>

<pre><code>irm https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.ps1 | iex</code></pre>

<p>El directorio de instalación por defecto es
<code>%LOCALAPPDATA%\Programs\xtop\bin</code>. El instalador lo añade al
<code>PATH</code> del usuario salvo que se pase <code>-NoPath</code>.</p>

<pre><code># Versión concreta
.\install-prebuilt.ps1 -Version 0.1.2

# Directorio de binarios personalizado
.\install-prebuilt.ps1 -BinDir C:\tools\bin

# Omitir la actualización del PATH
.\install-prebuilt.ps1 -NoPath
</code></pre>

<hr>

<h2 id="prebuilt-options">Opciones del instalador y verificación</h2>

<p>Opciones del instalador Unix:</p>

<table>
  <tr><th>Opción</th><th>Significado</th></tr>
  <tr><td><code>--version &lt;ver&gt;</code></td><td>Instalar un release concreto en lugar del último</td></tr>
  <tr><td><code>-p, --prefix &lt;dir&gt;</code></td><td>Prefijo de instalación (por defecto: <code>$HOME/.local</code>)</td></tr>
  <tr><td><code>-b, --bin-dir &lt;dir&gt;</code></td><td>Directorio de binarios (por defecto: <code>$PREFIX/bin</code>)</td></tr>
  <tr><td><code>-y, --yes</code></td><td>No interactivo</td></tr>
  <tr><td><code>-q, --quiet</code></td><td>Salida mínima</td></tr>
  <tr><td><code>--require-signature</code></td><td>Abortar salvo que cosign verifique el bundle de firma</td></tr>
  <tr><td><code>--no-checksum</code></td><td>Desactivar la verificación SHA-256 y de firma (peligroso)</td></tr>
</table>

<p>Parámetros del instalador de Windows: <code>-Version</code>,
<code>-BinDir</code>, <code>-NoChecksum</code> y <code>-NoPath</code>.</p>

<p>Cada release publica <code>SHA256SUMS</code>. Los instaladores se niegan a
instalar un archivo que no esté listado o cuyo hash no coincida. Cuando
<code>cosign</code> está instalado, también se verifica la firma keyless.
Verificación manual:</p>

<pre><code>cosign verify-blob \
  --bundle SHA256SUMS.bundle \
  --certificate-identity "https://github.com/xtop-cli/xtop/.github/workflows/release.yml@refs/tags/v0.1.2" \
  --certificate-oidc-issuer "https://token.actions.githubusercontent.com" \
  SHA256SUMS
sha256sum -c SHA256SUMS
</code></pre>

<p>Los ejemplos usan <code>0.1.2</code>, el último release publicado. Sustituye
la etiqueta por el release que estés verificando.</p>

<hr>

<h2 id="release-assets">Assets del release</h2>

<p>Cada release publica un archivo por target más los ficheros de checksum:</p>

<pre><code>xtop-&lt;version&gt;-&lt;target&gt;.tar.gz   (Unix)
xtop-&lt;version&gt;-&lt;target&gt;.zip      (Windows)
SHA256SUMS
SHA256SUMS.bundle
</code></pre>

<p>Los archivos contienen el binario <code>xtop</code> (o <code>xtop.exe</code>)
más <code>LICENSE</code>, <code>README.md</code> y <code>CHANGELOG.md</code>.</p>

<hr>

<h2 id="build-from-source">Instalar desde el código fuente</h2>

<h3>crates.io</h3>

<p>El kernel está publicado en crates.io como <code>xtop-cli</code>
<code>0.1.2</code> (rama <code>release/v0.1.2</code>, 2026-12-11);
<code>release/v0.1.1</code> es su base histórica. El binario instalado es
<code>xtop</code>:</p>

<pre><code>cargo install xtop-cli</code></pre>

<p>La compilación incluye el pack nativo de widgets compilado dentro
(<code>base</code> más los renderers históricos de widgets), el layout
<code>Base</code> embebido y el tema <code>x</code>, la capa incorporada
<code>system</code>, el host de addons de proceso en runtime y el puente
genérico de providers. Los invitados WASM necesitan la capa provider opcional
instalada con <code>xtop layer install wasm</code>; el kernel no enlaza ningún
motor WASM.</p>

<p>El árbol de código fuente local es <code>xtop-cli 0.1.3</code> (no publicado
por este workspace), que incluye los crates de las APIs de protocolo
(<code>xtop-addon-api</code>, <code>xtop-layer-api</code> 0.0.1), los layers,
el provider <code>wasm</code> y el control de 100 líneas de código fuente; el
crate publicado <code>0.1.2</code> es anterior a ellos.</p>

<h3>Linux</h3>

<p>El instalador desde fuente detecta la distribución y el gestor de paquetes,
instala los prerrequisitos de compilación (git y, si falta, Rust vía rustup),
clona el repositorio, compila en modo release e instala el binario en
<code>/usr/local/bin</code>.</p>

<pre><code>curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install.sh | bash</code></pre>

<pre><code># Comprobar dependencias sin instalar
./install.sh --check-deps

# Instalar solo dependencias (Rust, herramientas de build)
./install.sh --install-deps

# Aceptado por compatibilidad; los invitados WASM usan la capa wasm opcional
./install.sh --with-runtime-widgets

# Mostrar ayuda
./install.sh --help
</code></pre>

<h3>Windows</h3>

<p>Requiere <a href="https://rustup.rs/">Rust (Cargo)</a>:</p>

<pre><code>irm https://raw.githubusercontent.com/xtop-cli/xtop/main/install.ps1 | iex
.\install.ps1 -RuntimeWidgets
</code></pre>

<h3>macOS y otras plataformas</h3>

<pre><code>cargo install xtop-cli
# o: cargo install --git https://github.com/xtop-cli/xtop</code></pre>

<p>El binario acaba en <code>~/.cargo/bin</code>; asegúrate de que esté en tu
PATH. La compilación incluye el pack nativo de widgets y el host de addons de
proceso en runtime; no embebe un motor WASM. Los invitados WASM se sirven con
la capa provider <code>wasm</code> opcional
(<code>xtop layer install wasm</code>). Los plugins, efectos, widgets y
extensiones se instalan como addons runtime con
<code>xtop plugin|effect|widget|extension install</code>; los layers con
<code>xtop layer install</code>.</p>

<h3>Desde un clon</h3>

<ol>
  <li>
    <p>Clona el repositorio:</p>
    <pre><code>git clone https://github.com/xtop-cli/xtop.git
cd xtop</code></pre>
  </li>
  <li>
    <p>Compila y ejecuta con optimizaciones de release:</p>
    <pre><code>cargo run --release</code></pre>
  </li>
</ol>

<hr>

<h2 id="uninstall">Desinstalación</h2>

<p>Para una instalación precompilada, elimina el binario (y el directorio si
queda vacío):</p>

<pre><code>rm -f "$HOME/.local/bin/xtop"</code></pre>

<pre><code>Remove-Item "$env:LOCALAPPDATA\Programs\xtop" -Recurse -Force</code></pre>

<p>También están disponibles los desinstaladores desde fuente:</p>

<h3>Linux</h3>

<pre><code>curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install.sh | bash -s -- --uninstall</code></pre>

<h3>Windows</h3>

<pre><code>irm https://raw.githubusercontent.com/xtop-cli/xtop/main/uninstall.ps1 | iex</code></pre>

<p>Los desinstaladores eliminan solo el binario; la configuración de usuario
bajo el directorio de configuración se conserva.</p>

<hr>

<h2 id="supported-distributions">Distribuciones compatibles</h2>

<p>El instalador desde fuente soporta:</p>

<ul>
  <li>Arch Linux y derivados</li>
  <li>Debian / Ubuntu y derivados</li>
  <li>Fedora / RHEL y derivados</li>
  <li>openSUSE y derivados</li>
  <li>Alpine Linux y derivados</li>
</ul>

<hr>

<p align="center">
  <a href="../README.md">Volver al README</a>
</p>

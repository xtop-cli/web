<h1>Sistema de plugins</h1>

<p>xtop carga <strong>plugins</strong> como addons en tiempo de ejecución:
funcionalidad adicional distribuida como un entrypoint más un
<code>manifest.json</code>. El modelo de datos compartido, el
manifiesto/kinds/protocolos de addon y los tipos wire de widgets viven en el
crate solo de protocolo <code>xtop-addon-api</code> (<code>0.0.1</code>, en el
repo <code>api</code>); el kernel lo enlaza y sus interfaces internas del host
de plugins viven en <code>core/plugins/runtime</code>. Los cuatro crates
antiguos <code>0.1.1</code> (<code>xtop-plugin-api</code>,
<code>xtop-widget-api</code>, <code>xtop-effect-api</code>,
<code>xtop-extension-api</code>) siguen siendo SDKs legacy para autores. La
compilación base no incluye ningún plugin: la ruta normal es un addon
<code>process_json_v1</code> en runtime instalado bajo
<code>~/.config/xtop/plugin/&lt;id&gt;/</code> con
<code>xtop plugin install</code>, o un invitado <code>wasm_v1</code> enrutado a
través de la capa provider <code>wasm</code> instalada. Consulta
<a href="multi-repo.md">multi-repo.md</a> para la estructura del ecosistema.</p>

<p>La compilación base no necesita ningún plugin ni extensión:</p>

<pre><code>cargo build --release</code></pre>

<hr>

<h2 id="architecture">Arquitectura</h2>

<p>El sistema de plugins tiene cuatro componentes del kernel:</p>

<table>
  <thead>
    <tr><th>Componente</th><th>Ubicación en el kernel</th><th>Finalidad</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>trait <code>Plugin</code> + tipos del contrato</td>
      <td><code>src/core/plugins/runtime</code> (interfaz interna del host; modelo compartido en <code>xtop-addon-api::model</code>)</td>
      <td>Interfaz que implementa cada plugin; manifest, capacidades, errores, modelo de datos</td>
    </tr>
    <tr>
      <td><code>PluginManager</code></td>
      <td><code>src/core/plugins/manager.rs</code></td>
      <td>Registra plugins, ejecuta sus ticks y les despacha eventos</td>
    </tr>
    <tr>
      <td>impl de <code>HostState</code></td>
      <td><code>src/core/state/host.rs</code></td>
      <td>Vista del lado del kernel del estado en vivo que los plugins pueden tocar</td>
    </tr>
    <tr>
      <td><code>CompositeProvider</code></td>
      <td><code>src/core/providers/composite.rs</code></td>
      <td>Fusiona el provider del kernel con los data providers de los plugins</td>
    </tr>
  </tbody>
</table>

<p>Los plugins nunca dependen del kernel: solo ven el estado a través de
<code>PluginContext</code>, que se construye sobre el trait <code>HostState</code>.
Los widgets de plugins se renderizan sobre <code>&amp;dyn HostState</code> mediante
<code>PluginWidget</code> (tipo interno del host del kernel; el SDK legacy expone
la ruta antigua), distinto del registro de packs de widgets en
<code>xtop-widget-api</code>, que dibuja sobre <code>WidgetState</code>.</p>

<hr>

<h2 id="the-plugin-trait">El trait <code>Plugin</code></h2>

<pre><code>pub trait Plugin: Debug + Send {
    fn manifest(&amp;self) -&gt; PluginManifest;
    fn on_enable(&amp;mut self, ctx: &amp;mut PluginContext) -&gt; Result&lt;(), PluginError&gt;;
    fn on_disable(&amp;mut self, ctx: &amp;mut PluginContext) -&gt; Result&lt;(), PluginError&gt;;
    fn on_tick(&amp;mut self, ctx: &amp;mut PluginContext) -&gt; Result&lt;(), PluginError&gt;;
    fn on_key(&amp;mut self, ctx: &amp;mut PluginContext, key: &amp;str) -&gt; Result&lt;bool, PluginError&gt;;
    fn data_provider(&amp;self) -&gt; Option&lt;Box&lt;dyn SystemDataProvider&gt;&gt;;
    fn widget(&amp;self) -&gt; Option&lt;PluginWidget&gt;;
    fn execute(&amp;mut self, ctx: &amp;mut PluginContext, action: &amp;str, params: &amp;str)
        -&gt; Result&lt;String, PluginError&gt;;
}</code></pre>

<p>Todos los métodos excepto <code>manifest()</code> tienen implementaciones por
defecto, así que un plugin mínimo solo declara su manifest.</p>

<table>
  <thead>
    <tr><th>Método</th><th>Por defecto</th><th>Cuándo se invoca</th></tr>
  </thead>
  <tbody>
    <tr><td><code>manifest()</code></td><td>obligatorio</td><td>Siempre que se necesiten metadatos</td></tr>
    <tr><td><code>on_enable()</code></td><td>sin operación</td><td>El plugin se registra al arrancar</td></tr>
    <tr><td><code>on_disable()</code></td><td>sin operación</td><td>Cuando xtop se apaga</td></tr>
    <tr><td><code>on_tick()</code></td><td>sin operación</td><td>Cada ciclo de actualización (~1 s por defecto)</td></tr>
    <tr><td><code>on_key()</code></td><td><code>false</code></td><td>Pulsación de tecla en modo Normal (devuelve <code>true</code> para consumirla)</td></tr>
    <tr><td><code>data_provider()</code></td><td><code>None</code></td><td>Al arrancar (se fusiona en el CompositeProvider)</td></tr>
    <tr><td><code>widget()</code></td><td><code>None</code></td><td>Después de cada tick (refresca el mapa de widgets del plugin)</td></tr>
    <tr><td><code>execute()</code></td><td><code>UnknownAction</code></td><td>Un agente externo (IA o CLI) invoca un comando</td></tr>
  </tbody>
</table>

<h3 id="pluginmanifest">PluginManifest</h3>

<p>Cada plugin declara su identidad y sus necesidades en
<code>manifest().capabilities</code>:</p>

<ul>
  <li><code>ReadSystemInfo</code> -- leer métricas del sistema</li>
  <li><code>KillProcesses</code> -- terminar procesos</li>
  <li><code>ModifyConfig</code> -- cambiar temas, layouts, umbrales e intervalos</li>
  <li><code>RenderWidgets</code> -- registrar widgets TUI personalizados</li>
  <li><code>Custom(String)</code> -- cualquier cosa no cubierta arriba</li>
</ul>

<h3 id="plugincontext">PluginContext</h3>

<p>Acceso seguro y limitado al estado de la aplicación. Las lecturas restringidas
por capacidad devuelven <code>Result</code>; las escrituras requieren la capacidad
correspondiente y, si no la tienen, fallan con
<code>PluginError::Recoverable</code>:</p>

<pre><code>ctx.snapshot()?                 // Full SystemSnapshot (needs ReadSystemInfo)
ctx.top_processes(n)?           // Top n processes by CPU, sorted desc
ctx.system_info()?              // Hostname, OS, kernel (needs ReadSystemInfo)
ctx.kill_process(pid)?          // Kill process by PID (needs KillProcesses)
ctx.set_alert_thresholds(cpu, mem, disk)?  // (needs ModifyConfig)
ctx.set_theme_by_name("tokio")? // (needs ModifyConfig)
ctx.set_layout_by_name("CPU Focus")?       // (needs ModifyConfig)
ctx.set_update_interval(500)?   // (needs ModifyConfig)
ctx.alerts()                    // Current alert thresholds
ctx.config()                    // Theme, layout, interval, hostname
ctx.data_dir()                  // Host-provided plugin data dir</code></pre>

<hr>

<h2 id="data-providers">Data providers</h2>

<p>El kernel muestrea el sistema con su propio provider
(<code>SinfProvider</code> en <code>src/core/providers/sinf/</code>) y compone
los providers de los plugins mediante <code>CompositeProvider</code>:</p>

<ul>
  <li><code>refresh_all()</code> refresca el provider principal y cada uno de los extra</li>
  <li><code>snapshot()</code> delega en el principal</li>
  <li><code>disk_io()</code>, <code>batteries()</code>, <code>gpu_info()</code> y
      <code>system_info()</code> usan el resultado del principal cuando no está vacío;
      en caso contrario, el primer resultado no vacío de un provider extra</li>
  <li><code>kill_process()</code> intenta primero con el principal y luego con los extra</li>
</ul>

<hr>

<h2 id="widget-registration">Widgets de plugins</h2>

<p>Un plugin puede registrar un widget personalizado mediante <code>widget()</code>. La
closure de render recibe la vista de plugin del estado (<code>&amp;dyn HostState</code>)
y dibuja con ratatui plano:</p>

<pre><code>fn widget(&amp;self) -&gt; Option&lt;PluginWidget&gt; {
    Some(PluginWidget {
        name: "demo".to_string(),
        render: Arc::new(|f, state, area| {
            // Draw using ratatui; `state` is &amp;dyn HostState.
        }),
    })
}</code></pre>

<p>Los widgets personalizados se colocan en los layouts por nombre en ficheros de
layout JSONC:</p>

<pre><code>{
    "name": "my-layout",
    "root": {
        "direction": "vertical",
        "areas": [
            { "widget": "header", "size": 3 },
            { "widget": "demo", "size": "30%" },
            { "widget": "processes", "size": "*" }
        ]
    }
}</code></pre>

<p>Los widgets de plugins tienen prioridad sobre el renderer interno con el
mismo nombre (el kernel resuelve primero los widgets de plugins al
renderizar). Un layout que referencia un nombre que ningún renderer ni ningún
plugin proporciona imprime una advertencia única en stderr.</p>

<hr>

<h2 id="cli-commands">Comandos CLI</h2>

<table>
  <thead>
    <tr><th>Comando</th><th>Descripción</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><code>xtop plugin install &lt;path|git-url&gt;</code></td>
      <td>Compila e instala un addon de plugin runtime; el argumento posicional es un atajo de <code>--source</code></td>
    </tr>
    <tr>
      <td><code>xtop plugin install --binary &lt;url&gt; --manifest &lt;path|url&gt; [--sha256 &lt;hex&gt;]</code></td>
      <td>Instala un entrypoint <code>process_json_v1</code> precompilado y su manifiesto</td>
    </tr>
    <tr>
      <td><code>xtop plugin list</code></td>
      <td>Lista los addons de plugin instalados y sus acciones declaradas</td>
    </tr>
    <tr>
      <td><code>xtop plugin remove &lt;id&gt;</code></td>
      <td>Elimina un addon de plugin instalado</td>
    </tr>
    <tr>
      <td><code>xtop effect|widget|extension install|list|remove ...</code></td>
      <td>Los mismos comandos acotados a addons effect, widget o extension</td>
    </tr>
    <tr>
      <td><code>xtop addon ...</code></td>
      <td>Interfaz genérica de addons runtime para todos los tipos</td>
    </tr>
  </tbody>
</table>

<h3 id="install-flow">Flujo de instalación (comportamiento real)</h3>

<p><code>xtop plugin install</code> instala bajo la raíz de configuración del
usuario; <strong>no</strong> edita el código del kernel, <code>Cargo.toml</code>
ni el binario compilado:</p>

<ol>
  <li>Lee <code>manifest.json</code> del directorio local o de un clon git shallow</li>
  <li>Valida schema, id, versión y protocolo, y verifica <code>kind == plugin</code> antes de compilar o preparar nada</li>
  <li>Ejecuta <code>cargo build --release</code> si la fuente contiene un <code>Cargo.toml</code>, o usa el entrypoint con <code>--binary</code></li>
  <li>Prepara manifiesto y entrypoint bajo <code>~/.config/xtop/plugin/&lt;id&gt;/</code> y renombra el directorio de forma atómica</li>
  <li>Marca los entrypoints <code>process_json_v1</code> como ejecutables en unix; los módulos WASM quedan como datos</li>
</ol>

<pre><code>xtop plugin install https://github.com/you/xtop-plugin-example
xtop plugin install ./my-plugin
xtop plugin install --binary https://example.invalid/tool --manifest ./manifest.json --sha256 &lt;hex&gt;
xtop plugin list
xtop plugin remove example</code></pre>

<p><code>--force</code> reemplaza un addon existente. Un manifiesto cuyo
<code>kind</code> no sea <code>plugin</code> falla antes de compilar o
preparar nada. Los comandos genéricos
<code>xtop addon install/list/remove</code> siguen funcionando para todos los
tipos de addon runtime.</p>

<hr>

<h2 id="extensions">Extensiones</h2>

<p>Las extensiones son addons <code>process_json_v1</code> instalados bajo
<code>~/.config/xtop/extension/</code> con
<code>xtop extension install</code>. Las acciones de proceso se ejecutan con
<code>xtop addon run</code>; el kernel estándar no proporciona hosting de tipo
servidor (el contrato de tipo servidor permanece para hosts externos).</p>

<h3 id="addon-actions">Acciones de addon</h3>

<p>Los plugins, widgets y extensiones pueden declarar acciones descubribles en
su <code>manifest.json</code>. La clave es opcional y queda fuera del contrato
interno del manifiesto, así que los addons antiguos siguen funcionando:</p>

<pre><code>{
  "id": "demo",
  "actions": [
    "ping",
    {"name": "summary", "description": "Show summary", "params": "{}"}
  ]
}</code></pre>

<p><code>xtop addon inspect &lt;id&gt;</code> muestra el manifiesto y las
acciones, <code>xtop addon actions [id]</code> las lista y
<code>xtop addon run &lt;id&gt; &lt;action&gt; [params]</code> ejecuta una
(el alias <code>execute</code> es equivalente). Los addons de widget usan por
defecto <code>status</code>, <code>render</code> y <code>reload</code> cuando
no declaran acciones.</p>

<p>La TUI ofrece la misma superficie: <kbd>/</kbd>, <kbd>ctrl+p</kbd> o un
clic abre la barra de comandos; <strong>Addons</strong> abre las acciones de
plugins/extensiones o previsualiza widgets, <strong>Effects</strong> aplica un
efecto en vivo y <strong>Widgets</strong> previsualiza cualquier widget a
pantalla completa. La fila de acción personalizada acepta cualquier nombre y
parámetros opcionales.</p>

<hr>

<h2 id="runtime-widgets">Widgets en tiempo de ejecución: WASM y addons de proceso</h2>

<p>Los widgets son addons runtime: la capa provider opcional
<code>wasm</code> carga widgets <code>.wasm</code> en sandbox con wasmi
(límites de fuel y memoria, recarga en caliente). El kernel no enlaza wasmi;
habla con la capa provider a través del puente genérico de líneas JSON. Sin la
capa provider, los widgets <code>wasm_v1</code> se omiten con la indicación
<code>xtop layer install wasm</code> y el resto de la base sigue funcionando.
Los plugins y efectos usan el protocolo de proceso JSON delimitado por líneas,
así que cualquier lenguaje con un runtime puede proporcionarlos (los invitados
<code>wasm_v1</code> también se enrutan a través del provider).</p>

<p>Los widgets runtime se registran por la misma ruta de widgets de plugins que
los widgets proporcionados por plugins, mantienen precedencia sobre el
renderer interno y se referencian en los layouts por el nombre de su
manifiesto. Consulta
<a href="customization.md#runtime-widgets">customization.md
(&ldquo;Runtime Widgets&rdquo;)</a> para directorios y ejemplos;
<code>xtop widget install</code> los instala y
<code>xtop widget list</code> acota el listado a addons de widget.</p>

<hr>

<h2 id="adding-a-plugin-manually">Autoría e instalación de un plugin</h2>

<ol>
  <li>
    <p>Crea un repositorio con un <code>manifest.json</code> y un entrypoint
    ejecutable (o un binario construido por su <code>Cargo.toml</code>):</p>
    <pre><code>{
  "schema": 1,
  "id": "example",
  "name": "Example",
  "version": "0.1.0",
  "kind": "plugin",
  "protocol": "process_json_v1",
  "entrypoint": "entrypoint.sh",
  "description": "Example runtime plugin",
  "actions": ["ping"]
}</code></pre>
  </li>
  <li>
    <p>Instálalo desde el checkout local o su URL git:</p>
    <pre><code>xtop plugin install ./example
xtop plugin install https://github.com/you/xtop-plugin-example</code></pre>
    <p>Para un entrypoint precompilado usa
    <code>--binary &lt;url&gt; --manifest &lt;path|url&gt; [--sha256 &lt;hex&gt;]</code>.
    El comando rechaza un manifiesto cuyo <code>kind</code> no sea
    <code>plugin</code> antes de instalar nada.</p>
  </li>
  <li>
    <p>Verifícalo y ejecútalo:</p>
    <pre><code>xtop plugin list
xtop addon inspect example
xtop addon run example ping</code></pre>
  </li>
</ol>

<p>Los detalles del contrato para autores de plugins (manifest, capacidades,
tipos de error, widgets) viven en la documentación del repo api. El kernel no
enlaza esos crates; los contratos publicados y el protocolo JSON runtime son
la interfaz.</p>

<h2>Licencias</h2>

<p>Los repositorios oficiales de xtop son <code>GPL-3.0-or-later</code>. Los
addons de plugin de terceros son programas separados que hablan el protocolo
de proceso JSON documentado, así que sus autores eligen su propia licencia; no
están sujetos a la licencia de xtop. Lo mismo aplica a widgets, efectos,
extensiones, temas, layouts y layers, ya se instalen desde un repositorio o se
escriban a mano.</p>

<p align="center">
  <a href="../README.md">Volver al README</a>
</p>

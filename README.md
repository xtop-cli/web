<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Web</h1>

<p align="center">Landing page and documentation site for <a href="https://github.com/xtop-cli/xtop">xtop</a>, the cross-platform TUI system monitor written in Rust.</p>

<p align="center">The documentation served here is mirrored literally from every repository of the <a href="https://github.com/xtop-cli">xtop-cli</a> and <a href="https://github.com/xtop-layers">xtop-layers</a> organizations. Local source is <code>xtop-cli 0.1.3</code> (latest published <code>0.1.2</code>): it links the protocol-only <code>xtop-addon-api</code> and <code>xtop-layer-api</code> <code>0.0.1</code> (published on crates.io), <a href="https://github.com/rscluster/sinf"><code>sinf 0.1.4</code></a> from <code>rscluster</code> and no <code>wasmi</code>. The four older author APIs (<code>xtop-plugin-api</code>, <code>xtop-widget-api</code>, <code>xtop-effect-api</code> and <code>xtop-extension-api</code>) remain frozen at <code>0.1.1</code> as legacy SDKs and are not linked by the kernel. Plugins, effects and extensions are runtime <code>process_json_v1</code> addons; <code>wasm_v1</code> widgets/addons run through the optional <code>wasm</code> provider layer. Layers (<code>net</code>, <code>dev</code>, <code>wasm</code>, catalog) live in the <code>xtop-layers</code> org as the dedicated extensibility surface, and addon/layer authors are welcome to contribute. The kernel embeds only the base <code>x</code> theme and <code>Base</code> layout; the rest are catalog assets. Samurai, the standalone MCP server, fade, the widget packs and the compile-time hosts are legacy and are not linked by the standard kernel.</p>

<h2>Documents</h2>

<h3 align="center">Xtop (kernel)</h3>

<ul>
  <li><a href="docs/xtop/README.md">README</a></li>
  <li><a href="docs/xtop/docs/architecture.md">Architecture</a></li>
  <li><a href="docs/xtop/docs/features.md">Features</a></li>
  <li><a href="docs/xtop/docs/installation.md">Installation</a></li>
  <li><a href="docs/xtop/docs/usage.md">Usage</a></li>
  <li><a href="docs/xtop/docs/commands.md">Commands</a></li>
  <li><a href="docs/xtop/docs/core.md">Kernel core</a></li>
  <li><a href="docs/xtop/docs/configuration.md">Configuration</a></li>
  <li><a href="docs/xtop/docs/customization.md">Customization</a></li>
  <li><a href="docs/xtop/docs/colors.md">Colors</a></li>
  <li><a href="docs/xtop/docs/benchmarks.md">Benchmarks</a> — xtop vs resource monitors on Linux, macOS and Windows (times, CPU/RSS, footprint)</li>
  <li><a href="docs/xtop/docs/plugin.md">Plugins</a></li>
  <li><a href="docs/xtop/docs/multi-repo.md">Multi-repo architecture</a></li>
  <li><a href="docs/xtop/docs/design.md">Design language</a></li>
  <li><a href="docs/xtop/ROADMAP.md">Roadmap</a></li>
  <li><a href="docs/xtop/CHANGELOG.md">Changelog</a></li>
  <li><a href="docs/xtop/CONTRIBUTING.md">Contributing</a></li>
</ul>

<h3 align="center">Ecosystem repositories</h3>

<ul>
  <li><a href="docs/api/README.md">API contracts</a> — <code>xtop-addon-api</code>/<code>xtop-layer-api</code> <code>0.0.1</code> plus legacy <code>0.1.1</code> author SDKs</li>
  <li><a href="docs/widgets/README.md">Widgets</a> — compile-time reference packs; runtime widgets are <code>wasm_v1</code> addons</li>
  <li><a href="docs/layouts/README.md">Layouts</a> — JSONC layout assets; the historical <code>xtop-layout</code> crate is not published and not a public API</li>
  <li><a href="docs/themes/README.md">Themes</a> — 12 JSONC themes and the official <code>catalog.json</code></li>
  <li><a href="docs/xtop-layers/README.md">xtop-layers</a> — dedicated extensibility org: layer catalog and installable <code>net</code>, <code>dev</code> and <code>wasm</code> provider layers (hub, <a href="docs/xtop-layers/catalog/README.md">catalog</a>)</li>
  <li><a href="docs/plugins/README.md">Plugins</a> — former <code>xtop-wasm-host</code> source (absorbed by the <code>wasm</code> provider), guest SDK and legacy compile-time samurai plugin</li>
  <li><a href="docs/extensions/README.md">Extensions</a> — runtime extension addons plus the legacy standalone MCP server</li>
  <li><a href="docs/effects/README.md">Effects</a> — runtime effect addons plus the legacy compile-time fade reference</li>
</ul>

<p align="center"><em>Docs are also available in <a href="https://xtop-cli.github.io/web/">Español</a> on the live site (translated under <a href="i18n/es/docs/">i18n/es/docs/</a>).</em></p>

<h2 align="center">Related Repos</h2>

<ul>
  <li><a href="https://github.com/xtop-cli/xtop">Xtop</a></li>
  <li><a href="https://github.com/xtop-cli/api">API</a></li>
  <li><a href="https://github.com/xtop-cli/widgets">Widgets</a></li>
  <li><a href="https://github.com/xtop-cli/layouts">Layouts</a></li>
  <li><a href="https://github.com/xtop-cli/themes">Themes</a></li>
  <li><a href="https://github.com/xtop-layers">xtop-layers</a></li>
  <li><a href="https://github.com/xtop-cli/plugins">Plugins</a></li>
  <li><a href="https://github.com/xtop-cli/extensions">Extensions</a></li>
  <li><a href="https://github.com/xtop-cli/effects">Effects</a></li>
  <li><a href="https://github.com/xtop-cli/web">Web</a></li>
</ul>


<div align="center">
<h2>X</h2>

<a href="https://xscriptor.io">Dev</a>
 &amp; 
<a href="https://github.com/xscriptor">Git</a>
 &amp; 
<a href="https://www.xscriptor.com">X</a>

</div>

## License

GPL-3.0-or-later. See [LICENSE](LICENSE).

<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Web</h1>

<p align="center">Landing page and documentation site for <a href="https://github.com/xtop-cli/xtop">xtop</a>, the cross-platform TUI system monitor written in Rust.</p>

<p align="center">The documentation served here is mirrored literally from every repository of the <a href="https://github.com/xtop-cli">xtop-cli</a> organization. The current kernel is <code>xtop-cli 0.1.2</code> (branch <code>release/v0.1.2</code>, published on crates.io on 2026-12-11): self-contained, with no <code>xtop-*</code> crate dependencies, no <code>wasmi</code>, and <code>sinf 0.1.1</code>. The four author APIs (<code>xtop-plugin-api</code>, <code>xtop-widget-api</code>, <code>xtop-effect-api</code> and <code>xtop-extension-api</code>) are published at <code>0.1.1</code> and are not linked by the kernel. Plugins, effects and extensions are runtime <code>process_json_v1</code> addons; widgets are <code>wasm_v1</code> addons served by the external <code>xtop-wasm-host</code> helper. Samurai, the standalone MCP server, fade, the widget packs and the compile-time hosts are legacy and are not linked by the standard kernel.</p>

<h2>Documents</h2>

<h3 align="center">Xtop (kernel)</h3>

<ul>
  <li><a href="docs/xtop/README.md">README</a></li>
  <li><a href="docs/xtop/docs/features.md">Features</a></li>
  <li><a href="docs/xtop/docs/installation.md">Installation</a></li>
  <li><a href="docs/xtop/docs/usage.md">Usage</a></li>
  <li><a href="docs/xtop/docs/commands.md">Commands</a></li>
  <li><a href="docs/xtop/docs/core.md">Kernel core</a></li>
  <li><a href="docs/xtop/docs/configuration.md">Configuration</a></li>
  <li><a href="docs/xtop/docs/customization.md">Customization</a></li>
  <li><a href="docs/xtop/docs/colors.md">Colors</a></li>
  <li><a href="docs/xtop/docs/plugin.md">Plugins</a></li>
  <li><a href="docs/xtop/docs/multi-repo.md">Multi-repo architecture</a></li>
  <li><a href="docs/xtop/docs/design.md">Design language</a></li>
  <li><a href="docs/xtop/ROADMAP.md">Roadmap</a></li>
  <li><a href="docs/xtop/CHANGELOG.md">Changelog</a></li>
  <li><a href="docs/xtop/CONTRIBUTING.md">Contributing</a></li>
</ul>

<h3 align="center">Ecosystem repositories</h3>

<ul>
  <li><a href="docs/api/README.md">API contracts</a> — published author contracts (<code>0.1.1</code>), kept separate from the self-contained kernel</li>
  <li><a href="docs/widgets/README.md">Widgets</a> — compile-time reference packs; runtime widgets are <code>wasm_v1</code> addons</li>
  <li><a href="docs/layouts/README.md">Layouts</a> — JSONC layout assets; the historical <code>xtop-layout</code> crate is not published and not a public API</li>
  <li><a href="docs/plugins/README.md">Plugins</a> — <code>xtop-wasm-host</code> source, guest SDK and the legacy compile-time samurai plugin</li>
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

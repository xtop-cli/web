export interface Repo {
  key: string; // folder inside docs/
  name: string; // github repo name
  display: string; // human label
  role: string; // short role chip
  description: { en: string; es: string };
  kind: string; // crate | repo etc.
  features: string[];
}

export const REPOS: Repo[] = [
  {
    key: "xtop",
    name: "xtop",
    display: "Xtop",
    role: "kernel",
    kind: "App",
    description: {
      en: "The application itself: a cross-platform TUI system monitor written in Rust. Single-crate kernel with ratatui rendering, system metrics from sinf 0.1.4 (rscluster), protocol-only addon/layer APIs, layers, runtime addons and the full CLI.",
      es: "La aplicación en sí: un monitor de sistema TUI multiplataforma escrito en Rust. Kernel de un solo crate con renderizado ratatui, métricas del sistema con sinf 0.1.4 (rscluster), APIs de protocolo para addons/layers, layers, addons runtime y la CLI completa.",
    },
    features: ["ratatui", "sinf (rscluster)", "crossterm", "Rust 1.95+"],
  },
  {
    key: "api",
    name: "api",
    display: "api",
    role: "contracts",
    kind: "Workspace",
    description: {
      en: "Protocol-only APIs linked by the kernel: xtop-addon-api and xtop-layer-api (0.0.1), plus the frozen legacy author SDKs xtop-plugin-api, xtop-widget-api, xtop-effect-api and xtop-extension-api (0.1.1).",
      es: "APIs solo de protocolo enlazadas por el kernel: xtop-addon-api y xtop-layer-api (0.0.1), más los SDKs legacy congelados xtop-plugin-api, xtop-widget-api, xtop-effect-api y xtop-extension-api (0.1.1).",
    },
    features: ["xtop-addon-api", "xtop-layer-api", "legacy 0.1.1 SDKs"],
  },
  {
    key: "xtop-layers",
    name: "xtop-layers",
    display: "xtop-layers",
    role: "layers",
    kind: "Org",
    description: {
      en: "Dedicated xtop extensibility org: central catalog plus one repo per layer (net network monitor, dev developer monitor, wasm runtime provider, future layers). Layers add top-level commands and continuous TUI scenes through xtop-layer-api.",
      es: "Org dedicada a la extensibilidad de xtop: catálogo central más un repo por layer (net monitor de red, dev monitor de desarrollo, wasm proveedor de runtime, futuros layers). Los layers añaden comandos de nivel superior y escenas TUI continuas mediante xtop-layer-api.",
    },
    features: ["catalog", "net", "dev", "wasm provider"],
  },
  {
    key: "widgets",
    name: "widgets",
    display: "widgets",
    role: "renderers",
    kind: "Workspace",
    description: {
      en: "Legacy compile-time widget reference packs and authoring docs: the default pack (11 widgets) plus the blocks pack. Runtime widgets are wasm_v1 addons served by the optional wasm provider layer.",
      es: "Packs de referencia de widgets en tiempo de compilación (legacy) y documentación de autoría: el pack por defecto (11 widgets) más el pack blocks. Los widgets runtime son addons wasm_v1 servidos por la capa proveedora wasm opcional.",
    },
    features: ["legacy packs", "wasm_v1", "authoring", "xtop-widget-core"],
  },
  {
    key: "layouts",
    name: "layouts",
    display: "layouts",
    role: "arrangement",
    kind: "Crate",
    description: {
      en: "JSONC layout assets and authoring schema: 7 mode layouts + 3 detail presets and the community layouts folder. The kernel owns the layout model and loader and embeds the Base layout; xtop-layout is legacy and unpublished.",
      es: "Assets de layouts JSONC y esquema de autoría: 7 layouts de modo + 3 presets detail y la carpeta de layouts de la comunidad. El kernel posee el modelo y loader de layouts y embebe el layout Base; xtop-layout es legacy y no está publicado.",
    },
    features: ["JSONC", "assets", "Base embedded", "community"],
  },
  {
    key: "themes",
    name: "themes",
    display: "themes",
    role: "themes",
    kind: "Assets",
    description: {
      en: "Official themes for xtop and the asset catalog consumed by xtop theme/layout/config download commands. The kernel embeds x as its base seed; the other themes install from the catalog. Xscriptor-authored themes are GPL-3.0-or-later; other authors keep their own licenses.",
      es: "Temas oficiales para xtop y el catálogo de assets que consumen los comandos xtop theme/layout/config download. El kernel embebe x como semilla base; el resto de temas se instalan desde el catálogo. Los temas de Xscriptor son GPL-3.0-or-later; otros autores conservan sus propias licencias.",
    },
    features: ["x embedded", "12 themes", "catalog.json", "JSONC"],
  },
  {
    key: "plugins",
    name: "plugins",
    display: "plugins",
    role: "functionality",
    kind: "Workspace",
    description: {
      en: "WASM guest SDK/contract sources for runtime widgets plus legacy reference implementations: xtop-plugin-samurai (12 JSON actions, 10 heuristic rules) and the former xtop-wasm-host source, now absorbed by the wasm provider layer. Runtime plugins are process_json_v1 or wasm_v1 addons.",
      es: "Fuentes del SDK y contrato guest WASM para widgets runtime más implementaciones de referencia legacy: xtop-plugin-samurai (12 acciones JSON, 10 reglas heurísticas) y el antiguo código de xtop-wasm-host, absorbido por la capa proveedora wasm. Los plugins runtime son addons process_json_v1 o wasm_v1.",
    },
    features: ["wasm guest SDK", "samurai", "legacy host", "wasm_v1"],
  },
  {
    key: "extensions",
    name: "extensions",
    display: "extensions",
    role: "extension addons",
    kind: "Workspace",
    description: {
      en: "Runtime extension addons (process_json_v1 action addons) plus legacy reference sources: xtop-extension-mcp, a standalone Model Context Protocol server over stdio. The kernel does not host MCP.",
      es: "Addons de extensión runtime (addons de acciones process_json_v1) más fuentes de referencia legacy: xtop-extension-mcp, un servidor standalone del Model Context Protocol sobre stdio. El kernel no aloja MCP.",
    },
    features: ["process_json_v1", "MCP legacy", "JSON-RPC 2.0"],
  },
  {
    key: "effects",
    name: "effects",
    display: "effects",
    role: "animation",
    kind: "Workspace",
    description: {
      en: "Runtime frame effect addons (process_json_v1) plus the legacy compile-time reference xtop-effect-fade — fades the rendered frame in from black over 500 ms, deterministic and zero-config.",
      es: "Addons de efectos de frame runtime (process_json_v1) más la referencia legacy en tiempo de compilación xtop-effect-fade — funde el frame renderizado desde negro en 500 ms, determinista y sin configuración.",
    },
    features: ["process_json_v1", "fade legacy", "500 ms"],
  },
];

export const GITHUB_ORG = "https://github.com/xtop-cli";
export const LAYERS_ORG = "https://github.com/xtop-layers";
export const SINF_REPO = "https://github.com/rscluster/sinf";
export const RAW_PREFIX = "https://raw.githubusercontent.com/xtop-cli";
export const XSCRIPTOR = {
  dev: "https://www.xscriptor.io",
  github: "https://github.com/xscriptor",
  web: "https://www.xscriptor.com",
  colors: "https://github.com/xscriptor-colors/assets",
};

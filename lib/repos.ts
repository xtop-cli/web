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
      en: "The application itself: a cross-platform TUI system monitor written in Rust. Single-crate kernel with ratatui rendering, sinf 0.1.3 providers, protocol-only addon/layer APIs, layers, runtime addons and the full CLI.",
      es: "La aplicación en sí: un monitor de sistema TUI multiplataforma escrito en Rust. Kernel de un solo crate con renderizado ratatui, providers de sinf 0.1.3, APIs de protocolo para addons/layers, layers, addons runtime y la CLI completa.",
    },
    features: ["ratatui", "sinf", "crossterm", "Rust 1.95+"],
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
      en: "Layer ecosystem: central catalog plus one repo per layer (net network monitor, dev developer monitor, wasm runtime provider, future layers). Layers add top-level commands and continuous TUI scenes through xtop-layer-api.",
      es: "Ecosistema de layers: catálogo central más un repo por layer (net monitor de red, dev monitor de desarrollo, wasm proveedor de runtime, futuros layers). Los layers añaden comandos de nivel superior y escenas TUI continuas mediante xtop-layer-api.",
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
      en: "Widget packs of renderers against xtop-widget-api: the default pack (11 widgets) plus the blocks pack — one crate per widget, plus the shared xtop-widget-core engine.",
      es: "Packs de widgets (renderers) contra xtop-widget-api: el pack por defecto (11 widgets) más el pack blocks — un crate por widget, con el motor compartido xtop-widget-core.",
    },
    features: ["cpu", "memory", "network", "processes", "battery", "gpu", "summary", "sensors"],
  },
  {
    key: "layouts",
    name: "layouts",
    display: "layouts",
    role: "arrangement",
    kind: "Crate",
    description: {
      en: "The xtop-layout crate: data-driven layout model, JSONC loader, layout modes and terminal-size degradation. Ships 7 mode layouts + 3 detail presets and hosts the community layouts folder.",
      es: "El crate xtop-layout: modelo de layout guiado por datos, loader JSONC, modos de layout y degradación por tamaño de terminal. Incluye 7 layouts de modo + 3 presets detail y la carpeta de layouts de la comunidad.",
    },
    features: ["JSONC", "splits", "modes", "presets"],
  },
  {
    key: "themes",
    name: "themes",
    display: "themes",
    role: "themes",
    kind: "Assets",
    description: {
      en: "Official themes for xtop and the asset catalog consumed by xtop theme/layout/config download commands. Xscriptor-authored themes are GPL-3.0-or-later; other authors keep their own licenses.",
      es: "Temas oficiales para xtop y el catálogo de assets que consumen los comandos xtop theme/layout/config download. Los temas de Xscriptor son GPL-3.0-or-later; otros autores conservan sus propias licencias.",
    },
    features: ["12 themes", "catalog.json", "JSONC", "GPL-3.0-or-later"],
  },
  {
    key: "plugins",
    name: "plugins",
    display: "plugins",
    role: "functionality",
    kind: "Workspace",
    description: {
      en: "Plugin implementations against xtop-plugin-api. First member: xtop-plugin-samurai — an AI-aware plugin exposing 12 JSON actions and 10 heuristic threat-detection rules.",
      es: "Implementaciones de plugins contra xtop-plugin-api. Primer miembro: xtop-plugin-samurai — un plugin consciente de IA con 12 acciones JSON y 10 reglas heurísticas de detección de amenazas.",
    },
    features: ["samurai", "12 actions", "10 rules", "JSON API"],
  },
  {
    key: "extensions",
    name: "extensions",
    display: "extensions",
    role: "kernel hooks",
    kind: "Workspace",
    description: {
      en: "Server-style extensions against xtop-extension-api. First member: xtop-extension-mcp — a Model Context Protocol server over stdio that exposes xtop and its hosted plugins as MCP tools.",
      es: "Extensiones de tipo servidor contra xtop-extension-api. Primer miembro: xtop-extension-mcp — un servidor del Model Context Protocol sobre stdio que expone xtop y sus plugins alojados como tools MCP.",
    },
    features: ["MCP", "JSON-RPC 2.0", "stdio"],
  },
  {
    key: "effects",
    name: "effects",
    display: "effects",
    role: "animation",
    kind: "Workspace",
    description: {
      en: "Frame effects against xtop-effect-api. First member: xtop-effect-fade — fades the rendered frame in from black over 500 ms, deterministic and zero-config.",
      es: "Efectos de frame contra xtop-effect-api. Primer miembro: xtop-effect-fade — funde el frame renderizado desde negro en 500 ms, determinista y sin configuración.",
    },
    features: ["fade", "500 ms", "deterministic"],
  },
];

export const GITHUB_ORG = "https://github.com/xtop-cli";
export const RAW_PREFIX = "https://raw.githubusercontent.com/xtop-cli";
export const XSCRIPTOR = {
  dev: "https://www.xscriptor.io",
  github: "https://github.com/xscriptor",
  web: "https://www.xscriptor.com",
  colors: "https://github.com/xscriptor-colors/assets",
};

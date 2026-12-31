export type Locale = "es" | "en";

export const DEFAULT_LOCALE: Locale = "es";

export const ASSET_BASE = process.env.NEXT_PUBLIC_ASSET_PREFIX ?? "";
export const asset = (p: string) => `${ASSET_BASE}${p}`;

/** Strip the deployment sub-path (ASSET_BASE, e.g. "/web") from a pathname so
 *  locale detection and language switching work under any prefix. */
export function stripSubPath(pathname: string | null): string {
  if (!pathname) return "/";
  if (ASSET_BASE && pathname.startsWith(ASSET_BASE)) {
    const rest = pathname.slice(ASSET_BASE.length);
    return rest || "/";
  }
  return pathname;
}

/** Map a URL path to its content locale:
 *  - /docs/es/*      → es (Spanish docs)
 *  - /en*, /docs/en/*, /docs/* (English alias) → en
 *  - / (Spanish landing) and anything else → es */
export function localeFromPath(pathname: string | null): Locale {
  const p = stripSubPath(pathname);
  if (!p) return DEFAULT_LOCALE;
  if (p.startsWith("/docs/es")) return "es";
  if (p.startsWith("/en") || p.startsWith("/docs/")) return "en";
  return "es";
}

export const isEnPath = (p: string | null) => localeFromPath(p) === "en";

/** Hub path for a docs locale (Spanish docs live at /docs/es, English at /docs/en). */
export const docsHub = (locale: Locale) => `/docs/${locale}/`;

/* ------------------------------------------------------------------ */

export interface Stat {
  n: number;
  suffix: string;
  label: string;
}

export interface FeatureCopy {
  title: string;
  body: string;
  tags: string[];
}

export interface PreviewCopy {
  cap: string;
  badge: string;
}

export interface InstallCopy {
  head: string;
  hint: string;
  code: string;
}

export interface KeyRow {
  what: string;
  k: string;
}

export interface Copy {
  langName: string;
  meta: { title: string; description: string };
  header: {
    home: string;
    benchmarks: string;
    docs: string;
    github: string;
    switchTo: string;
    switchLabel: string;
    toggleLight: string;
    toggleDark: string;
    skip: string;
  };
  hero: {
    kicker: string;
    title: string[]; // [pre, hl1, mid, hl2, post]
    lede: string;
    ctaInstall: string;
    ctaDocs: string;
  };
  badges: string[];
  stats: Stat[];
  features: {
    kicker: string;
    title: string;
    note: string;
    items: FeatureCopy[];
  };
  screenshots: {
    kicker: string;
    title: string;
    note: string;
    items: PreviewCopy[];
  };
  benchmarks: {
    kicker: string;
    title: string;
    note: string;
    tuiTitle: string;
    tuiNote: string;
    cliSnapshotTitle: string;
    cliSnapshotNote: string;
    cliVersionTitle: string;
    takeawaysTitle: string;
    takeaways: { label: string; value: string }[];
    footprintTitle: string;
    footprintNote: string;
    footnote: string;
    docsLink: string;
  };
  palettes: {
    kicker: string;
    title: string;
    note: string;
    siteDark: string;
    siteLight: string;
    reference: string;
  };
  layers: {
    kicker: string;
    title: string;
    note: string;
    cta: string;
    docs: string;
    welcome: string;
  };
  ecosystem: {
    kicker: string;
    title: string;
    note: string;
  };
  install: {
    kicker: string;
    title: string;
    note: string;
    panels: InstallCopy[];
    notes: { title: string; body: string }[];
  };
  keys: {
    kicker: string;
    title: string;
    note: string;
    rows: KeyRow[];
  };
  cta: {
    title: string;
    body: string;
    github: string;
    docs: string;
  };
  footer: {
    about: string;
    ecosystem: string;
    docs: string;
    resources: string;
    license: string;
    themeNote: string;
    quick: {
      installation: string;
      usage: string;
      configuration: string;
      colors: string;
      roadmap: string;
    };
  };
}

/* ================================================================== */
/*                              ESPAÑOL                                */
/* ================================================================== */

const ES: Copy = {
  langName: "Español",
  meta: {
    title: "Xtop — monitor de sistema TUI multiplataforma",
    description:
      "Xtop es un monitor de sistema TUI multiplataforma escrito en Rust con ratatui: métricas del sistema con sinf (rscluster), CPU, memoria, red, almacenamiento, procesos, GPU, batería, un tema x personalizable y layers extensibles.",
  },
  header: {
    home: "Inicio",
    benchmarks: "Benchmarks",
    docs: "Docs",
    github: "GitHub",
    switchTo: "Switch to English",
    switchLabel: "EN",
    toggleLight: "Cambiar a tema claro (Madrid)",
    toggleDark: "Cambiar a tema oscuro (X)",
    skip: "Saltar al contenido",
  },
  hero: {
    kicker: "TUI system monitor · Rust",
    title: [
      "Monitoriza tu sistema ",
      "dentro",
      " de la ",
      "terminal",
      ".",
    ],
    lede: "**xtop** es un monitor de sistema TUI multiplataforma escrito en `Rust`: renderizado con `ratatui`, métricas reales con [sinf](https://github.com/rscluster/sinf) de `rscluster` (API segura, amplia cobertura y snapshots optimizados para sondeo en paralelo), y un kernel fino rodeado de un ecosistema modular — widgets, layouts, addons y layers extensibles en `github.com/xtop-layers`.",
    ctaInstall: "Instalar",
    ctaDocs: "Documentación",
  },
  badges: ["Rust 1.95+", "ratatui", "sinf · rscluster", "linux · macOS · windows", "GPL-3.0-or-later"],
  stats: [
    { n: 2, suffix: "", label: "APIs de protocolo publicadas (0.0.1)" },
    { n: 4, suffix: "", label: "tipos de addon instalables" },
    { n: 3, suffix: "", label: "layers: net, dev y proveedor wasm" },
    { n: 1, suffix: "", label: "tema x y layout Base embebidos" },
    { n: 0, suffix: "", label: "wasmi dentro del kernel" },
  ],
  features: {
    kicker: "features",
    title: "Lo que xtop mide — y cómo lo pinta",
    note: "Métricas reales, sin datos inventados: si el hardware no expone una lectura, el widget muestra su estado vacío honesto. Resumen tomado de [docs/features.md](/docs/es/xtop/docs/features/).",
    items: [
      {
        title: "CPU",
        body: "Uso por núcleo e hilo con gauges horizontales, temperatura máxima por sensores y gráfico histórico.",
        tags: ["per-core", "temps"],
      },
      {
        title: "Memory",
        body: "Gauges de RAM y Swap con gráfico de línea histórico y ventana de puntos configurable.",
        tags: ["ram", "swap", "history"],
      },
      {
        title: "Network",
        body: "Seguimiento RX/TX en tiempo real por interfaz, con totales y gráfico dual de serie.",
        tags: ["rx", "tx", "per-iface"],
      },
      {
        title: "Storage · Disk I/O",
        body: "Gauges de uso por punto de montaje y velocidades de lectura/escritura por dispositivo en bytes/s.",
        tags: ["mounts", "read/write"],
      },
      {
        title: "Processes",
        body: "Lista con búsqueda en vivo, orden por CPU/Mem/PID/Name con marcador de dirección y selección anclada a PID.",
        tags: ["search", "sort", "kill"],
      },
      {
        title: "GPU · Battery",
        body: "GPU por nvidia-smi (NVIDIA, cualquier SO) o sysfs en Linux; batería real en Linux, macOS y Windows.",
        tags: ["real probes", "honest empty"],
      },
      {
        title: "System data · sinf",
        body: "Todas las lecturas del sistema vienen de `sinf` de `rscluster`: API pública segura, amplia cobertura de hardware y software, y snapshots incrementales optimizados para sondeo en paralelo.",
        tags: ["rscluster", "safe api", "coverage"],
      },
      {
        title: "Themes",
        body: "El tema `x` viene incluido y es totalmente personalizable: cualquier tema es un JSONC con 16 slots de rol fijo; los demás se instalan desde el catálogo.",
        tags: ["x base", "jsonc", "customizable"],
      },
      {
        title: "Layouts",
        body: "Layout `Base` embebido más layouts JSONC instalables; el kernel resuelve widgets por nombre.",
        tags: ["base", "jsonc", "installable"],
      },
      {
        title: "Layers",
        body: "Capas instalables que añaden comandos como `xtop net` o `xtop dev`, escenas TUI continuas, acciones y configuración propia; la capa `wasm` provee el runtime WASM.",
        tags: ["extensible", "commands", "scenes"],
      },
      {
        title: "Runtime addons",
        body: "Plugins, efectos y extensiones son procesos `process_json_v1`; los widgets `wasm_v1` y demás guests corren por la capa proveedora `wasm`. Se instalan sin recompilar.",
        tags: ["process_json_v1", "wasm_v1", "install"],
      },
    ],
  },
  screenshots: {
    kicker: "screenshots",
    title: "Así se ve en una terminal real",
    note: "Capturas del repo del kernel (**xtop/assets/previews**). Cada layout responde al ancho y alto de tu terminal, con un suelo de 40×8.",
    items: [
      { cap: "Dashboard", badge: "layout por defecto" },
      { cap: "Detail Processes", badge: "detalle de procesos" },
      { cap: "Detail Network", badge: "red e interfaces" },
      { cap: "Detail Dashboard", badge: "cpu · summary · sensors" },
      { cap: "Process Focus", badge: "procesos" },
      { cap: "Process Focus", badge: "theme berlin" },
      { cap: "xtop en Windows", badge: "monitor de sistema" },
      { cap: "xtop en Windows", badge: "monitor de sistema" },
    ],
  },
  benchmarks: {
    kicker: "benchmarks",
    title: "Rendimiento medido",
    note: "Tablas comparativas de xtop frente a monitores de recursos populares (btop, htop, bottom, glances, bpytop, bashtop, top). Aquí se resume el host Linux; el documento incluye también macOS (Apple M4) y Windows, con metodología completa en [docs/benchmarks.md](/docs/en/xtop/docs/benchmarks/).",
    tuiTitle: "TUI — arranque y estado estable",
    tuiNote: "Primer contenido ms (med / media / p95), CPU sostenido % (med / media), RSS MiB (med / media / p95).",
    cliSnapshotTitle: "Snapshots one-shot",
    cliSnapshotNote: "Tiempo de pared, CPU y RSS por comando. Las rutas rápidas de xtop evitan el warmup de 200 ms.",
    cliVersionTitle: "Arranque CLI (--version)",
    takeawaysTitle: "Claves",
    takeaways: [
      { label: "Primer contenido TUI", value: "btop 17.9 ms; bottom 25.8 ms; htop 44.9 ms; xtop 61.9 ms; bashtop 93.2 ms; glances 137.5 ms; top 215.9 ms; bpytop 216.2 ms" },
      { label: "RSS estable más bajo", value: "top 5.71 MiB; htop 7.70 MiB; xtop 8.57 MiB; bottom 14.96 MiB; bashtop 32.38 MiB; btop 32.82 MiB; bpytop 49.07 MiB; glances 51.52 MiB" },
      { label: "Snapshot completo xtop", value: "status --json 265.1 ms / 57.1 ms CPU / 7.6 MiB (incluye warmup de 200 ms); processes --json 263.2 ms" },
      { label: "Snapshots comparables", value: "top -b -n 1 215.6 ms; glances --stdout-json 2155.7 ms; xtop status memory 1.3 ms; info 1.0 ms" },
      { label: "Huella", value: "xtop 6.05 MiB; btop 1.56 MiB; htop 395.2 KiB; bottom 5.33 MiB; glances 7.15 MiB + 22.0 MiB Python deps" },
    ],
    footprintTitle: "Huella",
    footprintNote: "Tamaño comprimido, instalado y ejecutable. Paquetes extraídos en /tmp, sin instalar nada en el sistema.",
    footnote: "Primer contenido = primeros ≥4 caracteres visibles tras limpiar ANSI; CPU/RSS sostenidos = ventana de 2 s tras 2 s de asentamiento; CLI = 5 ejecuciones con HOME/XDG/TMPDIR aislados. Host compartido con carga alta: comparar medianas/ratios, no milisegundos absolutos. Limitaciones y método completo en el documento.",
    docsLink: "Ver documento completo de benchmarks",
  },
  palettes: {
    kicker: "themes",
    title: "Un tema incluido, infinitas variantes",
    note: "El kernel embebe `x` como semilla base y cualquier tema es un asset JSONC con 16 slots de **rol fijo** (alert, good, warn, rx, tx, accent, dim, serie): edítalo o crea el tuyo. Los otros once temas se instalan desde el catálogo. Este sitio usa **X** en oscuro y **Madrid** en claro, desde [xscriptor-colors/assets](https://github.com/xscriptor-colors/assets).",
    siteDark: "tema base",
    siteLight: "sitio: light",
    reference: "Referencia completa de slots y roles en [docs/colors.md](/docs/es/xtop/docs/colors/).",
  },
  layers: {
    kicker: "layers",
    title: "Layers: la extensibilidad de xtop",
    note: "Una sección dedicada a extender xtop: layers instalables que añaden comandos, escenas TUI continuas, acciones y su propia configuración, como `net`, `dev` y el proveedor `wasm`. El catálogo y las capas viven en [github.com/xtop-layers](https://github.com/xtop-layers/).",
    cta: "Explorar xtop-layers →",
    docs: "Docs de layers",
    welcome: "Autores de addons y layers son bienvenidos a contribuir y cubrir cualquier necesidad de monitoreo.",
  },
  ecosystem: {
    kicker: "ecosystem",
    title: "Nueve repos, contratos compartidos",
    note: "Los addons y layers hablan protocolos documentados y cada repo compila por separado, nunca dentro del kernel. Documentación completa, espejada desde cada repositorio, en [/docs/es](/docs/es/).",
  },
  install: {
    kicker: "install",
    title: "En marcha en un minuto",
    note: "`install.sh` detecta la distro, instala Rust si falta, compila en release y deja el binario en `/usr/local/bin`. Guía completa en [docs/installation.md](/docs/es/xtop/docs/installation/).",
    panels: [
      {
        head: "Linux y macOS · prebuilt",
        hint: "binario verificado, sin Rust",
        code: "curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.sh | bash",
      },
      {
        head: "Windows · prebuilt",
        hint: "PowerShell, sin Rust",
        code: "irm https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.ps1 | iex",
      },
      {
        head: "Build desde fuente · Linux",
        hint: "detecta el gestor de paquetes",
        code: "curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install.sh | bash",
      },
      {
        head: "Build desde fuente",
        hint: "release optimizado",
        code: "git clone https://github.com/xtop-cli/xtop.git\ncd xtop\ncargo build --release",
      },
    ],
    notes: [
      {
        title: "Uninstall",
        body: "Linux: `curl -fsSL …/install.sh | bash -s -- --uninstall` · Windows: `irm …/uninstall.ps1 | iex`. La configuración de usuario se conserva.",
      },
      {
        title: "Primera ejecución",
        body: "Al salir con `q` se guarda `config.json` y se siembra el tema base `x.jsonc` en el directorio de configuración de tu plataforma. El resto de temas y layouts se instalan desde el catálogo con `xtop theme download` y `xtop layout download`.",
      },
    ],
  },
  keys: {
    kicker: "usage",
    title: "Teclas esenciales",
    note: "Todo es reasignable en `config.json`. La lista completa está en [docs/usage.md](/docs/es/xtop/docs/usage/) y dentro de la app con `?`.",
    rows: [
      { what: "salir (guarda la config)", k: "q" },
      { what: "ayuda / keybindings", k: "?" },
      { what: "siguiente / anterior tema", k: "t / T" },
      { what: "siguiente layout", k: "l" },
      { what: "full-screen / ciclar widget", k: "f / F" },
      { what: "buscar procesos", k: "/" },
      { what: "paleta de comandos", k: "ctrl+p" },
      { what: "matar proceso seleccionado", k: "k" },
      { what: "ciclar columna de orden", k: "s" },
    ],
  },
  cta: {
    title: "¿Quieres aportar código?",
    body: "Cada área es un repo independiente: widget packs, layouts, plugins, efectos, extensiones y layers se contribuyen sin tocar el kernel (los layers viven en la org **xtop-layers**). Empieza por **CONTRIBUTING** y el **roadmap**.",
    github: "github.com/xtop-cli →",
    docs: "Explorar docs",
  },
  footer: {
    about:
      "Monitor de sistema TUI multiplataforma escrito en Rust. Renderizado con ratatui, métricas de sinf (rscluster) — un kernel fino al centro de un ecosistema modular de addons y layers.",
    ecosystem: "Ecosistema",
    docs: "Docs",
    resources: "Recursos",
    license: "© 2026 xtop-cli · GPL-3.0-or-later · Rust 1.95+",
    themeNote: "Oscuro: X · Claro: Madrid — temas de",
    quick: {
      installation: "Instalación",
      usage: "Uso",
      configuration: "Configuración",
      colors: "Colores",
      roadmap: "Roadmap",
    },
  },
};

/* ================================================================== */
/*                              ENGLISH                               */
/* ================================================================== */

const EN: Copy = {
  langName: "English",
  meta: {
    title: "Xtop — a cross-platform TUI system monitor",
    description:
      "Xtop is a cross-platform TUI system monitor written in Rust with ratatui: system metrics from sinf (rscluster), CPU, memory, network, storage, processes, GPU, battery, a customizable x theme and extensible layers.",
  },
  header: {
    home: "Home",
    benchmarks: "Benchmarks",
    docs: "Docs",
    github: "GitHub",
    switchTo: "Cambiar a español",
    switchLabel: "ES",
    toggleLight: "Switch to light theme (Madrid)",
    toggleDark: "Switch to dark theme (X)",
    skip: "Skip to content",
  },
  hero: {
    kicker: "TUI system monitor · Rust",
    title: [
      "Watch your ",
      "system",
      " from your ",
      "terminal",
      ".",
    ],
    lede: "**xtop** is a cross-platform TUI system monitor written in `Rust`: rendered with `ratatui`, measured with real [sinf](https://github.com/rscluster/sinf) metrics from `rscluster` (safe API, broad coverage and snapshots optimized for parallel polling), and built as a thin kernel around a modular ecosystem — widgets, layouts, addons and extensible layers at `github.com/xtop-layers`.",
    ctaInstall: "Install",
    ctaDocs: "Documentation",
  },
  badges: ["Rust 1.95+", "ratatui", "sinf · rscluster", "linux · macOS · windows", "GPL-3.0-or-later"],
  stats: [
    { n: 2, suffix: "", label: "protocol APIs published (0.0.1)" },
    { n: 4, suffix: "", label: "installable addon kinds" },
    { n: 3, suffix: "", label: "layers: net, dev and wasm provider" },
    { n: 1, suffix: "", label: "embedded x theme and Base layout" },
    { n: 0, suffix: "", label: "wasmi inside the kernel" },
  ],
  features: {
    kicker: "features",
    title: "What xtop measures — and how it paints it",
    note: "Real metrics, no fabricated data: when the hardware exposes no reading, the widget shows its honest empty state. Summary taken from [docs/features.md](/docs/en/xtop/docs/features/).",
    items: [
      {
        title: "CPU",
        body: "Usage per core and thread with horizontal gauges, max temperature from hardware sensors, and a historical chart.",
        tags: ["per-core", "temps"],
      },
      {
        title: "Memory",
        body: "RAM and Swap gauges with a historical line chart and a configurable history window.",
        tags: ["ram", "swap", "history"],
      },
      {
        title: "Network",
        body: "Real-time RX/TX tracking per interface, with totals and a dual-series chart.",
        tags: ["rx", "tx", "per-iface"],
      },
      {
        title: "Storage · Disk I/O",
        body: "Usage gauges per mount point and read/write speeds per device, in bytes per second.",
        tags: ["mounts", "read/write"],
      },
      {
        title: "Processes",
        body: "Live search, CPU/Mem/PID/Name sorting with direction marker, and PID-anchored selection.",
        tags: ["search", "sort", "kill"],
      },
      {
        title: "GPU · Battery",
        body: "GPU via nvidia-smi (NVIDIA, any OS) or sysfs on Linux; real battery probes on Linux, macOS and Windows.",
        tags: ["real probes", "honest empty"],
      },
      {
        title: "System data · sinf",
        body: "Every system reading comes from `sinf` by `rscluster`: safe public API, broad hardware and software coverage, and incremental snapshots optimized for parallel polling.",
        tags: ["rscluster", "safe api", "coverage"],
      },
      {
        title: "Themes",
        body: "The `x` theme ships embedded and is fully customizable: every theme is a JSONC file with 16 fixed-role slots; the rest install from the catalog.",
        tags: ["x base", "jsonc", "customizable"],
      },
      {
        title: "Layouts",
        body: "Embedded `Base` layout plus installable JSONC layouts; the kernel resolves widgets by name.",
        tags: ["base", "jsonc", "installable"],
      },
      {
        title: "Layers",
        body: "Installable capabilities that add commands like `xtop net` or `xtop dev`, continuous TUI scenes, actions and their own config; the `wasm` layer provides the WASM runtime.",
        tags: ["extensible", "commands", "scenes"],
      },
      {
        title: "Runtime addons",
        body: "Plugins, effects and extensions are `process_json_v1` processes; `wasm_v1` widgets and other guests run through the `wasm` provider layer. Install them without recompiling.",
        tags: ["process_json_v1", "wasm_v1", "install"],
      },
    ],
  },
  screenshots: {
    kicker: "screenshots",
    title: "This is how it looks in a real terminal",
    note: "Captures from the kernel repo (**xtop/assets/previews**). Every layout adapts to the terminal width and height, with a hard floor of 40×8.",
    items: [
      { cap: "Dashboard", badge: "default layout" },
      { cap: "Detail Processes", badge: "process detail" },
      { cap: "Detail Network", badge: "network & interfaces" },
      { cap: "Detail Dashboard", badge: "cpu · summary · sensors" },
      { cap: "Process Focus", badge: "processes" },
      { cap: "Process Focus", badge: "berlin theme" },
      { cap: "xtop on Windows", badge: "system monitor" },
      { cap: "xtop on Windows", badge: "system monitor" },
    ],
  },
  benchmarks: {
    kicker: "benchmarks",
    title: "Measured performance",
    note: "Head-to-head tables against popular resource monitors (btop, htop, bottom, glances, bpytop, bashtop, top). The landing summarizes the Linux host; the full document also covers macOS (Apple M4) and Windows, with complete methodology in [docs/benchmarks.md](/docs/en/xtop/docs/benchmarks/).",
    tuiTitle: "TUI — startup and steady state",
    tuiNote: "First content ms (med / mean / p95), steady CPU % (med / mean), RSS MiB (med / mean / p95).",
    cliSnapshotTitle: "One-shot snapshots",
    cliSnapshotNote: "Wall time, CPU and RSS per command. xtop quick paths avoid the 200 ms CPU warm-up.",
    cliVersionTitle: "CLI startup (--version)",
    takeawaysTitle: "Takeaways",
    takeaways: [
      { label: "TUI first content", value: "btop 17.9 ms; bottom 25.8 ms; htop 44.9 ms; xtop 61.9 ms; bashtop 93.2 ms; glances 137.5 ms; top 215.9 ms; bpytop 216.2 ms" },
      { label: "Lowest steady RSS", value: "top 5.71 MiB; htop 7.70 MiB; xtop 8.57 MiB; bottom 14.96 MiB; bashtop 32.38 MiB; btop 32.82 MiB; bpytop 49.07 MiB; glances 51.52 MiB" },
      { label: "Full xtop snapshot", value: "status --json 265.1 ms / 57.1 ms CPU / 7.6 MiB (includes 200 ms warm-up); processes --json 263.2 ms" },
      { label: "Comparable snapshots", value: "top -b -n 1 215.6 ms; glances --stdout-json 2155.7 ms; xtop status memory 1.3 ms; info 1.0 ms" },
      { label: "Footprint", value: "xtop 6.05 MiB; btop 1.56 MiB; htop 395.2 KiB; bottom 5.33 MiB; glances 7.15 MiB + 22.0 MiB Python deps" },
    ],
    footprintTitle: "Footprint",
    footprintNote: "Compressed, installed and executable sizes. Packages extracted under /tmp; nothing installed on the system.",
    footnote: "First content = first ≥4 visible non-space characters after ANSI stripping; steady CPU/RSS = 2 s window after 2 s settle; CLI = 5 runs with isolated HOME/XDG/TMPDIR. Shared host under load: compare medians/ratios, not absolute milliseconds. Full methodology and limitations are in the document.",
    docsLink: "Full benchmark document",
  },
  palettes: {
    kicker: "themes",
    title: "One included theme, endless variants",
    note: "The kernel embeds `x` as its base seed and every theme is a JSONC asset with 16 slots of **fixed role** (alert, good, warn, rx, tx, accent, dim, series): edit it or write your own. The other eleven themes install from the catalog. This site uses **X** in dark and **Madrid** in light, from [xscriptor-colors/assets](https://github.com/xscriptor-colors/assets).",
    siteDark: "base theme",
    siteLight: "site: light",
    reference: "Full slot and role reference in [docs/colors.md](/docs/en/xtop/docs/colors/).",
  },
  layers: {
    kicker: "layers",
    title: "Layers: xtop's extensibility",
    note: "A dedicated section for extending xtop: installable layers that add commands, continuous TUI scenes, actions and their own configuration, such as `net`, `dev` and the `wasm` provider. The catalog and layers live at [github.com/xtop-layers](https://github.com/xtop-layers/).",
    cta: "Explore xtop-layers →",
    docs: "Layers docs",
    welcome: "Addon and layer authors are welcome to contribute and cover any monitoring need.",
  },
  ecosystem: {
    kicker: "ecosystem",
    title: "Nine repos, shared contracts",
    note: "Addons and layers speak documented protocols and each repo compiles standalone, never inside the kernel. Full documentation, mirrored from every repository, lives at [/docs/en](/docs/en/).",
  },
  install: {
    kicker: "install",
    title: "Up and running in a minute",
    note: "`install.sh` detects the distribution, installs Rust if missing, builds in release mode and drops the binary into `/usr/local/bin`. Full guide in [docs/installation.md](/docs/en/xtop/docs/installation/).",
    panels: [
      {
        head: "Linux & macOS · prebuilt",
        hint: "verified binary, no Rust",
        code: "curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.sh | bash",
      },
      {
        head: "Windows · prebuilt",
        hint: "PowerShell, no Rust",
        code: "irm https://raw.githubusercontent.com/xtop-cli/xtop/main/install-prebuilt.ps1 | iex",
      },
      {
        head: "Build from source · Linux",
        hint: "detects the package manager",
        code: "curl -fsSL https://raw.githubusercontent.com/xtop-cli/xtop/main/install.sh | bash",
      },
      {
        head: "Build from source",
        hint: "release build",
        code: "git clone https://github.com/xtop-cli/xtop.git\ncd xtop\ncargo build --release",
      },
    ],
    notes: [
      {
        title: "Uninstall",
        body: "Linux: `curl -fsSL …/install.sh | bash -s -- --uninstall` · Windows: `irm …/uninstall.ps1 | iex`. User configuration is kept.",
      },
      {
        title: "First run",
        body: "Quitting with `q` saves `config.json` and seeds the base `x.jsonc` theme into your platform config directory. The rest of the themes and layouts install from the catalog with `xtop theme download` and `xtop layout download`.",
      },
    ],
  },
  keys: {
    kicker: "usage",
    title: "Essential keys",
    note: "Everything is rebindable in `config.json`. The full list lives in [docs/usage.md](/docs/en/xtop/docs/usage/) and in-app via `?`.",
    rows: [
      { what: "quit (saves config)", k: "q" },
      { what: "help / keybindings", k: "?" },
      { what: "next / previous theme", k: "t / T" },
      { what: "next layout", k: "l" },
      { what: "full-screen / cycle widget", k: "f / F" },
      { what: "search processes", k: "/" },
      { what: "command palette", k: "ctrl+p" },
      { what: "kill selected process", k: "k" },
      { what: "cycle sort column", k: "s" },
    ],
  },
  cta: {
    title: "Want to contribute code?",
    body: "Every area is an independent repo: widget packs, layouts, plugins, effects, extensions and layers are contributed without touching the kernel (layers live in the **xtop-layers** org). Start with **CONTRIBUTING** and the **roadmap**.",
    github: "github.com/xtop-cli →",
    docs: "Browse the docs",
  },
  footer: {
    about:
      "Cross-platform TUI system monitor written in Rust. Rendered with ratatui, measured with sinf (rscluster) — a thin kernel at the center of a modular ecosystem of addons and layers.",
    ecosystem: "Ecosystem",
    docs: "Docs",
    resources: "Resources",
    license: "© 2026 xtop-cli · GPL-3.0-or-later · Rust 1.95+",
    themeNote: "Dark: X · Light: Madrid — themes from",
    quick: {
      installation: "Installation",
      usage: "Usage",
      configuration: "Configuration",
      colors: "Colors",
      roadmap: "Roadmap",
    },
  },
};

export const COPY: Record<Locale, Copy> = { es: ES, en: EN };

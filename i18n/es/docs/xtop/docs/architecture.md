# Arquitectura de Xtop

Este documento es la fuente de verdad para la estructura del kernel de xtop:
sus capas, fronteras de extensión y las reglas que sigue cada fichero fuente.
Describe el código que existe hoy y la estructura que el código nuevo debe
mantener.

Documentos relacionados:

- `context/xtop/architecture.md` — contexto derivado del workspace; refleja las
  reglas de este fichero.
- `docs/design.md` — lenguaje de diseño visual y reglas de visualización de
  widgets.
- `docs/core.md` — detalles de runtime para providers, estado, addons y layouts.

## 1. Forma del sistema

El kernel es un único paquete Cargo (`xtop-cli`) con una librería
(`src/lib.rs`) y un binario (`src/main.rs`). `main` solo reenvía a
`xtop::cli::run()`.

El kernel enlaza exactamente dos crates de API solo de protocolo:

- `xtop-addon-api` (`0.0.1`) posee el modelo de datos compartido, los
  manifiestos/kinds/protocolos de addons (`process_json_v1`/`wasm_v1`), las
  peticiones de proceso, los tipos de frame de efecto y los tipos wire de
  widget;
- `xtop-layer-api` (`0.0.1`) posee los manifiestos de capa, las escenas, las
  operaciones `Draw`, las acciones, los esquemas de config/estado, las
  peticiones/respuestas de capa y el puente genérico de proveedores de runtime;
  depende de `xtop-addon-api` para el modelo.

No hay copias internas de estos protocolos públicos. El kernel conserva solo
sus propias interfaces internas: las interfaces de host de plugins en
`core/plugins/runtime/` y la interfaz de render del pack nativo en
`core/pack/`. Los cuatro crates de autor antiguos (`xtop-plugin-api`,
`xtop-widget-api`, `xtop-effect-api`, `xtop-extension-api` en `0.1.1`) siguen
publicados como SDKs legacy y no son dependencias del kernel.

Otros hechos:

- no hay `wasmi`/`wasmtime` en el kernel; las métricas vienen de `sinf 0.1.4`;
- la UI base es el pack nativo de Rust (`base` junto a los widgets históricos);
- los plugins, efectos y extensiones son addons runtime `process_json_v1`;
- los widgets son addons runtime `wasm_v1` servidos por la capa proveedora de
  runtime opcional `wasm` (`xtop layer install wasm`), y sobrescriben los
  widgets nativos por nombre cuando están presentes; sin el proveedor se omiten
  con una indicación de instalación.

La dirección de dependencias de nivel superior es fija:

```
core  <-  tui
  ^
  |
 cli  (the only cli -> tui edge is cli/commands/tui.rs)
```

`core` nunca importa `cli` ni `tui`. `tui` nunca importa `cli`. La CLI llega a
la TUI solo a través de `cli/commands/tui.rs`. El código fuente nuevo pertenece
a un área existente salvo que un cambio de arquitectura documentado añada una.

## 2. Regla de ficheros fuente: máximo 100 líneas

### 2.1 Alcance y recuento

Cada fichero fuente escrito a mano bajo `src/`, `tests/` y los
scripts/instaladores del kernel debe tener un máximo de **100 líneas**. Esto
incluye ficheros Rust, scripts shell/PowerShell y cualquier futuro lenguaje
fuente compilado.

Para esta regla, una línea es una línea física reportada por `wc -l`: los
comentarios, atributos, líneas en blanco y tests inline cuentan. El límite es
deliberadamente sobre el fichero completo, no solo sobre las sentencias
ejecutables.

Fuera del alcance de esta regla:

- documentación (`*.md`), manifiestos (`Cargo.toml`), lockfiles y assets
  JSON/JSONC;
- fixtures y datos de test binarios (`tests/fixtures/`, ficheros fixture
  JSON/sh);
- ficheros fuente generados o vendorizados.

Los scripts instaladores y auxiliares (`install*.sh`, `install*.ps1`,
`uninstall*.sh`, `uninstall*.ps1`, `scripts/**/*.sh`, `scripts/**/*.ps1`) están
en alcance; los instaladores multi-fichero arrancan sus helpers para que las
invocaciones documentadas `curl | bash` e `irm | iex` sigan funcionando.

La regla se aplica primero al kernel `xtop`. Otros repositorios de la
organización pueden adoptar la misma regla con su propio documento de
arquitectura y compuerta; no se aplica entre repositorios solo con este
documento.

### 2.2 Procedimiento de división

Cuando un fichero fuente supera 100 líneas:

1. Crea un directorio con el nombre de la responsabilidad o funcionalidad del
   fichero, en `snake_case`.
2. Mueve el fichero a `<feature>/mod.rs`. El `mod.rs` es solo el punto de
   entrada del módulo: declaraciones de módulo, re-exportaciones y pegamento
   mínimo.
3. Mueve la implementación a ficheros dentro de `<feature>/`, cada uno nombrado
   por su subresponsabilidad (`render.rs`, `parse.rs`, `state.rs`, `rows.rs`,
   `chart.rs`, …).
4. Si alguno de esos ficheros sigue superando 100 líneas, repite la misma
   operación de forma recursiva: conviértelo en `<feature>/<subfeature>/mod.rs`
   más ficheros dentro de ese directorio.
5. Para solo cuando cada fichero del subárbol tenga como máximo 100 líneas.

El directorio es la funcionalidad; los ficheros son sus partes. No dejes un
fichero grande junto a un directorio solo para evitar el movimiento, y no
mantengas a la vez `feature.rs` y `feature/` como formas de módulo en
competencia: una vez que un fichero necesita un directorio, usa
`feature/mod.rs`.

### 2.3 Ejemplo de árbol

Antes: `src/tui/api.rs` tiene más de 100 líneas y mezcla parsing de peticiones,
codificación de respuestas y dispatch. Se divide en un directorio con el nombre
de su responsabilidad:

```text
src/tui/
├── mod.rs
├── api/
│   ├── mod.rs          # module declarations and pub use only
│   ├── request.rs      # request parsing
│   ├── response.rs     # response encoding
│   └── dispatch/       # dispatch.rs was also over 100 lines
│       ├── mod.rs      # dispatch entry point and re-exports
│       ├── get.rs      # GET routes
│       └── post.rs     # POST routes
├── screen/
│   ├── mod.rs
│   ├── layout.rs
│   └── fullscreen.rs
└── packs/
    ├── mod.rs
    ├── cpu/
    │   ├── mod.rs
    │   ├── render.rs
    │   ├── rows.rs
    │   └── chart/
    │       ├── mod.rs
    │       └── engine.rs
    └── header/
        ├── mod.rs
        └── render.rs
```

La recursión es la parte importante: `api.rs` se convirtió en `api/`, luego
`api/dispatch.rs` (que seguía por encima de 100 líneas) se convirtió en
`api/dispatch/` con su propio `mod.rs` y sus ficheros. `mod.rs` mantiene
funcionando la ruta de módulo antigua mediante re-exportaciones, de modo que
los llamadores siguen usando `crate::tui::api` y la división no rompe ninguna
API pública.

### 2.4 Reglas de nombres y módulos

- Los nombres de directorio y fichero describen una responsabilidad o
  funcionalidad, no un accidente de implementación. Evita `part1`, `part2`,
  `misc`, `utils`, `helpers` y `common`; usa el nombre de dominio (`parse`,
  `render`, `dispatch`, `rows`, `chart`).
- `shared/` está reservado para código genuinamente compartido por varias
  funcionalidades. Una funcionalidad con un solo consumidor vive junto a ese
  consumidor.
- `mod.rs` contiene declaraciones y re-exportaciones. La lógica pertenece a un
  fichero nombrado junto a él; un `mod.rs` que crece por encima de 100 líneas se
  divide como cualquier otro fichero.
- La división es un refactor de módulos, no un cambio de empaquetado: no añadas
  un crate, una dependencia ni una nueva API pública solo para dividir un
  fichero. Conserva las rutas de módulo existentes con `pub use` desde el nuevo
  `mod.rs`.
- Los imports nombran la ruta completa del módulo. Usa `crate::...` para imports
  entre áreas y `super::...` para hermanos dentro de la misma funcionalidad; no
  te bases en un nombre de módulo en la raíz del crate que solo existía antes de
  la división.
- Los tests siguen el mismo límite de 100 líneas. Mantenlos junto a la
  funcionalidad en un subdirectorio `tests/` o una entrada `tests.rs`/
  `tests/mod.rs`; divídelos por escenario (`tests/render.rs`,
  `tests/options.rs`, …) cuando crezcan. Los ficheros de datos fixture quedan
  excluidos del límite.

### 2.5 Aplicación y migración

La compuerta estructural es `scripts/structure.sh`; `scripts/audit.sh` la
invoca con el resto de comprobaciones del kernel. Comprueba cada fichero en
alcance contra el límite de 100 líneas y hace fallar la CI cuando un fichero
fuera de la lista de permitidos explícita lo supera o cuando una entrada de la
lista está obsoleta (fichero ausente o ya conforme).

Los ficheros existentes por encima del límite eran deuda de migración
rastreada en `scripts/structure-allowlist.txt` (una ruta por entrada, con una
razón). La lista de permitidos solo se reduce y ahora está vacía: cada fichero
en alcance tiene 100 líneas o menos. Los ficheros nuevos deben empezar con 100
líneas o menos, y cualquier cambio que empuje un fichero existente por encima
del límite debe dividir ese fichero en el mismo cambio. No añadas entradas a la
lista de permitidos.

La migración se hizo funcionalidad por funcionalidad, manteniendo los tests y
la CI en verde y conservando las rutas de módulo; el mapa de módulos del kernel
en el documento de contexto del workspace refleja el árbol resultante.

### 2.6 Lista de comprobación de revisión

- El fichero tiene como máximo 100 líneas físicas, o está listado en la lista
  de permitidos de migración con una razón.
- El árbol de directorios coincide con nombres de responsabilidad/funcionalidad;
  `mod.rs` es una capa de entrada/re-exportación, no el volcado de
  implementación.
- Las rutas de módulo públicas y las re-exportaciones siguen resolviendo.
- Los tests se dividen con la funcionalidad y permanecen en verde.
- No se introdujo ningún crate, dependencia ni API pública nuevos solo para
  satisfacer el límite de líneas.

## 3. Capas y proveedores de runtime

Las capas son capacidades de primera clase separadas de los addons. Una capa
es un proceso persistente (binario nativo o invitado WASM servido por un
proveedor) que habla JSON delimitado por líneas con las operaciones `describe`,
`render`, `command` y `shutdown` de `xtop-layer-api`. El kernel conserva su
host e instalador de capas en `core/layers/`, maneja la capa activa en
`tui/layers/` (renderer declarativo de escena más el escape `Draw` controlado),
y expone `xtop layer install|list|use|remove|info|run|config` además de
comandos directos `xtop <layer> ...` con `--help` en inglés en cada nivel.

La capa integrada `system` mantiene el pack nativo y los layouts JSONC. Las
capas externas se instalan bajo `<config>/layers/<name>/` desde el catálogo
`xtop-layers`, una ruta local o una URL git, o como binario precompilado
(`--binary`, `--manifest`, `--sha256`). La capa proveedora `wasm` declara
`provides: ["wasm"]` y `guest_runtime`; el puente genérico de proveedores del
kernel enruta widgets/addons `wasm_v1` y capas `runtime: wasm` a través de ella.
Sin el proveedor esos invitados no se ejecutan y el kernel imprime la
indicación `xtop layer install wasm`.

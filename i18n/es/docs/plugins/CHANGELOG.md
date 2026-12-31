# Registro de cambios

## 2026-12-11

- Añadido el binario externo `xtop-wasm-host` a `xtop-plugin-wasm`
  (`serve_module` más un target `[[bin]]`). El kernel `xtop-cli 0.1.2` lo
  lanza para addons de widget `wasm_v1` y ya no enlaza `wasmi`.
- Marcados como legacy el plugin samurai en tiempo de compilación, el host de
  procesos auxiliares `xtop-plugin-external` y la antigua integración del host
  en el kernel. El contrato WASM, el SDK de invitados, el crate de replay y el
  binario del host siguen siendo las piezas soportadas.

## 0.1.1 - 2026-12-09

- `xtop-wasm-contract`: `Snapshot` gana `details` con los datos extendidos de
  sinf: memoria, disco (SMART/inodos/particiones), red (wireless/MAC), proceso
  (I/O/prioridad/seguridad/cgroups/TCP) y rutas/DNS.
- `xtop-widget-replay`: la conversión de instantánea del kernel → `State` del
  contrato mapea los nuevos datos de `SystemDetails` (los guests que lo
  ignoran no se ven afectados).
- Privacidad: eliminado `Process.environ` del contrato de cara al guest y de
  la conversión de replay. Las variables de entorno ya no se serializan en el
  `State` del guest; los payloads antiguos que todavía llevan el campo se
  deserializan bien (serde ignora campos desconocidos). El modelo
  `xtop-plugin-api` del kernel no cambia.
- Seguridad: `xtop-plugin-wasm` limita los payloads de `host.log` a 1 MiB y
  los resultados de manifest/draw-list a 8 MiB, y valida los rangos
  `(ptr, len)` del guest contra la memoria lineal antes de leer o escribir.
  `xtop-plugin-external` limita las líneas de petición a 16 MiB y las de
  respuesta a 8 MiB (las líneas sobredimensionadas se descartan y se
  informan).
- Interno: divididos `xtop-wasm-contract`, `xtop-widget-replay`,
  `xtop-plugin-external`, `xtop-plugin-wasm`, `xtop-plugin-samurai` y
  `xtop-extension-mcp` en módulos enfocados; todas las rutas públicas se
  conservan mediante re-exportaciones.
- Tests: añadido un fixture wire golden de `State`/`Snapshot`
  (`xtop-wasm-contract/tests/fixtures/contract-v1.json`), una guarda de
  exhaustividad en tiempo de compilación sobre `SystemSnapshot`/`SystemDetails`
  de `xtop-plugin-api`, y tests adversarios de topes de payload WASM/external.
- Docs: `docs/wasm-widgets.md` y `docs/external-widgets.md` documentan los
  topes de payload, la eliminación de `Process.environ` y el diseño de módulos.

## 2026-11-21

- Re-licenciado el material escrito por Xscriptor bajo GPL-3.0-or-later; las
  contribuciones de usuario mantienen la licencia elegida por sus autores.
- Eliminada la dependencia de workspace raíz sin usar `xtop-wasm-guest`.

## [0.1.0] - 2026-09-12

Nota de política de versiones: el ecosistema sigue en una fase temprana — todo
está en 0.1.0. Esta entrada registra el trabajo de widgets en tiempo de
ejecución que se incorporó al repo sobre el crate `xtop-plugin-samurai`
existente.

### Hosts de widgets en tiempo de ejecución (opt-in)

- Nuevo crate **`xtop-plugin-wasm`** (`xtop-plugin-wasm`, feature `plugin-wasm`
  en el kernel): carga widgets `*.wasm` en sandbox en proceso con wasmi.
  Descubrimiento en `<config dir>/wasm/` (anular con `XTOP_WASM_DIR`), recarga
  en caliente por mtime, acciones de depuración `status`/`render`/`reload`, y un
  arnés `examples/inspect.rs` que ejecuta un módulo sin el kernel. Límites del
  sandbox: 100M de fuel por secuencia de llamada host→guest, 64 MiB de memoria
  lineal, solo el import `host.log` enlazado.
- Nuevo crate **`xtop-plugin-external`** (`xtop-plugin-external`, feature
  `plugin-external`): un proceso auxiliar por widget sobre JSON delimitado por
  líneas. Descriptores en `<config dir>/external/*.json` (anular con
  `XTOP_EXTERNAL_DIR`), timeout por respuesta, última lista de dibujo buena ante
  fallos, apagado limpio. Cualquier lenguaje con un runtime puede implementar un
  widget.
- Nuevos crates compartidos:
  - **`xtop-wasm-contract`** — contrato serializable `Manifest`/`State`/`DrawList`
    más el protocolo externo `Request`/`Response` (ABI `"1"`).
  - **`xtop-widget-replay`** — reproducción en el host de listas de dibujo sobre
    un frame de ratatui y la conversión de contexto de plugin → contrato
    `State`.
  - **`xtop-wasm-guest`** — SDK de guest en Rust (macro `export_widget!`,
    exports de ABI, uso de `host.log`) para construir widgets para
    `wasm32-unknown-unknown`.
- La integración en el kernel es aditiva y opt-in: los dos hosts son features
  no por defecto, se registran por la ruta existente de widgets de plugins
  (precedencia sobre los packs compilados) y dejan intacto el sistema de
  plugins/packs compilados. Ver `docs/decisions.md` (ADR-001).

### Ejemplos

- `examples/wasm/` — guests de Rust `clock`, `cpu`, `procs` y `load-stats`
  (estadística: EMA, z-score), más guests de C autónomos `c-ticker` y
  `c-cpu-avg` compilados con clang + wasm-ld y sin libc/WASI.
- `examples/external/` — widgets auxiliares de Lua (`lua-clock`,
  `lua-histogram`), Python (`python-cpu`, `python-cpu-chart`,
  `python-mem-regression`) y Node (`node-clock`), todos sin dependencias.

### Herramientas

- `scripts/build-examples.sh` — compila cada guest (Rust wasm32 + C) y puede
  hacerles una prueba de humo a través del cargador real del host.
- `scripts/test-wasm-e2e.sh`, `scripts/test-external-e2e.sh` — comprobaciones
  de extremo a extremo de ambas vías (se saltan los runtimes que no están
  instalados).
- `scripts/ci.sh` — nuevas etapas opcionales `wasm` y `external`; las etapas
  por defecto (`fmt`, `clippy`, `check`, `test`) no cambian.

### Documentación

- `docs/wasm-widgets.md` — host WASM: ABI, límites del sandbox, operaciones de
  la lista de dibujo, recarga en caliente, guía de autoría.
- `docs/external-widgets.md` — host externo: descriptores, protocolo,
  ciclo de vida, timeouts.
- `docs/decisions.md` — ADR-001 (hosts de widgets en tiempo de ejecución).
- `examples/wasm/README.md`, `examples/external/README.md` — instrucciones de
  compilación/ejecución por ejemplo.

### Compatibilidad

- Sin cambios disruptivos en `xtop-plugin-samurai` ni en el contrato
  `xtop-plugin-api`. Los nuevos crates son miembros aditivos del workspace.
- La ABI de cara al guest está versionada (`"1"`); los guests que declaran un
  valor `api` distinto se cargan con una advertencia.

# Decisiones de diseño

> Estado: **histórico**. El kernel actual internaliza el modelo de layout, el
> loader JSONC y los modos en `xtop/src/core/layout`, y no enlaza
> `xtop-layout`; los layouts de usuario son ficheros JSONC planos. El crate
> documentado aquí se conserva como fuente del formato y no está publicado ni
> es una API pública de Rust. Las decisiones de abajo se mantienen por
> contexto.

Registro breve de las decisiones que dan forma a este crate y al formato de
los archivos de diseño. Basado en el código de este repositorio y en las
fuentes del kernel referenciadas abajo.

## D-1 — Los diseños viven en un crate independiente y libre de UI (DR-3)

**Decisión (ROADMAP DR-3), histórica.** El modelo de diseño, el loader y los
modos se definieron originalmente solo en `xtop-layout`; el crate no tiene
dependencia de ratatui ni de ningún crate de contrato `xtop-*`: es puro dato
+ serde (docs del módulo en `src/lib.rs`). El kernel actual internaliza el
modelo, loader y modos en `core/layout`, embebe solo el layout nativo `Base`
e instala los ficheros JSONC como assets del catálogo; ya no enlaza
`xtop-layout`.

**Por qué.** El kernel se mantiene como un host fino; la autoría de
diseños, los valores por defecto y las reglas de degradación son probables
sin terminal ni el ecosistema de packs de widgets; el formato de diseño es
una superficie de intercambio estable entre repositorios que nunca necesita
el registro de widgets en tiempo de compilación. Consecuencias aceptadas:

- El esquema del formato es implícito en el modelo serde + el visitor manual
  de `src/model.rs` — documentado formalmente en `docs/layout-schema.md` en
  lugar de un `.schema.json` generado (nada consume hoy un archivo de JSON
  Schema).
- Los ids de widget son cadenas opacas (siguiente entrada), y nada en este
  repositorio puede verificarlos contra los repositorios de widgets o
  plugins.
- Históricamente solo el Dashboard base estaba embebido en este crate. El
  kernel actual solo embebe el layout nativo `Base`; los layouts descargados y
  de usuario se resuelven por nombre de visualización mediante la fusión
  interna. El kernel ya no depende de un orden fijo de siete ranuras.
  `mode_from_layout_index` sigue como helper legacy para listas ordenadas por
  modo (ver `docs/authoring.md`).

## D-2 — Los ids de widget son cadenas no validadas; la resolución es en tiempo de ejecución

**Decisión.** Los archivos de diseño nombran los widgets como cadenas
simples (`LayoutNode::Widget { name }` en `src/model.rs`). El formato no lleva
una lista blanca: no tiene dependencia de los repositorios de widgets/
plugins, así que no puede saber qué ids son válidos para una compilación
dada del kernel (qué addons de widget runtime o plugins están instalados).

**Consecuencia, tal como se implementa en el kernel actual.** Los ids de
widget se resuelven en tiempo de render contra, en orden: los addons de
widget runtime/plugins (por ejemplo un plugin que registre `samurai`), luego
la tabla de packs interna (solo el renderer nativo `base`)
(`xtop/src/tui/layout/engine.rs`, `render_named`). Si nada coincide, el id
**no renderiza nada** — la zona de layout queda en blanco; el kernel informa
de los nombres desconocidos una vez por proceso en stderr
(`warn_unknown_widgets`, `engine.rs`) y la ruta de pantalla completa muestra
`No widget registered for '<name>'` (`xtop/src/tui/screen.rs`). El propio
informe de este repositorio se limita a saltarse los ficheros
estructuralmente inválidos en stderr (el loader del crate histórico); un
fichero con forma válida pero un id de widget desconocido se analiza sin
problema.

**Por qué se mantiene así.** La validación en tiempo de compilación
acoplaría este repositorio al registro de widgets y a cada combinación de
flags de feature del kernel; la resolución en tiempo de ejecución mantiene
los layouts portables entre compilaciones del kernel. La red de seguridad
estructural que *sí* existe es `xtop layout check` (kernel
`commands/layout.rs`), que valida los ficheros con el parser interno del
kernel en `xtop/src/core/layout`.

## D-3 — Fusión por nombre, preservando la ranura

**Decisión.** La fusión es por el campo `"name"` del layout con igualdad
exacta y sensible a mayúsculas (`merge_layouts` en `src/loader.rs`): un
fichero de usuario que sustituye a un default conserva la ranura de paleta
del default; los nombres nuevos se añaden después de los defaults.
`mode_from_layout_index` mantiene su mapeo legacy de ranuras para
consumidores que todavía tratan una lista como ordenada por modo, pero el
kernel ahora resuelve layouts por nombre (`config.layout_name`). El kernel
actual solo embebe el layout nativo `Base`; cualquier otro layout (incluido
Dashboard y los presets `detail_*`) es un asset externo del catálogo o un
fichero de usuario.

**Por qué.** El orden de paleta y el acoplamiento modo ↔ diseño deben
permanecer estables mientras los usuarios personalizan libremente; ver
`docs/authoring.md` §6 para el contrato que esto impone a los
colaboradores (nombres únicos, orden de valores por defecto nunca
renumerado).

## Estado

- Crate fuente: `xtop-layout` v0.1.1, `rust-version = "1.87"`, edición 2021,
  GPL-3.0-or-later, sin dependencias de terceros más allá de serde/serde_json.
  Se conserva como referencia y no está publicado; el kernel internaliza el
  mismo modelo, loader y modos.
- Decisiones D-1..D-3 registradas el 2026-09-04 como parte del hito M6
  (documentación del esquema implícito).

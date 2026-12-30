# Packs de widgets de la comunidad

Este directorio es el hogar reservado para los packs de la comunidad.
Actualmente es un andamiaje vacío: todavía no se ha contribuido ningún pack.

Los packs de la comunidad siguen la misma forma que los integrados
(`registry()` sobre `xtop-widget-api`). El kernel estándar no enlaza packs de
widgets y no tiene features de packs en tiempo de compilación; estos packs son
fuentes de referencia en tiempo de compilación para un host que embeba
`xtop-widget-api`:

1. Escribe el crate del pack con un
   `pub fn registry() -> HashMap<&'static str, WidgetRenderer>`; los packs
   que viven aquí se añaden como miembros de este workspace (bajo
   `custom/`).
2. Un host que enlace el pack registra sus nombres; el kernel estándar solo
   resuelve el renderer nativo `base` en su tabla de packs interna.
3. Estos packs no se pueden instalar con `xtop widget install`. Para ejecutar
   un widget en el kernel estándar sin recompilar, escribe un invitado WASM
   contra `xtop-wasm-guest` / `xtop-wasm-contract` del repositorio de plugins,
   empaqueta un addon `kind = widget`, `protocol = wasm_v1` e instálalo con
   `xtop widget install <path|git-url>` o
   `xtop widget install --binary <url> --manifest <path|url>`.

Ver `docs/authoring.md` para el contrato completo de autoría. El
descubrimiento dinámico de packs nativos se aplaza deliberadamente (ROADMAP
del workspace, §7).

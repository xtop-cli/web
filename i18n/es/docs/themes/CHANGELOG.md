# Registro de cambios

## 2026-12-30

- Se extrajeron el catálogo de assets de xtop (`catalog.json`) y las fuentes
  JSONC de temas del repositorio del kernel al repositorio independiente
  `xtop-cli/themes`.
- Versión del catálogo `1.1.0`: las URLs de temas ahora apuntan a
  `https://raw.githubusercontent.com/xtop-cli/themes/main/themes/`; las
  entradas de layout siguen apuntando a `xtop-cli/layouts` (y al layout `Base`
  embebido en el kernel).
- Se añadieron el script de validación y la nota de licencia: los temas de
  Xscriptor para xtop son GPL-3.0-or-later; los temas de usuarios/terceros
  conservan sus propias licencias.

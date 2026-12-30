# themes

Temas y catálogo oficial de assets para [xtop](https://github.com/xtop-cli/xtop).
Esta carpeta está preparada como repositorio independiente `xtop-cli/themes`
(creación/subida pendiente); las fuentes de layouts siguen en
[`xtop-cli/layouts`](https://github.com/xtop-cli/layouts) y el kernel conserva
embebidos el tema base `x` y el layout `Base` como fallback de arranque.

## Contenido

```
themes/
  catalog.json          catálogo oficial que descarga xtop
  themes/*.jsonc        12 temas (x + 11 temas descargables)
  scripts/validate.py   validación del catálogo y SHA-256 de los temas
  scripts/ci.sh         entrada de CI local
  LICENSE               GPL-3.0-or-later + nota de licencias de contribuciones
```

`catalog.json` es el único endpoint de catálogo usado por `xtop theme available`,
`xtop layout available`, `xtop theme download`, `xtop layout download` y
`xtop config download`. Mantiene entradas de `themes` y `layouts` para que el
kernel siga descargando un solo documento:

- las entradas de tema apuntan a `themes/<file>` en este repositorio;
- las de layout apuntan a `xtop-cli/layouts` (y al layout base embebido en el
  kernel cuando aplica).

La URL por defecto del catálogo en el kernel es
`https://raw.githubusercontent.com/xtop-cli/themes/main/catalog.json`;
`XTOP_CATALOG_URL` sigue permitiendo sobrescribirla para espejos, pruebas o
ficheros locales.

La copia embebida del tema base en el kernel vive en
`xtop/assets/themes/x.jsonc`; debe mantenerse idéntica a `themes/x.jsonc` de
este repositorio cuando cambie la paleta base.

## Temas

`x` (base), `berlin`, `bogota`, `helsinki`, `lahabana`, `london`, `madrid`,
`miami`, `oslo`, `paris`, `praha`, `tokio`.

Para añadir o actualizar un tema: edita/añade el JSONC bajo `themes/`,
actualiza su entrada en `catalog.json` (id, nombre, versión, autor, licencia,
file, URL raw y SHA-256), ejecuta `./scripts/ci.sh` y abre un PR. El campo
`license` del catálogo debe reflejar la licencia del tema.

La guía de formato y paletas está en
[`docs/colors.md`](https://github.com/xtop-cli/xtop/blob/main/docs/colors.md)
y
[`docs/customization.md`](https://github.com/xtop-cli/xtop/blob/main/docs/customization.md)
del kernel.

## Licencia

GPL-3.0-or-later. Ver [LICENSE](LICENSE).

- Los **temas de Xscriptor para xtop** (y el catálogo, scripts y docs de
  Xscriptor en este repositorio) están bajo GPL-3.0-or-later.
- Los **temas aportados por usuarios** no se relicencian: cada contribución
  conserva la licencia elegida por su autor (indícala en el fichero, en un
  `LICENSE` local o en el campo `license` del catálogo). Puede ser cualquier
  licencia, incluso distinta de la del repositorio.
- Los **temas de terceros** creados fuera de este repositorio son obras
  independientes y pueden usar la licencia que elijan sus autores; no están
  obligados por la GPL de xtop ni de este repositorio.

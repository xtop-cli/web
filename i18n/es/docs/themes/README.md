# themes

Temas y catálogo oficial de assets para [xtop](https://github.com/xtop-cli/xtop).
Este es el repositorio independiente `xtop-cli/themes`; las fuentes de layouts
siguen en
[`xtop-cli/layouts`](https://github.com/xtop-cli/layouts), y el kernel sigue
embebiendo el tema base `x` y el layout `Base` como fallbacks de arranque.

## Contenido

```
themes/
  catalog.json          official asset catalog fetched by xtop
  themes/*.jsonc        12 theme files (x + 11 downloadable themes)
  scripts/validate.py   catalog + theme SHA-256 validation
  scripts/ci.sh         local CI entrypoint
  LICENSE               GPL-3.0-or-later + contributor license note
```

`catalog.json` es el único endpoint de catálogo usado por
`xtop theme available`, `xtop layout available`, `xtop theme download`,
`xtop layout download` y `xtop config download`. Mantiene entradas tanto de
`themes` como de `layouts` para que el kernel existente descargue un solo
documento:

- las entradas de tema apuntan a `themes/<file>` en este repositorio;
- las entradas de layout apuntan a `xtop-cli/layouts` (y al layout base embebido
  en el kernel cuando aplica).

Cada entrada incluye `id`, `name` visible, `category` opcional (layouts),
`version`, `author`, `license`, `file`, `url` raw, `sha256` y `base` opcional.
La URL por defecto del catálogo en el kernel es ahora
`https://raw.githubusercontent.com/xtop-cli/themes/main/catalog.json`;
`XTOP_CATALOG_URL` sigue sobrescribiéndola para espejos, pruebas y ficheros
locales.

La copia embebida de arranque del tema base en el kernel vive en
`xtop/assets/themes/x.jsonc`; debe mantenerse idéntica a `themes/x.jsonc` de
aquí cuando cambie la paleta base.

## Temas

| Id | Archivo | Autor | Licencia |
|---|---|---|---|
| `x` (base) | `themes/x.jsonc` | Xscriptor | GPL-3.0-or-later |
| `berlin` | `themes/berlin.jsonc` | Xscriptor | GPL-3.0-or-later |
| `bogota` | `themes/bogota.jsonc` | Xscriptor | GPL-3.0-or-later |
| `helsinki` | `themes/helsinki.jsonc` | Xscriptor | GPL-3.0-or-later |
| `lahabana` | `themes/lahabana.jsonc` | Xscriptor | GPL-3.0-or-later |
| `london` | `themes/london.jsonc` | Xscriptor | GPL-3.0-or-later |
| `madrid` | `themes/madrid.jsonc` | Xscriptor | GPL-3.0-or-later |
| `miami` | `themes/miami.jsonc` | Xscriptor | GPL-3.0-or-later |
| `oslo` | `themes/oslo.jsonc` | Xscriptor | GPL-3.0-or-later |
| `paris` | `themes/paris.jsonc` | Xscriptor | GPL-3.0-or-later |
| `praha` | `themes/praha.jsonc` | Xscriptor | GPL-3.0-or-later |
| `tokio` | `themes/tokio.jsonc` | Xscriptor | GPL-3.0-or-later |

## Añadir o actualizar un tema

1. Añade o edita el fichero JSONC bajo `themes/`.
2. Añade/actualiza su entrada en `catalog.json` con id, nombre visible,
   versión, autor, licencia, file, URL raw y SHA-256.
3. Ejecuta `./scripts/ci.sh` (valida esquema, ids, nombres de fichero, entradas
   base y hashes locales de los temas).
4. Abre un PR; el campo `license` del catálogo debe reflejar la licencia del
   tema.

La guía de formato y paletas de temas está en
[`docs/colors.md`](https://github.com/xtop-cli/xtop/blob/main/docs/colors.md)
y
[`docs/customization.md`](https://github.com/xtop-cli/xtop/blob/main/docs/customization.md)
del kernel.

## Licencia

GPL-3.0-or-later. Ver [LICENSE](LICENSE).

- Los **temas de Xscriptor para xtop** (y el catálogo, scripts y docs de
  Xscriptor en este repositorio) están bajo GPL-3.0-or-later.
- Los **temas aportados por usuarios** no se relicencian por este repositorio:
  cada contribución permanece bajo la licencia elegida por su autor (indícala
  en la cabecera del fichero, en un `LICENSE` local o en el campo `license` del
  catálogo). Los autores pueden elegir cualquier licencia, incluso una distinta
  de la de este repositorio.
- Los **temas de terceros** creados fuera de este repositorio son obras
  independientes y pueden usar la licencia que elijan sus autores; no están
  obligados por la GPL de xtop ni de este repositorio.

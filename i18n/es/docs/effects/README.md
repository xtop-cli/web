<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Effects</h1>

Efectos de frame y transiciones para xtop. Cada efecto implementa el crate
de contrato compartido `xtop-effect-api` (en el repo `api`): recibe el buffer
de ratatui totalmente renderizado de un frame más el tiempo transcurrido
desde que el efecto empezó, y reescribe el buffer en el sitio antes del flush
del terminal. El kernel estándar no enlaza estos crates: selecciona addons de
efecto runtime `process_json_v1` instalados, y este repositorio aporta la
implementación de referencia legacy en tiempo de compilación y el contrato de
autoría. Instala un addon de efecto runtime con
`xtop effect install <path|git-url>` (o
`--binary <url> --manifest <path|url> [--sha256 <hex>]`); la clave de
configuración persistida `effect` lo selecciona.

## Estructura del workspace

```
effects/
  Cargo.toml           workspace root
  xtop-effect-fade/    Fade: fades a rendered frame in from black (500 ms)
  docs/                effect authoring guide + effect catalog
```

Cada efecto vive en su propio crate `xtop-effect-<name>/`. Los helpers de
efecto compartidos vivirían en un crate `effects-lib/` — ese crate solo
aparece cuando un segundo efecto comparte realmente código con uno existente,
así que no se crea vacío.

## Efectos

| Crate | Efecto | Id del manifest | Comportamiento |
|-------|--------|-------------|----------|
| `xtop-effect-fade` | Fade (referencia legacy en tiempo de compilación) | `fade` | Funde el frame renderizado desde negro en 500 ms; determinista, cero config |

## Documentación

- `docs/write-effect.md` — cómo implementar un efecto contra
  `xtop-effect-api` (recapitulación del trait, contrato del host, patrón de
  testing).
- `docs/effects.md` — catálogo de los efectos integrados y la nota de
  integración con el kernel.

## Desarrollo

Desde la raíz de este repo:

```bash
cargo fmt --all
cargo clippy --workspace --all-targets -- -D warnings
cargo check --workspace
cargo test --workspace
cargo doc --workspace --no-deps
```

El manifest versionado fija el contrato legacy publicado y congelado
`xtop-effect-api = "0.1.1"` de crates.io. Durante el desarrollo activo puedes
apuntar temporalmente esa dependencia a `../api/crates/effect-api` (una ruta
relativa a este repo), ejecutar los comandos anteriores, restaurar después el
requisito de versión y borrar cualquier `Cargo.lock` generado (el repo lo
ignora por diseño).

## CI local

```bash
./scripts/ci.sh            # run every stage
./scripts/ci.sh fmt        # run one stage
```

Etapas: `fmt` | `clippy` | `check` | `test`.

## Licencia

GPL-3.0-or-later. Consulta [LICENSE](LICENSE). El material escrito por
Xscriptor es GPL; las contribuciones a este repositorio permanecen bajo la
licencia elegida por sus autores; consulta la nota de licencia. Los efectos y
addons de terceros creados fuera de este repositorio son obras independientes
que hablan los protocolos documentados y pueden usar la licencia que elijan
sus autores; no están sujetos a la licencia de xtop ni de este repositorio.

# xtop-layer-dev

Layer de monitorización del flujo de trabajo de desarrollador para
[xtop](https://github.com/xtop-cli/xtop). Filtra la instantánea del sistema del
kernel a herramientas de desarrollo reconocidas (herramientas de build,
runtimes, editores, CLIs de contenedores/cloud, VCS y herramientas de
terminal), renderiza una escena adaptativa con resumen, tabla de procesos,
gráfica del historial de CPU/memoria y detalles del proceso seleccionado, y
expone comandos CLI rápidos.

## Instalación

```bash
xtop layer install dev
xtop layer install /path/to/dev
```

## Vista interactiva

```bash
xtop dev                  # continuous developer workflow monitor
xtop layer use dev        # make it the default TUI layer
```

Teclas: `?` ayuda, `q`/`esc` salir, `r` reiniciar historial, `c` alternar
layout compacto, `j`/`k` (o flechas) seleccionar proceso, `s` ciclar orden
(cpu, mem, pid, name).

## Comandos rápidos

```bash
xtop dev summary [--json] [--limit <n>] [--sort <cpu|mem|pid|name>]
xtop dev processes [--json] [--limit <n>] [--sort <cpu|mem|pid|name>]
xtop dev tools [--json]
```

Cada nivel dispone de `--help` en inglés.

## Configuración

Se guarda en `~/.config/xtop/layers/dev/config.json` (`xtop layer config dev`):

| Clave | Tipo | Por defecto | Significado |
|---|---|---|---|
| `compact` | bool | `false` | Forzar layout adaptativo compacto |
| `limit` | int | `12` | Máximo de procesos de desarrollo mostrados |
| `history` | int | `60` | Puntos de historial para la gráfica |
| `summary_height` | int | `4` | Filas del panel de resumen |
| `processes_height` | int | `10` | Filas del panel de procesos |
| `show_chart` | bool | `true` | Mostrar gráfica de CPU/memoria |
| `show_details` | bool | `true` | Mostrar detalles del proceso seleccionado |

## Desarrollo

```bash
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test
```

## Licencia

GPL-3.0-or-later. Ver [LICENSE](LICENSE). El material creado por Xscriptor es
GPL; las contribuciones de usuarios permanecen bajo la licencia elegida por
sus autores. Los layers, runtime providers y addons de terceros son obras
independientes que hablan los protocolos documentados y pueden usar la
licencia que elijan sus autores.

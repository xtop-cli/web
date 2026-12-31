# xtop-layer-net

Layer de monitorización continua de red para
[xtop](https://github.com/xtop-cli/xtop). Es un layer nativo (`xtop-layer-net`)
que habla el protocolo de líneas JSON `xtop-layer-api`: recibe la instantánea
del sistema del kernel y renderiza una escena declarativa adaptativa con la
escape `Draw` para sparklines, además de comandos CLI rápidos de un solo uso.

## Instalación

```bash
xtop layer install net                  # via the xtop-layers catalog
xtop layer install /path/to/net         # local checkout (builds with cargo)
xtop layer install net --repo /path/to/net
```

El binario se compila con `cargo build --release` y se instala en
`~/.config/xtop/layers/net/`; xtop en sí nunca se recompila.

## Vista interactiva

```bash
xtop net                                # opens the continuous monitor in the TUI
xtop layer run net                      # same, explicitly
xtop layer use net                      # make net the default TUI layer
xtop layer use system                   # return to the native system layer
```

Teclas: `?` ayuda, `q`/`esc` salir, `r` reiniciar historial, `c` alternar
layout compacto, `j`/`k` (o flechas) seleccionar proceso, `s` ciclar el orden
de procesos.

La escena muestra:

- resumen: tasas agregadas RX/TX, tasas de paquetes, totales, errores/descartados
  y doble sparkline `Draw` del historial de tráfico;
- interfaces: estado, IPs, tasas, tasas de paquetes, totales, errores/drops y
  detalles de enlace (velocidad, dúplex, MTU, SSID/señal Wi-Fi), columnas
  adaptativas;
- procesos de red: principales procesos con bytes TCP de la instantánea, resaltado
  de fila seleccionada y ciclado de orden;
- paneles de rutas y DNS/enlaces (ocultos en modo compacto).

## Comandos rápidos

```bash
xtop net summary [--json] [--all]
xtop net interfaces [--json] [--all]
xtop net processes [--json] [--limit <n>] [--sort <rx|tx|total>]
xtop net routes [--json]
xtop net dns [--json]
```

Cada nivel dispone de `--help` en inglés (`xtop net --help`,
`xtop net interfaces --help`, ...).

## Configuración

Se guarda en `~/.config/xtop/layers/net/config.json` y se gestiona con
`xtop layer config net [get|set|reset]`:

| Clave | Tipo | Por defecto | Significado |
|---|---|---|---|
| `compact` | bool | `false` | Forzar el layout adaptativo compacto |
| `interfaces` | int | `4` | Máximo de interfaces mostradas |
| `processes` | int | `8` | Máximo de procesos de red mostrados |
| `history` | int | `60` | Puntos de historial de la sparkline |
| `summary_height` | int | `4` | Filas del panel de resumen |
| `interfaces_height` | int | `8` | Filas del panel de interfaces |
| `processes_height` | int | `9` | Filas del panel de procesos de red |
| `show_routes` | bool | `true` | Mostrar sección de rutas |
| `show_dns` | bool | `true` | Mostrar sección de DNS y enlaces |
| `show_errors` | bool | `true` | Mostrar columna de errores/drops |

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

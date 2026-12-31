# Benchmarks — xtop frente a monitores de recursos (X Linux, x86_64)

*X Linux (rolling) · Intel Core i7-14650HX (24 hilos) · 93.89 GiB · 2026-12-30. Tiempos en ms, RSS en MiB; medianas salvo que se indique lo contrario. TUI: 7 ejecuciones, 2 calentamientos, PTY 120x40, sandbox bwrap aislado. CLI: 5 ejecuciones, 1 calentamiento, HOME/XDG/TMPDIR aislados. Host compartido (carga media ~13 al final); compara ratios/medianas en lugar de valores absolutos entre máquinas.*

## Monitores TUI — arranque y estado estacionario

| Herramienta | Versión | Stack | Primer contenido ms (med / media / p95) | CPU estable % (med / media) | RSS estable MiB (med / media / p95) |
| --- | --- | --- | ---: | ---: | ---: |
| **xtop** | 0.1.3 | Rust | 61.9 / 65.1 / 88.0 | 1.98 / 1.70 | 8.6 / 8.5 / 8.6 |
| **btop** | 1.4.8-1 | C++ | 17.9 / 17.5 / 18.2 | 0.00 / 0.21 | 32.8 / 32.8 / 32.9 |
| **htop** | 3.5.3-1 | C | 44.9 / 44.3 / 47.7 | 0.50 / 0.64 | 7.7 / 7.7 / 7.8 |
| **bottom** | 0.16.1-1 | Rust (btm) | 25.8 / 23.1 / 27.0 | 1.00 / 1.21 | 15.0 / 15.0 / 15.1 |
| **glances** | 5.0.1-1 | Python 3 | 137.5 / 143.7 / 180.0 | 3.50 / 3.57 | 51.5 / 51.3 / 51.6 |
| **bpytop** | 1.0.68-2 | Python 3 | 216.2 / 219.1 / 234.5 | 1.49 / 1.35 | 49.1 / 49.0 / 49.2 |
| **bashtop** | 0.9.25-2 | Bash/awk | 93.2 / 94.3 / 104.8 | 9.95 / 9.75 | 32.4 / 32.4 / 32.4 |
| **top** | 4.0.8-1 | C (procps-ng) | 215.9 / 217.0 / 221.8 | 0.00 / 0.07 | 5.7 / 5.7 / 5.7 |

Primer contenido = primeros ≥4 caracteres visibles no espacio tras eliminar ANSI (consultas de color/cursor de terminal respondidas). La CPU incluye el proceso principal más los descendientes actuales y la CPU de hijos recogidos (`cutime`/`cstime`); 2 s de asentamiento + ventana de muestreo de 2 s; 1 tick = 0.5 % de un núcleo sobre esa ventana, así que 0.00 para btop/top es cadencia de refresco/cuantización, no trabajo cero. El RSS suma `VmRSS` del árbol de procesos vivo en las dos muestras.

## Arranque de CLI (`--version`)

| Herramienta | Comando | Tiempo real ms | CPU ms | RSS MiB |
| --- | --- | ---: | ---: | ---: |
| xtop | `xtop --version` | 0.9 | 0.8 | 3.5 |
| btop | `btop --version` | 1.7 | 1.5 | 5.3 |
| htop | `htop --version` | 0.8 | 0.7 | 2.7 |
| bottom | `btm --version` | 1.1 | 0.9 | 4.6 |
| glances | `glances --version` | 91.1 | 90.3 | 31.3 |
| bpytop | `bpytop --version` | 92.8 | 92.2 | 40.0 |

## Instantáneas puntuales y cargas de trabajo CLI

| Herramienta | Carga de trabajo | Comando | Tiempo real ms | CPU ms | RSS MiB | Salida |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| xtop | xtop --version | `--version` | 0.9 | 0.8 | 3.3 | 11 B |
| xtop | xtop status --json | `status --json` | 265.1 | 57.1 | 7.6 | 15.2 KiB |
| xtop | xtop status memory --json | `status memory --json` | 1.3 | 1.1 | 4.8 | 0.8 KiB |
| xtop | xtop status cpu --json | `status cpu --json` | 234.9 | 4.5 | 5.0 | 4.6 KiB |
| xtop | xtop status disks --json | `status disks --json` | 6.9 | 2.0 | 5.2 | 5.1 KiB |
| xtop | xtop status network --json | `status network --json` | 234.4 | 3.4 | 5.2 | 1.3 KiB |
| xtop | xtop hardware --json | `hardware --json` | 21.3 | 7.2 | 4.8 | 31.0 KiB |
| xtop | xtop connections --json | `connections --json` | 11.2 | 9.0 | 5.8 | 162.7 KiB |
| xtop | xtop processes --json | `processes --json` | 263.2 | 52.4 | 7.4 | 38.4 KiB |
| xtop | xtop info --json | `info --json` | 1.0 | 0.9 | 4.2 | 0.6 KiB |
| top | top -b -n 1 -w 200 | `-b -n 1 -w 200` | 215.6 | 15.2 | 5.4 | 55.2 KiB |
| glances | glances --stdout-json cpu,mem,load --stop-after 1 | `--stdout-json cpu,mem,load --stop-after 1` | 2155.7 | 281.4 | 44.8 | 0.6 KiB |
| free | free -b | `-b` | 1.1 | 0.9 | 2.6 | 0.2 KiB |
| uptime | uptime | `(no args)` | 1.1 | 0.9 | 3.0 | 0.1 KiB |
| ps | ps -eo pid,comm,%cpu,%mem | `-eo pid,comm,%cpu,%mem` | 12.3 | 12.0 | 3.6 | 21.6 KiB |
| ps | ps -eo pid= (recuento) | `-eo pid=` | 8.3 | 8.1 | 3.6 | 5.1 KiB |

`xtop status` (resumen), `status cpu`, `status network` y `processes` incluyen el calentamiento de muestreo de CPU de 200 ms. Las rutas rápidas (`memory`, `disks`, `hardware`, `connections`, `info`, `--version`) lo evitan. `glances --stop-after 1` sigue realizando un arranque completo de Python y un ciclo de refresco (~2.16 s).

## Huella

| Herramienta | Versión | Stack | Origen | Paquete (comprimido) | Huella instalada | Ejecutable | Notas |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| **xtop** | 0.1.3 | Rust | binario release local | — | 6.05 MiB | 6.05 MiB | Cargo.lock: 214 paquetes, 204 nombres de crate únicos |
| btop | 1.4.8-1 | C++ | Arch extra | 611.4 KiB | 1.71 MiB | 1.56 MiB | GPU_SUPPORT=true (salida de build) |
| htop | 3.5.3-1 | C | Arch extra | 180.0 KiB | 0.41 MiB | 395.2 KiB | ncursesw; libcap/libnl del sistema |
| bottom | 0.16.1-1 | Rust (btm) | Arch extra | 2.65 MiB | 6.73 MiB | 5.33 MiB | nombre de binario `btm` |
| glances | 5.0.1-1 | Python 3 | Arch extra | 1.31 MiB | 7.15 MiB + 22.0 MiB deps de Python | 205 B | Python 3; 16 deps de Python en /tmp (4.44 MiB comprimidos / 22.0 MiB instalados) |
| bpytop | 1.0.68-2 | Python 3 | Arch extra | 58.7 KiB | 0.26 MiB + 1.14 MiB psutil | 210.8 KiB | Python 3; + python-psutil 1.14 MiB instalados (212.8 KiB comprimidos) |
| bashtop | 0.9.25-2 | Bash/awk | Arch extra | 47.5 KiB | 0.20 MiB | 201.6 KiB | Bash/awk; herramientas de shell del sistema |
| top | 4.0.8-1 | C | procps-ng del sistema | — | — | 139.8 KiB | binario del sistema; ficheros del paquete no extraídos |

## Inventario de herramientas

| Herramienta | Versión | Stack | TUI | No interactivo / exportación | Config | Origen |
| --- | --- | --- | --- | --- | --- | --- |
| **xtop** | 0.1.3 | Rust | sí | `status`, `processes`, `hardware`, `connections`, `info` (`--json`) | JSON/JSONC | build local de release |
| btop | 1.4.8-1 | C++ | sí | ninguno | `btop.conf` | Arch extra |
| htop | 3.5.3-1 | C | sí | ninguno (solo TUI) | `htoprc` | Arch extra |
| bottom | 0.16.1-1 | Rust | sí | ninguno (solo TUI) | TOML | Arch extra |
| glances | 5.0.1-1 | Python 3 | sí | `--stdout-json`, `--stdout`, `--stop-after` | fichero de configuración | Arch extra + deps de Python |
| bpytop | 1.0.68-2 | Python 3 | sí | ninguno | config JSON | Arch extra + psutil |
| bashtop | 0.9.25-2 | Bash/awk | sí | ninguno | fichero de configuración | Arch extra |
| top | 4.0.8-1 | C (procps-ng) | sí | `-b -n 1 -w 200` | `toprc` | sistema |

## Conclusiones

| Observación | Resultado |
| --- | --- |
| Primer contenido TUI más rápido | btop 17.9 ms; bottom 25.8 ms; htop 44.9 ms; xtop 61.9 ms; bashtop 93.2 ms; glances 137.5 ms; bpytop 216.2 ms; top 215.9 ms |
| RSS estable más bajo | top 5.71 MiB; htop 7.70 MiB; **xtop 8.57 MiB**; bottom 14.96 MiB; bashtop 32.38 MiB; btop 32.82 MiB; bpytop 49.07 MiB; glances 51.52 MiB |
| CPU estable más baja (mediana) | btop/top 0.00 % (cuantización de refresco), htop 0.50 %, bottom 1.00 %, bpytop 1.49 %, **xtop 1.98 %**; bashtop 9.95 % |
| Instantánea xtop más rápida | `info --json` 1.0 ms; `status memory --json` 1.3 ms; `status disks --json` 6.9 ms; `connections --json` 11.2 ms; `hardware --json` 21.3 ms |
| Instantánea xtop completa | `status --json` 265.1 ms, 57.1 ms CPU, 7.6 MiB (incluye calentamiento de CPU de 200 ms); `processes --json` 263.2 ms, 52.4 ms CPU |
| Instantáneas completas comparables | top `-b -n 1 -w 200` 215.6 ms / 15.2 ms CPU; glances `--stdout-json` 2155.7 ms / 281.4 ms CPU |
| Huella de binario único | xtop 6.05 MiB; btop 1.56 MiB; htop 395.2 KiB; bottom 5.33 MiB; bashtop script de 0.20 MiB |
| Huella extra de runtime | glances 7.15 MiB + 22.0 MiB de deps de Python; bpytop 0.26 MiB + 1.14 MiB psutil |

## Metodología y limitaciones

- **Host:** X Linux (rolling), kernel 7.3.4-arch1-1-x, Intel Core i7-14650HX (24 CPU lógicas), 93.89 GiB de RAM; 2026-12-30. Host compartido bajo carga de escritorio/QEMU (carga media ~13; muestras anteriores alcanzaron ~25); trata los números absolutos como ruidosos y compara medianas/ratios. Tamaño de terminal 120x40, `TERM=xterm-256color`, `COLORTERM=truecolor`, `LC_ALL=C.UTF-8`.
- **Sin instalación en el sistema:** los paquetes de Arch `extra` se descargaron de `geo.mirror.pkgbuild.com` en `/tmp/opencode/xtop-bench/pkgs` y se extrajeron en `/tmp/opencode/xtop-bench/rootfs`. Se usó el intérprete Python 3.14 del sistema con dependencias bajo `/tmp`; `PYTHONWARNINGS=ignore` suprime un DeprecationWarning de bpytop. El build del paquete btop tiene `GPU_SUPPORT=true`. `xtop` es el binario release local 0.1.3 (`/tmp/opencode/xtop-bench/bin/xtop`), no un paquete instalado en el sistema.
- **Sandbox de la TUI:** cada ejecución corre dentro de `bwrap 0.13.1` con namespaces user/uts/ipc/cgroup, `/usr`, `/etc`, `/sys`, `/tools` (`/bench`) de solo lectura, un montaje `/proc` nuevo y `/dev`, `/tmp`, `/run`, `/var` privados, y un `/work` por ejecución que contiene los directorios `HOME`/XDG; el namespace de red se comparte para que los paneles de red vean interfaces reales. Cada herramienta recibe 2 calentamientos (config creada) y 7 ejecuciones medidas; la config persiste entre ejecuciones para esa herramienta.
- **Métricas de TUI:** el primer contenido es cuando el PTY produce por primera vez ≥4 caracteres visibles no espacio tras eliminar secuencias ANSI; el harness responde consultas de color OSC 10/11 y consultas de cursor/DA (necesarias para bottom). El estado estacionario empieza 2 s después del primer contenido y muestrea durante los siguientes 2 s; la CPU cuenta ticks user+sys del árbol de procesos más `cutime`/`cstime` de hijos recogidos; el RSS promedia dos lecturas `VmRSS` del árbol de procesos. Un solo tick es 0.5 % de un núcleo sobre la ventana de 2 s, así que las medianas de btop/top en 0.00 % reflejan la cadencia de refresco y la granularidad de ticks. Los números de `bashtop`/`glances`/`bpytop` incluyen sus hijos shell/Python/helpers.
- **Métricas de CLI:** ejecución directa (no dentro de bwrap) con `HOME`, directorios XDG y `TMPDIR` aislados; tiempo real/CPU/RSS de un pequeño runner C `fork+exec+wait4` (`runner.c`, `ru_maxrss`; incluye la línea base de ~1–2 MiB del runner). 1 calentamiento + 5 ejecuciones; el tamaño de salida son bytes de stdout redirigidos a un fichero. `free`, `uptime`, `ps` y `top` son binarios procps-ng 4.0.8-1 del sistema.
- **Limitaciones:** las herramientas exponen paneles, intervalos de refresco, visuales y funcionalidades diferentes; el primer contenido no es un frame completo; los formatos de instantánea no son idénticos; `bashtop` no soporta `--version`/`--help` no interactivos; son mediciones de un solo host, no un estudio estadístico controlado.

*Los tiempos solo de xtop pueden reverificarse con `scripts/bench.sh`; el harness multi-herramienta TUI/CLI y el JSON crudo (`harness.py`, `cli_bench.py`, `runner.c`, `results-tui.json`, `results-cli.json`) fueron temporales bajo `/tmp/opencode/xtop-bench/` para esta ejecución y no se versionaron. No se instaló nada en el sistema.*

---

## macOS — Apple M4 (aarch64)

*MacBook Air (Apple M4, 10 núcleos) · 16 GiB · macOS 27.3 (Darwin 27.3.0) · 2026-12-30. Tiempos en ms, RSS en MiB; medianas salvo que se indique lo contrario. TUI: 7 ejecuciones, 2 calentamientos, PTY 120x40, HOME/XDG/TMPDIR aislados bajo /tmp. CLI: 5 ejecuciones, 1 calentamiento, HOME/XDG/TMPDIR aislados. Host compartido (carga media ~2.0 al final); compara ratios/medianas en lugar de valores absolutos entre máquinas y sistemas operativos.*

### Monitores TUI — arranque y estado estacionario (macOS)

| Herramienta | Versión | Stack | Primer contenido ms (med / media / p95) | CPU estable % (med / media) | RSS estable MiB (med / media / p95) |
| --- | --- | --- | ---: | ---: | ---: |
| **xtop** | 0.1.3 | Rust | 130.4 / 129.8 / 137.0 | 2.65 / 2.55 | 16.12 / 16.01 / 16.34 |
| **btop** | 1.4.7 | C++ | 15.5 / 15.9 / 17.4 | 1.13 / 1.12 | 13.61 / 13.57 / 13.73 |
| **htop** | 3.5.3 | C | 27.2 / 28.1 / 32.1 | 0.30 / 0.29 | 8.60 / 8.62 / 8.72 |
| **bottom** | 0.16.1 | Rust (btm) | 28.7 / 29.4 / 31.5 | 14.57 / 14.49 | 17.41 / 17.33 / 17.86 |
| **glances** | 5.0.1 | Python 3 | 126.6 / 126.9 / 131.5 | 4.17 / 3.98 | 56.78 / 56.88 / 57.29 |
| **bpytop** | 1.0.68 | Python 3 | 152.2 / 151.7 / 177.5 | 2.63 / 2.87 | 39.13 / 38.39 / 39.98 |
| **bashtop** | 0.9.25 | Bash/awk | 101.2 / 101.1 / 108.5 | 6.51 / 6.58 | 35.59 / 35.51 / 35.70 |
| **top** | macOS BSD top | C | 316.9 / 318.2 / 328.1 | 4.84 / 4.97 | 8.73 / 8.76 / 9.01 |

Primer contenido = primeros ≥4 caracteres visibles no espacio tras eliminar ANSI (consultas de color/cursor de terminal respondidas). CPU estable = user+sys del árbol de procesos desde libproc `proc_pid_rusage` (tiempo absoluto mach convertido con `mach_timebase_info`, incluye descendientes), con respaldo de tiempo acumulado de `ps` para binarios de plataforma (`top`); 2 s de asentamiento + ventana de muestreo de 2 s. RSS = tamaño residente del árbol de procesos promediado sobre las dos muestras. A diferencia de los ticks de procps de Linux, estos contadores son continuos (sin cuantización de 0.5 %). El `top` de macOS es el BSD top de `/usr/bin/top`; btop es Homebrew 1.4.7 (la tabla de Linux usó 1.4.8); bottom es el binario release 0.16.1 de GitHub; htop es el bottle 3.5.3 de Homebrew; glances/bpytop corren en venvs aislados (Python 3.15.3, psutil 7.2.2 / 5.9.8); bashtop corre con bash 5.3.20 de Homebrew más GNU coreutils 9.13, gnu-sed 4.10 y gawk 5.4.2 (bottles extraídos bajo /tmp).

### Arranque de CLI (`--version`, macOS)

| Herramienta | Comando | Tiempo real ms | CPU ms | RSS MiB |
| --- | --- | ---: | ---: | ---: |
| xtop | `xtop --version` | 5.2 | 3.5 | 5.1 |
| btop | `btop --version` | 4.6 | 3.1 | 6.6 |
| htop | `htop --version` | 4.3 | 2.9 | 4.9 |
| bottom | `btm --version` | 4.0 | 2.6 | 5.8 |
| glances | `glances --version` | 80.2 | 77.4 | 35.6 |
| bpytop | `bpytop --version` | 53.0 | 50.4 | 27.6 |

El runner C `fork+exec+wait4` más el lanzamiento de procesos de macOS tiene aquí un suelo de ~1.5–3 ms (`uptime` mide 3.0 ms real / 1.5 MiB), así que estas cifras de arranque están ~3–4 ms por encima de sus equivalentes en Linux; compara valores relativos.

### Instantáneas puntuales y cargas de trabajo CLI (macOS)

| Herramienta | Carga de trabajo | Comando | Tiempo real ms | CPU ms | RSS MiB | Salida |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| xtop | xtop --version | `--version` | 4.0 | 2.6 | 5.1 | 11 B |
| xtop | xtop status --json | `status --json` | 267.8 | 62.4 | 14.2 | 10.3 KiB |
| xtop | xtop status memory --json | `status memory --json` | 4.6 | 3.0 | 5.8 | 0.4 KiB |
| xtop | xtop status cpu --json | `status cpu --json` | 246.8 | 8.1 | 6.0 | 1.9 KiB |
| xtop | xtop status disks --json | `status disks --json` | 29.5 | 13.5 | 9.5 | 1.2 KiB |
| xtop | xtop status network --json | `status network --json` | 249.4 | 11.0 | 6.3 | 5.4 KiB |
| xtop | xtop hardware --json | `hardware --json` | 62.0 | 10.1 | 7.5 | 12.2 KiB |
| xtop | xtop connections --json | `connections --json` | 5.6 | 3.7 | 5.5 | 3 B |
| xtop | xtop processes --json | `processes --json` | 268.4 | 60.7 | 14.1 | 19.2 KiB |
| xtop | xtop info --json | `info --json` | 4.6 | 3.0 | 5.5 | 0.7 KiB |
| top | top -l 1 -n 0 | `-l 1 -n 0` | 303.4 | 302.0 | 4.8 | 0.5 KiB |
| glances | glances --stdout-json cpu,mem,load --stop-after 1 | `--stdout-json cpu,mem,load --stop-after 1` | 2177.0 | 231.8 | 53.4 | 0.4 KiB |
| uptime | uptime | `(no args)` | 3.0 | 1.5 | 1.5 | 63 B |
| ps | ps -eo pid,comm,%cpu,%mem | `-eo pid,comm,%cpu,%mem` | 19.6 | 18.8 | 3.0 | 25.4 KiB |
| ps | ps -eo pid= (recuento) | `-eo pid=` | 9.6 | 8.9 | 2.3 | 4.5 KiB |

`xtop status` (resumen), `status cpu`, `status network` y `processes` incluyen el calentamiento de muestreo de CPU de 200 ms; las rutas rápidas (`memory`, `disks`, `hardware`, `connections`, `info`, `--version`) lo evitan. macOS no tiene `free`, y el `top` BSD no tiene modo batch `-b` (de ahí `-l 1 -n 0`). `connections --json` devolvió una lista vacía (`[]`, 3 B) sin privilegios en este host, frente a 162.7 KiB en la ejecución de Linux.

### Huella (macOS)

| Herramienta | Versión | Stack | Origen | Paquete (comprimido) | Huella instalada | Ejecutable | Notas |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| **xtop** | 0.1.3 | Rust | binario release local | — | 4.64 MiB | 4.64 MiB | Cargo.lock: 214 paquetes, 204 nombres de crate únicos |
| btop | 1.4.7 | C++ | Homebrew (instalado) | 0.52 MiB | 1.52 MiB | 1.19 MiB | tamaño comprimido del bottle de la fórmula 1.4.8; cellar 1.4.7 |
| htop | 3.5.3 | C | bottle de Homebrew | 0.15 MiB | 0.41 MiB | 254.2 KiB | bottle extraído, firmado ad-hoc, ncurses de Homebrew |
| bottom | 0.16.1 | Rust (btm) | tarball release de GitHub | 1.81 MiB | 4.23 MiB | 4.23 MiB | binario único `btm` |
| glances | 5.0.1 | Python 3 | wheel de pip + deps | 2.17 MiB | 4.71 MiB + 6.26 MiB de deps de Python | 198 B | venv de Python 3.15; deps: psutil 7.2.2, requests, urllib3, certifi, idna, charset-normalizer, jinja2, markupsafe, shtab |
| bpytop | 1.0.68 | Python 3 | wheel de pip + psutil | 0.32 MiB | 0.21 MiB + 2.09 MiB psutil (+ 0.03 MiB temas) | 210.8 KiB | `bpytop.py` 215,814 B; psutil 5.9.8; venv de Python 3.15 |
| bashtop | 0.9.25 | Bash/awk | tarball de GitHub | 0.42 MiB | 0.20 MiB | 201.6 KiB | necesita bash 5.3.20 de Homebrew (bottle de 3.28 MiB) + GNU coreutils 9.13, gnu-sed 4.10, gawk 5.4.2 en macOS |
| top | macOS BSD top | C | sistema | — | — | 362.9 KiB | `/usr/bin/top`; no es procps-ng |

### Conclusiones (macOS)

| Observación | Resultado |
| --- | --- |
| Primer contenido TUI más rápido | btop 15.5 ms; htop 27.2 ms; bottom 28.7 ms; bashtop 101.2 ms; glances 126.6 ms; xtop 130.4 ms; bpytop 152.2 ms; top 316.9 ms |
| RSS estable más bajo | htop 8.60 MiB; top 8.73 MiB; btop 13.61 MiB; xtop 16.12 MiB; bottom 17.41 MiB; bashtop 35.59 MiB; bpytop 39.13 MiB; glances 56.78 MiB |
| CPU estable más baja (mediana) | htop 0.30 %; btop 1.13 %; bpytop 2.63 %; **xtop 2.65 %**; glances 4.17 %; top 4.84 %; bashtop 6.51 %; bottom 14.57 % |
| Instantánea xtop más rápida | `info --json` 4.6 ms; `status memory --json` 4.6 ms; `connections --json` 5.6 ms; `status disks --json` 29.5 ms; `hardware --json` 62.0 ms |
| Instantánea xtop completa | `status --json` 267.8 ms, 62.4 ms CPU, 14.2 MiB (incluye calentamiento de CPU de 200 ms); `processes --json` 268.4 ms, 60.7 ms CPU |
| Instantáneas completas comparables | top `-l 1 -n 0` 303.4 ms / 302.0 ms CPU; glances `--stdout-json` 2177.0 ms / 231.8 ms CPU |
| Huella de binario único | xtop 4.64 MiB; btop 1.19 MiB (1.52 MiB instalado); htop 254.2 KiB (0.41 MiB instalado); bottom 4.23 MiB; bashtop script de 201.6 KiB (+ bash 5 / herramientas GNU) |
| Huella extra de runtime | glances 4.71 MiB + 6.26 MiB de deps de Python; bpytop 0.21 MiB + 2.09 MiB psutil |

### Metodología y limitaciones (macOS)

- **Host:** MacBook Air (Apple M4, 10 CPU lógicas), 17.18 GB (16 GiB) de RAM, macOS 27.3 (Darwin 27.3.0), arm64; 2026-12-30. Host de escritorio compartido (carga media ~2.0 al final); trata los números absolutos como propios del host y compara medianas/ratios. PTY 120x40, `TERM=xterm-256color`, `COLORTERM=truecolor`, `LC_ALL=en_US.UTF-8`.
- **Sin instalación en el sistema:** bottom 0.16.1 del `bottom_aarch64-apple-darwin.tar.gz` oficial; htop 3.5.3 del bottle `arm64_golden_gate` de Homebrew extraído bajo `/tmp`, reenlazado contra ncurses de Homebrew y firmado ad-hoc; btop 1.4.7 ya estaba instalado vía Homebrew (tamaño comprimido medido de la fórmula/bottle 1.4.8); glances 5.0.1 y bpytop 1.0.68 en venvs separados bajo `/tmp` (Python 3.15.3, wheels de pip); bashtop 0.9.25 del tarball fuente ejecutado con bash 5.3.20 de Homebrew + GNU coreutils 9.13 + gnu-sed 4.10 + gawk 5.4.2 (bottles extraídos bajo `/tmp`; bashtop requiere herramientas GNU con prefijo `g` en macOS); `top` es el `/usr/bin/top` BSD de macOS. `xtop` es el binario release local 0.1.3 construido con Rust 1.97.0.
- **Aislamiento de la TUI:** no hay `bwrap` en macOS; cada herramienta corre con `HOME`, directorios XDG y `TMPDIR` aislados bajo `/tmp`, y la config persiste entre ejecuciones para esa herramienta. El harness de PTY usa el mismo respondedor de consultas que la ejecución de Linux (colores OSC 10/11, DA1/DA2, posición de cursor, tamaño de ventana, teclado kitty). 2 calentamientos + 7 ejecuciones medidas.
- **Métricas de TUI:** el primer contenido es cuando el PTY produce por primera vez ≥4 caracteres visibles no espacio tras eliminar ANSI; el estado estacionario empieza 2 s después del primer contenido y muestrea durante los siguientes 2 s. La CPU es user+sys del árbol de procesos desde libproc `proc_pid_rusage` (`RUSAGE_INFO_V2`, tiempo absoluto mach convertido con `mach_timebase_info`, incluye descendientes) con respaldo de tiempo acumulado de `ps` donde libproc es denegado (binarios de plataforma como `top`); el RSS es `ri_resident_size` del árbol de procesos (respaldo RSS de ps) promediado sobre dos muestras.
- **Métricas de CLI:** ejecución directa con `HOME`/directorios XDG/`TMPDIR` aislados; tiempo real/CPU/RSS del mismo runner C `fork+exec+wait4` compilado con clang; `ru_maxrss` está en bytes en macOS. 1 calentamiento + 5 ejecuciones; el tamaño de salida son bytes de stdout. El runner y el lanzamiento de procesos de macOS añaden un suelo de ~1.5–3 ms.
- **Limitaciones:** no hay `free` en macOS; los flags del `top` BSD difieren (`-l 1 -n 0`); las versiones y privilegios de las herramientas difieren de la ejecución de Linux (btop 1.4.7 vs 1.4.8; `connections --json` vacío sin privilegios); son mediciones de un solo host, no un estudio estadístico controlado.

*Los datos crudos y el harness de esta ejecución fueron temporales bajo `/tmp/opencode/xtop-bench/` (`tui_bench.py`, `cli_bench.py`, `runner.c`, `results-tui-macos.json`, `results-cli-macos.json`) y no se versionaron.*

---

## Windows — Intel Core i7-14650HX (x86_64)

*Máquina virtual QEMU · Windows 11 Pro (26300) · Intel Core i7-14650HX (16 CPU lógicas) · 31.4 GiB · 2026-12-31. Tiempos en ms, RSS en MiB; medianas salvo que se indique lo contrario. TUI: 7 ejecuciones, 2 calentamientos, ConPTY 120x40, APPDATA/LOCALAPPDATA/TEMP aislados. CLI: 5 ejecuciones, 1 calentamiento, APPDATA/LOCALAPPDATA/TEMP/TMP aislados. Host compartido; compara ratios/medianas en lugar de valores absolutos entre máquinas y sistemas operativos.*

### Monitores TUI — arranque y estado estacionario (Windows)

| Herramienta | Versión | Stack | Primer contenido ms (med / media / p95) | CPU estable % (med / media) | RSS estable MiB (med / media / p95) |
| --- | --- | --- | ---: | ---: | ---: |
| **xtop** | 0.1.3 | Rust | 237.5 / 238.3 / 254.2 | 1.56 / 1.67 | 25.15 / 25.13 / 25.21 |
| **btop4win** | 1.0.5 | C++ | 89.4 / 93.5 / 109.4 | 0.78 / 0.89 | 19.95 / 19.94 / 20.02 |
| **bottom** | 0.16.1 | Rust (btm) | 54.5 / 56.2 / 63.9 | 3.13 / 3.01 | 25.74 / 25.76 / 25.90 |
| **htop-win** | 0.3.1 | Rust | 66.5 / 63.8 / 70.6 | 3.91 / 3.46 | 12.27 / 12.26 / 12.29 |

Primer contenido = primeros ≥4 caracteres visibles no espacio tras eliminar ANSI; el harness responde consultas de color OSC 10/11, DA1/DA2, posición de cursor y teclado kitty. CPU estable = tiempo kernel+user del árbol de procesos desde `GetProcessTimes` (incluye descendientes), cuantizado al tick de 15.6 ms de Windows (0.78 % de un núcleo sobre la ventana de 2 s), con 2 s de asentamiento + ventana de muestreo de 2 s. RSS = `WorkingSetSize` del árbol de procesos desde `K32GetProcessMemoryInfo`, promediado sobre las dos muestras. xtop muestrea su primera instantánea completa antes de dibujar (los otros monitores pintan un frame inicial inmediatamente), así que su primer contenido es ~0.24 s e incluye la inicialización de CPU; en Windows el uso de CPU por núcleo viene de `NtQuerySystemInformation` y la lista de GPUs de sinf (cuya consulta PDH cuesta ~0.65 s una vez por proceso) se carga en un hilo de fondo, así que la TUI no espera a PDH; su CPU estable es ~1.6 %. btop4win distribuye `btop.conf` con `update_ms = 1500`; bottom es el build MSI de winget (refresco de 1 s); htop-win es un clon nativo de htop en Rust (refresco de 1.5 s).

### Arranque de CLI (`--version`, Windows)

| Herramienta | Comando | Tiempo real ms | CPU ms | RSS MiB |
| --- | --- | ---: | ---: | ---: |
| xtop | `xtop --version` | 37.1 | 46.9 | 9.71 |
| btop4win | `btop4win --version` | 30.0 | 31.2 | 8.17 |
| bottom | `btm --version` | 38.3 | 31.2 | 9.76 |
| htop-win | `htop --version` | 29.2 | 15.6 | 7.95 |

El runner de spawn de Python más la creación de procesos de Windows tiene aquí un suelo de ~29 ms (`htop-win --version` mide 29.2 ms), así que estas cifras de arranque están ~29–37 ms por encima de sus equivalentes en Linux; compara valores relativos. La CPU puede superar el tiempo real cuando el arranque usa más de un núcleo.

### Instantáneas puntuales y cargas de trabajo CLI (Windows)

| Herramienta | Carga de trabajo | Comando | Tiempo real ms | CPU ms | RSS MiB | Salida |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| xtop | xtop --version | `--version` | 42.8 | 78.1 | 9.71 | 11 B |
| xtop | xtop status --json | `status --json` | 760.3 | 750.0 | 23.18 | 9.9 KiB |
| xtop | xtop status memory --json | `status memory --json` | 45.0 | 78.1 | 9.99 | 0.4 KiB |
| xtop | xtop status cpu --json | `status cpu --json` | 315.8 | 78.1 | 14.53 | 3.1 KiB |
| xtop | xtop status disks --json | `status disks --json` | 45.0 | 46.9 | 10.36 | 2.2 KiB |
| xtop | xtop status network --json | `status network --json` | 270.9 | 46.9 | 10.27 | 0.4 KiB |
| xtop | xtop hardware --json | `hardware --json` | 99.8 | 125.0 | 15.40 | 12.3 KiB |
| xtop | xtop connections --json | `connections --json` | 44.5 | 46.9 | 10.14 | 9.6 KiB |
| xtop | xtop processes --json | `processes --json` | 316.9 | 375.0 | 17.69 | 23.0 KiB |
| xtop | xtop info --json | `info --json` | 39.5 | 46.9 | 9.94 | 0.8 KiB |
| tasklist | tasklist /FO CSV /NH | `/FO CSV /NH` | 442.5 | 281.2 | 12.24 | 7.7 KiB |
| powershell | powershell Get-CimInstance Win32_OperatingSystem (memoria) | `-NoProfile -Command` consulta CIM | 775.9 | 937.5 | 78.26 | 67 B |

`xtop status --json` (resumen) incluye el calentamiento de muestreo de CPU de 230 ms, la configuración del provider sinf y una espera por la lista de GPUs diferida de Windows (la consulta GPU de sinf inicializa PDH, ~0.65 s una vez por proceso), quedando en ~0.76 s real; `status cpu` (~0.32 s) muestrea tiempos por núcleo de forma nativa en Windows (`NtQuerySystemInformation`) y espera el calentamiento de 230 ms; `processes --json` (~0.32 s) usa el mismo muestreador nativo y no espera a las GPUs; `status network` (~270 ms) mantiene el calentamiento y el refresco de interfaces; las rutas rápidas (`memory`, `disks`, `hardware`, `connections`, `info`, `--version`) evitan ambos. `status gpu` sigue llamando directamente a la lista de GPUs de sinf (~0.65 s). Windows no tiene `free`/`uptime`/`ps` de procps: `tasklist /FO CSV /NH` y la consulta de memoria `Get-CimInstance Win32_OperatingSystem` de PowerShell 5.1 son sustitutos del sistema.

### Huella (Windows)

| Herramienta | Versión | Stack | Origen | Paquete (comprimido) | Huella instalada | Ejecutable | Notas |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| **xtop** | 0.1.3 | Rust | binario release local | — | 4.42 MiB | 4.42 MiB | Cargo.lock: 214 paquetes, 204 nombres de crate únicos |
| btop4win | 1.0.5 | C++ | winget (`aristocratos.btop4win`) | 0.99 MiB | 2.69 MiB | 2.59 MiB | nombre de binario `btop4win`; distribuye `btop.conf` (`update_ms = 1500`), 26 temas, documentación |
| bottom | 0.16.1 | Rust (btm) | MSI de winget (`Clement.bottom`) | 1.97 MiB | 5.64 MiB | 5.61 MiB | nombre de binario `btm`; MSI + completions de shell |
| htop-win | 0.3.1 | Rust | winget (`faratech.htop-win`) | 1.12 MiB | 1.12 MiB | 1.12 MiB | único `htop.exe`; clon nativo de htop en Rust |

### Inventario de herramientas (Windows)

| Herramienta | Versión | Stack | TUI | No interactivo / exportación | Config | Origen |
| --- | --- | --- | --- | --- | --- | --- |
| **xtop** | 0.1.3 | Rust | sí | `status`, `processes`, `hardware`, `connections`, `info` (`--json`) | JSON/JSONC | build local de release |
| btop4win | 1.0.5 | C++ | sí | ninguno | `btop.conf` | winget |
| bottom | 0.16.1 | Rust | sí | ninguno (solo TUI) | TOML | winget (MSI) |
| htop-win | 0.3.1 | Rust | sí | solo estadísticas de tiempo de `--benchmark` | `config.json` | winget |

### Conclusiones (Windows)

| Observación | Resultado |
| --- | --- |
| Primer contenido TUI más rápido | bottom 54.5 ms; htop-win 66.5 ms; btop4win 89.4 ms; xtop 237.5 ms |
| RSS estable más bajo | htop-win 12.27 MiB; btop4win 19.95 MiB; xtop 25.15 MiB; bottom 25.74 MiB |
| CPU estable más baja (mediana) | btop4win 0.78 %; xtop 1.56 % (media 1.67 %); bottom 3.13 %; htop-win 3.91 % |
| Instantánea xtop más rápida | `info --json` 39.5 ms; `connections --json` 44.5 ms; `status memory --json` 45.0 ms; `status disks --json` 45.0 ms; `hardware --json` 99.8 ms |
| Instantánea xtop completa | `status --json` 760.3 ms, 750.0 ms CPU, 23.18 MiB (espera a la lista de GPUs de sinf); `processes --json` 316.9 ms, 375.0 ms CPU |
| Instantáneas comparables | tasklist `/FO CSV /NH` 442.5 ms / 281.2 ms CPU / 12.24 MiB; consulta CIM de memoria de PowerShell 775.9 ms / 937.5 ms CPU / 78.26 MiB |
| Huella de binario único | htop-win 1.12 MiB; btop4win 2.59 MiB (2.69 MiB instalado); xtop 4.42 MiB; bottom 5.61 MiB (5.64 MiB instalado) |

### Metodología y limitaciones (Windows)

- **Host:** Windows 11 Pro (build 26300), Intel Core i7-14650HX (16 CPU lógicas), 31.4 GiB de RAM, máquina virtual QEMU (`QEMU HARDDISK`, Microsoft Basic Render Driver); 2026-12-31. Host compartido; trata los números absolutos como propios del host y compara medianas/ratios. PTY 120x40, `TERM=xterm-256color`, `COLORTERM=truecolor`.
- **Instalación:** btop4win 1.0.5 (`aristocratos.btop4win`), bottom 0.16.1 (`Clement.bottom`) y htop-win 0.3.1 (`faratech.htop-win`) instalados con winget (ids exactos); `glances`/`bpytop`/`bashtop`/`htop` no tienen paquete nativo de Windows aquí y no se midieron. `xtop` es el binario release local 0.1.3 construido con Rust 1.100.0.
- **Aislamiento de la TUI:** ConPTY mediante pywinpty 3.1.2. Cada herramienta corre con `APPDATA`/`LOCALAPPDATA`/`TEMP`/`TMP` aislados en temp; `btop4win` lee el `btop.conf` distribuido junto a su ejecutable y `bottom` resuelve `%APPDATA%` a través de la API de carpetas conocidas de Windows, así que su config persiste por herramienta entre ejecuciones. 2 calentamientos + 7 ejecuciones medidas.
- **Métricas de TUI:** el primer contenido es cuando el flujo ConPTY produce por primera vez ≥4 caracteres visibles no espacio tras eliminar ANSI; el estado estacionario empieza 2 s después del primer contenido y muestrea durante los siguientes 2 s. La CPU es tiempo kernel+user del árbol de procesos desde `GetProcessTimes` (solo descendientes vivos; sin contabilidad de hijos terminados), cuantizado al tick de 15.6 ms de Windows (0.78 % de un núcleo sobre la ventana de 2 s). El RSS es `WorkingSetSize` del árbol de procesos desde `K32GetProcessMemoryInfo`, promediado sobre dos muestras.
- **Métricas de CLI:** ejecución directa con `APPDATA`/`LOCALAPPDATA`/`TEMP`/`TMP` aislados; tiempo real/CPU/RSS de un runner de spawn de Python que lee `GetProcessTimes` y `K32GetProcessMemoryInfo` (`PeakWorkingSetSize`, incluye la línea base de ~8–10 MiB del runner); 1 calentamiento + 5 ejecuciones; el tamaño de salida son bytes de stdout. `tasklist` y Windows PowerShell 5.1 son binarios del sistema.
- **Limitaciones:** Windows no tiene `top`/`free`/`uptime` de procps, así que `tasklist /FO CSV /NH` y una consulta de memoria `Get-CimInstance Win32_OperatingSystem` de PowerShell hacen de sustitutos para instantáneas de procesos y memoria. En Windows, los detalles de proceso se saltan la lista de ficheros abiertos (la sonda de Windows de sinf recorre toda la tabla de handles del sistema por proceso) y leen los recuentos de hilos de `Process::thread_count()`; sinf no expone carga media ni temperatura de GPU en Windows, así que esos valores se renderizan como `n/a`/`null` (la utilización de GPU es `n/a` cuando DXGI no reporta contador), el estado de proceso queda vacío y un tiempo de inicio cero reporta edad 0. En Windows xtop refresca los detalles de CPU cada 5 s, los componentes cada 30 s, cachea rutas/DNS durante 15 s y omite el refresco de tareas superiores solo de unix, porque esas llamadas sinf cuestan milisegundos cada una allí (zona térmica WMI, consultas de esquema de energía/frecuencia, búsqueda DNS). El uso de CPU se muestrea de forma nativa con `NtQuerySystemInformation(SystemProcessorPerformanceInformation)` (los contadores PDH de CPU de sinf cuestan ~0.65 s una vez por proceso); la lista de GPUs de sinf sigue usando PDH y se carga en un hilo de fondo tras el arranque (las instantáneas puntuales que incluyen GPUs la esperan, `processes` y la TUI no), así que `status --json` se queda en ~0.76 s mientras el primer frame de la TUI es ~0.24 s. Los intervalos de refresco difieren (btop4win 1500 ms, bottom 1 s, htop-win 1500 ms, xtop 1000 ms), así que la CPU estable no está normalizada; son mediciones de un solo host, no un estudio estadístico controlado.

*Los datos crudos y el harness de esta ejecución fueron temporales bajo `%TEMP%\opencode\` (`tui_bench_win.py`, `cli_bench_win.py`, `winproc.py`, `results-tui-win.json`, `results-cli-win.json`) y no se versionaron.*

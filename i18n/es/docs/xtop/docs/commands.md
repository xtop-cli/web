# Referencia de comandos

Este documento lista los comandos, argumentos y opciones que expone el
binario `xtop`. La TUI interactiva es el modo por defecto; los comandos de
gestión configuran temas, layouts y addons runtime.

La ayuda es por capas:

- `xtop --help` (o `xtop -h`) lista los comandos y grupos de nivel superior.
- `xtop <group> --help` lista los comandos de un grupo.
- `xtop <group> <command> --help` lista los argumentos y notas de un comando;
  `xtop status <section> --help` documenta una sección de estado.
- `xtop --change-theme --help` y `xtop --gen-config --help` documentan los
  flags globales.

La ayuda se escribe en stdout y sale con estado 0. Los errores de uso se
escriben en stderr y salen con estado 2. Los fallos en runtime salen con
estado 1.

## Uso global

```
xtop
xtop <command> [arguments]
xtop --change-theme <theme>
xtop --gen-config
xtop --version
xtop --help
```

Ejecutar `xtop` sin argumentos inicia la TUI. Un comando posicional no
reconocido también inicia la TUI; esto preserva el comportamiento de entrada
original. Los flags desconocidos son errores de uso (estado 2) y nunca abren
la TUI. No hay flags de nivel superior por métrica como `--cpu`, `--ram` o
`--disk`; usa `xtop status`, `xtop processes` y `xtop watch` para el estado de
las métricas.

### Opciones globales

| Opción | Descripción |
| --- | --- |
| `--change-theme <theme>` | Cambia el tema activo y lo persiste en `config.json`. Las instancias en ejecución recogen el cambio en el siguiente tick. `--ct` sigue aceptándose como alias obsoleto. |
| `--gen-config` | Crea `config.json`, `themes/x.jsonc` y `layouts/base.jsonc` cuando faltan. |
| `-V`, `--version` | Imprime la versión del paquete y sale. |
| `-h`, `--help` | Imprime la ayuda global y sale. |

## Comandos

| Comando | Descripción |
| --- | --- |
| `xtop` | Inicia el monitor de sistema TUI interactivo. |
| `xtop status [section] [--json]` | Imprime una instantánea o una sección; ver [`xtop status`](#xtop-status). |
| `xtop processes [options]` | Imprime una lista de procesos ordenable y filtrable. |
| `xtop watch [options]` | Imprime instantáneas periódicas del sistema. |
| `xtop hardware [--json]` | Imprime el inventario hardware (BIOS, RAM, PCI/USB, sensores...). |
| `xtop connections [--json]` | Lista los sockets TCP/UDP/Unix abiertos. |
| `xtop info [--json]` | Muestra información de compilación, rutas y herramientas. |
| `xtop doctor [--json]` | Diagnostica la instalación local. |
| `xtop completions <shell>` | Imprime completions para bash, zsh, fish o PowerShell. |
| `xtop update [options]` | Actualiza a través del medio de instalación detectado. |
| `xtop theme ...` | Gestiona temas; ejecuta `xtop theme --help`. |
| `xtop layout ...` | Gestiona layouts; ejecuta `xtop layout --help`. |
| `xtop addon ...` | Gestiona assets del catálogo y addons runtime; ejecuta `xtop addon --help`. |
| `xtop config ...` | Gestiona configuración y rutas; ejecuta `xtop config --help`. |
| `xtop plugin ...` | Instala y gestiona addons de plugin; ejecuta `xtop plugin --help`. |
| `xtop effect ...` | Instala y gestiona addons de efecto; ejecuta `xtop effect --help`. |
| `xtop widget ...` | Instala y gestiona addons de widget; ejecuta `xtop widget --help`. |
| `xtop extension ...` | Instala y gestiona addons de extensión; ejecuta `xtop extension --help`. |

La tabla lista solo los comandos de nivel superior; cada grupo imprime sus
hojas con `xtop <group> --help`. Alias de grupo: `xtop themes` es
`xtop theme`, `xtop layouts` es `xtop layout` y `xtop addons` es
`xtop addon`.

## TUI

```
xtop
```

Inicia el monitor de sistema interactivo. Los keybindings, layouts, modo de
pantalla completa, barra de comandos y filtrado de procesos se documentan en
[usage.md](usage.md). La TUI requiere que stdin y stdout sean TTYs; una
invocación redirigida sale con un error claro en lugar de emitir secuencias de
escape del terminal.

## Monitorización headless

Estos comandos no inician la TUI y están pensados para scripts, terminales sin
sesión de pantalla completa y comprobaciones rápidas.

### `xtop status`

```
xtop status [section] [--json]
```

Sin sección, imprime la instantánea completa: CPU, memoria (RAM), swap, carga,
uptime, discos, E/S de disco, interfaces de red, baterías y GPUs. El muestreador
toma dos muestras con una pausa corta para que los valores de CPU y de tasa
sean significativos en la primera salida.

Cada sección es una consulta rápida de una parte del estado:

| Sección | Informa de | Clave JSON |
| --- | --- | --- |
| `summary` | Instantánea completa (por defecto) | todas las claves |
| `host` | Hostname, SO, kernel, escritorio, shell y modelo de CPU | `host` |
| `cpu` | Uso/temperatura agregados y detalles por núcleo | `cpu` |
| `memory` | RAM total, usada, disponible, libre y porcentaje | `memory` |
| `swap` | Swap total, usada, libre y porcentaje | `swap` |
| `load` | Cargas medias de 1, 5 y 15 minutos | `load` |
| `uptime` | Uptime del sistema | `uptime_seconds` |
| `disks` | Puntos de montaje, filesystems, espacio, tipo, inodos y salud SMART | `disks` |
| `disk-io` | Totales y tasas de lectura/escritura por dispositivo | `disk_io` |
| `network` | Interfaces con tasas RX/TX, IPs, MAC y SSID/señal wireless | `networks` |
| `battery` | Baterías con porcentaje de carga y estado | `batteries` |
| `gpu` | GPUs con uso, temperatura y memoria | `gpus` |
| `routes` | Rutas del sistema (IPv4/IPv6) | `routes` |
| `dns` | Servidores DNS configurados | `dns_servers` |

Alias: `mem`/`ram` para `memory`, `disk_io`/`io` para `disk-io`, `net` para
`network`, `route` para `routes`, `batteries` para `battery`, `gpus` para
`gpu` y `all` para `summary`.

`--json` imprime un único objeto legible por máquina con versión de esquema 1.
Con una sección, el objeto conserva `schema`, `kind` y solo la clave de esa
sección; por ejemplo `xtop status memory --json` devuelve `memory`.

El JSON también lleva los detalles extendidos de sinf cuando están
disponibles: memoria `buffers`/`cached`/`shared`/`slab` y presión PSI; disco
`kind`, inodos, `health` (SMART) y `partitions`; red `mac` y `wireless`; y
`routes`/`dns_servers` de nivel superior.

Para la lista de procesos usa `xtop processes`; tiene sus propias opciones de
ordenación, filtrado y JSON.

### `xtop processes`

```
xtop processes [--json] [--sort cpu|memory|mem|pid|name] [--asc|--desc]
               [--limit N] [--filter TEXT]
```

Imprime una tabla de procesos. CPU y memoria se muestrean durante un intervalo
corto. La ordenación por defecto es CPU descendente y el límite por defecto es
20; `--limit 0` imprime todos los procesos de la instantánea. `--filter`
coincide con nombres de proceso. `mem` se acepta como alias de `memory`.
`--json` omite el entorno y el argv completo pero incluye los detalles
extendidos de sinf para los procesos conservados cuando están disponibles:
bytes de E/S y syscalls, prioridad/nice, afinidad, contexto de seguridad,
límites de memoria de cgroup, RX/TX TCP, tipo de hilo, lista de ficheros
abiertos y namespaces.

### `xtop watch`

```
xtop watch [--json|--jsonl] [--interval MS] [--count N]
```

Repite la instantánea de estado. El intervalo por defecto es 1000 ms; los
valores por debajo de 100 ms se recortan. Sin `--count`, el comando se ejecuta
hasta que se interrumpe. `--jsonl` (y `--json`) imprime un objeto JSON compacto
por muestra.

### `xtop hardware`

```
xtop hardware [--json]
```

Imprime el inventario hardware de sinf: BIOS/placa/chasis, módulos RAM,
dispositivos PCI y USB, baterías, sensores, pantallas, dispositivos de
almacenamiento y hardware de red (incluido el tipo de bus y la capacidad
wireless). `--json` emite el inventario serializado; los campos que la
plataforma o los permisos no exponen quedan vacíos.

### `xtop connections`

```
xtop connections [--json]
```

Lista los sockets TCP/UDP/Unix abiertos con protocolo, endpoint local/remoto,
estado, inodo del socket y uid propietario. La contabilidad TCP por proceso
vive en `xtop processes --json`.

## Inspección del estado actual

`xtop status` es la vista puntual del estado del host; la tabla de secciones de
[status](#xtop-status) es el mapa de métricas. Usa los comandos de sección para
respuestas rápidas: `xtop status memory`, `xtop status cpu`,
`xtop status disk-io`, etc. No existe un flag de nivel superior `--ram`
separado.

El resto del estado está disponible en estos comandos:

| Comando | Estado actual que informa |
| --- | --- |
| `xtop processes [--json]` | Tabla de procesos; el JSON incluye `pid`, `name`, `cpu_percent`, `memory_bytes`, `user_id`, `state`, `cmd`, `exe_path`, `parent_pid`, `start_time_epoch`, `run_time_seconds`, `thread_count`, `open_files`, `session_id` y los detalles extendidos de proceso de sinf. |
| `xtop hardware [--json]` | Inventario hardware: firmware, módulos RAM, PCI/USB, baterías, sensores, pantallas, almacenamiento y dispositivos de red. |
| `xtop connections [--json]` | Sockets TCP/UDP/Unix abiertos con endpoints, estado, inode y uid. |
| `xtop watch [--jsonl]` | Instantáneas repetidas para monitorización en vivo o streaming a otra herramienta. |
| `xtop info [--json]` | Compilación, features habilitadas, rutas de config/assets, recuentos de assets locales y disponibilidad de herramientas. |
| `xtop doctor [--json]` | Diagnóstico de instalación: escritura de directorios, parseo de config/manifest, assets base, catálogo y herramientas externas. |
| `xtop config list` | Configuración persistida efectiva. |
| `xtop config path` | Rutas de config, temas, layouts y assets instalados. |
| `xtop theme current` / `xtop layout current` | Tema y layout activos. |
| `xtop addon list` / `xtop plugin list` / `xtop effect list` / `xtop widget list` / `xtop extension list` | Assets instalados y addons runtime, o un solo tipo de addon runtime. |

Para scripting, combina la salida de sección con tu herramienta JSON favorita:

```sh
xtop status memory
xtop status memory --json
xtop status cpu --json
xtop processes --json --sort memory --limit 10
xtop watch --jsonl --count 1
```

Consulta [core.md](core.md) para el modelo de instantánea, los providers y la
cobertura por plataforma detrás de estos comandos.

## Diagnóstico

### `xtop info`

```
xtop info [--json]
```

Imprime la versión, target, features habilitadas, rutas de config/assets,
recuentos de ficheros de assets locales y si `curl`, `git` y `cargo` están
disponibles.

### `xtop doctor`

```
xtop doctor [--json]
```

Comprueba la escritura del directorio de configuración, el parseo de
`config.json` y `assets.json`, los ficheros base de tema/layout, la URL del
catálogo y las herramientas externas. Los avisos no fallan; las comprobaciones
fallidas salen con estado 1.

## Completions de shell

```
xtop completions <bash|zsh|fish|powershell|pwsh>
```

Imprime un script de completions en stdout. `pwsh` es un alias de
`powershell`. Carga el script desde el arranque del shell o instálalo en el
directorio de completions del shell.

## Temas

```
xtop theme <command> [arguments]
```

Los temas son ficheros JSONC con un par explícito background/foreground y una
paleta de 16 ranuras. Solo el tema base `x` está embebido en el binario.
Cualquier otro tema es externo y se instala desde el catálogo oficial en
`$XDG_CONFIG_HOME/xtop/themes` (Linux), el directorio Application Support
(macOS) o AppData (Windows).

### `xtop theme list`

```
xtop theme list
```

Lista el tema base, los temas descargados y los ficheros JSONC de usuario. Los
temas descargados muestran versión, autor y licencia desde el manifiesto local
`assets.json`.

### `xtop theme available`

```
xtop theme available
```

Obtiene el catálogo oficial y lista cada tema con su id, nombre visible,
versión, autor, licencia y estado de instalación. La fuente del catálogo puede
sobrescribirse con `XTOP_CATALOG_URL`.

### `xtop theme current`

```
xtop theme current
```

Imprime el tema persistido en `config.json`.

### `xtop theme show`

```
xtop theme show <theme>
```

Imprime la fuente, ruta opcional y metadatos de versión/autor/licencia,
seguidos del modelo de tema normalizado como JSON.

### `xtop theme set`

```
xtop theme set <theme>
```

Persiste el tema seleccionado. El tema debe estar instalado;
`xtop theme download <theme>` lo instala primero. Las instancias TUI en
ejecución siguen el cambio en el siguiente tick.

### `xtop theme download`

```
xtop theme download <theme>
xtop theme download --all
xtop theme download <theme|--all> --force
```

Descarga uno o todos los temas del catálogo oficial. Los ficheros se verifican
contra el SHA-256 del catálogo, se validan como temas y se escriben de forma
atómica. Los ficheros existentes se omiten salvo que se pase `--force`.

### `xtop theme path`

```
xtop theme path
```

Imprime el directorio de temas del usuario.

## Layouts

```
xtop layout <command> [arguments]
```

Los layouts son árboles JSONC de splits y hojas de widget. La compilación base
embebe exactamente un layout integrado (`Base`), cuya raíz es el widget nativo
`base` dibujado con datos sinf; nombres de widget como `header`, `cpu` o
`network` resuelven a través del pack nativo compilado. Cualquier otro layout
es un asset externo del catálogo o un fichero de usuario en el directorio de
layouts. Los layouts de usuario se fusionan encima del embebido y lo anulan
por nombre.

### `xtop layout list`

```
xtop layout list
```

Lista el layout Base embebido, los layouts descargados y los layouts de
usuario. El layout actual se marca con un asterisco.

### `xtop layout available`

```
xtop layout available
```

Obtiene el catálogo oficial y lista cada layout con su id, nombre visible,
categoría, versión, autor, licencia y estado de instalación.

### `xtop layout current`

```
xtop layout current
```

Imprime el layout persistido en `config.json`, o el modo de layout actual si
no hay nombre.

### `xtop layout show`

```
xtop layout show <layout>
```

Imprime la fuente, ruta opcional y metadatos, seguidos de la fuente JSONC
cuando el layout está en el directorio de layouts del usuario.

### `xtop layout set`

```
xtop layout set <layout>
```

Persiste el layout seleccionado. El layout debe estar instalado. Las
instancias TUI en ejecución siguen el cambio en el siguiente tick y recargan
el directorio de layouts si el layout se descargó después de que arrancaran.

### `xtop layout download`

```
xtop layout download <layout>
xtop layout download --all
xtop layout download <layout|--all> --force
```

Descarga uno o todos los layouts del catálogo oficial. Los ficheros se
verifican contra el SHA-256 del catálogo, se validan con el parser runtime y se
escriben de forma atómica. Los ficheros existentes se omiten salvo que se pase
`--force`.

`xtop layout install` es un alias de `xtop layout download`.

### `xtop layout check`

```
xtop layout check <file.jsonc|file.json>
```

Ejecuta el mismo parser que en runtime e informa de la validez estructural. No
comprueba si los ids de widget resuelven en la compilación actual del kernel. Un
fichero válido sale con estado 0; uno inválido sale con estado 1.

### `xtop layout path`

```
xtop layout path
```

Imprime el directorio de layouts del usuario.

## Configuración y assets

```
xtop config <command> [arguments]
```

### `xtop config download`

```
xtop config download <name>
xtop config download --all
xtop config download <name|--all> --force
```

Descarga un tema o layout por id de catálogo o nombre visible. `--all` instala
todos los temas y layouts del catálogo. Si el nombre coincide con un tema y un
layout, se instalan ambos.

### `xtop config generate`

```
xtop config generate
```

Crea `config.json`, `themes/x.jsonc` y `layouts/base.jsonc` cuando faltan. Es
la misma operación que `xtop --gen-config`.

### `xtop config path`

```
xtop config path
```

Imprime el directorio de configuración, el de temas, el de layouts y la ruta
del manifiesto de assets instalados.

### `xtop config get`

```
xtop config get <key.path>
```

Imprime el valor efectivo de configuración seleccionado. Las cadenas se
imprimen tal cual; los objetos y arrays se imprimen como JSON pretty. Las rutas
usan puntos e índices de array, por ejemplo `alerts.cpu_high` o
`keybindings.quit.0`.

### `xtop config set`

```
xtop config set <key.path> <value>
```

Analiza el valor como JSON cuando es posible; si no, como cadena, y después
valida toda la configuración antes de guardar. Los nombres de tema y layout se
comprueban contra el conjunto instalado. Ejemplos:

```sh
xtop config set theme x
xtop config set update_interval_ms 500
xtop config set alerts.cpu_high 80
xtop config set keybindings.quit '["q","ctrl+q"]'
```

### `xtop config list`

```
xtop config list
```

Imprime la configuración efectiva como JSON pretty.

### `xtop config reset`

```
xtop config reset --yes
```

Restaura la configuración por defecto. `--yes` es obligatorio para evitar un
reset accidental.

### Catálogo y metadatos instalados

El catálogo oficial es `catalog.json` en el repositorio
`github.com/xtop-cli/themes`. Las entradas de tema apuntan a los JSONC de
`themes/` en ese repositorio; las de layout apuntan a `xtop-cli/layouts` (y
al layout base embebido en el kernel cuando aplica). Cada entrada lleva:

- `id` y `name` visible;
- `version`, `author` y `license`;
- `file` (nombre de destino seguro), `url` (URL raw del asset) y `sha256`.

La URL por defecto del catálogo es
`https://raw.githubusercontent.com/xtop-cli/themes/main/catalog.json`. Define
`XTOP_CATALOG_URL` para usar un fichero local, un mirror o un catálogo de
pruebas.

Las descargas se registran en `$XDG_CONFIG_HOME/xtop/assets.json` (o el
equivalente de la plataforma) con metadatos de versión, autor, licencia y
checksum. El catálogo es la fuente de verdad; el manifiesto describe lo que está
instalado localmente.

## Actualizaciones

```
xtop update [options]
```

Detecta cómo se instaló el binario en ejecución y usa el mismo medio:

- **xpm**: propietario del paquete con `xpm query --owner`, actualizado con
  `xpm install --needed <pkg>`.
- **pacman**: propietario del paquete con `pacman -Qoq`, actualizado con
  `pacman -S --needed <pkg>`.
- **cargo**: detectado desde el directorio de binarios de cargo o
  `cargo install --list`, actualizado con
  `cargo install --git https://github.com/xtop-cli/xtop --locked --force`.
- **binary**: binario del release standalone, actualizado con el instalador
  precompilado oficial para la plataforma y el directorio de binarios actuales.

Opciones:

| Opción | Descripción |
| --- | --- |
| `--check` | Imprime las versiones instalada/última y si existe actualización. |
| `--dry-run` | Detecta el medio e imprime el comando sin ejecutarlo. |
| `--method <auto\|xpm\|pacman\|cargo\|binary\|bin>` | Fuerza un método. `bin` es alias de `binary`. |
| `--yes`, `-y` | Confirmación no interactiva del gestor de paquetes y `sudo -n`. |
| `--force` | Reinstala o fuerza una actualización de cargo. |
| `--all-features` | Solo cargo: recompila con todas las features. |
| `--version <version>` | Solo cargo/binary: apunta a un release concreto. |
| `--json` | Imprime un resultado legible por máquina. |

Las actualizaciones por gestor de paquetes usan `sudo` cuando el proceso no
corre como root. El comando nunca escribe configuración fuera del directorio de
configuración de la plataforma (`~/.config/xtop` en Linux, o el equivalente de
macOS/Windows).

## Dependencias del kernel y APIs de autor

El kernel enlaza los crates `xtop-addon-api` y `xtop-layer-api` (`0.0.1`), solo
de protocolo, como fuente única del modelo de datos compartido, los formatos
wire de addons/widgets, el protocolo de capas y el puente genérico de
proveedores runtime. No enlaza `wasmi`: la capa proveedora opcional `wasm`
posee el motor. Los crates publicados `xtop-plugin-api`, `xtop-widget-api`,
`xtop-effect-api` y `xtop-extension-api` `0.1.1` siguen siendo SDKs de autor
heredados y no son dependencias del kernel. `default = []`; no hay crates de
implementación del ecosistema, secciones `[patch]` ni dependencias git.

## Addons

```
xtop addon <command> [arguments]
```

La compilación base incluye el pack nativo de widgets compilado (`base` más
los renderers históricos `header`, `cpu`, `memory`, `storage`, `network`,
`processes`, `summary`, `disk_io` y `sensors`), un layout embebido (`Base`), el
tema embebido `x` y el cliente externo de helper de widgets WASM. Los
renderers del pack nativo nunca usan WASM. Los addons de widget son módulos WASM
en sandbox que anulan renderers del pack por nombre; los addons de plugin,
efecto y extensión son procesos auxiliares; los layouts y temas extra también
son addons. Hay dos familias:

- **Assets del catálogo**: temas y layouts JSONC instalados con
  `xtop theme download`, `xtop layout download` o `xtop addon install`.
- **Addons runtime**: un directorio por addon bajo la raíz de configuración:
  `~/.config/xtop/<kind>/<id>/` con un `manifest.json` y un entrypoint donde el
  protocolo lo necesita. Los tipos son `plugin`, `effect`, `widget`, `layout`,
  `theme` y `extension`. Los addons `plugin`/`effect` usan el protocolo de
  proceso `process_json_v1`, los de `widget` usan módulos `wasm_v1` con el
  contrato wire local del kernel (los invitados usan `xtop-wasm-contract` del
  repositorio de plugins), y los de extensión ejecutan acciones de proceso. Los
  layouts y temas cachean sus datos de catálogo en los directorios plurales
  existentes `layouts/` y `themes/`.

```sh
xtop addon list
xtop addon available
xtop addon install <name>
xtop addon install --all
xtop addon install <name|--all> --force
xtop addon install --source <path|git-url> [--force]
xtop addon install --binary <url> [--sha256 <hex>] --manifest <path|url> [--force]
xtop addon inspect <id>
xtop addon actions [id]
xtop addon run <id> <action> [params]
xtop addon execute <id> <action> [params]
xtop addon remove <id>
xtop addon path [kind]

# Grupos tipados: un tipo de addon runtime a la vez
xtop plugin install|list|remove ...
xtop effect install|list|remove ...
xtop widget install|list|remove ...
xtop extension install|list|remove ...
```

`xtop addon run` (alias `execute`) carga un plugin instalado, un addon de
widget `wasm_v1` o una extensión, envía una petición `execute` e imprime el
resultado. `xtop addon inspect` imprime el manifiesto, las rutas y las acciones
declaradas; `xtop addon actions` las lista para un addon o para todos los
instalados. `xtop addon list` imprime temas y layouts, luego los addons de
plugin, efecto, widget y extensión instalados, incluidos sus nombres de acción
declarados.

Los addons pueden declarar acciones descubribles con un array opcional
`actions` en `manifest.json`; se aceptan cadenas y objetos:

```json
{
  "id": "demo",
  "actions": [
    "ping",
    { "name": "summary", "description": "Show summary", "params": "{}" }
  ]
}
```

El valor `params` es la cadena raw por defecto que se pasa a la acción. Los
addons sin metadatos siguen aceptando cualquier acción mediante
`xtop addon run`; los addons de widget usan por defecto `status`, `render` y
`reload`.

Desde la TUI, pulsa <kbd>/</kbd> o <kbd>ctrl+p</kbd> (o haz clic en cualquier
sitio) para abrir la barra de comandos. Su página **Addons** abre acciones de
plugins/extensiones, aplica efectos y previsualiza widgets; **Effects** aplica
un efecto instalado en vivo; **Widgets** previsualiza un widget a pantalla
completa (<kbd>Esc</kbd> o un clic lo cierra). Las filas son clicables y la
entrada de acción personalizada ejecuta cualquier nombre de acción con
parámetros opcionales.

`xtop addon install` y `xtop addon download` son intercambiables para nombres
de catálogo. Cada entrada del catálogo lleva su versión, autor y licencia, y las
descargas se verifican contra el SHA-256 del catálogo.

### Addons de fuente y binarios

`--source` acepta un directorio local o una URL git. Las URLs git se clonan con
`git clone --depth 1` en un directorio temporal. Una fuente de addon de proceso
con un `Cargo.toml` ejecuta `cargo build --release`; el entrypoint del
manifiesto se copia del árbol de la fuente cuando existe, si no de
`target/release/<basename>`. Una fuente `kind = widget` con
`protocol = wasm_v1` y un `Cargo.toml` raíz compila con
`cargo build --release --target wasm32-unknown-unknown` y copia el módulo
producido `target/wasm32-unknown-unknown/release/*.wasm` (prefiriendo el stem
del entrypoint del manifiesto). Las fuentes sin `Cargo.toml` deben contener ya
el manifiesto y el entrypoint. Los ficheros se preparan en un directorio
temporal y se renombran a su sitio; los entrypoints `process_json_v1` reciben
modo `0755` en unix, mientras que los módulos WASM se guardan como datos.
`--force` reemplaza un addon existente.

`--binary` descarga un entrypoint precompilado con `curl` (también funcionan
rutas locales y URLs `file://`), verifica `--sha256` cuando se da y requiere
`--manifest <path|url>`. Acepta manifiestos `process_json_v1` y `wasm_v1`; los
módulos `.wasm` se instalan sin bit ejecutable en unix. Ambas formas instalan
bajo el `kind`/`id` del manifiesto. Los grupos tipados
`xtop <kind> install` además exigen que el kind del manifiesto coincida con el
comando y fallan antes de compilar, descargar o preparar un addon que no
coincida.

Un manifiesto de plugin runtime declara `schema`, `id`, `name`, `version`,
`kind`, `protocol`, `entrypoint`, una `description` opcional y
`capabilities` (`ReadSystemInfo`, `KillProcesses`, `ModifyConfig`,
`RenderWidgets` o una cadena personalizada) más los metadatos `actions`
opcionales del lado del kernel descritos arriba. Los addons `process_json_v1`
intercambian un objeto JSON de petición/respuesta por línea por stdin/stdout.

Los addons de plugin se descubren y registran al arrancar, independientemente
de las features de Cargo. Los addons de widget con `kind = widget` y
`protocol = wasm_v1` se escanean bajo `<config>/widget/<id>/`, se cargan con la
capa proveedora externa (`wasm`) y se registran igual; los manifiestos o módulos
inválidos se registran en el log y se omiten. Sin un proveedor instalado esos
addons se omiten con una pista `xtop layer install wasm`; el proveedor se
descubre desde el binario `xtop` o en `PATH`; cuando falta, los widgets WASM se
omiten y el resto del pack nativo sigue funcionando. El directorio legacy
`wasm/` suelto sigue siendo un fallback. Los addons de efecto se ejecutan cuando
la clave de configuración persistida `effect` coincide con el id de su
manifiesto: la TUI envía una petición `frame` por frame renderizado y aplica el
patch devuelto. Las peticiones de frame usan un timeout corto de 200 ms; un
timeout o error de protocolo omite ese frame y se registra una vez, y los
frames posteriores reintentan de forma perezosa. Los addons de extensión
ejecutan acciones de proceso. Los grupos tipados `xtop plugin`, `xtop effect`,
`xtop widget` y `xtop extension` instalan, listan y eliminan un tipo a la vez
sin editar el código del kernel ni `Cargo.toml`.

### Protocolo de frame de efectos

Los addons de efecto usan el mismo transporte JSON de proceso delimitado por
líneas con el método `frame`: el `params` de la petición es un `EffectFrame` y
el `result` de la respuesta es un `EffectPatch`. Un patch vacío significa que no
hay cambios.

```json
-> {"id":1,"method":"frame","params":{"width":2,"height":1,"elapsed_ms":16,"cells":[{"x":0,"y":0,"symbol":"A","fg":"reset","bg":{"indexed":4},"modifiers":["Bold"]}]}}
<- {"id":1,"result":{"cells":[{"x":0,"y":0,"symbol":"*","fg":{"rgb":[255,0,0]},"bg":null,"modifiers":["Bold"]}]}}
```

`EffectColor` usa la forma wire external-tagged snake_case `"reset"`,
`{"indexed":N}` o `{"rgb":[r,g,b]}`. Las celdas del patch direccionan el frame
con `0..width` / `0..height`; las celdas fuera de límites se ignoran. Los
nombres de modificador son `Bold`, `Dim`, `Italic`, `Underlined`, `Reversed` y
`CrossedOut`.

Los nombres plurales de grupo `xtop themes`, `xtop layouts`, `xtop addons`,
`xtop effects`, `xtop widgets` y `xtop extensions` son alias de `xtop theme`,
`xtop layout`, `xtop addon`, `xtop effect`, `xtop widget` y
`xtop extension`.

Ejemplo de árbol de procesos: descarga el layout opt-in con
`xtop layout download process_tree` (o `xtop addon install process_tree`); no
forma parte del conjunto embebido por defecto.

## Instaladores tipados de addons

```
xtop plugin|effect|widget|extension <command> [arguments]
```

Cada grupo tipado gestiona addons runtime de exactamente un tipo. `install`
acepta las mismas opciones que `xtop addon install`, más una ruta o URL
posicional como atajo de `--source`:

```sh
xtop plugin install <path|git-url> [--force]
xtop plugin install --source <path|git-url> [--force]
xtop plugin install --binary <url> --manifest <path|url> [--sha256 <hex>] [--force]
xtop effect install <path|git-url>
xtop widget install <path|git-url>
xtop extension install <path|git-url>
xtop plugin list
xtop plugin remove <id>
```

`install` analiza y valida el manifiesto antes de compilar, descargar o
preparar nada, y falla cuando `manifest.kind` no coincide con el comando
(`plugin`, `effect`, `widget` o `extension`). `list` imprime solo addons de ese
tipo; `remove <id>` borra solo el directorio de ese tipo, dejando intactos otros
tipos con el mismo id. La interfaz genérica
`xtop addon install/list/remove` sigue funcionando para todos los tipos.

### Addons de plugin

```
xtop plugin <command> [arguments]
```

Los plugins son procesos auxiliares `process_json_v1` instalados bajo
`~/.config/xtop/plugin/<id>/`. Un manifiesto de plugin declara `schema`, `id`,
`name`, `version`, `kind`, `protocol`, `entrypoint`, una `description`
opcional y `capabilities` (`ReadSystemInfo`, `KillProcesses`, `ModifyConfig`,
`RenderWidgets` o una cadena personalizada) más los metadatos `actions`
opcionales descritos arriba. El entrypoint se lanza directamente (sin shell) e
intercambia un objeto JSON de petición/respuesta por línea por stdin/stdout.

```sh
xtop plugin install https://github.com/you/xtop-plugin-example
xtop plugin list
xtop addon inspect example
xtop addon run example ping
xtop plugin remove example
```

Requiere `git` para URLs de fuente y `cargo` para fuentes con un `Cargo.toml`.

### Addons de efecto

Los addons de efecto usan el mismo transporte `process_json_v1` y responden a
`frame`. Instálalos con `xtop effect install <path|git-url>` o `--binary`; la
clave de configuración persistida `effect` selecciona el addon coincidente, y la
TUI envía una petición `frame` por frame renderizado.

### Addons de widget

```
xtop widget <command> [arguments]
```

El pack nativo compilado del kernel proporciona `base` más los renderers
históricos `header`, `cpu`, `memory`, `storage`, `network`, `processes`,
`summary`, `disk_io` y `sensors`. Los addons de widget son módulos `wasm_v1`
opcionales instalados bajo `<config>/widget/<id>/` y cargados a través de la
capa proveedora runtime (`wasm`); nunca editan el código del kernel ni
`Cargo.toml`. `xtop widget install` acepta un directorio de fuente o URL git, o
un `.wasm` precompilado más manifiesto; `xtop widget list` y
`xtop widget remove <id>` operan solo con addons de widget. Referencia un addon
de widget en los layouts por el nombre de su manifiesto. Los addons de widget y
los widgets proporcionados por plugins anulan los renderers del pack nativo por
nombre; los nombres fuera del pack que ningún addon proporciona quedan sin
resolver (el motor de render avisa una vez por nombre).

### Addons de extensión

Las extensiones son addons `process_json_v1` bajo
`~/.config/xtop/extension/<id>/`. `xtop extension install`, `list` y `remove`
las gestionan; las acciones se ejecutan con
`xtop addon run <id> <action> [params]`.

## Variables de entorno

| Variable | Efecto |
| --- | --- |
| `XDG_CONFIG_HOME` | Sobrescribe el directorio de configuración base en Linux. El kernel guarda sus ficheros bajo `$XDG_CONFIG_HOME/xtop`. |
| `XTOP_CATALOG_URL` | Sobrescribe la fuente del catálogo usada por `theme available`, `layout available` y los comandos de descarga. Acepta una URL HTTP(S), una ruta local o una URL `file://`. |
| `XTOP_MAX_PROCESSES` | Sobrescribe el tope de la instantánea de procesos. Por defecto: 200. |
| `XTOP_WASM_DIR` | Sobrescribe el directorio legacy de WASM suelto; los addons de widget usan `<config>/widget/<id>/`. |
| `XTOP_LAYERS_CATALOG_URL` | Sobrescribe la URL del catálogo `xtop-layers` usada por `xtop layer install <name>` (admite rutas locales/`file://` para mirrors y pruebas). |


macOS y Windows usan sus directorios de configuración de plataforma; consulta
[configuration.md](configuration.md).

## Códigos de salida

| Estado | Significado |
| --- | --- |
| 0 | Éxito, salida de ayuda o apagado limpio. |
| 1 | Fallo en runtime, como un tema desconocido, una descarga fallida, un layout inválido, un clon fallido o un build de addon fallido. |
| 2 | Error de uso, como un argumento ausente o un subcomando desconocido. |

## Ejemplos

```sh
# Iniciar la TUI
xtop

# Imprimir versión, ayuda global y ayuda por ámbito
xtop --version
xtop update --check
xtop update --dry-run
xtop --help
xtop theme --help
xtop theme download --help

# Monitorización headless
xtop status
xtop status --json
xtop status memory
xtop status cpu --json
xtop processes --sort memory --limit 10
xtop watch --count 5 --interval 2000
xtop info
xtop doctor

# Completions de shell
xtop completions bash

# Crear la configuración base sin iniciar la TUI
xtop --gen-config

# Inspeccionar lo instalado y lo disponible
xtop theme list
xtop theme available
xtop layout list
xtop layout available

# Instalar y activar un tema o layout
xtop theme download tokio
xtop theme set tokio
xtop layout download "CPU Focus"
xtop layout set "CPU Focus"

# Instalar todo el catálogo oficial
xtop config download --all

# Gestión de configuración
xtop config get theme
xtop config set update_interval_ms 500
xtop config list
xtop config reset --yes

# Cambiar el tema de una instancia en ejecución
xtop --change-theme madrid
```

## Documentación relacionada

- [usage.md](usage.md): keybindings y superposiciones de la TUI.
- [configuration.md](configuration.md): esquema de configuración y rutas.
- [customization.md](customization.md): temas, layouts y widgets runtime.
- [plugin.md](plugin.md): arquitectura de plugins y autoría.
- [core.md](core.md): qué ofrece el núcleo reutilizable del kernel.

## Capas

```
xtop layer <command> [arguments]
xtop <layer> [command] [flags]
```

Las capas son capacidades de nivel superior separadas de los addons. La capa
integrada `system` usa el pack nativo y los layouts JSONC; las capas externas se
instalan bajo `~/.config/xtop/layers/<name>/`. Cada subcomando y cada comando de
capa tiene `--help` en inglés (`xtop layer --help`,
`xtop layer install --help`, `xtop net --help`, `xtop net interfaces --help`,
...).

| Comando | Descripción |
| --- | --- |
| `xtop layer install <name\|path\|url> [--repo <path\|url>] [--force]` | Instalación desde fuente: catálogo, directorio local o URL git; un `Cargo.toml` se compila con `cargo build --release` (por defecto; no hace falta un binario precompilado) |
| `xtop layer install <name> --binary <url> --manifest <path\|url> --sha256 <hex> [--force]` | Instalación precompilada: descarga un binario de capa precompilado con verificación SHA-256; no ejecuta `cargo build` |
| `xtop layer list` | Lista la capa `system` integrada y las capas instaladas, marcando la activa con `*` |
| `xtop layer use <name>` | Persiste `"layer"` en `config.json` para nuevas sesiones (`system` vuelve a los layouts nativos) |
| `xtop layer remove <name>` | Borra el directorio de una capa instalada y restablece la capa activa a `system` cuando es necesario |
| `xtop layer info <name> [--json]` | Imprime los metadatos del manifiesto (comandos, acciones, esquema de configuración, estado) |
| `xtop layer run <name>` | Ejecuta la TUI interactiva con esa capa (`system` ejecuta los layouts nativos) |
| `xtop layer config <layer> [get <key>\|set <key> <value>\|reset]` | Muestra o edita `~/.config/xtop/layers/<layer>/config.json` usando los valores por defecto del esquema |

Las capas instaladas se invocan directamente como `xtop <layer> ...`: sin
argumentos abren la vista TUI continua; una palabra de comando ejecuta el
protocolo de comandos de la capa e imprime stdout/stderr con su código de
salida; `--help` renderiza ayuda en inglés por capas desde el manifiesto. Las
capas nativas son procesos persistentes que hablan JSON delimitado por líneas
(`describe`, `render`, `command`, `shutdown`); las capas con `runtime: wasm` se
enrutan a través de la capa proveedora instalada (`xtop layer install wasm`) o
fallan con esa pista de instalación. El `config.json` de la capa se pasa en las
peticiones de render/command; el estado declarado (`selection`, `search`, `sort`,
`focus`, `fullscreen`) lo devuelve el kernel. Las escenas son declarativas
(`Split`, `Panel`, `Text`, `Gauge`, `Bar`, `Sparkline`, `Chart`, `Table`,
`ProcessTable`, `Widget`) con un escape `Draw` versionado y controlado,
recortado/acotado y estilizado con el tema activo de xtop.

# Modelo de datos — `xtop_plugin_api::model`

> Nota (2026-12-30): el modelo compartido actual para consumidores nuevos es
> `xtop_addon_api::model` (`xtop-addon-api 0.0.1`), que añade derives
> serde/default y campos de paquetes/errores/drop/multicast/colisiones/MTU/velocidad de enlace
> de red y estado de enlace/portadora/dúplex. `xtop_plugin_api::model`
> documentado aquí sigue siendo la forma legacy `0.1.1`.

Versión actual: `0.1.1` (versión del workspace/`plugin-api`; ver la entrada
0.1.1 en [changes.md](changes.md)).

El modelo de datos compartido del sistema vive en `xtop_plugin_api::model`
(`api/crates/plugin-api/src/model/`). Los tipos están divididos por grupo de
métricas:

| Archivo | Tipos |
|---|---|
| `model/mod.rs` | contenedor `SystemDetails` + las re-exportaciones de módulos |
| `model/system.rs` | `SystemSnapshot`, `SystemInfo`, `CpuInfo`, `LoadAvg` |
| `model/memory.rs` | `MemoryInfo`, `SwapInfo`, `MemoryDetails`, `PressureSample`, `ZramInfo` |
| `model/disk.rs` | `DiskInfo`, `DiskIOInfo`, `DiskDetails`, `DiskHealthInfo`, `PartitionInfo` |
| `model/network.rs` | `NetworkInfo`, `RouteInfo`, `NetworkDetails`, `WirelessInfo` |
| `model/process.rs` | `ProcessInfo`, `ProcessDetails` |
| `model/device.rs` | `BatteryInfo`, `GpuInfo` |

DR-1 convierte este módulo en la fuente de verdad para autores externos: cada
struct siguiente se define una sola vez, aquí, y lo importan los crates del
ecosistema — nunca se redefine. El kernel `xtop` no enlaza este crate; conserva
copias internas de las mismas formas bajo `xtop/src/core/plugin_contract`. Cada
tipo se re-exporta desde `model` (de modo que `xtop_plugin_api::model::<Type>`
sigue siendo estable) y desde la raíz del crate (`xtop_plugin_api::<Type>`).

Todos los structs del modelo derivan `Debug, Clone`. `Default` se deriva
exactamente donde un valor vacío tiene sentido: `SystemSnapshot`, `SystemInfo`,
`MemoryInfo`, `SwapInfo`, `LoadAvg`, `SystemDetails`, y cada struct de detalle
extendido — `MemoryDetails`, `PressureSample` (también `Copy`), `ZramInfo`,
`DiskDetails`, `DiskHealthInfo`, `PartitionInfo`, `NetworkDetails`,
`WirelessInfo`, `RouteInfo` y `ProcessDetails`. Las filas de muestra planas
(`CpuInfo`, `DiskInfo`, `DiskIOInfo`, `NetworkInfo`, `ProcessInfo`,
`BatteryInfo`, `GpuInfo`) deliberadamente no son `Default`: una fila núcleo
llena de ceros no es una muestra significativa. Ninguno de los tipos del modelo
deriva serde: cruzan las fronteras entre repos como valores Rust planos. Los
derives de serde están reservados para los tipos que se persisten o se
configuran: `AlertThresholds` (config del kernel, ver más abajo) y los enums de
glifos de `xtop-widget-api`.

Los hechos de población de este documento se fundamentan en el provider sinf
del kernel bajo `xtop/src/core/providers/sinf/` (`provider/` para el refresco y
el ensamblado de instantáneas, `provider/snapshot/` para las filas por tick,
`details/` para los datos extendidos) y en las sondas de respaldo bajo
`xtop/src/core/providers/sinf/platform/`. sinf aporta los datos multiplataforma:
filas de CPU y `System::cpu_details()` (governor, temperaturas, potencia del
paquete), memoria/swap y detalles extendidos de memoria, discos con opciones de
montaje y detalles/particiones/SMART de disco, interfaces de red (IPs, MAC,
wireless) más rutas y servidores DNS, procesos con recuentos de hilos `tasks()`
y `user_id()`, y la tabla de usuarios (`sinf::user::Users`). El árbol de
plataforma es ahora solo el respaldo para campos que sinf no expone por SO:
sondas de batería en Linux/macOS/Windows, sondas de GPU (`nvidia-smi`/sysfs)
cuando sinf no lista GPUs, opciones de montaje de macOS (`mount(8)`) y el mapeo
SID→RID de Windows para el id de usuario del proceso. Los objetivos sin un
módulo de plataforma dedicado devuelven valores vacíos.

## Inventario de structs

| Struct | Módulo | Rol |
|---|---|---|
| `SystemSnapshot` | `system.rs` | Una muestra de toda la máquina, ensamblada una vez por tick. Contenedor de cada grupo de métricas siguiente. |
| `CpuInfo` | `system.rs` | Un núcleo de CPU lógico. |
| `LoadAvg` | `system.rs` | Medias de carga de 1/5/15 minutos. |
| `SystemInfo` | `system.rs` | Identidad de la máquina que cambia lentamente (hostname, SO, kernel, escritorio, shell, modelo de CPU, potencia del paquete). |
| `MemoryInfo` | `memory.rs` | Totales/uso de la memoria física, con un porcentaje. |
| `SwapInfo` | `memory.rs` | Totales/uso del swap, con un porcentaje. |
| `MemoryDetails` | `memory.rs` | Buffers/caché/compartida/slab, presión PSI, dispositivos zram y número de nodos NUMA. |
| `PressureSample` | `memory.rs` | Una media de presión PSI (`avg10`/`avg60`/`avg300`). |
| `ZramInfo` | `memory.rs` | Un dispositivo zram: tamaños, compresión, algoritmo. |
| `DiskInfo` | `disk.rs` | Un sistema de archivos montado. |
| `DiskIOInfo` | `disk.rs` | Bytes acumulados por montaje y rendimiento actual. |
| `DiskDetails` | `disk.rs` | Tipo de disco, uso de inodos, `DiskHealthInfo` SMART y particiones por montaje. |
| `DiskHealthInfo` | `disk.rs` | Campos SMART/salud opcionales (temperatura, desgaste, horas encendido, sectores, modelo/serie/firmware). |
| `PartitionInfo` | `disk.rs` | Una partición de disco (dispositivo, padre, tamaño, sistema de archivos, punto de montaje/opciones). |
| `NetworkInfo` | `network.rs` | Una interfaz de red: bytes acumulados, rendimiento actual, IPs. |
| `RouteInfo` | `network.rs` | Una ruta del sistema (destino, gateway, interfaz, métrica, prefijo, flags). |
| `NetworkDetails` | `network.rs` | MAC por interfaz y `WirelessInfo` (SSID, señal, calidad, frecuencia). |
| `WirelessInfo` | `network.rs` | Datos de interfaz wireless: SSID, señal dBm, calidad de enlace, frecuencia. |
| `ProcessInfo` | `process.rs` | Un proceso, con el conjunto completo de campos forenses (grupos P0/P1/P2 siguientes). |
| `ProcessDetails` | `process.rs` | I/O extendido por proceso, prioridad, afinidad, contexto de seguridad, límites de cgroup, uso TCP, tipo de hilo, ficheros abiertos y namespaces. |
| `BatteryInfo` | `device.rs` | Una batería (sonda de plataforma). |
| `GpuInfo` | `device.rs` | Una GPU (`sinf::gpu::Gpus`, con sondas de respaldo `nvidia-smi`/sysfs). |
| `SystemDetails` | `mod.rs` | Datos sinf extendidos opcionales: `MemoryDetails`, `DiskDetails`, `NetworkDetails`, `ProcessDetails`, `RouteInfo` y servidores DNS. |

Campos de `SystemSnapshot`: `cpus`, `memory`, `swap`, `disks`, `networks`,
`processes`, `load_avg`, `uptime`, `cpu_temp`, `disk_io`, `batteries`,
`gpus`, `sys_info`, `details`.

## Qué rellena el provider del kernel

El `SinfProvider` del kernel rellena la instantánea como sigue (las rutas son
al repo hermano del kernel, referencia de solo lectura; el refresco/ensamblado
vive bajo `xtop/src/core/providers/sinf/provider/`):

| Struct / campo | Fuente |
|---|---|
| `CpuInfo { name, usage, cpu_id, frequency, governor, temp_c }` | `cpus()` de sinf por núcleo para nombre/uso/frecuencia; governor y temperatura por núcleo desde `System::cpu_details()` donde la plataforma los expone (`None`/vacío en caso contrario) |
| `MemoryInfo { total, used, available, free, percent }` | getters de memoria de sinf; `percent = used/total*100`, `0.0` cuando total es 0; desglose extendido en `SystemDetails::memory` desde `System::memory_details()` |
| `SwapInfo { total, used, free, percent }` | getters de swap de sinf; la misma regla de porcentaje |
| `DiskInfo { mount_point, total_space, available_space, used_space, percent, file_system, mount_options }` | `Disks` de sinf; `used = total - available`; opciones de montaje desde `Disk::mount_options()` (macOS recurre a la sonda de plataforma `mount(8)` cuando sinf no devuelve ninguna); datos extendidos en `SystemDetails::disks` |
| `DiskIOInfo { name, read_bytes, write_bytes, read_speed, write_speed }` | contadores acumulados `total_*` de `DiskUsage` de sinf; velocidades desde los deltas por refresh sobre el tiempo transcurrido |
| `NetworkInfo { name, received, transmitted, rx_speed, tx_speed, ip }` | `Networks` de sinf; contadores acumulados `total_*`; velocidades desde los deltas por refresh; `ip` desde `NetworkData::ip_networks()` de sinf; MAC/wireless en `SystemDetails::networks` |
| `ProcessInfo` | `processes()` de sinf (ver los grupos P0/P1/P2 siguientes); `user_id` desde `Process::user_id()` (Windows mapea el SID a su RID final), `thread_count` desde `Process::tasks()`; campos extendidos por proceso en `SystemDetails::processes` |
| `LoadAvg { one, five, fifteen }` | `System::load_average()` |
| `BatteryInfo` | `read_batteries()` de plataforma — Linux `/sys/class/power_supply`, macOS `pmset`, Windows `GetSystemPowerStatus` (una única batería agregada); plataformas de respaldo vacías |
| `GpuInfo` | `Gpus` de sinf (vendor/modelo/uso/memoria); las sondas compartidas `nvidia-smi` y sysfs solo se ejecutan cuando sinf no lista GPUs |
| `SystemInfo { hostname, os_version, kernel, desktop_env, shell, cpu_model, package_power_w }` | host/so/kernel/escritorio/shell capturados **una vez en la construcción del provider**: `System::host_name()`, `System::long_os_version()`, `System::kernel_version()`, `XDG_CURRENT_DESKTOP`/`DESKTOP_SESSION`, `SHELL`/`ComSpec`; almacenados en caché en el provider. `cpu_model` = la cadena **brand** de CPU de sinf del primer núcleo lógico en la construcción (`System::cpus()[0].brand()`, p. ej. "Intel(R) Core(TM) i7-14650HX"); sinf la rellena en todas las plataformas que soporta — una brand vacía produce `None`. `package_power_w` se refresca **en cada tick** desde `CpuDetails.power_watts` de sinf (ver abajo); `None` cuando sinf no tiene una fuente legible |
| `SystemInfo::package_power_w` (detalles de CPU de sinf) | potencia instantánea del paquete en vatios. En Linux sinf suma los dominios RAPL bajo `/sys/class/powercap/intel-rapl:*` (o `intel-rapl-mmio`) cuyo `name` empieza por `package-`: lee `power_uw` directamente cuando está presente; en caso contrario calcula deltas a prueba de wraparound de `energy_uj` frente a `max_energy_range_uj` a la cadencia del refresh (el primer delta establece una línea base y produce `None`). Cuando RAPL no está, recurre a los sensores hwmon `power*_input`/`*_average` de `zenpower`/`fam15h_power`. Una fuente ilegible también produce `None` — el valor nunca se fabrica. macOS y Windows no tienen una fuente pública de potencia de paquete y mantienen `None`; las plataformas de respaldo devuelven `None` |
| `SystemSnapshot::cpu_temp` | temperatura máxima sobre los `Components` de sinf, sembrada con `CpuDetails.temperature_celsius` |
| `SystemSnapshot::uptime` | `System::uptime()` (segundos) |
| `SystemSnapshot::details` | `SystemDetails` rellenado por el provider sinf (ver abajo); vacío/por defecto donde la plataforma no expone nada |

### `SystemDetails` — datos sinf extendidos

`SystemSnapshot.details` es el hogar aditivo para datos de plataforma más allá
de los structs clásicos por tick. Todos los campos son opcionales/vacíos cuando
no están disponibles; los consumidores deben degradar sin romperse.

- `memory: Option<MemoryDetails>`: buffers, caché de páginas, memoria
  compartida, slab reclamable, medias PSI `PressureSample` de CPU/memoria/I/O,
  dispositivos zram y el número de nodos NUMA.
- `disks: Vec<DiskDetails>`: una entrada por montaje con `kind` (HDD/SSD/…),
  inodos total/libres/porcentaje, `DiskHealthInfo` SMART opcional (salud,
  temperatura, desgaste, horas encendido, sectores, modelo/serie/firmware) y
  entradas `PartitionInfo`.
- `networks: Vec<NetworkDetails>`: una entrada por interfaz con la dirección
  MAC y `WirelessInfo` opcional (SSID, señal dBm, calidad de enlace,
  frecuencia).
- `processes: Vec<ProcessDetails>`: filas extendidas por `pid` para los
  procesos que quedan en la instantánea. Los campos escalares (bytes de I/O y
  syscalls, prioridad, nice, afinidad, contexto de seguridad, límites de
  memoria de cgroup, tipo de hilo, namespaces) se recogen para los procesos
  top; la costosa contabilidad TCP y las listas de ficheros abiertos se acotan
  a los pocos primeros.
- `routes: Vec<RouteInfo>` y `dns_servers: Vec<String>`: la tabla de rutas del
  sistema y los servidores DNS configurados desde `Networks` de sinf.

El inventario hardware (`sinf::hardware::Hardware`) no forma parte de la
instantánea por tick a propósito: se expone bajo demanda desde la CLI del kernel
(`xtop hardware`) y el método `hardware_inventory()` del provider.

### `ProcessInfo` — grupos de campos

El struct lleva 22 campos agrupados, todos rellenados por el kernel (los
marcadores P0/P1/P2 siguientes siguen el código fuente del provider):

- Base: `pid`, `name`, `cpu_usage`, `memory`, `user_id`, `state`, `cmd`
  (primer elemento de argv).
- P0 (identidad del proceso): `exe_path`, `parent_pid`, `cmd_full` (argv
  completo).
- P1 (forense): `start_time` (segundos de época — sinf informa del inicio
  directamente), `run_time` (`now - start_time`), `effective_user_id`,
  `group_id`, `cwd`, `thread_count` (sinf `Process::tasks` para los procesos
  conservados).
- P2 (recursos): `open_files`, `open_files_limit`, `disk_total_read_bytes`,
  `disk_total_write_bytes`, `environ`, `session_id`.

Recuento de campos: 22 (7 base + 3 P0 + 6 P1 + 6 P2).

Las necesidades de la fila de procesos UX9.1 (programa + comando + nombre de
usuario) quedan totalmente cubiertas por este conjunto — no se añadió ningún
campo: `cmd`/`cmd_full`/`exe_path` portan el programa y su línea de comandos,
y `user_id` (además de `effective_user_id`) porta el uid numérico como
cadena. El mapeo uid → nombre de login **no** forma parte del modelo de datos
(es un mapeo de visualización): los widgets lo resuelven a través de
`WidgetState::uid_to_name(uid)` (widget-api; el kernel construye la tabla desde
`sinf::user::Users` — passwd/getpwent en unix, Directory Services en macOS,
cuentas locales en Windows — con el parseo de `/etc/passwd` como respaldo),
indexada por el uid numérico; Windows exporta el RID final del SID como
`user_id`, y los widgets recurren al id numérico cuando no existe ningún
nombre. Las muestras de CPU por proceso recientes que dibuja un spark de
braille también viven en la vista del widget, no en el modelo:
`WidgetState::process_cpu_history(pid)` devuelve la serie por pid acotada que
el kernel alimenta cada tick (ver widget-contract.md).

Dos reglas de orden se aplican a `snapshot().processes`:

1. El provider pre-ordena por `cpu_usage` descendente y trunca hasta un tope
   (`DEFAULT_MAX_PROCESSES = 200`, sobrescribible mediante
   `XTOP_MAX_PROCESSES`) para que el trabajo por tick siga siendo acotado.
2. El `PluginContext::top_processes(n)` del contrato re-ordena y trunca por
   sí mismo, así que la garantía orientada al plugin ("top n por CPU") nunca
   depende del orden del productor (ver [plugin-contract.md](plugin-contract.md)).

## Ciclo de vida de la instantánea

Se produce una `SystemSnapshot` por tick de monitorización:

1. El kernel hace tick al intervalo configurado (por defecto
   `update_interval_ms` = 1000 en el `Config` por defecto del kernel;
   `AppState::on_tick` en `xtop/src/core/state/app.rs`).
2. `provider.refresh_all()` refresca sinf, los discos, las redes y los
   components, y registra los contadores de bytes como líneas base para el
   cálculo de la tasa *siguiente* (mapas `prev_net_*`, `prev_disk_*` y
   `last_refresh`).
3. `provider.snapshot()` ensambla los structs anteriores en una
   `SystemSnapshot`.
4. El kernel guarda en caché la muestra en `AppState` (`last_snapshot`) y
   cada widget/acción de ese frame lee la misma muestra cacheada
   (`AppState::snapshot_cache()`); la ruta de renderizado nunca vuelve a
   muestrear el sistema. Los buffers de historial (CPU por núcleo, porcentaje
   de memoria, *tasas* rx/tx de red sumadas) se alimentan desde la misma
   muestra.
5. Los handlers de tick de los plugins se ejecutan después contra un
   `PluginContext` cuyos métodos de lectura devuelven la misma familia de
   instantáneas.

Antes del primer tick no hay muestra: la vista de widgets
(`WidgetState::snapshot()`) devuelve `None`, y la vista de host de plugins
(`HostState::snapshot()`) recurre a forzar una muestra nueva (`AppState::snapshot()`
clona la caché o muestrea una vez).

## Eliminado deliberadamente — superficie Docker

M1.4 eliminó del contrato la superficie muerta del modelo de Docker:

- el struct `DockerInfo` (estaba en `model.rs`),
- el campo `SystemSnapshot::dockers`,
- el método por defecto `SystemDataProvider::docker_info` y su re-export en
  la raíz.

Motivo: nada en el ecosistema los consumía. El provider del kernel
siempre asignaba un `dockers: vec![]` vacío, y ningún widget, plugin o
extensión leía el campo ni el método. Un grep en todo el repo de
"docker"/"DockerInfo" está ahora vacío dentro de `api`.

La limpieza del lado del kernel (M2.4) ya se ha hecho: el provider no asigna
ningún campo `dockers` y el composite
(`xtop/src/core/providers/composite.rs`) ya no sobrescribe `docker_info`
(ver [changes.md](changes.md)).

## `AlertThresholds` — contrato serde

`AlertThresholds` vive en `xtop_plugin_api::host` (no en `model`) y se
re-exporta en la raíz del crate. Deriva `Debug, Clone, Serialize,
Deserialize` (M1.2) — y deliberadamente nada más: no se añadieron `Default`,
`Copy` ni `PartialEq` al tipo de contrato (decisión D8); el kernel conserva
sus propios valores por defecto hasta que M2 adopte el tipo de api.

```rust
pub struct AlertThresholds {
    pub cpu_high: f64,
    pub mem_high: f64,
    pub disk_high: f64,
}
```

Contrato serde: nombres de campo simples, **sin atributos rename**. Las
claves JSON son exactamente `cpu_high`, `mem_high`, `disk_high` — las mismas
claves que el kernel persiste hoy en su config JSON (`Config.alerts` en
`xtop/src/core/config/schema.rs` usa un layout de struct idéntico; M2.2
sustituye esa copia del kernel por este tipo). El test de ida y vuelta dentro del crate
fija la forma serializada exacta:

```json
{"cpu_high":90.0,"mem_high":85.5,"disk_high":88.0}
```

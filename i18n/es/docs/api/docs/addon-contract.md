# Contrato de addons — `xtop-addon-api`

`xtop-addon-api` (`crates/addon-api`, versión `0.0.1`) es el contrato de
addons solo de protocolo enlazado por el kernel de xtop y consumido por
autores independientes de addons/capas. No contiene traits de host, interfaces
de renderizador ni código de integración nativa: los addons/capas externos son
binarios nativos o invitados WASM que hablan los mismos tipos wire JSON/serde.

Posee:

- `model::*`: el modelo de datos serde compartido (`SystemSnapshot`, `SystemInfo`,
  `CpuInfo`, `MemoryInfo`, `SwapInfo`, `DiskInfo`, `DiskIOInfo`,
  `DiskDetails`, `NetworkInfo` (incluidos contadores de paquetes/errores/drop/multicast/
  colisiones/MTU/velocidad de enlace), `NetworkDetails` (MAC, wireless,
  estado operativo/portadora/dúplex), `ProcessInfo`, `ProcessDetails`,
  `RouteInfo`, `BatteryInfo`, `GpuInfo`, `SystemDetails`). Cada struct
  deriva `Debug, Clone, Default, Serialize, Deserialize` con
  `#[serde(default)]` para compatibilidad hacia delante/atrás.
- `AddonManifest` (`ADDON_SCHEMA = 1`), `AddonKind`
  (`plugin|effect|widget|layout|theme|extension`), `AddonProtocol`
  (`process_json_v1|data_v1|wasm_v1`) con `validate()`.
- `ProcessRequest` / `ProcessResponse`: protocolo de un objeto JSON por línea
  para addons `process_json_v1` y peticiones genéricas de invitado.
- `EffectFrame`, `EffectCell`, `EffectColor`, `EffectPatch`: el contrato wire
  `frame` de efectos (colores en snake_case con etiquetado externo).
- `widget::*`: el contrato wire de widgets `wasm_v1` (`State`, `Snapshot`,
  `Manifest`, `DrawList`, `Op`, `Rect`, `Span`, `Dataset`, `Border`,
  `Align`, `Marker`, `Request`, `Response`, `ABI_VERSION = "1"`).

Los cuatro crates de autor anteriores (`xtop-plugin-api`, `xtop-widget-api`,
`xtop-effect-api`, `xtop-extension-api`) permanecen en `0.1.1` como SDK legacy
y no son dependencias del kernel. Los traits internos de host de plugins del
kernel y la interfaz de render de packs nativos son código del kernel, no
superficie de API pública.

## Licencia

Los repositorios y crates oficiales de `api` son GPL-3.0-or-later (material de
Xscriptor; las contribuciones de usuarios permanecen bajo la licencia elegida
por el autor, ver `LICENSE`). Los addons de terceros que usan los tipos de
`xtop-addon-api` o los protocolos JSON documentados son obras independientes y
pueden licenciarse como sus autores elijan; usar el protocolo o los tipos de
contrato no exige GPL-3.0-or-later.

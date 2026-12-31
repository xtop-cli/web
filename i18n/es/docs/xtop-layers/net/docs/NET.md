# Referencia del layer net

## Protocolo

El layer es un proceso nativo persistente que habla JSON
`LayerRequest`/`LayerResponse` delimitado por líneas (`xtop-layer-api`). Maneja:

- `describe`: devuelve la descripción del manifiesto (comandos, acciones,
  esquema de configuración y estado declarado: `selection`, `sort`);
- `render`: usa `request.snapshot`, `request.size`, `request.state`,
  `request.config`, `request.theme` y `request.tick` para devolver una `Scene`;
- `command`: acciones declaradas (`refresh`, `toggle_compact`, `select_next`,
  `select_prev`, `cycle_sort`) o comandos CLI rápidos (`summary`, `interfaces`,
  `processes`, `routes`, `dns`);
- `shutdown`: sale limpiamente.

El layer mantiene su propio estado mientras está activo: buffers de historial
de tráfico, baselines de tasas de paquetes, índice del proceso seleccionado y
clave de orden, y el override compacto. Devuelve actualizaciones de
`LayerState` para que xtop mantenga sincronizado el estado declarado.

## Escena y Draw

La escena completa es un `Split` vertical de paneles construidos con nodos
`Text`, `Table`, `Draw` y `Split` anidados. `Draw` es la escape controlada
usada para las sparklines del resumen (dos operaciones `Sparkline` con colores
RGB derivados del tema desde la paleta de tema del layer). Los tamaños son
adaptativos: por debajo de 18 filas o 72 columnas (o con `compact: true`) el
layout elimina la sección de rutas/DNS y usa columnas compactas de
interfaces/procesos; las alturas provienen del esquema de configuración y se
adaptan al tamaño de la terminal.

## Fuentes de datos

Para el renderizado interactivo el layer usa el `SystemSnapshot` del kernel
(`networks` bytes/rates/packets/errors, `details.networks` estado de enlace y
wireless, `details.routes`, `details.dns_servers`, `details.processes`
contabilidad TCP). Los comandos CLI rápidos muestrean `sinf 0.1.3` directamente
(un refresco `Networks` de un solo uso y muestreo TCP acotado de procesos).

# Referencia del layer dev

El layer dev es un proceso nativo persistente que habla JSON
`LayerRequest`/`LayerResponse` delimitado por líneas (`xtop-layer-api`).
Implementa `describe`, `render`, `command` y `shutdown`.

Los procesos de herramientas se reconocen a partir de
`ProcessInfo.name`/`cmd` frente a la lista de herramientas en `src/tools.rs`
(nombres exactos más prefijos de runtime como `python*`, `node*`, `ruby*`). Los
renders interactivos usan la instantánea del kernel: procesos, totales de CPU
y memoria, e historial de porcentajes de CPU/memoria por tick mantenido por el
layer. Los comandos rápidos muestrean `sinf 0.1.3` con un único refresco de
procesos acotado.

Disposición de la escena: resumen con estadísticas agregadas y sparklines
`Draw`; tabla de herramientas de desarrollo (`Table`) con selección; sección
de detalles con un `Chart` del historial de CPU% y memoria% y el texto del
proceso seleccionado. El layer posee su selección, clave de orden, buffers de
historial y override compacto, y devuelve el estado declarado (`selection`,
`sort`) a xtop. Por debajo de 18 filas o 72 columnas, o con `compact: true`,
oculta la sección de detalles y usa columnas compactas.

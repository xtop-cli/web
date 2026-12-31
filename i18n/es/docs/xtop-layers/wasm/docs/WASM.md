# Referencia del provider wasm

El provider es un layer nativo (`xtop-layer-wasm`) que implementa el bridge
genérico de runtime-provider de `xtop-layer-api`. Las peticiones son líneas
JSON `ProviderRequest`; las respuestas son líneas JSON `ProviderResponse`.

## ABI de guest

Los guests widget (`kind: widget`) usan la ABI existente
`xtop-addon-api::widget`: exportan `alloc`, `dealloc`, `result_len`,
`manifest`, `render` y la memoria lineal `memory`. El host envuelve las
peticiones wire de widget en llamadas `Execute` del provider con el método
`request` y parámetros iguales a un `Request` de widget (`manifest`, `render`,
`shutdown`); el provider las mapea a llamadas `manifest` y `render` y devuelve
el `Response` de widget correspondiente.

Otros tipos de guest (`layer`, `plugin`, `effect`, `extension`, `command`)
usan la ABI genérica de peticiones JSON: exportan `alloc`, `dealloc`,
`result_len` y `request(ptr, len) -> i32`, y la memoria lineal `memory`. El
host recibe un valor de petición JSON, lo escribe en la memoria del guest,
llama a `request` y lee la respuesta JSON desde el puntero devuelto con longitud
`result_len()`.

## Límites y logs

- límite de memoria lineal de 64 MiB por instancia de guest;
- 100.000.000 unidades de fuel por secuencia de llamadas host-a-guest;
- resultados de guest limitados a 8 MiB; mensajes de log mediante
  `host.log(level, ptr, len)` limitados a 1 MiB e impresos a stderr;
- las peticiones malformadas devuelven valores de error de `ProviderResponse`
  sin provocar un crash.

## Caché

Los guests se cachean por `(kind, path)` y se recargan cuando cambia el mtime
del fichero. El método `Execute` `shutdown` descarta el guest cacheado para ese
descriptor.

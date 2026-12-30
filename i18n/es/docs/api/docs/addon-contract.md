# Protocolo runtime de addons

`xtop-addon-api` ya no forma parte de este workspace y no está publicado. El
manifest, los kinds, los protocolos, los tipos de petición/respuesta de
proceso y el patch de frame de efecto viven dentro del kernel en
`xtop/src/core/addons/contract`.

El contrato de invitado para widgets es `xtop-wasm-contract`, en el
repositorio `plugins` (`plugins/xtop-wasm-contract`). El helper externo
`xtop-wasm-host` lo usa para servir widgets WASM en sandbox mediante JSON
delimitado por líneas (`manifest`, `render`, `shutdown`).

Los autores apuntan al protocolo JSON runtime o al SDK de invitado de widgets
`xtop-wasm-guest`; no hay crate público de contrato de addons que enlazar.

# wasm provider reference

The provider is a native layer (`xtop-layer-wasm`) that implements the
generic runtime-provider bridge from `xtop-layer-api`. Requests are
`ProviderRequest` JSON lines; responses are `ProviderResponse` JSON lines.

## Guest ABI

Widget guests (`kind: widget`) use the existing `xtop-addon-api::widget` ABI:
exports `alloc`, `dealloc`, `result_len`, `manifest`, `render`,
linear memory `memory`. The host wraps widget wire requests in provider
`Execute` calls with method `request` and params equal to a widget `Request`
(`manifest`, `render`, `shutdown`); the provider maps them to `manifest` and
`render` calls and returns the matching widget `Response`.

Other guest kinds (`layer`, `plugin`, `effect`, `extension`, `command`) use
the generic JSON request ABI: exports `alloc`, `dealloc`, `result_len` and
`request(ptr, len) -> i32`, linear memory `memory`. The host receives a JSON
request value, writes it to guest memory, calls `request`, and reads the JSON
reply from the returned pointer with length `result_len()`.

## Limits and logs

- 64 MiB linear memory cap per guest instance;
- 100,000,000 fuel units per host-to-guest call sequence;
- guest results capped at 8 MiB; log messages through `host.log(level, ptr,
  len)` capped at 1 MiB and printed to stderr;
- malformed requests return `ProviderResponse` error values without crashing.

## Cache

Guests are cached by `(kind, path)` and reloaded when the file mtime changes.
`Execute` method `shutdown` drops the cached guest for that descriptor.

# xtop-layers catalog

Central discovery and routing catalog for xtop layers
(`https://github.com/xtop-layers`, owner Xscriptor <x@xscriptor.com>).

This repository contains no layer implementations. It maps ordered routing
entries to the layer repositories (`dev`, `net`, `wasm`, ...). Each layer
repository owns one installable layer bundle with `xtop-layer.json` and an
`index.json`.

## Routing

Routes are searched by ascending `priority`:

| Category | Priority | Repository |
|---|---|---|
| `dev` | 0 | `https://github.com/xtop-layers/dev.git` |
| `net` | 10 | `https://github.com/xtop-layers/net.git` |
| `wasm` | 20 | `https://github.com/xtop-layers/wasm.git` |

`xtop layer install <name>` fetches this catalog and the routed repository
indexes, then installs the matching entry from its source repository. Use
`--repo <path|url>` to bypass routing for one install. The kernel reads the
catalog URL from `XTOP_LAYERS_CATALOG_URL` or the default raw URL above.

## Validation

Run `python3 scripts/validate.py` to check `schema_version == 1`, unique
categories, non-empty `repo`/`index` URLs and ascending route priority.

## License

GPL-3.0-or-later. See [LICENSE](LICENSE). Xscriptor-authored material is
GPL; user contributions remain under the license chosen by their authors.
Third-party layers, runtime providers and addons are independent works that
speak the documented protocols and may use whatever license their authors
choose.

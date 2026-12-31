# xtop-layers

Dedicated organization for extending [xtop](https://github.com/xtop-cli/xtop):
installable layers that add top-level commands, continuous TUI scenes,
actions, configuration schemas and optional runtime providers.

The source of truth is [github.com/xtop-layers](https://github.com/xtop-layers/).
Each layer lives in its own repository; `catalog` routes installs, and each
layer's manifest (`xtop-layer.json`) and index drive `xtop layer install`,
`xtop layer info` and `xtop <layer> ...`.

| Repository | Role | Docs |
|---|---|---|
| `catalog` | ordered routing to the layer repositories | [catalog/README.md](catalog/README.md) |
| `net` | continuous network monitor layer | [net/README.md](net/README.md) · [net/docs/NET.md](net/docs/NET.md) |
| `dev` | developer tool monitor layer | [dev/README.md](dev/README.md) · [dev/docs/DEV.md](dev/docs/DEV.md) |
| `wasm` | native runtime provider layer (`provides: ["wasm"]`) | [wasm/README.md](wasm/README.md) · [wasm/docs/WASM.md](wasm/docs/WASM.md) |

## Contributing

The layer ecosystem is open to new ideas: addon and layer authors are welcome
to contribute layers that cover any monitoring need, from new domains to
runtime providers. See the layer protocol in the
[layer contract](/docs/api/docs/layer-contract/) (mirrored from
`xtop-cli/api`).

# net layer reference

## Protocol

The layer is a persistent native process speaking line-delimited
`LayerRequest`/`LayerResponse` JSON (`xtop-layer-api`). It handles:

- `describe`: returns the manifest description (commands, actions, config
  schema and declared state: `selection`, `sort`);
- `render`: uses `request.snapshot`, `request.size`, `request.state`,
  `request.config`, `request.theme` and `request.tick` to return a `Scene`;
- `command`: declared actions (`refresh`, `toggle_compact`, `select_next`,
  `select_prev`, `cycle_sort`) or quick CLI commands (`summary`, `interfaces`,
  `processes`, `routes`, `dns`);
- `shutdown`: exits cleanly.

The layer keeps its own state while active: traffic history buffers, packet
rate baselines, selected process index and sort key, and the compact override.
It returns `LayerState` updates so xtop keeps the declared state in sync.

## Scene and Draw

The full scene is a vertical `Split` of panels built from `Text`, `Table`,
`Draw` and nested `Split` nodes. `Draw` is the controlled escape used for the
overview sparklines (two `Sparkline` ops with theme-derived RGB colors from the
layer theme palette). Sizes are responsive: below 18 rows or 72 columns (or
with `compact: true`) the layout drops the routes/DNS section and uses compact
interface/process columns; heights come from the config schema and adapt to
the terminal size.

## Data sources

For interactive rendering the layer uses the kernel `SystemSnapshot`
(`networks` bytes/rates/packets/errors, `details.networks` link state and
wireless, `details.routes`, `details.dns_servers`, `details.processes` TCP
accounting). Quick CLI commands sample `sinf 0.1.3` directly (one-shot
`Networks` refresh and bounded process TCP sampling).

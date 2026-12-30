# dev layer reference

The dev layer is a native persistent process speaking line-delimited
`LayerRequest`/`LayerResponse` JSON (`xtop-layer-api`). It implements
`describe`, `render`, `command` and `shutdown`.

Tool processes are recognized from `ProcessInfo.name`/`cmd` against the tool
list in `src/tools.rs` (exact names plus runtime prefixes such as `python*`,
`node*`, `ruby*`). Interactive renders use the kernel snapshot: processes,
CPU and memory totals, and layer-maintained per-tick CPU/memory percent
history. Quick commands sample `sinf 0.1.3` with one bounded process refresh.

Scene layout: overview with aggregate stats and `Draw` sparklines; developer
tools table (`Table`) with selection; details section with a `Chart` of CPU%
and memory% history and selected-process text. The layer owns its selection,
sort key, history buffers and compact override, returning declared state
(`selection`, `sort`) to xtop. Below 18 rows or 72 columns, or with
`compact: true`, it hides the details section and uses compact columns.

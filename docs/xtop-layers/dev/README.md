# xtop-layer-dev

Developer workflow monitor layer for [xtop](https://github.com/xtop-cli/xtop).
It filters the kernel system snapshot to recognized developer tools (build
tools, runtimes, editors, container/cloud CLIs, VCS and terminal tools),
renders a responsive scene with an overview, a process table, CPU/memory
history chart and selected-process details, and exposes quick CLI commands.

## Install

```bash
xtop layer install dev
xtop layer install /path/to/dev
```

## Interactive view

```bash
xtop dev                  # continuous developer workflow monitor
xtop layer use dev        # make it the default TUI layer
```

Keys: `?` help, `q`/`esc` quit, `r` reset history, `c` toggle compact layout,
`j`/`k` (or arrows) select process, `s` cycle sort (cpu, mem, pid, name).

## Quick commands

```bash
xtop dev summary [--json] [--limit <n>] [--sort <cpu|mem|pid|name>]
xtop dev processes [--json] [--limit <n>] [--sort <cpu|mem|pid|name>]
xtop dev tools [--json]
```

Every level has English `--help`.

## Configuration

Stored in `~/.config/xtop/layers/dev/config.json` (`xtop layer config dev`):

| Key | Type | Default | Meaning |
|---|---|---|---|
| `compact` | bool | `false` | Force compact responsive layout |
| `limit` | int | `12` | Maximum developer processes shown |
| `history` | int | `60` | History points for the chart |
| `summary_height` | int | `4` | Summary panel rows |
| `processes_height` | int | `10` | Processes panel rows |
| `show_chart` | bool | `true` | Show CPU/memory chart |
| `show_details` | bool | `true` | Show selected process details |

## Development

```bash
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test
```

## License

GPL-3.0-or-later. See [LICENSE](LICENSE). Xscriptor-authored material is
GPL; user contributions remain under the license chosen by their authors.
Third-party layers, runtime providers and addons are independent works that
speak the documented protocols and may use whatever license their authors
choose.

# xtop-layer-net

Continuous network monitor layer for [xtop](https://github.com/xtop-cli/xtop).
It is a native layer (`xtop-layer-net`) speaking the `xtop-layer-api` JSON
line protocol: it receives the kernel system snapshot and renders a responsive
declarative scene with a `Draw` sparkline escape, plus quick one-shot CLI
commands.

## Install

```bash
xtop layer install net                  # via the xtop-layers catalog
xtop layer install /path/to/net         # local checkout (builds with cargo)
xtop layer install net --repo /path/to/net
```

The binary is built with `cargo build --release` and staged into
`~/.config/xtop/layers/net/`; xtop itself is never recompiled.

## Interactive view

```bash
xtop net                                # opens the continuous monitor in the TUI
xtop layer run net                      # same, explicitly
xtop layer use net                      # make net the default TUI layer
xtop layer use system                   # return to the native system layer
```

Keys: `?` help, `q`/`esc` quit, `r` reset history, `c` toggle compact layout,
`j`/`k` (or arrows) select process, `s` cycle process sort.

The scene shows:

- overview: aggregate RX/TX rates, packet rates, totals, errors/dropped and
  dual `Draw` sparklines of traffic history;
- interfaces: state, IPs, rates, packet rates, totals, errors/drops and link
  details (speed, duplex, MTU, Wi-Fi SSID/signal), responsive columns;
- network processes: top processes with TCP bytes from the snapshot, selected
  row highlight and sort cycling;
- routes and DNS/links panels (hidden in compact mode).

## Quick commands

```bash
xtop net summary [--json] [--all]
xtop net interfaces [--json] [--all]
xtop net processes [--json] [--limit <n>] [--sort <rx|tx|total>]
xtop net routes [--json]
xtop net dns [--json]
```

Every level has English `--help` (`xtop net --help`,
`xtop net interfaces --help`, ...).

## Configuration

Stored in `~/.config/xtop/layers/net/config.json` and managed with
`xtop layer config net [get|set|reset]`:

| Key | Type | Default | Meaning |
|---|---|---|---|
| `compact` | bool | `false` | Force the compact responsive layout |
| `interfaces` | int | `4` | Maximum interfaces shown |
| `processes` | int | `8` | Maximum network processes shown |
| `history` | int | `60` | Sparkline history points |
| `summary_height` | int | `4` | Summary panel rows |
| `interfaces_height` | int | `8` | Interfaces panel rows |
| `processes_height` | int | `9` | Network processes panel rows |
| `show_routes` | bool | `true` | Show routes section |
| `show_dns` | bool | `true` | Show DNS and links section |
| `show_errors` | bool | `true` | Show errors/drops column |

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

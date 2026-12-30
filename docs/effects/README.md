<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Effects</h1>

Frame effects and transitions for xtop. Each effect implements the shared
contract crate `xtop-effect-api` (in the `api` repo): it receives the fully
rendered ratatui buffer of a frame plus the time since the effect started,
and rewrites the buffer in place before the terminal flush. The standard
kernel does not link these crates; it selects installed runtime
`process_json_v1` effect addons, and this repository supplies the legacy
compile-time reference implementation and the authoring contract. Install a
runtime effect addon with `xtop effect install <path|git-url>` (or
`--binary <url> --manifest <path|url> [--sha256 <hex>]`); the persisted
`effect` config key selects it.

## Workspace layout

```
effects/
  Cargo.toml           workspace root
  xtop-effect-fade/    Fade: fades a rendered frame in from black (500 ms)
  docs/                effect authoring guide + effect catalog
```

Each effect lives in its own `xtop-effect-<name>/` crate. Shared effect
helpers would live in an `effects-lib/` crate — that crate appears only
once a second effect actually shares code with an existing one, so it is
not created empty.

## Effects

| Crate | Effect | Manifest id | Behavior |
|-------|--------|-------------|----------|
| `xtop-effect-fade` | Fade (legacy compile-time reference) | `fade` | Fades the rendered frame in from black over 500 ms; deterministic, zero config |

## Documentation

- `docs/write-effect.md` — how to implement an effect against
  `xtop-effect-api` (trait recap, host contract, testing pattern).
- `docs/effects.md` — catalog of the built-in effects and the kernel
  integration note.

## Development

From this repo root:

```bash
cargo fmt --all
cargo clippy --workspace --all-targets -- -D warnings
cargo check --workspace
cargo test --workspace
cargo doc --workspace --no-deps
```

The committed manifest pins the published, frozen legacy contract
`xtop-effect-api = "0.1.1"` from crates.io. During active development you can
temporarily point that dependency at `../api/crates/effect-api` (a path
relative to this repo), run the commands above, then restore the version
requirement and delete any generated `Cargo.lock` (the repo ignores it by
design).

## Local CI

```bash
./scripts/ci.sh            # run every stage
./scripts/ci.sh fmt        # run one stage
```

Stages: `fmt` | `clippy` | `check` | `test`.

## License

GPL-3.0-or-later. See [LICENSE](LICENSE). Xscriptor-authored material is
GPL; contributions to this repository remain under the license chosen by
their authors; see the license note. Third-party effects and addons created
outside this repository are independent works that speak the documented
protocols and may use whatever license their authors choose; they are not
bound by xtop's or this repository's license.

# Changelog

## 2026-12-11

- Added the external `xtop-wasm-host` binary to `xtop-plugin-wasm`
  (`serve_module` plus a `[[bin]]` target). Kernel `xtop-cli 0.1.2` spawns
  it for `wasm_v1` widget addons and no longer links `wasmi`.
- Marked the compile-time samurai plugin, the `xtop-plugin-external` helper
  host and the old kernel host integration as legacy. The WASM contract,
  guest SDK, replay crate and host binary remain the supported pieces.

## 0.1.1 - 2026-12-09

- `xtop-wasm-contract`: `Snapshot` gains `details` with the sinf extended
  memory, disk (SMART/inodes/partitions), network (wireless/MAC), process
  (I/O/priority/security/cgroups/TCP) and route/DNS data.
- `xtop-widget-replay`: the kernel snapshot → contract `State` conversion
  maps the new `SystemDetails` data (guests that ignore it are unaffected).
- Privacy: removed `Process.environ` from the guest-facing contract and the
  replay conversion. Environment variables are no longer serialized into
  guest `State`; old payloads that still carry the field deserialize fine
  (serde ignores unknown fields). The kernel `xtop-plugin-api` model is
  unchanged.
- Security: `xtop-plugin-wasm` caps `host.log` payloads at 1 MiB and
  manifest/draw-list results at 8 MiB, and validates guest `(ptr, len)`
  ranges against linear memory before reading or writing.
  `xtop-plugin-external` caps request lines at 16 MiB and response lines at
  8 MiB (oversized lines are discarded and reported).
- Internal: split `xtop-wasm-contract`, `xtop-widget-replay`,
  `xtop-plugin-external`, `xtop-plugin-wasm`, `xtop-plugin-samurai` and
  `xtop-extension-mcp` into focused modules; all public paths are preserved
  through re-exports.
- Tests: added a golden `State`/`Snapshot` wire fixture
  (`xtop-wasm-contract/tests/fixtures/contract-v1.json`), a compile-time
  exhaustiveness guard over `xtop-plugin-api`'s `SystemSnapshot`/
  `SystemDetails`, and adversarial WASM/external payload-cap tests.
- Docs: `docs/wasm-widgets.md` and `docs/external-widgets.md` document the
  payload caps, the `Process.environ` removal and the module layout.

## 2026-11-21

- Relicensed Xscriptor-authored material under GPL-3.0-or-later; user
  contributions keep the license chosen by their authors.
- Removed the unused `xtop-wasm-guest` root workspace dependency.

## [0.1.0] - 2026-09-12

Version policy note: the ecosystem stays early — everything is 0.1.0. This
entry records the runtime widget work that joined the repo on top of the
existing `xtop-plugin-samurai` crate.

### Runtime widget hosts (opt-in)

- New crate **`xtop-plugin-wasm`** (`xtop-plugin-wasm`, feature
  `plugin-wasm` in the kernel): loads sandboxed `*.wasm` widgets in-process
  with wasmi. Discovery in `<config dir>/wasm/` (override `XTOP_WASM_DIR`),
  mtime hot reload, `status`/`render`/`reload` debug actions, and an
  `examples/inspect.rs` harness that runs a module without the kernel.
  Sandbox limits: 100M fuel per host→guest call sequence, 64 MiB linear
  memory, only the `host.log` import linked.
- New crate **`xtop-plugin-external`** (`xtop-plugin-external`, feature
  `plugin-external`): one helper process per widget over line-delimited
  JSON. Descriptors in `<config dir>/external/*.json` (override
  `XTOP_EXTERNAL_DIR`), per-response timeout, last-good draw list on
  failures, clean shutdown. Any language with a runtime can implement a
  widget.
- New shared crates:
  - **`xtop-wasm-contract`** — serializable `Manifest`/`State`/`DrawList`
    contract plus the external `Request`/`Response` protocol (ABI `"1"`).
  - **`xtop-widget-replay`** — host-side replay of draw lists onto a ratatui
    frame and the plugin-context → contract `State` conversion.
  - **`xtop-wasm-guest`** — Rust guest SDK (`export_widget!` macro, ABI
    exports, `host.log` usage) for building widgets to
    `wasm32-unknown-unknown`.
- Kernel integration is additive and opt-in: the two hosts are non-default
  features, register through the existing plugin widget path (precedence
  over compiled-in packs), and leave the compiled-in plugin/pack system
  untouched. See `docs/decisions.md` (ADR-001).

### Examples

- `examples/wasm/` — Rust guests `clock`, `cpu`, `procs` and `load-stats`
  (statistics: EMA, z-score), plus freestanding C guests `c-ticker` and
  `c-cpu-avg` built with clang + wasm-ld and no libc/WASI.
- `examples/external/` — Lua (`lua-clock`, `lua-histogram`), Python
  (`python-cpu`, `python-cpu-chart`, `python-mem-regression`) and Node
  (`node-clock`) helper widgets, all dependency-free.

### Tooling

- `scripts/build-examples.sh` — builds every guest (Rust wasm32 + C) and can
  smoke-test them through the real host loader.
- `scripts/test-wasm-e2e.sh`, `scripts/test-external-e2e.sh` — end-to-end
  checks of both lanes (skip runtimes that are not installed).
- `scripts/ci.sh` — new optional stages `wasm` and `external`; the default
  stages (`fmt`, `clippy`, `check`, `test`) are unchanged.

### Documentation

- `docs/wasm-widgets.md` — WASM host: ABI, sandbox limits, draw-list ops,
  hot reload, authoring guide.
- `docs/external-widgets.md` — external host: descriptors, protocol,
  lifecycle, timeouts.
- `docs/decisions.md` — ADR-001 (runtime widget hosts).
- `examples/wasm/README.md`, `examples/external/README.md` — per-example
  build/run instructions.

### Compatibility

- No breaking changes to `xtop-plugin-samurai` or to the `xtop-plugin-api`
  contract. The new crates are additive workspace members.
- The guest-facing ABI is versioned (`"1"`); guests declaring a different
  `api` value load with a warning.

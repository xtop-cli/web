# Community widget packs

This directory is the reserved home for community packs. It is currently
empty scaffolding: no pack has been contributed yet.

Community packs follow the same shape as the built-in ones (`registry()`
over `xtop-widget-api`). The standard kernel links no widget pack and has no
compile-time pack features; these packs are compile-time reference sources
for a host that embeds `xtop-widget-api`:

1. Write the pack crate with a
   `pub fn registry() -> HashMap<&'static str, WidgetRenderer>`; packs that
   live here are added as members of this workspace (under `custom/`).
2. A host that links the pack registers its names; the standard kernel
   resolves only the native `base` renderer in its internal pack table.
3. These packs cannot be installed with `xtop widget install`. To run a
   widget in the standard kernel without recompiling, write a WASM guest
   against `xtop-wasm-guest` / `xtop-wasm-contract` from the plugins
   repository, then package a `kind = widget`, `protocol = wasm_v1` addon and
   install it with `xtop widget install <path|git-url>` or
   `xtop widget install --binary <url> --manifest <path|url>`.

See `docs/authoring.md` for the full authoring contract. Runtime dynamic
discovery of native packs is deliberately deferred (workspace ROADMAP, §7).

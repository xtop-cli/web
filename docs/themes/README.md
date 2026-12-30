# themes

Themes and the official asset catalog for [xtop](https://github.com/xtop-cli/xtop).
This is the standalone `xtop-cli/themes` repository; layout sources stay in
[`xtop-cli/layouts`](https://github.com/xtop-cli/layouts), and the kernel
still embeds the base `x` theme and `Base` layout as bootstrap fallbacks.

## Contents

```
themes/
  catalog.json          official asset catalog fetched by xtop
  themes/*.jsonc        12 theme files (x + 11 downloadable themes)
  scripts/validate.py   catalog + theme SHA-256 validation
  scripts/ci.sh         local CI entrypoint
  LICENSE               GPL-3.0-or-later + contributor license note
```

`catalog.json` is the single catalog endpoint used by `xtop theme available`,
`xtop layout available`, `xtop theme download`, `xtop layout download` and
`xtop config download`. It keeps both `themes` and `layouts` entries so the
existing kernel fetches one document:

- theme entries point to `themes/<file>` in this repository;
- layout entries point to `xtop-cli/layouts` (and the kernel's embedded base
  layout where applicable).

Each entry carries `id`, display `name`, optional `category` (layouts),
`version`, `author`, `license`, `file`, raw `url`, `sha256` and optional
`base`. The kernel default catalog URL is now
`https://raw.githubusercontent.com/xtop-cli/themes/main/catalog.json`;
`XTOP_CATALOG_URL` still overrides it for mirrors, tests and local files.

The kernel's embedded bootstrap copy of the base theme lives at
`xtop/assets/themes/x.jsonc`; keep it identical to `themes/x.jsonc` here when
the base palette changes.

## Themes

| Id | File | Author | License |
|---|---|---|---|
| `x` (base) | `themes/x.jsonc` | Xscriptor | GPL-3.0-or-later |
| `berlin` | `themes/berlin.jsonc` | Xscriptor | GPL-3.0-or-later |
| `bogota` | `themes/bogota.jsonc` | Xscriptor | GPL-3.0-or-later |
| `helsinki` | `themes/helsinki.jsonc` | Xscriptor | GPL-3.0-or-later |
| `lahabana` | `themes/lahabana.jsonc` | Xscriptor | GPL-3.0-or-later |
| `london` | `themes/london.jsonc` | Xscriptor | GPL-3.0-or-later |
| `madrid` | `themes/madrid.jsonc` | Xscriptor | GPL-3.0-or-later |
| `miami` | `themes/miami.jsonc` | Xscriptor | GPL-3.0-or-later |
| `oslo` | `themes/oslo.jsonc` | Xscriptor | GPL-3.0-or-later |
| `paris` | `themes/paris.jsonc` | Xscriptor | GPL-3.0-or-later |
| `praha` | `themes/praha.jsonc` | Xscriptor | GPL-3.0-or-later |
| `tokio` | `themes/tokio.jsonc` | Xscriptor | GPL-3.0-or-later |

## Adding or updating a theme

1. Add or edit the JSONC file under `themes/`.
2. Add/update its `catalog.json` entry with id, display name, version, author,
   license, file, raw URL and SHA-256.
3. Run `./scripts/ci.sh` (validates schema, ids, file names, base entries and
   local theme hashes).
4. Open a PR; the catalog `license` field must reflect the theme's license.

Theme format and palette guidance live in the kernel's
[`docs/colors.md`](https://github.com/xtop-cli/xtop/blob/main/docs/colors.md)
and
[`docs/customization.md`](https://github.com/xtop-cli/xtop/blob/main/docs/customization.md).

## License

GPL-3.0-or-later. See [LICENSE](LICENSE).

- **Xscriptor-authored themes for xtop** (and the Xscriptor-authored catalog,
  scripts and docs in this repository) are licensed under
  GPL-3.0-or-later.
- **User-contributed themes** are not relicensed by this repository: each
  contribution remains under the license chosen by its author (state it in the
  file header, a local `LICENSE`, or the catalog `license` field). Authors may
  choose any license, including a different one from this repository.
- **Third-party themes** created outside this repository are independent
  works and may use whatever license their authors choose; they are not bound
  by xtop's or this repository's GPL license.

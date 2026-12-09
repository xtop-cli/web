# Changelog

## [0.1.2] - 2026-12-09

- Memory widget: dim page-cache/buffers + PSI line when
  `SystemSnapshot::details.memory` is present.
- Network widget: rows append the wireless SSID and signal dBm when the
  interface reports `SystemDetails::networks[].wireless`.
- Storage widget: mount labels append the disk kind and wide details append
  the inode usage percentage from `SystemDetails::disks`.

## [0.1.1] - 2026-11-21

- Added the processes widget tree option with parent/child connectors.
- Fixed the disk I/O renderer clippy loop.
- Updated licensing under GPL-3.0-or-later and refreshed the docs and tests.

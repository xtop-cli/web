// Benchmark snapshot from xtop docs/benchmarks.md (measured 2026-12-30, X Linux).

export interface TuiBenchRow { tool: string; version: string; stack: string; first: string; cpu: string; rss: string; highlight?: boolean; }
export interface CliVersionRow { tool: string; command: string; wall: string; cpu: string; rss: string; highlight?: boolean; }
export interface CliSnapshotRow { tool: string; workload: string; command: string; wall: string; cpu: string; rss: string; output: string; highlight?: boolean; }
export interface FootprintRow { tool: string; version: string; stack: string; source: string; compressed: string; installed: string; executable: string; notes: string; highlight?: boolean; }

export const BENCH_ENV = "X Linux (rolling) · Intel Core i7-14650HX (24 threads) · 93.89 GiB · 2026-12-30. Times in ms, RSS in MiB; medians unless noted. TUI: 7 runs / 2 warm-ups, PTY 120x40, isolated bwrap sandbox. CLI: 5 runs / 1 warm-up. Shared host (load average ~13 at end); compare medians/ratios, not absolute numbers across machines.";

export const TUI_ROWS: TuiBenchRow[] = [
  { tool: 'xtop', version: '0.1.3', stack: 'Rust', first: '61.9 / 65.1 / 88.0', cpu: '1.98 / 1.70', rss: '8.57 / 8.52 / 8.62', highlight: true },
  { tool: 'btop', version: '1.4.8-1', stack: 'C++', first: '17.9 / 17.5 / 18.2', cpu: '0.00 / 0.21', rss: '32.82 / 32.80 / 32.88' },
  { tool: 'htop', version: '3.5.3-1', stack: 'C', first: '44.9 / 44.3 / 47.7', cpu: '0.50 / 0.64', rss: '7.70 / 7.68 / 7.75' },
  { tool: 'bottom', version: '0.16.1-1', stack: 'Rust (btm)', first: '25.8 / 23.1 / 27.0', cpu: '1.00 / 1.21', rss: '14.96 / 15.01 / 15.12' },
  { tool: 'glances', version: '5.0.1-1', stack: 'Python 3', first: '137.5 / 143.7 / 180.0', cpu: '3.50 / 3.57', rss: '51.52 / 51.35 / 51.59' },
  { tool: 'bpytop', version: '1.0.68-2', stack: 'Python 3', first: '216.2 / 219.1 / 234.5', cpu: '1.49 / 1.35', rss: '49.07 / 49.03 / 49.18' },
  { tool: 'bashtop', version: '0.9.25-2', stack: 'Bash/awk', first: '93.2 / 94.3 / 104.8', cpu: '9.95 / 9.75', rss: '32.38 / 32.37 / 32.44' },
  { tool: 'top', version: '4.0.8-1', stack: 'C (procps-ng)', first: '215.9 / 217.0 / 221.8', cpu: '0.00 / 0.07', rss: '5.71 / 5.71 / 5.74' },
];

export const CLI_VERSION_ROWS: CliVersionRow[] = [
  { tool: 'xtop', command: 'xtop --version', wall: '0.9', cpu: '0.8', rss: '3.5', highlight: true },
  { tool: 'btop', command: 'btop --version', wall: '1.7', cpu: '1.5', rss: '5.3' },
  { tool: 'htop', command: 'htop --version', wall: '0.8', cpu: '0.7', rss: '2.7' },
  { tool: 'bottom', command: 'btm --version', wall: '1.1', cpu: '0.9', rss: '4.6' },
  { tool: 'glances', command: 'glances --version', wall: '91.1', cpu: '90.3', rss: '31.3' },
  { tool: 'bpytop', command: 'bpytop --version', wall: '92.8', cpu: '92.2', rss: '40.0' },
];

export const CLI_SNAPSHOT_ROWS: CliSnapshotRow[] = [
  { tool: 'xtop', workload: '--version', command: '--version', wall: '0.9', cpu: '0.8', rss: '3.3', output: '11 B', highlight: true },
  { tool: 'xtop', workload: 'status --json', command: 'status --json', wall: '265.1', cpu: '57.1', rss: '7.6', output: '15.2 KiB', highlight: true },
  { tool: 'xtop', workload: 'status memory --json', command: 'status memory --json', wall: '1.3', cpu: '1.1', rss: '4.8', output: '789 B', highlight: true },
  { tool: 'xtop', workload: 'status cpu --json', command: 'status cpu --json', wall: '234.9', cpu: '4.5', rss: '5.0', output: '4.6 KiB', highlight: true },
  { tool: 'xtop', workload: 'status disks --json', command: 'status disks --json', wall: '6.9', cpu: '2.0', rss: '5.2', output: '5.1 KiB', highlight: true },
  { tool: 'xtop', workload: 'status network --json', command: 'status network --json', wall: '234.4', cpu: '3.4', rss: '5.2', output: '1.3 KiB', highlight: true },
  { tool: 'xtop', workload: 'hardware --json', command: 'hardware --json', wall: '21.3', cpu: '7.2', rss: '4.8', output: '31.0 KiB', highlight: true },
  { tool: 'xtop', workload: 'connections --json', command: 'connections --json', wall: '11.2', cpu: '9.0', rss: '5.8', output: '162.7 KiB', highlight: true },
  { tool: 'xtop', workload: 'processes --json', command: 'processes --json', wall: '263.2', cpu: '52.4', rss: '7.4', output: '38.4 KiB', highlight: true },
  { tool: 'xtop', workload: 'info --json', command: 'info --json', wall: '1.0', cpu: '0.9', rss: '4.2', output: '665 B', highlight: true },
  { tool: 'top', workload: 'top -b -n 1 -w 200', command: '-b -n 1 -w 200', wall: '215.6', cpu: '15.2', rss: '5.4', output: '55.2 KiB' },
  { tool: 'glances', workload: 'glances --stdout-json cpu,mem,load --stop-after 1', command: '--stdout-json cpu,mem,load --stop-after 1', wall: '2155.7', cpu: '281.4', rss: '44.8', output: '579 B' },
  { tool: 'free', workload: 'free -b', command: '-b', wall: '1.1', cpu: '0.9', rss: '2.6', output: '208 B' },
  { tool: 'uptime', workload: 'uptime', command: '(no args)', wall: '1.1', cpu: '0.9', rss: '3.0', output: '71 B' },
  { tool: 'ps', workload: 'ps -eo pid,comm,%cpu,%mem', command: '-eo pid,comm,%cpu,%mem', wall: '12.3', cpu: '12.0', rss: '3.6', output: '21.6 KiB' },
  { tool: 'ps', workload: 'ps -eo pid= (count)', command: '-eo pid=', wall: '8.3', cpu: '8.1', rss: '3.6', output: '5.1 KiB' },
];

export const FOOTPRINT_ROWS: FootprintRow[] = [
  { tool: 'xtop', version: '0.1.3', stack: 'Rust', source: 'local release binary', compressed: '—', installed: '6.05 MiB', executable: '6.05 MiB', notes: 'Cargo.lock: 214 packages, 204 unique crate names', highlight: true },
  { tool: 'btop', version: '1.4.8-1', stack: 'C++', source: 'Arch extra', compressed: '611.4 KiB', installed: '1.71 MiB', executable: '1.56 MiB', notes: 'GPU_SUPPORT=true (build output)', highlight: false },
  { tool: 'htop', version: '3.5.3-1', stack: 'C', source: 'Arch extra', compressed: '180.0 KiB', installed: '0.41 MiB', executable: '395.2 KiB', notes: 'ncursesw; libcap/libnl system', highlight: false },
  { tool: 'bottom', version: '0.16.1-1', stack: 'Rust (btm)', source: 'Arch extra', compressed: '2.65 MiB', installed: '6.73 MiB', executable: '5.33 MiB', notes: 'binary name btm', highlight: false },
  { tool: 'glances', version: '5.0.1-1', stack: 'Python 3', source: 'Arch extra', compressed: '1.31 MiB', installed: '7.15 MiB + 22.0 MiB Python deps', executable: '205 B', notes: 'Python 3; 16 Python deps in /tmp (4.44 MiB compressed / 22.0 MiB installed)', highlight: false },
  { tool: 'bpytop', version: '1.0.68-2', stack: 'Python 3', source: 'Arch extra', compressed: '58.7 KiB', installed: '0.26 MiB + 1.14 MiB psutil', executable: '210.8 KiB', notes: 'Python 3; + python-psutil 1.14 MiB installed (212.8 KiB compressed)', highlight: false },
  { tool: 'bashtop', version: '0.9.25-2', stack: 'Bash/awk', source: 'Arch extra', compressed: '47.5 KiB', installed: '0.20 MiB', executable: '201.6 KiB', notes: 'Bash/awk; shell tools from system', highlight: false },
  { tool: 'top', version: '4.0.8-1', stack: 'C (procps-ng)', source: 'system procps-ng', compressed: '—', installed: '—', executable: '139.8 KiB', notes: 'system binary; package files not extracted', highlight: false },
];

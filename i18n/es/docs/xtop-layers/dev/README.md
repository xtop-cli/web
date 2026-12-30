# xtop-layer-dev

Layer nativo de monitorización de herramientas de desarrollo para xtop.

- Vista TUI: `xtop dev`; teclas `r`, `c`, `j`/`k`, `s`, `?` igual que net.
- Escena: resumen con sparklines `Draw`, tabla de procesos de herramientas de
  desarrollo (git, cargo, rustc, node, python, editores, contenedores...),
  gráfica histórica CPU/memoria (`Chart`) y detalles del proceso seleccionado.
- Comandos rápidos: `xtop dev summary|processes|tools` con `--json` y
  `--limit`/`--sort <cpu|mem|pid|name>`.
- Configuración: `compact`, `limit`, `history`, alturas, `show_chart`,
  `show_details`.

Build y tests: `cargo build --release`, `cargo test`.

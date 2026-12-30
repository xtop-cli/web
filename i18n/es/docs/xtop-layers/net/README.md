# xtop-layer-net

Layer nativo de monitorización continua de red para xtop.

- Vista TUI: `xtop net` o `xtop layer run net`; teclas `r` (reiniciar
  historial), `c` (modo compacto), `j`/`k` (seleccionar proceso), `s`
  (ciclar orden), `?` ayuda.
- Escena: resumen con tasas y sparklines `Draw`, tabla de interfaces con
  bytes/paquetes/errores/enlace, procesos de red, rutas, DNS y enlaces;
  layout adaptativo y tamaños configurables.
- Comandos rápidos: `xtop net summary|interfaces|processes|routes|dns`
  con `--json`, `--all`, `--limit` y `--sort` según comando.
- Configuración en `~/.config/xtop/layers/net/config.json`
  (`xtop layer config net`): `compact`, `interfaces`, `processes`,
  `history`, alturas de paneles, `show_routes`, `show_dns`, `show_errors`.

Build y tests: `cargo build --release`, `cargo test`.

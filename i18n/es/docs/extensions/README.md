<h1 align="center">
<img src="https://raw.githubusercontent.com/xtop-cli/web/main/public/img/logo.png" width="100px" alt="Xtop logo" />Extensions</h1>

Repositorio oficial de las extensiones de xtop — comportamientos opcionales.
Los addons de extensión runtime son helpers `process_json_v1` que ejecutan
acciones; instálalos con `xtop extension install <path|git-url>` (o
`--binary <url> --manifest <path|url> [--sha256 <hex>]`), lístalos con
`xtop extension list`, elimínalos con `xtop extension remove <id>` y ejecuta
sus acciones con `xtop addon run <id> <action> [params]`. El kernel estándar
no aloja extensiones estilo servidor. El contrato **estilo servidor** en
`xtop-extension-api` sigue disponible para autores externos y para el servidor
MCP standalone legacy de este repositorio.

El crate de contrato ofrece hoy exactamente una forma: una extensión implementa
el trait `Extension` (`manifest()` + `run_server(server_id, ctx)`) y actúa a
través de una vista `ExtensionHost` que ofrece `tick()` y
`execute_plugin()`: las extensiones acceden a las funciones del host a través
de plugins, no mediante hooks directos. El kernel funciona por completo sin
ninguna extensión.

**Trabajo futuro**: las extensiones de tipo hook que tocan la configuración,
el tema, el layout o el renderizado (hooks de pre/post renderizado,
transformaciones de configuración, nuevos comandos) se diseñan a medida que se
necesiten — nada en `xtop-extension-api` las implementa todavía.

## Workspace

Cada extensión vive en su propia carpeta bajo `extensions/`:

```
extensions/
  xtop-extension-<name>/
    Cargo.toml
    src/
    README.md
```

## Extensión actual: xtop-extension-mcp (legacy standalone)

- Servidor MCP (Model Context Protocol) sobre JSON-RPC 2.0 por stdio. Es
  standalone: el kernel no expone un comando `xtop mcp` ni aloja extensiones
  estilo servidor, y no existe una feature de kernel `mcp-extension`.
- Expone el plugin samurai (repositorio de plugins) como 12 herramientas MCP;
  la tabla de herramientas se genera a partir de las constantes exportadas
  `PLUGIN_ID` + `actions::*` del plugin, por lo que la extensión depende del
  repositorio de plugins en tiempo de compilación.
- [README del crate](extensions/xtop-extension-mcp/README.md) · protocolo y
  mapeo de herramientas en [docs/mcp-protocol.md](docs/mcp-protocol.md) ·
  arquitectura de la extensión en [docs/architecture.md](docs/architecture.md).

## Para empezar (desarrollo)

Desde la raíz de este repositorio:

```bash
cargo build --workspace
```

Durante el desarrollo activo todos los repositorios conviven lado a lado y
usan dependencias por ruta local:

```
xtop/           kernel
api/            API crates
plugins/
effects/
extensions/     this repo
```

## Licencia

GPL-3.0-or-later. Consulta [LICENSE](LICENSE). El material escrito por
Xscriptor es GPL; las contribuciones a este repositorio permanecen bajo la
licencia elegida por sus autores; consulta la nota de licencia. Las
extensiones y addons de terceros creados fuera de este repositorio son obras
independientes que hablan los protocolos documentados y pueden usar la
licencia que elijan sus autores; no están sujetos a la licencia de xtop ni de
este repositorio.

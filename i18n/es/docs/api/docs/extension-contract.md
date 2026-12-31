# Contrato de extensiones — `xtop-extension-api`

`xtop-extension-api` (`api/crates/extension-api/`) es el protocolo de
extensiones compartido (DR-4). El contrato describe extensiones **estilo
servidor**: integraciones de larga duración (como el servidor MCP standalone
en `xtop-extension-mcp`) que dirigen un host a través de una vista
`ExtensionHost`. El kernel no enlaza este crate ni aloja extensiones estilo
servidor; los addons de extensión runtime ejecutan acciones `process_json_v1`
en su lugar.

El crate es deliberadamente mínimo e independiente: declara **cero
dependencias** y nunca depende del kernel. Su doc de crate prevé que las
extensiones puedan usar también `xtop-plugin-api` para el modelo de datos
compartido, pero ninguna extensión lo necesita todavía, así que no existe esa
dependencia en el manifest.

Superficie pública (toda re-exportada en la raíz): `Extension`,
`ExtensionHost`, `ExtensionContext`, `ExtensionManifest`, `ExtensionError`.

## El modelo tal como existe hoy — estilo servidor

```rust
/// The core trait every extension must implement.
pub trait Extension: Debug + Send {
    fn manifest(&self) -> ExtensionManifest;

    /// Run one of the servers declared in the manifest until it ends.
    /// A host dispatches `<server>` style commands to this method.
    fn run_server(&mut self, server_id: &str, _ctx: &mut ExtensionContext)
        -> Result<(), ExtensionError> {
        Err(ExtensionError::Unknown(format!(
            "server '{server_id}' is not provided by this extension"
        )))
    }
}
```

Solo `manifest` es obligatorio; `run_server` tiene por defecto un error
`Unknown`, así que una extensión que declara un servidor debe sobrescribirlo.
Un host que soporte extensiones estilo servidor despacha el comando
correspondiente a `run_server("mcp", ...)`, que bloquea durante toda la vida
del bucle del servidor (en el caso de MCP: un bucle JSON-RPC 2.0 de
leer-evaluar-imprimir sobre stdio). El kernel ya no incluye un comando
`xtop mcp` ni la feature `mcp-extension`.

`ExtensionManifest`:

```rust
pub struct ExtensionManifest {
    pub id: String,
    pub name: String,
    pub version: String,
    pub description: String,
    /// Server ids this extension can run (e.g. "mcp").
    pub servers: Vec<String>,
}
```

El vector `servers` es lo que consultaría un host para descubrir qué valores
de `server_id` acepta la extensión; `run_server` es el punto de entrada para
exactamente esos ids.

## Qué puede dirigir una extensión — `ExtensionHost` / `ExtensionContext`

Un host estilo servidor implementa `ExtensionHost` sobre su estado vivo y
entrega a las extensiones un `ExtensionContext` sobre él. El kernel actual ya
no implementa esta ruta de host; los addons de extensión runtime son acciones
de proceso. Las extensiones actúan a través del contexto — nunca sobre tipos
del kernel:

```rust
pub trait ExtensionHost {
    /// Advance the monitoring tick (also ticks hosted plugins).
    fn tick(&mut self);

    /// Execute a named action on a hosted plugin (`plugin_id`).
    /// Returns the plugin's JSON-ish string response.
    fn execute_plugin(&mut self, plugin_id: &str, action: &str, params: &str)
        -> Result<String, ExtensionError>;
}

pub struct ExtensionContext<'a> { /* wraps &'a mut dyn ExtensionHost */ }

impl<'a> ExtensionContext<'a> {
    pub fn new(host: &'a mut dyn ExtensionHost) -> Self;
    pub fn tick(&mut self);
    pub fn execute_plugin(&mut self, plugin_id: &str, action: &str, params: &str)
        -> Result<String, ExtensionError>;
}
```

Intención de diseño, enunciada en los docs de `ExtensionHost`: **los plugins
siguen siendo la unidad del comportamiento de dominio**; las extensiones
actúan a través de ellos con `execute_plugin` en lugar de reimplementar la
lógica de dominio. La extensión MCP sigue esto: cada llamada a una tool de
MCP se corresponde con una tupla `(plugin_id, action, params)` que se ejecuta
contra el plugin `samurai` alojado, tras un `ctx.tick()` opcional para
refrescar los datos (`extensions/extensions/xtop-extension-mcp/src/lib.rs`).

El antiguo extension host del kernel mapeaba errores de plugin a errores de
extensión con la misma intención (`Recoverable`/`Fatal` uno a uno,
`UnknownAction` como mensaje `Recoverable`). Ese host se eliminó del kernel
estándar; los addons de extensión runtime ejecutan acciones `process_json_v1`
en su lugar.

## `ExtensionError`

```rust
pub enum ExtensionError {
    Recoverable(String), // e.g. invalid params, resource busy
    Fatal(String),       // extension should be disabled
    Unknown(String),     // server or action not understood
}
```

`Display`: mensaje verbatim para `Recoverable`, `FATAL: <msg>` para `Fatal`,
`unknown: <msg>` para `Unknown`. Implementa `std::error::Error`. El servidor
MCP mapea sus propios fallos a estas variantes (`Fatal` para los fallos de
lectura/escritura de stdio, `Recoverable` para JSON-RPC malformado).

## Nota honesta de alcance — los hooks son trabajo futuro

El doc del crate describe dos sabores de extensión: **hooks** que tocan la
config, el tema, el layout o el renderizado ("diseñados según se necesiten")
y **servidores**. Hoy solo existe el sabor de servidor: no hay ningún trait
de hook, ningún registro de hooks, y `ExtensionManifest` no porta metadatos
de hook. La superficie de estilo hook se añadirá a este crate cuando un
consumidor real la necesite — hasta entonces se queda fuera del contrato a
propósito (sin superficie especulativa, la misma regla que la decisión D4
para los efectos).

## Implementar una extensión

Una extensión implementa `Extension` y ejecuta su bucle de servidor contra el
contexto. El patrón, siguiendo a `McpExtension`:

```rust
use xtop_extension_api::{Extension, ExtensionContext, ExtensionError, ExtensionManifest};

#[derive(Debug, Default)]
pub struct MyServer; // long-running integration, e.g. over stdio

impl Extension for MyServer {
    fn manifest(&self) -> ExtensionManifest {
        ExtensionManifest {
            id: "my-server".to_string(),
            name: "My server extension".to_string(),
            version: env!("CARGO_PKG_VERSION").to_string(),
            description: "exposes xtop through my protocol".to_string(),
            servers: vec!["my-server".to_string()],
        }
    }

    fn run_server(
        &mut self,
        server_id: &str,
        ctx: &mut ExtensionContext,
    ) -> Result<(), ExtensionError> {
        if server_id != "my-server" {
            return Err(ExtensionError::Unknown(format!(
                "server '{server_id}' is not provided by this extension"
            )));
        }
        // Serve until the transport ends: tick the host and forward client
        // requests as plugin actions.
        loop {
            // ... read a request, then:
            ctx.tick();
            let response = ctx.execute_plugin("samurai", "system.summary", "")?;
            // ... write the response
        }
    }
}
```

Un host estilo servidor crearía la extensión, crearía
`ExtensionContext::new(&mut state)` sobre su estado vivo, llamaría a
`run_server(server_id, &mut ctx)` y propagaría el error hacia arriba. El
kernel ya no proporciona esa ruta de host. Las extensiones consumen el crate
publicado `xtop-extension-api` `0.1.1` desde el repo `extensions`; una
dependencia de path a `api/crates/` es una forma temporal de desarrollo local
(ver [architecture.md](architecture.md)).

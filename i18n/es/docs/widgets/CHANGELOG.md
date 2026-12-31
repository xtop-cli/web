# Historial de cambios

## [0.1.2] - 2026-12-09

- Widget de memoria: línea dim de caché de páginas/buffers + PSI cuando
  `SystemSnapshot::details.memory` está presente.
- Widget de red: las filas añaden el SSID inalámbrico y la señal dBm cuando
  la interfaz informa de `SystemDetails::networks[].wireless`.
- Widget de almacenamiento: las etiquetas de montaje añaden el tipo de disco
  y los detalles anchos añaden el porcentaje de uso de inodos de
  `SystemDetails::disks`.

## [0.1.1] - 2026-11-21

- Añadida la opción tree del widget de procesos con conectores padre/hijo.
- Corregido el bucle de clippy del renderizador de E/S de disco.
- Licencia actualizada a GPL-3.0-or-later y documentación y pruebas renovadas.

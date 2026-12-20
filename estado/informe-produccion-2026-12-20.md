# Informe de producción 2026-12-20 (rutina nocturna claude.ai, 03:05)

- **Red:** igual que noches anteriores; boe.es da 403 en el proxy. Sin fuentes primarias no se puede verificar (§7): no se lanzó ningún subagente.
- **Ritmo vigente:** 1 pieza al día a las 19:00 (cambio de rumbo de la persona usuaria del 14-12; `tareas/produccion-nube.md`), no las 2 del encargo de la rutina.
- **En cola:** 123-pp-60-senadores v2 → hoy 20-12 19:00 (pendiente). Recomprobar antes: proclamación del BOE (128 de 209 PP, 23 designados); Senado se constituye el 23-12.
- **Sin cubrir:** lunes 21-12 19:00 → queda para produccion.yml (próximo número libre: 124).
- **Fallos de publicación:** 121 (18-12) y 122 (19-12) fallaron al subir el vídeo a Instagram (ProcessingFailedError, "no reintentable"). Las dos fueron Reels de 66–77 s y 18–24 MB; la 120 (15,5 MB) salió bien. No se reencolan: su actualidad ya está superada.
- **Arreglo aplicado:** `herramientas/publicar-api/instagram.mjs` — si Meta marca el contenedor como no reintentable, la subida crea un contenedor nuevo (hasta 3) en vez de reintentar sobre el mismo. Comprobado con `node --check`; la primera prueba real será la 123 de hoy a las 19:00. Si vuelve a fallar, mirar el registro de "Publicar cola" (línea "Contenedor N … rechazado").
- **A medias:** 109 (sin segunda fuente primaria), sin cambios.
- **TikTok a mano:** 123 (borrador, pendiente de la persona usuaria); 121 y 122 si se quieren subir igualmente.

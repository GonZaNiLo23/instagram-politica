# Producción 2026-12-22 (produccion.yml)

## En cola
- 2026-12-22 19:00 · 125-diputacion-permanente-22d v1 (ya estaba).
- 2026-12-23 19:00 · 126-grupos-parlamentarios v1 (guion y vídeo APROBADOS, 9/10, 80 s, voz ElevenLabs).

## ⚠️ Instagram no acepta subidas desde el 18-12
- Fallaron 121, 122, 123, 124 y el Al minuto del 21-12 (ProcessingFailedError). La última publicada fue el Al minuto del 18-12 a las 17:00.
- No es solo Remotion (el Al minuto también cae). La causa no está identificada.
- Cambio en `herramientas/publicar-api/instagram.mjs`: si falla la subida directa, Meta descarga el mp4 del release "listos" (video_url), y se registra el estado del contenedor rechazado. `cola.mjs --prueba` ensaya también las pendientes futuras y no marca errores.
- **Sin probar:** esta sesión no puede lanzar flujos (403) ni editar `.github/workflows`. Se verá con la 125 a las 19:00: mirar `estado/registro-publicacion.md`.
- Si vuelve a fallar: revisar en Meta Business Suite si la cuenta o la app tienen algún aviso o restricción (requiere a la persona usuaria). Las piezas se pueden subir a mano desde el release "listos".

## Por comprobar
- 125: su texto da por hecha la votación de hoy a las 10:00. La sesión consta convocada (Capital.es, Demócrata); el resultado no se pudo comprobar, porque esta ejecución fue antes de las 10:00.
- 126: antes del 23-12 a las 19:00, noticias sobre grupos de Junts, Adelante, BNG y Compromís. Cifras de recuento sin voto exterior.

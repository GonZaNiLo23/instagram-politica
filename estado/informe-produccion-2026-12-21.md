# Informe de producción 2026-12-21 (produccion.yml)
- En cola: 124-mesa-de-edad-23d v2 (21-12 19:00, ya estaba) y **125-diputacion-permanente-22d v1 (22-12 19:00)**, Reel 75 s, guion CAMBIOS→literales aplicados, vídeo APROBADO 9/10. Render subido al release "listos".
- Orden del día verificado en congreso.es (DP_013_122026). Voz en variante «votaron si se quedan o caen» (sin resultado, porque la sesión es a las 10:00 del 22-12 y el render es del 21). Pendiente: el 22-12 recomprobar resultado y el 186 en BOE.
- Descartadas: juramento con fórmula (STC 65/2023 no fija doctrina; el gancho sería falso), Melilla/Supremo y Buxadé (sin primaria).
- Fallos de IG en 121–123 (ProcessingFailedError): el mp4 salía en yuvj420p (rango completo). El 125 se recodificó a yuv420p; si publica bien, arreglar render.mjs (Remotion ignora --pixel-format; recodificar con ffmpeg tras el render). Se añadió el flag en render.mjs.

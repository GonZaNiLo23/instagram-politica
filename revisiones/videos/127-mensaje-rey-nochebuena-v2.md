# Revisión de vídeo · 127-mensaje-rey-nochebuena · vuelta 2
**Veredicto:** APROBADO
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 73,0 s · -14,1 LUFS · pico -1,4 dBTP
**Test de formato Reel/TikTok:** 9/10

## Cambios pedidos en v1 (todos corregidos)
1. Aspa del choque "NOMBRAR"/"CONGRESO" y tachado de "VOTO 1": se dibujan en teja.
2. Reloj: parado en 0 con "VOTO 1" tachado y pausa mientras no hay candidato; vuelve a avanzar en "Si se agota…".
3. "CONGRESO" y "NOMBRAR" caben en sus cajas.
4. Las patas de la silla ya no pisan "PRÓXIMO" (portada, gancho y cierre).

## Regresiones
Ninguna en la hoja de contactos (un fotograma cada 2 s) ni en la portada. Los tramos sin cambios conservan la valoración de v1. Los avisos de comprobar.mjs son los mismos tipos que en v1 (2 créditos y BORDE de la foto del hemiciclo a pantalla completa): falsos positivos.

## Recomendado (no bloquea)
- [≈00:63] El tachado de "VOTO 1" se va justo antes de que acabe "cuenta atrás"; si se vuelve a renderizar, mantenerlo hasta `agotaEn`.

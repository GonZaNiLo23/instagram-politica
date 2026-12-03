# Revisión de vídeo · 094-paro-afiliacion-noviembre · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 31,6 s · -14,1 LUFS · pico -1,5 dBTP · voz ElevenLabs real (no provisional)
**Test de formato Reel/TikTok:** 8/10 (fallos: ritmo visual del gancho y aprovechamiento de pantalla)

## Obligatorio (bloqueante)
1. [05,8–12,6] Nota "Fuente: La Moncloa (SEPE y Seguridad Social)" en la escena 2: no está en el guion aprobado (el pie del guion es solo "Afiliados: cálculo propio") → quitarla de `notas` de la escena 2 en `_generar-escenas.mjs` (regla 1: nada añadido). Si se quiere mantener, que el guionista la añada al guion.

## Formato Reel/TikTok
1. [00,0–5,8] El gancho no lleva el contador hasta 787.895 que pide el guion (barra sin valor, sin "?" hasta 4,2 s) → opcional: contador al inicio.
2. Tercio inferior (y > 1250) vacío en todas las escenas → mover contenido unos 100 px abajo o agrandar iconos (escenas 3–5).

## Recomendado
1. Escena 3 (12,6–14,3, 1,7 s) solo muestra "AFILIADO = COTIZA": correcto, pero corta; aceptable.

## Lo que funciona bien
- Literalidad: único aviso el de arriba; rótulos, cifras (3,61 %, 0,27 %, 6.562, 544.810 (30-11)) y pie "Dato de fin de mes; no se resta de la media" coinciden con el guion.
- Sin x > 960, sin solapes en las 3 escenas/hojas revisadas; lectura ≥ 1 s/3 palabras en todos los rótulos.
- Barras proporcionales (3,61 vs 0,27, mismo eje, base 0): no manipula. Sin opinión ni fotos.
- Cierre con botones A/B + "Síguenos"; audio dentro de rango.

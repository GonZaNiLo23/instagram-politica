# Revisión de vídeo · 122-pp-senado-constitucional · vuelta 2
**Veredicto:** APROBADO  →  vuelve a: coordinador
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 65,7 s · -14,1 LUFS · pico -1,4 dBTP · voz real (sin cambios respecto a v1)
**Test de formato Reel/TikTok:** 9/10 (resta: tercio inferior vacío y sin tijera animada, aceptados por el coordinador)

## Obligatorio (bloqueante)
Ninguno. Los 3 de v1 están corregidos:
1. Barra de retraso: ahora 7 + 2 = 9 con la línea "RETRASO" en 7 (coherente), sin sello "EJEMPLO" ni cifras inventadas; el trozo gris entra a 0,3 s.
2. Cita «se les restará del mandato el tiempo de retraso en la renovación» presente como nota en 48,7–53,3 s.
3. Gancho a 100 px en 3 líneas, termina en x≈650; no cruza x=960 ni choca con el sello. Los BORDE de comprobar.mjs (0,7–8,4; 46–47; 58–61 s) son entradas de pastillas/sello, no texto cruzando.

## Formato Reel/TikTok
1. Tercio inferior vacío en las escenas con gráfico (ya señalado; no bloquea).

## Recomendado
1. Sin tijera animada en 4b (aceptado). Gancho a 100 px en vez de 110 (aceptado).

## Lo que funciona bien
- Regresión: el resto de tramos no cambió (escenas.json diff solo en gancho, nota de 4b y barra); se mantiene la valoración de v1.
- Imagen real desde el fotograma 0, ritmo sin huecos > 2 s, audio en rango, créditos y "Fuentes en la descripción" presentes.

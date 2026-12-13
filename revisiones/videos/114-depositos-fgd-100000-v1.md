# Revisión de vídeo · 114-depositos-fgd-100000 · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 34,03 s · -14,1 LUFS · pico -1,5 dBTP · voz ElevenLabs real (tiempos.json: provisional=false)
**Test de formato Reel/TikTok:** 7/10 (fallan: legibilidad/zonas seguras, claridad visual, pulido; literalidad y gancho OK)

## Obligatorio (bloqueante)
1. [00:00–00:04] La marca @loquepasaenunminuto (y≈295) pisa la cifra "100.000 €" del gancho (y=290, 140 px) → baja el gancho a y=330 y el rótulo de 64 px y=460 a y=500 (o sube la hucha en consecuencia); en el resto de escenas la marca no debe tocar nada.
2. [00:13–00:16] En 2b el rótulo "Por persona y por entidad, no por cuenta" (y=1060) queda tapado por la pastilla de subtítulos ("El límite es por persona") → súbelo a y≈880 (debajo del edificio, que acaba en y≈900; sube `edificioFgd` a y=600 si hace falta) para que acabe por encima de y=1195.
3. [00:17–00:21] El sello "CUBIERTO" (x=540, y=1000) tapa las etiquetas "75.000 €" de las dos barras → mueve el sello a y≈1130 o a x/y que no pisen las etiquetas (comprobar en frame a 2,0–2,5 s de la escena); deben leerse las dos cifras.
4. [00:16–00:21] LECTURA: la nota de pie (15 palabras) dura 4,92 s y necesita 5,00 s → alarga 0,1 s su `en` anterior (`en`: 0) o acorta a ≤ 14 palabras pidiendo versión corta al coordinador (el literal del guion no se toca).

## Formato Reel/TikTok
1. [00:00–00:04] La pastilla de subtítulos roza la base de la barra del gancho (y≈1190) → sube `golpeFgd` a y=760.
2. Tercio inferior (y > 1300) vacío en casi todas las escenas → opcional: subir subtítulos (`subDy`) o bajar el gráfico ~80 px una vez corregido lo anterior.

## Recomendado
1. Cola de cierre: voz acaba a 32,56 s y el vídeo a 34,02 s (1,46 s): correcto.
2. Portada: comprobar con drawbox que "100.000 € ¿Y SI TIENES MÁS?" (104 px) no cruza x=960.

## Lo que funciona bien
- Rótulos y notas literales al guion (verificado con escenas.json; fechas del RD 2606/1996 y 7/20 días correctas).
- Audio en rango, voz real, sin huecos; ejemplo con etiqueta EJEMPLO desde el primer fotograma; barra 150.000 € proporcional 2:1.
- Cierre con A/B y "Síguenos" con texto en pantalla; sin opinión ni marcas de bancos.

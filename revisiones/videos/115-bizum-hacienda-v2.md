# Revisión de vídeo · 115-bizum-hacienda · vuelta 2
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 32,9 s · -14,1 LUFS · pico -1,5 dBTP · voz ElevenLabs real (provisional=false). comprobar.mjs: OK.
**Test de formato Reel/TikTok:** 8/10 (criterios fallados: gancho con la marca pegada al texto, tercio inferior vacío)

## Verificación de la lista cerrada de v1
1. Gancho a x ≤ 960: CORREGIDO (84 px, 3 líneas, termina en x≈835; portada igual, x≈835).
2. Escena 2b: CORREGIDO (3,22 s, segundo rótulo con `en` 0,05; 8 palabras ≥ 2,67 s).
3. Sello DATO de la escena 2: CORREGIDO (x=830, ya no tapa "AMIGO"; no cruza x=960).
4. Etiquetas pequeñas de la línea de tiempo (BOE, primer envío): NO cambiaron; siguen en ~24–30 px (recomendado).
5. Tercio inferior vacío: NO cambió.
Textos de `escenas.json` literales frente al guion; los tramos sin cambios conservan la valoración de v1.

## Obligatorio (bloqueante)
1. [00:00–05:02] La marca "@loquepasaenunminuto" (y≈90–110) roza/pisa la primera línea del gancho "ENTRE AMIGOS:" al subir el gancho a y=305 (nuevo en v2; en la portada `sinMarca` evita el problema). → Bajar el gancho a y ≥ 345 (o subir la marca), con ≥ 20 px de aire, y mover `circulosBz` si hace falta.

## Formato Reel/TikTok
1. [todo el vídeo] Contenido entre y≈250 y 1150; tercio inferior vacío. → Bajar gráficos ≈ 100 px sin invadir y 1200 (esto permite también bajar el gancho).
2. [18:54–26:14] Etiquetas "BOE"/"primer envío" ≈ 24 px. → ≥ 40 px.
3. [05:02–10:28] El texto "AUTÓNOMO" llena el círculo y toca el borde. → Reducir fuente o agrandar el círculo.

## Recomendado
1. Cola de cierre 1,46 s: correcta.

## Lo que funciona bien
- Gancho corregido y legible; portada alineada con él.
- Audio en rango, voz real, textos literales, cierre A/B con "Síguenos", idea única, test sin sonido comprensible.

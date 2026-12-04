# Revisión de vídeo · 096-abono-transporte-2027 · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 32,9 s · -14,1 LUFS · -1,2 dBTP · voz elevenlabs real (tiempos.json)
**Test de formato Reel/TikTok:** 7/10 (fallan: legibilidad del gancho, claridad de la idea en el gráfico clave, solape de cifras)

## Obligatorio (bloqueante)
1. [15,6–19,6 s] Gráfico JUL–DIC engañoso: la barra gris mide 20, igual que ENE–JUN, y lleva la etiqueta "+20 %". Se lee "el descuento sigue en 20 % en julio" (contradice el rótulo y la voz), y el tramo "hasta 10 puntos" del guion no existe en el gráfico. Ninguna cifra es inventada, pero la barra con "+20 %" sí la sugiere. → Barra JUL–DIC: base 10 en gris (parte que el Estado puede dejar de pagar) y tramo de 10 puntos rayado/discontinuo con etiqueta "hasta 10 puntos"; sin "+20 %" en la gris. Si no se puede, quitar la barra y dejar solo el sello.
2. [8,7–15,6 s] La etiqueta "+20 %" de la barra sale con signo "+" (no está en el guion y un descuento no sube) → "20 %" (barrasVSerie: formato de valor sin "+").
3. [8,7–10 s, control-3] `cifraGrandeSerie` "20 %" (y=700, x=720) se solapa con la etiqueta de la barra → quitarla o bajarla/moverla para que no se crucen.
4. [0–3 s, control-1] Gancho "¿Y DESDE JULIO?" a 110 px: el "?" llega a x≈985 y se corta en la zona prohibida (comprobar.mjs no lo avisó) → tamaño 96 o partir en 2 líneas más cortas.

## Formato Reel/TikTok
1. [0–4 s] El guion pedía tarjeta de abono + barra de 12 meses con tramo "?" y rótulo del gancho; hay solo "20 %" grande y sello "?" a 3,0 s. Se entiende, pero es pobre → barra de 12 meses o tarjeta de abono.
2. Tercio inferior vacío en las escenas 2–5.

## Avisos BORDE de comprobar.mjs (4,3 / 5,2 / 17,9 s)
- 4,3 s: cambio de escena (1 frame). 5,2 s: sello "BOE 25‑11‑2026" rotado en entrada. 17,9 s: sello "HASTA 10 PUNTOS MENOS" en entrada. En los tres, el texto queda ≤ 960 en reposo (tira con drawbox x=960): tolerables, no bloquean.

## Recomendado
1. Escena 4 (22–29 s): el guion pedía edificio/mapa con dos flechas (rellenar o rebajar); solo hay las tarjetas A/B de PAGAR/BAJAR. Añadir dibujo si cabe.
2. No hay copia en videos/renders/subida (no existe la carpeta en la nube; normal).

## Lo que funciona bien
- Rótulos literales respecto al guion; cierre "ABONO 2027: ¿Y DESDE JULIO?" con bucle al gancho; audio y sincronía correctos; ritmo sin huecos; pregunta A/B clara.

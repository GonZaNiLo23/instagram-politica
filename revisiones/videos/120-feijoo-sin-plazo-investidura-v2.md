# Revisión de vídeo · 120-feijoo-sin-plazo-investidura · vuelta 2
**Veredicto:** APROBADO  →  vuelve a: coordinador
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 71,6 s · -14,1 LUFS · pico -1,3 dBTP · voz ElevenLabs real (provisional=false)
**Test de formato Reel/TikTok:** 9/10 (flojo: tercio inferior aún algo vacío en escenas 3c y 4)

## Obligatorio (bloqueante)
Ninguno. Lista cerrada de v1:
1. Ganchos x>960: corregidos. "¿CUÁNDO HABRÁ / PRESIDENTE?" y "LA CONSTITUCIÓN / NO PONE PLAZO / PARA VOTARLO" en 2-3 líneas, ≤ x≈940 (0,5/1,5/2,5/3,5 s con drawbox). Los BORDE de comprobar.mjs (0,2–4,4 s) son calendario/transiciones, no texto.
2. Sello "PREVISIÓN, NO FECHA": ya no tapa "hasta 6-ENE" ni los hitos; en reposo acaba en x≈945. Solo roza el borde de "PLENO ?" al entrar y queda a ≈ 14 px de la pastilla.
3. Cierre: la hoja de calendario ya no toca el botón B; el sello de mes (ENE/FEB/ABR) queda bajo los botones sin pisarlos. El BORDE de 63,8–67,3 s son botones/foto, texto ≤ 960.

## Comprobación pedida
- Escena 2 (73 días): filas "ELECCIONES 20-12-2015" / "1.ª VOTACIÓN 2-3-2016" (literales OK). La 2.ª fila acaba en y≈1117 y la pastilla de subtítulos (2 líneas) empieza en y≈1153: ≈ 36 px, sin solape. El sello DATO queda al lado de "VOTACIÓN" a ≈ 8 px, sin taparlo.
- Escena 3b (art. 99.5): la fila "ELECCIONES" acaba en y≈1131 y la pastilla empieza en y≈1153: ≈ 22 px, sin solape (justo). El reloj tachado y el de arena quedan en x≈830, dentro de zona.

## Formato Reel/TikTok
1. [00:37–00:47] "ELECCIONES" a ≈ 22 px de la pastilla: subir `filasP` y0 780→750 daría ≥ 40 px (no bloqueante).

## Recomendado
1. Sello PREVISIÓN: bajar `en` o subir y 915→890 para no rozar "PLENO ?" ni la pastilla.
2. Escena 2: subir `filasP` y0 880→860 para ≥ 40 px con la pastilla.

## Lo que funciona bien
- Gancho con imagen real y texto grande desde el fotograma 0; sin huecos (comprobar.mjs sin aviso de quietud ni lectura ni literalidad).
- Datos y rótulos iguales al guion aprobado; voz real; cierre A/B con "Síguenos / Fuentes en la descripción".
- 71,6 s; sin opinión; fotos con crédito y licencia libre. Tramos sin cambios en v2 conservan la valoración de v1.

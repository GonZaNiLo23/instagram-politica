# Revisión de vídeo · 133-vox-apoyo-sin-ministros · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 69,07 s · -14,1 LUFS · -1,4 dBTP · voz real (elevenlabs)
**Test de formato Reel/TikTok:** 9/10 (criterio a medias: 2, sin sonido, por los puntos vacíos y el color repetido)

## Obligatorio (bloqueante)
1. [00:56,9–01:01,4] Con "FUERA: CONSERVA 52 VOTOS" y "PP SOLO", los 52 puntos de Vox pasan a huecos (crema con borde): se lee como que Vox pierde sus votos, lo contrario de la voz y del guion ("los 52 puntos siguen encendidos") → en `Vox133.tsx`, modo `fuera`, quitar `fill = C.crema; stroke; r = 7` y dejarlos en turquesa macizo. Los del PP, por debajo de la línea de 176.
2. [00:26,3–00:29,3] La tarjeta "150" (`Pacto133`, y=990) tapa la etiqueta "2016" y deja asomando un trozo de cifra → subirla (y ≈ 870) o reducirla, con ≥ 20 px de aire sobre "2016".

## Recomendado
1. [00:32,8–00:38,9] En 2020 se encienden 155 puntos sin leyenda, y en turquesa (el color de Vox en el resto de la pieza) → leyenda "PSOE" / "UNIDAS PODEMOS" sin cifras, o distinguir UP con borde o trama.
2. [00:22–00:29] "Ciudadanos votó sí": sus puntos no se distinguen de los demás síes → pulso en los 32 cuando se nombra.
3. Fila "GOBIERNO" y arco de la flecha: el rótulo "PRESIDENTE" y el pivote rozan los puntos superiores; subirlos 15–20 px.

## Lo que funciona bien
- Gancho: foto real desde el fotograma 0, texto grande y cambio a la pregunta a los 2,1 s.
- Rótulos, pies y crédito coinciden con el guion (el único aviso LITERAL es el crédito ampliado, correcto).
- Ritmo sin huecos (nada > 2 s con umbral 0,001); subtítulos sincronizados; los avisos BORDE son la foto a pantalla completa o la barra de progreso.
- Cierre con pregunta, dos botones y bucle a la foto; portada legible en 4:5.

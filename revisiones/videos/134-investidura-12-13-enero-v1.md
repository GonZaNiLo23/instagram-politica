# Revisión de vídeo · 134-investidura-12-13-enero · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 68,33 s · -14,1 LUFS · -1,4 dBTP · voz ElevenLabs (no provisional)
**Test de formato Reel/TikTok:** 9/10 (criterio fallado: 7, tercio inferior vacío en las escenas de gráfico)

## Obligatorio (bloqueante) · lista cerrada
1. [00:15–00:22] La foto F2 muestra la bandera de España pixelada (`imagenes/F2.jpg`, columna junto al dosel). En el móvil parece censura o un fallo, y en una cuenta de esta línea daría pie a comentarios. El guion pedía evitar la bandera (encuadrar), no pixelarla. → En `Investidura134.tsx`, `Franja134`: `objectPosition: '50% 53%'` y `transformOrigin: '50% 0%'`. Así la franja enseña el dosel y el escudo (filas ≈ 477–729 de la imagen de 648×1152) y el pixelado, que empieza en ≈ 730, queda fuera durante todo el zoom. Comprobar con fotogramas a 15,3 y 21,9 s que no asoma.

## Recomendado (no condiciona el aprobado)
1. [00:05–00:08 y 00:24–00:31] La caja "176 MAYORÍA" tapa algunos puntos de la fila interior del hemiciclo: reducirla o bajarla unos 30 px.
2. [00:55] "Ministros nuevos: 21-11" aparece unos 2 s antes de que la voz diga "veintiuno" y adelanta la revelación: llevar `en` hacia 5,0 s (y el `hasta` del anterior).
3. Escenas de gráfico: el contenido acaba hacia y≈1300 y el tercio inferior queda vacío.

## Lo que funciona bien
- Gancho: foto real, "186" grande y en movimiento desde el fotograma 0; portada legible también en 4:5.
- Rótulos literales; los 3 avisos LITERAL son los créditos de foto (correctos). Cifras y fechas coinciden con el guion.
- Sin sonido se entiende; "SI SE CUMPLEN LOS ANUNCIOS" acompaña a la barra desde el primer momento.
- Los avisos BORDE caen en escenas con foto a todo el ancho (falsos positivos); no he visto texto más allá de x = 960 ni bajo y = 1500.
- Ritmo sin huecos de más de 2 s; el cierre repite el "186" del inicio.

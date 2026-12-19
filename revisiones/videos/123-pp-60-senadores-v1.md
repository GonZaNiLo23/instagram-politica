# Revisión de vídeo · 123-pp-60-senadores · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 71,13 s · -14,1 LUFS · pico -1,4 dBTP · voz real (elevenlabs, no provisional) · cola de cierre 2,2 s · sin huecos > 2 s (select 0,001)
**Test de formato Reel/TikTok:** 8/10 (criterios fallados: texto en zona segura; gancho a 84 px, por debajo de lo que pide el guion)

## Avisos BORDE de comprobar.mjs (12): los miré todos
- Real (1): 27,83 s, rótulo "CONGRESO: PROPORCIONAL" (64 px, una línea): la "L" acaba en x≈965.
- Falsos (11): 3,65 / 4,45 (gancho, termina x≈906), 5,63–11,60 (hemiciclos, x ≤ 940), 32,87, 47,67, 48,30, 59,93–60,63 (papeletas del cierre), 63,17 y 66,13 (botón A/B entrando). Todos son cambios de escena o movimiento dentro de x ≤ 960.

## Obligatorio (bloqueante)
1. [27,58–32,86, esc. 6] "CONGRESO: PROPORCIONAL" llega a x≈965 → partir en 2 líneas o bajar `tamano` a 58 (el texto debe seguir siendo literal).
2. [0–5,4, esc. 0] Gancho a `tamano` 84 (guion: 110–140 px). Es la misma observación que en la 122-v1 → subir a ≥ 104 en 2–3 líneas sin pasar de x=960 (ahora termina en x≈906 con 84).
3. [27,6–35,3, esc. 6–8] Rótulo desfasado con la voz: "CONGRESO: PROPORCIONAL" sigue puesto cuando la voz dice "En el Senado, no" (31,76 s) y el pastel sigue en pantalla. El rótulo "4 POR PROVINCIA" sale antes que "SENADO: LOS 4 MÁS VOTADOS" (el guion los pone al revés) → reordenar (SENADO: LOS 4 MÁS VOTADOS ≈ 31,8 s, luego 4 POR PROVINCIA ≈ 33 s) o añadir el rótulo del Senado al entrar "Senado, no" (en 4,2 s de la esc. 6).

## Formato Reel/TikTok
1. Zona intermedia-baja (y 1000–1250) vacía en muchas escenas con rótulo + gráfico compacto (esc. 2–11): subir el gráfico o agrandarlo.
2. [32,9–35,3] El mapa solo pone "4" en unas pocas provincias (el guion: un "4" en cada una) → completar o dejar claro que es esquemático.

## Recomendado
1. Literales: comprobar.mjs sin avisos de literalidad ni de lectura; rótulos, notas y pies coinciden con el guion aprobado.
2. Sincronía de subtítulos y voz sin desvíos detectados (palabras de `tiempos.json` ordenadas, última 68,96 s).

## Lo que funciona bien
- Gancho con foto real desde el fotograma 0, barra 32,5 % y siluetas 6/10 que se leen sin sonido.
- Contraste CONGRESO/SENADO con hemiciclos, EJEMPLO desde el primer fotograma de la papeleta y del bloque 3b (A 40 · B 35 · C 25 a la misma escala, sin gráficos engañosos).
- Créditos de foto CC BY-SA visibles; sin opinión ni burlas; cierre con A/B y "Síguenos".
- No existe `videos/renders/subida/` en la nube (no es fallo).

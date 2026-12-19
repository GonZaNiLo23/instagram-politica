# Revisión de vídeo · 123-pp-60-senadores · vuelta 2
**Veredicto:** APROBADO  →  vuelve a: coordinador (sin cambios pendientes)
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 71,13 s · -14,1 LUFS · pico -1,4 dBTP · voz real (sin cambios respecto a v1)
**Test de formato Reel/TikTok:** 9/10 (resta: zona intermedia-baja vacía en escenas con gráfico compacto)

## Los 3 literales de v1: cerrados
1. "CONGRESO: PROPORCIONAL" (27,58–31,12): ahora en 2 líneas (`ancho` 760), texto literal; termina en x≈550. OK.
2. Gancho: 104 px en 2 líneas ("PP: 32,5 % / DE LOS VOTOS"; "6 DE CADA 10 / SENADORES / ELEGIDOS"), desde el fotograma 0, termina en x≈900 (<960). OK.
3. Sincronía: "SENADO: LOS 4 MÁS VOTADOS" entra a 31,12 s (voz "En el Senado, no" ≈ 31,5–31,8) y "4 POR PROVINCIA" a 32,86 s (voz "Cada provincia" 32,96). Orden igual al guion y pastel retirado al decir "Senado". OK.

## Obligatorio (bloqueante)
Ninguno. comprobar.mjs: 9 avisos BORDE, todos falsos (cambios de escena, hemiciclos x≤940, papeletas del cierre, botones A/B entrando); el BORDE real de v1 (27,8 s) desaparece. Sin avisos de literalidad ni de lectura.

## Formato Reel/TikTok
1. [32,9–35,3] El mapa sigue con un solo "4" visible, en Madrid: el guion pide uno por provincia. No bloquea (la voz y el rótulo "4 POR PROVINCIA" lo explican), pero conviene completarlo o añadir "esquema".
2. Tercio inferior (y 1000–1250) vacío en escenas 2–11 (pendiente de v1; recomendado).

## Recomendado
1. Regresión: el resto de escenas no cambió (git diff del generador solo toca gancho, portada y escenas 6–8); conservan la valoración de v1 (literales, sincronía, ritmo sin huecos > 2 s, EJEMPLO desde el primer fotograma).

## Lo que funciona bien
- Gancho grande con foto real desde el fotograma 0, barra 32,5 % y siluetas 6/10 legibles sin sonido.
- Rótulos de Congreso/Senado alineados con la voz; EJEMPLO con escala común A 40 · B 35 · C 25; créditos CC visibles; sin opinión.

# Revisión de vídeo · 128-consultas-rey-sillas-vacias · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264 + AAC · 62,4 s · -14,1 LUFS · -1,4 dBTP · sin silencios > 0,7 s · voz real (ElevenLabs) · sin huecos > 2 s
**Test de formato Reel/TikTok:** 9/10 (falla el 7: elementos que tapan etiquetas)

Todo en `videos/remotion/src/componentes/Consultas128.tsx` y `videos/piezas/128-consultas-rey-sillas-vacias/_generar-escenas.mjs`. Los segundos "en" son de escena.

## Obligatorio (bloqueante)
1. [00:47,7–00:48,1] "PROPUESTA 3-OCT" se ve unos 0,4 s: entra con `propEn` 6 y la foto oculta la línea en 6,4. → En `linea128`, `propEn: 5.3` y `ocultarDe: 7.0`; foto F3 `en: 7.0`, `dur: 2.15`; las dos `notas` cambian en 7.0 (la foto entra al decir "Pedro").
2. [00:50,8–00:52,8] El hemiciclo tapa las etiquetas "JUNTS" y "BILDU". → En `Linea128`, `puntosHemiciclo(176, 8, 300)` pasa a unos `(150, 8, 250)` sin mover `cy` (no bajarlo: chocaría con el subtítulo). Dejar ≥ 20 px bajo las etiquetas.
3. [00:39,7–00:41,7] El sello "NO" tapa "EH BILDU" y varias sillas. → En `Sala128`, solo cuando hay `noEn`: envolver las sillas en `translate(510 440) scale(0.75) translate(-510 -440)` y poner el sello debajo, `translate(510 1050)` y escala 0,7. Comprobar que no toca el subtítulo (y ≈ 1160).

## Recomendado
1. [00:00–00:04] El fotograma 0 funciona: cara despejada, titular grande y crédito visible. La pastilla del subtítulo (y = 1150) roza la punta de la barba unos 30 px. → `ancho` 700 en `retrato128` del gancho (y de la portada).
2. [00:02,6–00:04,4] "¿SE BLOQUEA LA INVESTIDURA?" a 104 px deja "LA" suelta y la 3.ª línea pisa el pelo y la frente del Rey. → `tamano: 90`, en 2 líneas.
3. [00:01,2–00:04,4 y cierre] Las 5 sillas se solapan (paso 80, alto 84) y parecen una escalera; en el cierre el botón "Silla vacía" corta la última. → Paso 105 en el gancho; en el cierre, que la columna acabe por encima de y = 1020.

## Lo que funciona bien
- Rótulos, pies y voz coinciden con el guion; los 3 LITERAL son créditos de foto y los 4 BORDE son la foto a pantalla completa (falsos).
- Sin sonido se entiende: sillas, "conservan su voto", "no ir ≠ votar no" y el precedente de 2023.
- Hemiciclo sin colores de partido y marcado como esquema; balanza coherente con "SÍ > NO"; cierre con pregunta y bucle.

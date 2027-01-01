# Revisión de vídeo · 136-censura-sin-vox · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264 + AAC · 71,3 s · -14,1 LUFS · pico -1,3 dBTP · voz ElevenLabs · sin silencios > 0,8 s
**Test de formato Reel/TikTok:** 9/10 (criterio fallado: 9, cola de 3 s sin voz antes del bucle)

## Obligatorio (bloqueante)
1. [25,3–26,9 y 30,3–31,8] "RECHAZADA" y "APROBADA" se salen de su caja: el borde cruza la primera y la última letra. En `Censura136.tsx`, `Sello136`: `const w = 80 + texto.length * 56;` (antes `60 + texto.length * 44`).

## Formato Reel/TikTok
1. [68,3–71,3] Tres segundos de "164 NO BASTAN" después de la última palabra (68,24 s). En `_generar-escenas.mjs`: `duracion` 69,8, última escena 68,32–69,8 y `dur` de `foto136` 1,48.
2. [31,8–42,9] El hemiciclo cambia de lado: en `bloques` PP y Vox están a la izquierda y desde 38,3 s la izquierda son "los demás". En `Hemi136`, modo `bloques`, con la misma geografía que `demas` y `abst`: `i < 164` piedra; `164–165` tinta; `166–297` mostaza; `298–349` turquesa; entrada de los 186 con `t > en + (349 - i) * 0.011`.

## Recomendado
1. [6,0–11,9] El pie y el crédito en crema sobre el hemiciclo claro tienen poco contraste: `oscuro: 0.25` → `0.45` en la `foto136` de F2.
2. [42,9] Falta el golpe de sonido del bloque 7 que pide el guion; añadirlo si el render admite efectos.

## Avisos del generador
- LITERAL (créditos): aceptado, son la atribución de las fotos.
- BORDE (0–12 s y final): falsos positivos de foto a pantalla completa.
- Bandera sin pixelar: correcto (regla 134, aunque el guion pidiera pixelarla).
- Gancho a 106 px (guion 120): aceptado; ocupa el ancho útil y deja la cara libre.

## Lo que funciona bien
- Foto y pregunta desde el fotograma 0; "164 NO BASTAN" golpea a los 3 s.
- Rótulos y pies literales, sincronizados con la voz; sin huecos de ritmo (umbral 0,001).
- Sin sonido se entiende: 176, 66 y 180, 186 frente a 164, faltan 12.

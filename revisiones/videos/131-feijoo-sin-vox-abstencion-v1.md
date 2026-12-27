# Revisión de vídeo · 131-feijoo-sin-vox-abstencion · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264 + AAC · 65,9 s · -14,1 LUFS · -1,3 dBTP · voz ElevenLabs no provisional
**Test de formato Reel/TikTok:** 9/10 (criterio fallado: 7, pies ilegibles)

## Avisos de comprobar.mjs (12)
- 3 LITERAL: falsos positivos (créditos de F1 y F2).
- BORDE 0,1–4,9 s: falso positivo (foto a pantalla completa; el gancho no llega a x=960).
- BORDE 58,2–61,6 s: **no del todo falso**. Además de la foto, el borde del botón "Voto que no" llega a x≈968 cuando late.

## Obligatorio (bloqueante)
1. [00:05–00:58] Pies con dato a 28–30 px, ilegibles en móvil: "cálculo propio · CE art. 99.3", "Escrutinio general 29-N, pendiente de BOE", "Con UPN-PP, bastan 83", "15 del PSOE votaron no". → `notas` con `tamano` 36, en 2 líneas si hace falta, base y ≤ 1490 y sin partir fechas (créditos de foto incluidos).
2. [00:20–00:23] "ABSTENCIÓN: NI SÍ NI NO": la ficha de abstención acaba flotando justo encima del plato "NO" y parece un voto en contra. → `Balanza131` (Sin131.tsx): que salga hacia abajo o por el centro, lejos de ambos platos (p. ej. de (510,600) hasta debajo del fiel, o apartando antes la balanza), sin tapar subtítulos.

## Formato Reel/TikTok
1. [00:26–00:28] La voz dice "El PSOE, ciento diecisiete" y sus 117 puntos siguen grises, iguales que el resto (se distinguen a 28,5 s). → En `huecos`, resaltarlos desde ≈ 3,0 s de escena (hoy `cambio` 5,08).
2. [00:09–00:12] "350 DIPUTADOS" sobre una foto de pared, cuadro y estatua: no se ven escaños. → Reencuadrar F2 en `Real131` hacia los escaños; si la foto no da, usar el hemiciclo de puntos.
3. [00:58–01:02] Botón derecho fuera de zona. → `Botones131`: ancho 420, centros en x=275 y 730.

## Recomendado
1. [00:50–00:54] Los dos círculos bajo "≠" no llevan nada que diga qué son: quitarlos o convertirlos en iconos reconocibles.
2. [portada] "¿SIN VOTOS DE / VOX? DEPENDE / DEL PSOE" corta mal. → "¿SIN VOTOS / DE VOX? / DEPENDE / DEL PSOE".

## Lo que funciona bien
- Gancho con foto real y titular grande desde el fotograma 0; la idea se entiende sin sonido.
- Rótulos literales; fichas y voz sincronizadas; columnas proporcionales, un punto por diputado.
- Ritmo: sin huecos con umbral 0,001 (con 0,004, solo 26,4–28,5 s).

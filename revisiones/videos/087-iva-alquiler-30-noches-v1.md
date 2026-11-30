# Revisión de vídeo · 087-iva-alquiler-30-noches · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 32,5 s · -14,1 LUFS · pico -1,5 dBTP · voz elevenlabs real (no provisional)
**Test de formato Reel/TikTok:** 8/10 (fallan: composición con tercio inferior vacío; gancho al límite de la zona segura)

comprobar.mjs: OK (literalidad, lectura, borde, quietud, franja de subtítulos). Revisión visual con control-1..6.png (hstack 360 px + drawbox x=960); no se escuchó el audio.

## Obligatorio (bloqueante)
1. [21,0–25,4 s] En `igualAl` los círculos "10 %" desbordan: el texto monoespaciado toca/rebasa el borde del círculo ("10 %" cortado a la derecha) → reducir la fuente o ensanchar el círculo (≥ 8 px de aire).

## Formato Reel/TikTok
1. [0–4,5 s] "PISO POR DÍAS:" (104 px) llega a x≈960 → bajar a 96 px o partir en "PISO POR / DÍAS: IVA".
2. [4,5–32 s] Contenido compacto en y 330–1000 y tercio inferior vacío en todas las escenas → bajar los gráficos o ampliarlos (nochesAl/exentoAl/igualAl).
3. [4,5–12 s] En el control-2 (≈ 6 s) solo se ve la barra de 30 noches: la factura "EJEMPLO: 100 € → +10 € IVA" entra a 4,88 s; confirma que no queda más de 3 s sin cambio (select no avisó).

## Recomendado
1. [cierre] Aparece "Fuentes en la descripción" (no está en el guion): es el texto fijo del cierre, avisar al coordinador. No hay "📌 Guárdalo" (el guion pide "Síguenos").

## Lo que funciona bien
- Rótulos literales del guion, voz real, audio dentro de rango, sin huecos > 3 s.
- Idea única clara (IVA 10 % piso por días = hotel), sin opinión; fuentes citadas (BOE, LIVA art. 91).
- Cierre A/B con pregunta y CTA.

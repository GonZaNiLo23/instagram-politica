# Revisión de vídeo · 092-euribor-hipoteca · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 35,6 s · -14,1 LUFS · pico -1,4 dBTP · voz ElevenLabs real (provisional:false)
**Test de formato Reel/TikTok:** 8/10 (falla zona segura/legibilidad del gancho; vídeo del gráfico de calendario sin la línea de Euríbor pedida)

## Obligatorio (bloqueante)
1. [00:00–03:00] Gancho "CASI +59 €/MES" (110 px) llega a x≈1010 (>960; comprobar.mjs no lo avisó) → bajar `tamano` a ~96 o partir en 2 líneas ("CASI +59" / "€/MES"), sin tapar la foto (y=790).

## Formato Reel/TikTok
1. [25,1–29,1 s] Guion pedía línea de Euríbor que sube y baja con la cuota fija hasta la marca; solo hay calendario con REVISIÓN. Añadirlo o confirmar con el coordinador que se omite.
2. [00:00] El contador arranca en 481,22 € en el primer fotograma (guion: 472,50 desde el fotograma 0).
3. Cierre: sin "Pregunta A/B" ni vuelta del "+59 €" del guion; sí "Síguenos para estar informado" y "Fuentes en la descripción".

## Recomendado
1. Cifras Euríbor (2,217 % nov-2025; 3,314 % nov-2026): sin web, marcar como "verificar" contra Banco de España. Cuotas recalculadas con node: 472,50 y 531,38 correctas.
2. Guion en borradores (no en aprobados): comprobar.mjs no verifica literalidad; rótulos y notas de escenas.json coinciden a ojo con el guion.
3. `renders/subida/` no existe (nube): sin copia <10 MB.

## Lo que funciona bien
- Audio en rango, voz real, sin desincronías visibles; ritmo sin huecos, rótulos con tiempo de lectura suficiente.
- Barras 2,217/3,314 proporcionales con eje de 0 a 4 y base clara; "EJEMPLO" fijo y nota "Cálculo propio, sin seguros ni comisiones".
- Crédito de foto CC BY-SA visible; sin opinión ni personas.

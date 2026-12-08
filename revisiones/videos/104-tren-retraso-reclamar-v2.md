# Revisión de vídeo · 104-tren-retraso-reclamar · vuelta 2
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 33,5 s · -14,1 LUFS · pico -1,5 dBTP. Voz elevenlabs real. Cola de cierre 1,5 s (última palabra 32,0 s).
**Test de formato Reel/TikTok:** 8/10 (falla: pie del gancho tapado por el subtítulo)

## Verificación de la lista cerrada de v1
1. Portada x=960: CORREGIDO (3 líneas, todo en x ≤ 900).
2. Pie del gancho tapado: NO CORREGIDO (ver abajo).
3. "5" de "50 %": el billete se separó, pero el círculo conector sigue rozando el "5" (se lee "o50 %"); legible, mejorable.
4. Cierre A/B: CORREGIDO ("A · RECLAMAR" / "B · LO DEJO", billete entero).
5. Cola ≥ 1,5 s: CORREGIDO.

## Obligatorio (bloqueante)
1. [≈3,0–4,9 s] El subtítulo de 2 líneas ("Puedes reclamar el cincuenta por") sigue tapando "AVE, Avlo, Euromed, Intercity · Renfe" (dato del guion) y pisa el crédito de la foto. → Subir pie y crédito (y menor, ≥ 20 px sobre la pastilla) o mover la pastilla con `subDy` en ese tramo.

## Recomendado
1. Quitar o desplazar el círculo conector izquierdo del billete para que no roce el "5".
2. Avisos BORDE (8,50 y 23,27 s): falsos positivos, cambios de escena.

## Lo que funciona bien
- Rótulos literales al guion; audio en rango; sin huecos; cierre A/B claro; gancho comprensible sin sonido.

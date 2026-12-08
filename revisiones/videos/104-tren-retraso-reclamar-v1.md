# Revisión de vídeo · 104-tren-retraso-reclamar · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 32,53 s · -14,1 LUFS · pico -1,5 dBTP. Voz elevenlabs real (tiempos.json).
**Test de formato Reel/TikTok:** 7/10 (fallan: portada legible/zona segura, cierre A/B sin botones rotulados, pie tapado)

## Obligatorio (bloqueante)
1. [Portada, recorte 4:5] "TARDE: RECLAMA" llega más allá de x=960 (la línea 2 se corta). → Portada en 3 líneas cortas ("AVE TARDE:" / "RECLAMA" / "EL 50 %") o bajar `tamano` para que todo quede en x ≤ 960.
2. [3,0–4,9 s] El subtítulo de 2 líneas ("Puedes reclamar el cincuenta por") tapa el pie "AVE, Avlo, Euromed, Intercity · Renfe" (dato del guion) y roza el crédito de la foto. → Subir el pie/crédito (y menor) o `subDy` mayor en ese tramo para que quede ≥ 20 px libre.
3. [0–4,9 s] El círculo conector del reloj tapa el "5" de "50 %" en el billete (se lee "0 %"). → Separar reloj y billete (x del billete +40) o quitar el conector.
4. [28,2–32,5 s] Cierre: el billete A/B sale vacío, con `etiquetaA/B` en blanco; el guion pide dos botones A/B (reclamar / dejarlo pasar). → Rellenar etiquetas "A · RECLAMAR" / "B · LO DEJO" y que el billete vuelva entero.

## Formato Reel/TikTok
1. [31,4–32,5 s] Cola tras la última palabra (fin 32,0 s) de solo 0,55 s → ampliar a voz + 1,5 s.

## Recomendado
1. [8,5 y 23,27 s] Avisos BORDE de comprobar.mjs: falsos positivos. Son solo cambios de escena (fotogramas casi vacíos con la pastilla de subtítulos en x ≤ 960); no cruza nada. Confirmado en tira de fotogramas.
2. Tercio inferior vacío en escenas 2–6 (rótulo arriba, gráfico en y 600–1100).

## Lo que funciona bien
- Rótulos y notas literales al guion (comprobado con escenas.json); sin errata ni opinión; atribución "Según Renfe" bien puesta.
- Gancho con reloj + billete partido desde el fotograma 0; semáforo y plazo claros sin sonido.
- Audio en rango, 1080×1920, sin huecos > 3 s.

# Revisión de vídeo · 130-indulto-garcia-ortiz · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264 + AAC · 67,1 s · -14,1 LUFS · -1,4 dBTP (voz ElevenLabs, no provisional)
**Test de formato Reel/TikTok:** 9/10 (falla el 7: rótulo de puerta ilegible)

## Obligatorio (bloqueante) · lista cerrada, todo en `videos/remotion/src/componentes/Indulto130.tsx`
1. [00:49–00:59] El tramo "1 MES" se rellena entero en tinta mientras suena "sigue en vigor": parece ya cumplido, y a 26-12 acababa de empezar. En `Barra`, modo 'mes' (línea 84), ancho = `(AN / 24) * 0.1 * Math.min(1, t / dur)` (como máximo 3 de 30 días). El resto queda en mostaza.
2. [00:30–00:32] "PARCIAL" encoge a unos 32 px al abrirse la puerta, justo en el dato clave. En `Puerta`, dejar el cartel fijo en el marco, fuera de la hoja que se abre: rect x+30, y+55, 360×96; texto en x+W/2, a 64 px, igual en las dos puertas (también "SÍ" y "NO", a 72 px).
3. [00:12–00:15] Un punto negro recorre en bucle el segundo año de la barra (línea 83): parece un marcador de "hoy" que llega a 2027. Quitarlo. Para mantener el movimiento, pulso de opacidad (0,75–1) en el tramo mostaza.

## Comprobado y correcto
- Rótulos y sello iguales al guion. Los 2 avisos LITERAL de `comprobar.mjs` son créditos de foto y se aceptan.
- Gancho con foto real y titular grande desde el fotograma 0; sin huecos > 1,8 s; nada relevante más allá de x = 960; sincronía y cola de cierre bien.

## Recomendado (no condiciona la aprobación)
1. [00:15–00:19] y [00:45–00:47] Una sola tarjeta y media pantalla vacía: centrarla y que baje al entrar la segunda.
2. [00:00–00:05] y portada: el busto muestra los cortes rectos del recorte abajo y a la derecha; ampliar el degradado.

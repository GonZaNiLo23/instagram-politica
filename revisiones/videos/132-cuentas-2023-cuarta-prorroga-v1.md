# Revisión de vídeo · 132-cuentas-2023-cuarta-prorroga · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 69,97 s · -14,1 LUFS · -1,4 dBTP · ElevenLabs, sin silencios > 0,6 s
**Test de formato Reel/TikTok:** 9/10 (criterio fallado: 7, rótulo de la silla pegado al borde y sello sobre la carpeta)

## Obligatorio (bloqueante)
1. [20,5–31,7] La foto F2 (CC BY-SA 2.0) sale sin crédito. En `_generar-escenas.mjs`, escena b4, sustituir `pie('Alegría, …', {sobre: 'oscuro'})` por `{tipo: 'notas', lineas: ['Imagen de archivo · JJ Merelo · CC BY-SA 2.0', 'Alegría, 25\u20113\u20112025 · Gamarra, 14\u20115\u20112026'], en: 0.05, tamano: 36, sobre: 'oscuro'}`. El aviso LITERAL resultante queda justificado.
2. [60–61,8] "PRÓXIMO GOBIERNO" empieza en x≈15. En `Cuentas132.tsx`, `Relevo132`: `translate(270 840)` → `translate(340 840)`.
3. [58,4–60] El sello "NO PUEDE" tapa "PROYECTO 2027". Mismo componente: `translate(20 25) rotate(-12)` → `translate(20 240) rotate(-12)`; comprobar que no toca la pastilla de subtítulos al entrar.

## Recomendado
1. [60–61,8] La carpeta se aleja hacia la derecha y no llega a la silla (el guion dice "pasa a una silla vacía"): acabar sobre el asiento.
2. [0–3,9, portada y cierre] La mujer del fondo, arriba a la izquierda, queda sin pixelar (pequeña y desenfocada).
3. [20,5–31,7] En las tarjetas, centrar también "GOBIERNO:" y "PP:" o alinear todo a la izquierda.

## Lo que funciona bien
- Gancho: foto real, texto grande desde el fotograma 0 y carpeta antes de 1,5 s, sin tapar la cara.
- Rótulos y pies literales; sincronía anclada a `tiempos.json`; sin huecos > 2 s (la cola del cierre se mueve).
- Sellos 2024–2027, plazo del 1-OCT y calendario se entienden sin sonido; tarjetas de posturas equilibradas.
- Avisos BORDE: fotos a pantalla completa (falsos). LITERAL del crédito de F1: justificado.

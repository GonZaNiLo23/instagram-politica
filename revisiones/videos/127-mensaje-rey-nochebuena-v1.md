# Revisión de vídeo · 127-mensaje-rey-nochebuena · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 73,0 s · -14,1 LUFS · pico -1,4 dBTP · voz ElevenLabs no provisional · sin huecos > 1,9 s
**Test de formato Reel/TikTok:** 8/10 (fallados: 2, sin sonido el reloj contradice la idea; 7, rótulos de iconos desbordados)

Lista cerrada; todo en `videos/remotion/src/componentes/Rey127.tsx`.

## Obligatorio (bloqueante)
1. [00:06–00:10 y 00:58–01:02] `C.coral` no existe en `tema.ts`: no se dibujan el aspa del choque "NOMBRAR"/"CONGRESO" (línea 77) ni el tachado de "VOTO 1" (línea 295). → Usar `C.teja` en las dos.
2. [00:56–01:03] El reloj sigue avanzando mientras la voz dice "Sin candidato no hay votación… y sin votación, no hay cuenta atrás". En silencio se entiende lo contrario. → En `Plazo127`, entre `sinEn` y `agotaEn` la aguja y el sector vuelven a 0 y se quedan parados, con "VOTO 1" tachado y las barras de pausa visibles (pulsando). En `agotaEn` arranca de 0 a 360 hasta `elecEn`. Por ejemplo, `ang = 60*rampa(votoEn+0.2, sinEn)*(1-eo(t,sinEn,0.4)) + 360*eo(t,agotaEn,elecEn-agotaEn)`, y la opacidad de las pausas `max(1-g, no)`.
3. [00:06–00:10] "CONGRESO" (56 px) se sale de la puerta: las letras crema de los extremos desaparecen sobre el fondo crema. → `s={48}`. "NOMBRAR" también rebasa su ficha → `s={46}`.

## Recomendado
1. [00:01–00:05, cierre y portada] Las patas de la silla se meten en "PRÓXIMO". → `Silla y={880}` (línea de `Silla x={780} y={900}`).

## Avisos de comprobar.mjs
- 2 LITERAL: son los créditos "Imagen de archivo · autor · licencia"; correctos.
- 15 BORDE (10–20 s): foto del hemiciclo a pantalla completa; falsos positivos.

## Lo que funciona bien
- Gancho desde el fotograma 0 con cara real y rótulo grande; portada legible.
- Rótulos fieles al guion, recorrido de cuatro paradas y hemiciclo hasta 176 claros, créditos visibles.

# Revisión de vídeo · 103-eta-reino-unido · vuelta 2
**Veredicto:** CAMBIOS (menor)  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 33,63 s · -14,2 LUFS · -1,5 dBTP. Voz real (elevenlabs, provisional=false). comprobar.mjs: OK.
**Test de formato Reel/TikTok:** 9/10 (falla: cierre con cola de solo ~0,35 s)

## Obligatorio (bloqueante)
Ninguno. El bloqueante de v1 (gancho a x>960) está corregido: el gancho a 100 px termina en x≈820, comprobado con drawbox x=960.

## Formato Reel/TikTok
1. [33,3–33,6] La duración bajó de 34,23 a 33,63 s y la última palabra acaba en 33,28 s: la cola es ≈ 0,35 s (en v1 era 0,95 s; la recomendación es voz + 1,5 s). El cierre se corta casi con la última palabra. → `duracion` ≈ 34,8 s y alargar `fin` de la última escena.
2. Tercio inferior (y > 1100) aún vacío en varias escenas (gancho, calendario, viajeros), solo con subtítulos y nota pequeña. Se subió el icono (y 980–1020), pero no se llena. Recomendado, no bloqueante.

## Recomendado
1. Mantener el cierre con "Síguenos" y "Fuentes en la descripción".

## Lo que funciona bien
- Corregido de v1: gancho dentro de zona segura; calendario "DICIEMBRE 14–20" con etiqueta EJEMPLO desde su primer fotograma (hay un `ejemploEta` nuevo).
- Rótulos y notas literales al guion, lectura, quietud, bordes y subtítulos OK según comprobar.mjs. Sincronía sin cambios respecto a v1.
- Test sin sonido: se entiende (pasaporte, DENEGADO, 4 × 20 £ = 80 £, margen o última hora).
- Tramos sin cambios (escenas 3–5 salvo la posición de iconos) conservan la valoración de v1.

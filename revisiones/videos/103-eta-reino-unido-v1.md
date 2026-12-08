# Revisión de vídeo · 103-eta-reino-unido · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 34,2 s · -14,1 LUFS · -1,4 dBTP. Voz real (elevenlabs, provisional=false). comprobar.mjs: OK.
**Test de formato Reel/TikTok:** 8/10 (fallan: zonas seguras del gancho; cierre con cola ~0,95 s y tercio inferior vacío en varias escenas)

## Obligatorio (bloqueante)
1. [00:00–05:42] Gancho "SIN PERMISO, NO EMBARCAS" a 120 px: "EMBARCAS" llega a x≈1045 y la coma de la 1.ª línea a x≈985 (zona segura x ≤ 960). comprobar.mjs no lo avisa. → Bajar `tamano` del gancho a 100–104 px o partir en 3 líneas ("SIN PERMISO," / "NO" / "EMBARCAS"); comprobar con drawbox x=960.

## Formato Reel/TikTok
1. [00:12–00:18] Calendario con "DICIEMBRE 14–20" sin marca de ejemplo: parece fecha real. → Añadir etiqueta EJEMPLO o usar casillas sin mes.
2. [varias escenas] Contenido compacto arriba, tercio inferior (y > 1100) vacío salvo subtítulos. → Bajar/ampliar iconos.
3. [33,3–34,2] Cola tras la última palabra ≈ 0,95 s (voz + 1,5 s recomendado).

## Recomendado
1. Escena 3: la etiqueta EJEMPLO está bien, pero el guion pide "(cálculo propio, sin reembolso)" y consta; correcto.

## Lo que funciona bien
- Rótulos y notas literales al guion; lectura y quietud OK; sincronía voz–tiempos correcta.
- Gancho claro con cifra 20 £ rápida; test sin sonido: se entiende (pasaporte, 20 £, 2 años, 4×20, excepciones).
- Cierre A/B con CTA "Síguenos" y 📌 de fuentes.

# Revisión de vídeo · 119-mesa-congreso-186 · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 74,17 s · -14,1 LUFS · pico -1,0 dBTP · voz elevenlabs real (no provisional) · último `fin` de voz 72,72 s (cola 1,45 s)
**Test de formato Reel/TikTok:** 8/10 (fallan: gancho con cifra/golpe sin hacer y texto fuera de zona; cierre sin botones A/B del guion)

## Obligatorio (bloqueante)
1. [00:00–05:30] El gancho "186 DIPUTADOS" (tamano 108) llega a x≈985 en la línea 1 (la S cruza 960; BORDE 0,23–5,1 s) → bajar `tamano` a ≈ 96 o partir en "186 / DIPUTADOS NO / ASEGURAN TODA LA MESA" en escena 1 de `escenas.json` (componente `gancho`), verificando con drawbox x=960.
2. [00:00–01:00] Falta el contador 0→186 en 1 s (golpe de cifra) que pide el guion: no hay ningún elemento animado hasta 0,5 s, y las nueve fichas no entran hasta 3,56 s (guion: en "toda la Mesa", ~2,4 s). → añadir `contador` 0→186 desde el fotograma 0 (o equivalente) y adelantar `fichasMesa` (`en` 3,56 → ≈ 2,4). Hoy el primer segundo es solo zoom lento + subtítulo.
3. [00:00–05:30] La pastilla de subtítulos de 2 líneas ("Ciento ochenta y seis diputados.") toca el pie "Fuente: escrutinio 29-N…" y los tres bloques de pie/crédito se apilan en 4 líneas → subir el pie o fusionar con el crédito; ≥ 20 px de aire entre pastilla y pie.
4. [01:00–01:11] Cierre: faltan los dos botones A/B "Repartida entre grupos" / "Para quien tiene mayoría" del guion (escena 11 solo tiene rótulo + fichas; escena 12 `cierre`). Añadir o declararlo al coordinador para actualizar el guion. Además el cierre dura 3,3 s (guion: 4 s).

## Formato Reel/TikTok
1. [00:52–01:03] Escena 4 (2023): la última ficha turquesa queda pegada a x≈960 (BORDE 59,2–59,5 s) → estrechar la fila 20 px o centrarla.
2. [02:03–02:21, 03:00–03:40] Tercio inferior vacío (y 1000–1200) en las escenas de barras/fichas: subir los subtítulos no es posible, pero se puede agrandar los gráficos.
3. Pie "…Diario de Sesiones, 17-8-2023" parte la fecha en dos líneas → usar guion no separable "17‑8‑2023" o acortar el pie.

## Recomendado
1. [00:05–00:10] El hemiciclo de 350 puntos entra a la izquierda y ocupa ~1/3 del ancho en la entrada: centrarlo y ampliarlo.

## Lo que funciona bien
- Imagen real (hemiciclo F1) desde el fotograma 0 con gancho grande y pastilla de subtítulos legible; 74 s (dentro de 50–80 s); sin huecos > 2,3 s (0,001 detecta movimiento desde 0,5 s).
- Audio -14,1 LUFS / -1,0 dBTP, voz real, cola 1,45 s; literales de rótulos y pies coinciden con el guion (comprobar.mjs sin avisos de literalidad ni lectura).
- Etiqueta EJEMPLO fija en la papeleta; sello DATO solo sobre la cifra legal; colores neutros, sin opinión ni burlas; crédito CC BY-SA visible en foto.
- Test sin sonido: se entiende (186 no asegura la Mesa → 176 → cuenta 71/350 → 186 = 93+93 → 5 de 9).

Notas de método: revisado con control-N.png (6) + 2 tiras de frames + comprobar + loudnorm; BORDE 42,37 y 52,63 s = cambios de escena (falso positivo); 62,9–70,8 s: rótulos x≤960, OK. Pronunciación validada solo en `voz.txt`.

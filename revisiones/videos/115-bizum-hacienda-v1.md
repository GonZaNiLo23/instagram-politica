# Revisión de vídeo · 115-bizum-hacienda · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 32,9 s · -14,1 LUFS · pico -1,5 dBTP · voz ElevenLabs real (provisional=false); cola de cierre 1,46 s
**Test de formato Reel/TikTok:** 7/10 (criterios fallados: texto dentro de zona segura en el gancho, tercio inferior vacío, ritmo de lectura en 2b)

## Obligatorio (bloqueante)
1. [00:00–05:02 y portada] El gancho "ENTRE AMIGOS: FUERA DEL AVISO MENSUAL" (96 px, 3 líneas) llega a x≈1020: la "O" de "AVISO" cruza x=960. → Bajar `tamano` del gancho a ≈ 84 o forzar el salto de línea ("ENTRE AMIGOS:" / "FUERA DEL" / "AVISO MENSUAL") para que todo quede en x ≤ 960. Aplicar igual a `portada.escenas[0]` (mismo texto a 96 px).
2. [11:02–13:50] Escena 2b: 8 palabras de rótulo ("Desde febrero de 2026" + "Entidades financieras → Agencia Tributaria") en 2,48 s; hacen falta ≥ 2,67 s con el segundo rótulo entrando a 0,5 s (solo 1,98 s para 4 palabras + flecha). → Alargar la escena 2b a ≥ 3,2 s (restar de la escena 2 o 3, que tienen holgura) o meter el segundo rótulo con `en` 0,05 y mantener la sincronía con la voz ("Lo hacen cada mes desde febrero", 12,8 s).

## Formato Reel/TikTok
1. [todo el vídeo] Contenido concentrado entre y≈250 y 1150; el tercio inferior queda vacío salvo subtítulos y notas. → Subir tamaño de los gráficos (círculos, calendario, línea de tiempo) o bajarlos ≈ 100 px sin invadir y 1200.
2. [18:54–26:14] Etiquetas "BOE" y "primer envío" de la línea de tiempo (≈ 24 px) y "ABR 2025 / FEB 2026" (≈ 30 px) son pequeñas. → ≥ 40 px.
3. [05:02–11:02] Sello DATO tapa parte de "AMIGO" (círculo gris) en reposo. → Moverlo a la derecha/arriba (x ≈ 830, y ≈ 700) sin cruzar x=960.

## Recomendado
1. [05:03] Aviso BORDE de comprobar.mjs (5,03–5,07 s) = cambio de escena (falso positivo; gancho de v1 ya señalado arriba).
2. Textos de `escenas.json` comprobados contra el guion: literales correctos (rótulos, notas, fuente y cierre). Cierre "¿BIZUM O EFECTIVO?" + A/B + "Síguenos" presente.

## Lo que funciona bien
- Gancho desde el fotograma 0 con cambio visual (tercer círculo "AUTÓNOMO"); idea única clara y test sin sonido comprensible.
- Audio en rango, voz real, subtítulos sincronizados; cierre con pregunta A/B y bucle visual con el gancho.
- Sin opinión, sin logos de bancos, sellos DATO solo sobre lo que cita la fuente.

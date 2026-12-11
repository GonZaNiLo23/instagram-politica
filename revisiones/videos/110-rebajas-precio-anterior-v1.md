# Revisión de vídeo · 110-rebajas-precio-anterior · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 34,67 s · -14,2 LUFS · pico -1,2 dBTP. Voz real (elevenlabs, provisional=false). comprobar.mjs: OK (literalidad, lectura, borde, quietud, franja de subtítulos). Sin huecos > 2,5 s (select 0,001).
**Test de formato Reel/TikTok:** 8/10 (criterios flojos: tercio inferior vacío / densidad visual y legibilidad del bloque 2; cola de cierre corta)

## Obligatorio (bloqueante)
Ninguno de datos: rótulos, cifras (30 días, 80 €/60 €, art. 20, 20.1, 63.1, CEC 3-1-2025) y EJEMPLO coinciden con el guion aprobado; el gráfico no manipula (ejemplo marcado desde el primer fotograma).

## Formato Reel/TikTok (a corregir en v2)
1. [4,6–9,4 s] Los dos rótulos ("El menor de los 30 días previos" + "Productos idénticos") se apilan sin separación y se leen como un párrafo de 3 líneas; "Productos idénticos" (y=600, entra a 2,3 s) queda a ~50 px de la etiqueta "100 €", y esta toca el eje Y → baja `seriePre` a y≈1060 o sube `rotulo` 2 y deja ≥ 40 px de aire; separa la etiqueta del eje.
2. [toda la pieza] Contenido y gráficos terminan hacia y≈1150 y quedan unos 400 px vacíos sobre la pastilla de subtítulos (escenas 2b, 4, 5): baja/escala la serie, las cajas 80 €/60 € y el mapa (esc 0,33 → ~0,40) para llenar la zona 700–1200.
3. [cola] Voz termina a 34,0 s y el vídeo a 34,65 s: cola de 0,65 s. Alarga `duracion` a voz + 1,5 s (≈ 35,5 s).
4. [1,6–4,4 s] Gancho en 3 líneas de 140 px: llega bien a x≈930 con el sello, sin cruzar 960; sin cambios (solo comprobar que sigue así tras recolocar).

## Recomendado
1. [4,6–9,4 s] Que la línea punteada del 80 € no atraviese la etiqueta de valor en ninguna fase (ahora roza el "80 €").
2. Cierre: "Fuentes en la descripción" añadido por el generador y no está en el guion; aceptable, avisar para incluirlo en el guion/post.
3. Portada: el gancho dice "PRECIO ANTERIOR: 30 DÍAS" (no hay sección Portada en el guion aprobado): confirmar con el coordinador.

## Lo que funciona bien
- Gancho con cifra 30 y regla animada desde el fotograma 0; idea única clara y entendible sin sonido.
- Ritmo constante, sin huecos; audio dentro de rango y sincronía voz-subtítulos correcta (tiempos.json real).
- Sin objetos de tienda ni marcas, sin opinión; fuentes citadas (BOE art. 20, CEC-España 3-1-2025); cierre A/B enlaza con la regla del gancho.
- Mapa con Canarias y 17 comunidades que se iluminan; tique con check legible.
Nota: la voz no se escuchó; pronunciación comprobada solo en voz.txt.

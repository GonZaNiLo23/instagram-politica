# Revisión de vídeo · 117-votos-sin-escano · vuelta 2
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** MP4 no accesible en la nube (release "listos" devuelve 403). Sin ffprobe/silencedetect/select propios. Por datos del coordinador: 74,3 s, -14,1 LUFS; voz real elevenlabs (tiempos.json, provisional=false), última palabra 73,12 s (cola ≈ 1,2 s). Revisado sobre escenas.json, portada.png y control-1..6.png.
**Test de formato Reel/TikTok:** 8/10 (criterios flojos: idea visual sostenida en tercio inferior vacío; ritmo de 58,1–66,3 s no verificable; legibilidad de gráficos)

## Obligatorio (bloqueante)
1. [26,8–29,9 s, escena Madrid; control-3] La línea discontinua del 3 % corta "1,49 %" (el símbolo % queda atravesado) -> mover la etiqueta de valor a la izquierda de la línea o poner la línea detrás con fondo crema en la etiqueta.
2. [29,9–32,5 s; control-3] El sello DATO tapa el final de la barra de Las Palmas y su etiqueta de valor (2,85 %) -> bajar/mover el sello a y≥1000 fuera del gráfico o a la derecha, sin tapar barra ni cifra (regla 4).
3. [~34–41 s, escena "Con el 3 %, tampoco"; control-4] La línea 60.545 atraviesa "CC LAS PALMAS" y el marcador amarillo se superpone a la última letra; la línea cruza también "SALF LAS PALMAS" -> etiquetas de fila con ancho ≤ 600 px o línea de referencia con la etiqueta fuera de las filas (regla 14: ninguna etiqueta de valor cruzada por línea de referencia). Nota: control-4 muestra la escena de 41,7 s ("69.624 → 1 diputado") con las barras de la escena anterior; confirmar que el marcador no tapa texto en el reposo.
4. [51,5–52,5 s] Literal: "SALF 462.618 > JUNTS 428.895" del guion quedó "SALF > JUNTS" (1 s). Se acepta la justificación del coordinador SOLO si las cifras 462.618 y 428.895 están visibles en las barras desde 0,3/0,6 s (lo están en escenas.json: en 0,3 y 0,6). Sin cambio exigido; queda constancia.

## Formato Reel/TikTok
1. [0–2,8 s] Gancho: foto real + "+460.000 VOTOS" (150 px) desde el fotograma 0, pero "0 DIPUTADOS" entra a 2,77 s: los 2 primeros segundos solo cuentan una mitad del contraste -> adelantar `en` del gancho a ≤ 1,2 s (tras la cuenta del contador) para que la frase completa esté antes de 2 s. Portada OK (x ≤ 955, crédito visible).
2. [58,1–66,3 s] 8,2 s con un solo rótulo "Concentrado vs. repartido" y mapa sin evento: comprueba (select 0,004) que hay movimiento cada ≤ 2 s (puntitos SALF/CC); si no, añadir hitos. No verificable sin el MP4.
3. Tercio inferior (y > 1250) vacío en toda la pieza salvo subtítulos: bajar un poco los gráficos o agrandar mapa/barras.

## Recomendado
1. Cierre: añadir hueco de ≥ 1,5 s tras la voz (hoy ≈ 1,2 s).
2. Confirmar en el MP4 real (no en control) los puntos 1–3 y los fundidos entre escenas con rótulo.

## Lo que funciona bien
- Literalidad del resto de rótulos y pies conforme al guion aprobado; sin opinión ni burlas; imagen con crédito CC BY-SA visible.
- Voz real, sin partes provisionales; tiempos de lectura ≥ palabras÷3 en todas las escenas (mínimo 1,7 s para 5 palabras).
- Idea única y clara sin sonido (votos concentrados vs. repartidos), A/B de cierre bien colocado (x ≤ 960).

# Revisión de vídeo · 120-feijoo-sin-plazo-investidura · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 71,6 s · -14,1 LUFS · pico -1,3 dBTP · voz ElevenLabs real (provisional=false) · cola de cierre 2,2 s
**Test de formato Reel/TikTok:** 8/10 (fallan: texto en zona segura y legibilidad en el gancho; tercio inferior sin uso)

## Obligatorio (bloqueante)
1. [00:00–00:05] Los dos ganchos cruzan x=960: "¿CUÁNDO HABRÁ" llega a x≈1030 (0–1,9 s) y "CONSTITUCIÓN" a x≈1060 (1,9–4,8 s). Es el aviso BORDE real. → En escena 1, gancho 1: `tamano` 100→84 y partir en 2 líneas "¿CUÁNDO HABRÁ / PRESIDENTE?" con el ancho máximo ≤ 880 px (x 100–960); gancho 2: `tamano` 96→80 en 3 líneas "LA CONSTITUCIÓN / NO PONE PLAZO / PARA VOTARLO". Comprobar con drawbox x=960 en 0,5 s y 2,5 s.
2. [00:56–01:03] El sello "PREVISIÓN, NO FECHA" (x 620, y 615, `en` 9,44) tapa la barra y la etiqueta "hasta 6-ENE" (dato de Feijóo). → Moverlo a y≈1230–1250 sin tocar la pastilla de subtítulos (queda libre entre "PLENO ?" y el pie) o ponerlo a x≈560, y 1330, y verificar en el fotograma de reposo y en la entrada que no cubre ninguna etiqueta.
3. [01:04–01:07] Cierre: la hoja de calendario (x 540, y 1020, 300×160) toca el botón B y su "?" cruza el mes (ENE/FEB/MAR/ABR tachados por el "?"). → Bajar la hoja a y≈1090 (≥ 40 px bajo el botón B, por encima de la pastilla) o quitarla del cierre; si se queda, `dia` vacío o "?" fuera del texto del mes.

## Formato Reel/TikTok
1. [00:11–01:03] Escenas de contenido terminan en y≈1250 y el pie en y≈1470: el tercio inferior está vacío en la mayoría. → Subir el tamaño de hemiciclo/filas o bajar el bloque central ≈ 120 px (sin pisar subtítulos y≈1150–1320).
2. [00:56] "PLENO ?" queda a ≈ 18 px de la pastilla de subtítulos → dejar ≥ 40 px (subir `sinFechaP` y 1075→1040).

## Recomendado
1. Escena 2b: el guion pedía rótulo con nombre en F2 ("Feijóo") y "Foto de archivo"; el rótulo es "FEIJÓO: ACUERDO CON VOX PARA EL 23-12" (literal OK) y el crédito lleva "Foto de archivo": válido.
2. El pie de crédito de F2 (2 líneas) llega a y≈1487: justo en el límite 1490; acortar a "Foto de archivo · EPP · CC BY 2.0 · Wikimedia Commons" (una línea).

## Lo que funciona bien
- Gancho con imagen real (hemiciclo) y gancho grande desde el fotograma 0; calendario que pasa hojas cada 1,3 s; sin huecos > 2 s.
- Rótulos de escenas.json iguales al guion aprobado (rótulos, pies y fechas); voz real, sincronía y audio correctos.
- Cierre con botones A/B "Plazo máximo" / "Dejarlo abierto", pregunta y tarjeta "Síguenos / Fuentes en la descripción"; subtítulos de 2 líneas con ≈ 95 px de aire sobre los créditos (F1).
- Duración 71,6 s (pieza trabajada ≥ 50 s). Datos sin opinión. Fotos con crédito y licencia libre.

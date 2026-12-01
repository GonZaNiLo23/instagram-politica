# Revisión de vídeo · 089-festivos-2027 · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: generador-video
**Técnica:** 1080×1920 · 30 fps · H.264+AAC · 35,7 s · -14,2 LUFS · pico -1,5 dBTP. Voz real (elevenlabs, provisional=false). Sin huecos > 2,5 s (select 0,001; último cambio 34,8 s).
**Test de formato Reel/TikTok:** 8/10 (criterios flojos: zona inferior vacía; rótulo partido con palabra huérfana)

## Obligatorio (bloqueante)
1. [17,3–21,0] El rótulo "NO SUSTITUIBLES POR LAS CCAA" (escena 3, `rotulo` con `en` 3,25) parte en "NO" / "SUSTITUIBLES POR LAS CCAA" y la 2.ª línea llega a x≈1013 (> 960, fuera de zona segura; lo marca comprobar.mjs BORDE 17,43–18,13). Corrección: partir el texto en dos líneas equilibradas, "NO SUSTITUIBLES" / "POR LAS CCAA", manteniendo 64 px (si el componente no admite salto manual, texto con salto explícito o `maxAncho` ≤ 860).

## Formato Reel/TikTok
1. [todo el vídeo] Contenido entre y≈330 y 1250; el tercio inferior (bajo los subtítulos) queda vacío → bajar `calFest`/`fichasFest`/`mapaPuente` unos 60–80 px o ampliarlos (sin pasar de la franja de subtítulos).
2. [21,1–35] Aviso BORDE a 21,07 s: es el cambio de escena (tarjetas/fichas); en reposo todo ≤ 960 (verificado en fotograma a 24,5 s). Sin acción.

## Recomendado
1. [24,5–28] Los dos sábados (1 MAY y 25 DIC) se tachan en rojo según el guion; compruebo que el tachado no tapa la cifra en reposo (control-5 lo muestra con tachón sobre "1" y "25"): reducir grosor o dejar visible el número.

## Lo que funciona bien
- Literalidad: rótulos, pies y notas ("Fuente: BOE 13‑10‑2026", "Salvo convenio o fiesta propia", "Fuente: BOE; calendario 2027") coinciden con el guion aprobado; gancho "1 DÍA → 5 LIBRES" visible desde el fotograma 0.
- Sincronía: rótulos entran en la palabra de voz (LUN 6 a 5,87 s con "Seis" 5,92; MAR 7 a 10,51 con "Pide" 10,56; VALE a 14,11 con "Si" 14,16; 8 NO SUST. a 21,11 con "De" 21,16; 1 MAYO a 25,55 con "El uno" 25,6).
- Lectura ≥ palabras÷3 en todos los rótulos; calendario/fichas claros, test sin sonido se entiende; cierre con pregunta y "Fuentes en la descripción".
- Fechas verificadas: 6 dic 2027 lunes, 8 dic miércoles, 1 may y 25 dic sábados.

# Informe de rendimiento 2026-12-23 (miércoles)

**Fuente:** `publicado/metricas-api/2026-12-23.json`, leído a las 07:39 UTC (08:39 Madrid); 226 Reels (+3 frente a ayer; el FEED no se registra). **TikTok no está en la API: n/d.** Retención a 3 s, % visto y seguidores ganados por pieza: n/d (`follows` = null). No se estima nada.

## Resumen
- **Qué funciona:** **se reanuda la publicación en Instagram: 125 (Diputación Permanente, Reel 75 s) salió el 22-12 a las 19:04** tras cinco fallos seguidos; el recodificado a yuv420p parece haber arreglado la subida (n = 1). Arranca en 159 visual. y 20,9 s a 13 h, en línea con 117 y 119 a la misma edad. 119 sigue siendo la única pieza reciente por encima de la mediana de octubre (1.890 visual., 35,0 s).
- **Qué no funciona:** los dos Al minuto del 22-12 (Rufián 149, Abascal 150 visual.) quedan en la mediana de la cuenta (154) con 0 guardados y 0 compartidos; sin conversión: 0 seguidores atribuibles.
- **Qué probar:** confirmar hoy a las 19:00 que 126 también sale (n = 2) y fijar el recodificado en `render.mjs`; seguir con Reels de 60–80 s con dato institucional.

## Seguidores
- Instagram: **75** (API), **+2 en 24 h** (73 → 75) y +4 en 7 días (71 el 16-12 → 75). Desde el 25-10 (23): +52 en 59 días ≈ 0,9/día. La subida de hoy no se puede atribuir a ninguna pieza (`follows` = null).
- TikTok: n/d (último dato: 40 el 27-10). Suma no calculable.
- Hito 50.000 (vencido el 7-12): no alcanzado; alerta de estrategia vigente. Con ≈ 0,9/día el 100.000 provisional (4-1) es inalcanzable.

## Piezas recientes (Instagram)
| Pieza | Edad | Visual. | T. medio | Guard.+comp. | Likes | Coment. |
|---|---|---|---|---|---|---|
| 125 Diputación Permanente, 75 s (22-12 19:04) | 13 h | 159 | 20,9 s | 1+0 | 0 | 0 |
| am-Abascal acuerdo programático con el PP (22-12 17:00) | 15 h | 150 | 9,6 s | 0+0 | 1 | 0 |
| am-Rufián «la izquierda no sabe cómo funciona el poder» (22-12 13:00) | 20 h | 149 | 12,6 s | 0+0 | 0 | 0 |
| am-Alvise financiación SALF (18-12 17:00) | 112 h | 113 | 7,0 s | 0+0 | 0 | 1 |
| 120 sin plazo de investidura (17-12 19:00) | 134 h | 136 | 9,1 s | 0+0 | 0 | 0 |
| **119 Mesa del Congreso, 75 s (16-12 19:00)** | 158 h | **1.890** | **35,0 s** | 2+0 | 18 | 0 |

Total de los 226 Reels: 95.119 visual.; mediana 154; guardados+compartidos 392 (+1, de 125). Guardados+compartidos por 1.000 visual. de 125: 6,3 (n = 1, un solo guardado). Semana 16–22-12: 6 Reels nuevos, 2.597 visual. (1.890 son de 119).

## Comparación con el historial (regla del 14-12)
Mediana de octubre 1.027; 30.ª mejor ≈ 675. Ninguna pieza nueva del 22-12 supera 500 a 13–20 h: ni 125 ni los Al minuto se presentan como patrón; 125 se valorará a 48 h (a mediodía del 24-12). Sin duplicados nuevos.

## Recomendaciones
1. Verificar a las 19:00 que 126 sale en IG; si sí, el fallo era el formato del mp4 y hay que dejarlo fijado en `render.mjs` (n = 2).
2. Medir 125 a 48 h antes de decidir si repite el patrón de 117/119 (Reel 75 s, dato institucional y cifra en la primera frase; indicio con n = 2).
3. Los Al minuto de política en directo (Rufián, Abascal, Alvise) rinden 110–150 visual. con 7–13 s: sin guardados; no se esperan seguidores de ellos (n = 3 recientes, indicio).
4. Recalibrar hitos con la persona usuaria (≈ 0,9 seguidores/día): el cuello de botella es alcance y conversión.

## Lecciones de las métricas
Sin regla nueva en `feedback/`: sin patrón repetido con n ≥ 3 coherente.

## Alertas
- 121, 122, 123, 124 y am-vox-mesas siguen sin Reel en IG (fallos de procesamiento); 125 sí salió.
- Seguidores IG +2 en el día sin pieza que lo explique; hito 50.000 vencido: IG 75; TikTok sin datos desde el 27-10.

# Informe de rendimiento 2026-12-22 (martes)

**Fuente:** `publicado/metricas-api/2026-12-22.json`, leído a las 07:41 UTC (08:41 Madrid); 223 Reels (sin piezas nuevas frente a ayer; el FEED no se registra). **TikTok no está en la API: n/d.** Retención a 3 s, % visto y seguidores ganados por pieza: n/d (`follows` = null). No se estima nada.

## Resumen
- **Qué funciona:** **119 (Mesa del Congreso, 186 diputados, Reel 75 s) sigue en cabeza: 1.890 visual., 1.661 de alcance, 35,0 s a 134 h** (+5 en 24 h); única pieza reciente sobre la mediana de octubre (1.027).
- **Qué no funciona:** **tercer día seguido sin Reels nuevos en Instagram**: 121, 122, 123 y 124, y el Al minuto de Vox en mesas (21-12), fallaron al subir; la cuenta sigue en 73 seguidores.
- **Qué probar:** comprobar a las 19:00 de hoy si 125 (recodificado a yuv420p) sale bien en IG; si sí, el fallo era el formato del mp4 y hay que fijarlo en `render.mjs`.

## Seguidores
- Instagram: **73** (API), **+0** en 24 h y +2 en 7 días (71 → 73 desde el 14-12). Desde el 25-10 (23): +50 en 58 días ≈ 0,9/día.
- TikTok: n/d (último dato: 40 el 27-10). Suma no calculable.
- Hito 50.000 (vencido el 7-12): no alcanzado; alerta de estrategia vigente. El ritmo necesario para el siguiente hito (100.000 provisional el 4-1) es inalcanzable con ≈ 0,9/día.

## Piezas recientes (Instagram)
| Pieza | Edad | Visual. | T. medio | Guard.+comp. | Likes | Coment. |
|---|---|---|---|---|---|---|
| am-Alvise financiación SALF (18-12 17:00) | 88 h | 113 | 7,0 s | 0+0 | 0 | 1 |
| 120 sin plazo de investidura (17-12 19:00) | 110 h | 136 | 9,1 s | 0+0 | 0 | 0 |
| **119 Mesa del Congreso, 75 s (16-12 19:00)** | 134 h | **1.890** (1.885 ayer) | **35,0 s** | 2+0 | 18 | 0 |
| am-pensiones 2027 (15-12 21:00) | 156 h | 132 | 5,5 s | 0+0 | 1 | 0 |
| 117 votos sin escaño, 75 s (15-12 19:01) | 158 h | 353 | 19,5 s | 1+0 | 4 | 0 |

Total de los 223 Reels: 94.656 visual.; mediana 154; guardados+compartidos 391 (sin cambio). Guardados+compartidos por 1.000 visual. de 119: 1,1 (n = 1).

## Comparación con el historial (regla del 14-12)
Mediana de octubre 1.027; 30.ª mejor ≈ 675. Solo 119 supera ambos; 117, 120 y am-Alvise quedan bajo 500 y no son patrón. Sin duplicados nuevos.

## Recomendaciones
1. Prioridad: desbloquear la subida a Instagram (cinco publicaciones seguidas caídas desde el 18-12, incluido un Al minuto). Verificar el resultado de 125 hoy a las 19:00.
2. Si 125 sale, mantener Reels de 60–80 s con dato institucional y cifra en la primera frase y medirlos a 48 h (indicio con n = 2: 117 y 119).
3. Recalibrar hitos con la persona usuaria (≈ 0,9 seguidores/día): el cuello de botella es la conversión a seguidor, no solo el alcance.

## Lecciones de las métricas
Sin regla nueva en `feedback/`: sin patrón repetido con n ≥ 3 coherente.

## Alertas
- **Sin Reels nuevos desde el 18-12**: fallos de procesamiento de IG en 121, 122, 123, 124 y am-vox-mesas (según `estado/pipeline.md`; causa probable: mp4 en yuvj420p).
- 119 estabilizada, 0 seguidores atribuibles. Hito 50.000 vencido: IG 73; TikTok sin datos desde el 27-10.

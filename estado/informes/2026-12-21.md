# Informe de rendimiento 2026-12-21 (lunes)

**Fuente:** `publicado/metricas-api/2026-12-21.json`, leído a las 07:39 UTC (08:39 Madrid); 223 Reels (sin piezas nuevas frente a ayer; el FEED no se registra). **TikTok no está en la API: n/d.** Retención a 3 s, % visto y seguidores ganados por pieza: n/d (`follows` = null). No se estima nada.

## Resumen
- **Qué funciona:** **119 (Mesa del Congreso, 186 diputados, Reel 75 s) llega a 1.885 visual. y 1.658 de alcance a 110 h, con 35,0 s de tiempo medio y 18 likes**; estabilizada (+10 en 24 h). Única pieza reciente sobre la mediana de octubre (1.027).
- **Qué no funciona:** 120 (136 visual., 9,1 s) y am-Alvise financiación (113, 7,0 s) planas; **sin Reels nuevos por segundo día seguido** y **121, 122 y 123 fallaron en Instagram** (ver alertas).
- **Qué probar:** primero desbloquear la subida (123 falló pese al contenedor nuevo); después repetir el patrón de 119 (cifra en la primera frase + dato institucional, 75 s) y medirlo a 48 h.

## Seguidores
- Instagram: **73** (API), **+0** en 24 h y **+2 en la semana** (71 → 73 desde el 14-12). Desde el 25-10 (23): +50 en 57 días ≈ 0,9/día. 119 con 1.885 visual. sigue sin mover la cuenta (`follows` null: no atribuible).
- TikTok: n/d (último dato: 40 el 27-10). Suma no calculable.
- Hito 50.000 (vencido el 7-12): no alcanzado; alerta de estrategia vigente. Ritmo necesario para el siguiente hito (100.000 provisional el 4-1): inalcanzable con ≈ 0,9/día.

## Piezas recientes (Instagram)
| Pieza | Edad | Visual. | T. medio | Guard.+comp. | Likes | Coment. |
|---|---|---|---|---|---|---|
| am-Alvise financiación SALF (18-12 17:00) | 64 h | 113 | 7,0 s | 0+0 | 0 | 1 |
| 120 sin plazo de investidura (17-12 19:00) | 86 h | 136 | 9,1 s | 0+0 | 0 | 0 |
| **119 Mesa del Congreso, 75 s (16-12 19:00)** | 110 h | **1.885** (1.875 ayer) | **35,0 s** | 2+0 | 18 | 0 |
| am-pensiones 2027 (15-12 21:00) | 132 h | 132 | 5,5 s | 0+0 | 1 | 0 |
| 117 votos sin escaño, 75 s (15-12 19:01) | 134 h | 353 | 19,5 s | 1+0 | 4 | 0 |

Total de los 223 Reels: 94.651 visual.; mediana 154; guardados+compartidos 391 (sin cambio). Guardados+compartidos por 1.000 visual. de 119: 1,1 (n = 1).

## Qué viraliza (lunes; semana 14-20 dic)
7 Reels publicados en la semana, 2.887 visual. en total, mediana 136. Cuenta 71 → 73 (+2); seguidores por pieza n/d. Top 3 por visualizaciones:
1. **119** «186 diputados. Ni así tienen asegurada toda la Mesa del Congreso» — 1.885 visual., 35,0 s, Reel 75 s.
2. **117** «Más de 460.000 votos y cero diputados…» — 353 visual., 19,5 s, Reel 75 s.
3. **am-Alvise Canarias (14-12)** «Alvise Pérez, eurodiputado de SALF, pide…» — 144 visual., 11,4 s.
Lo que tienen en común 1 y 2 (n = 2, indicio): Reel de 75 s, cómo funciona una institución, cifra concreta en la primera frase y el mejor tiempo medio (19–35 s frente a 5–11 s del resto). La 3.ª es Al minuto y queda en la mediana. Seguidores ganados por pieza: sin dato, no se puede atribuir ninguno.

## Comparación con el historial (regla del 14-12)
Mediana de octubre 1.027; 30.ª mejor ≈ 675. Solo 119 supera ambos; 117 (353), 120 (136) y am-Alvise (113) quedan bajo 500 y no son patrón.

## Ranking (indicios)
- Reel 75 s con dato institucional (117, 119, 120; n = 3): 136–1.885 visual.; solo 1 de 3 supera 500.
- Al minuto recientes (n = 4): 113–144 visual., 5,5–11,4 s; sin guardados ni compartidos.
- Duplicados: sin nuevos.

## Recomendaciones
1. Arreglar la cola de Instagram antes que nada: tres Reels trabajados seguidos (121, 122, 123) sin publicar.
2. Mantener 2–3 Reels de 60–80 s con dato institucional y cifra concreta en la primera frase; compararlos a 48 h.
3. Estudiar qué hizo despegar a 119 frente a 120 (hipótesis, no dato).
4. Recalibrar hitos con la persona usuaria (≈ 0,9 seguidores/día): el cuello de botella es conversión a seguidor, no solo alcance.

## Lecciones de las métricas
Sin regla nueva en `feedback/`: sin patrón repetido con n ≥ 3 coherente.

## Alertas
- **121 (18-12), 122 (19-12) y 123 (20-12) fallaron en IG** según `estado/pipeline.md` (ProcessingFailedError / "Request processing failed"); 123 falló también con el contenedor nuevo. Tampoco hay Reels nuevos en el JSON desde el 18-12.
- 119 estabilizada en ~1.885, 0 seguidores atribuibles.
- 110, 115 y 116 sin Reel en IG. Hito 50.000 vencido: IG 73; TikTok sin datos desde el 27-10.

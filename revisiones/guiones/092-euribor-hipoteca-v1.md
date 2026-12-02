# Revisión de guion · 092-euribor-hipoteca · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: guionista
**Duración estimada:** 30,5 s (84 palabras; con los cambios propuestos, unas 87–88 palabras ≈ 32 s, dentro del flash de 88 como máximo)
**Formato:** gancho no (Verdad en duda, ver obligatorio 1; con el arreglo, 5/5) · idea única OK · duración OK

## Comprobación de datos
Hay 7 datos comprobados sin incidencias:
- Euríbor nov-2026 = 3,314 % y +1,097 puntos → nota del BdE del 01-12-2026 (fuente 1), literal.
- Euríbor nov-2025 = 2,217 % → nota del BdE del 01-12-2025 (fuente 2), literal.
- Redondeos de voz: 2,2 y 3,3 → correctos.
- Tipos del ejemplo: 2,967 % y 4,064 % (Euríbor + 0,75) → correctos.
- Cuotas de 472,50 y 531,38 (+58,88) → recalculadas por el coordinador con node (100.000 €, 300 meses).
- "Suele ser el de un mes o dos anterior" y "diferencial contratado" → Portal del Cliente Bancario (fuente 3), literal. La página dice que la escritura "indica" la fecha de referencia, así que "fija" es una paráfrasis válida.
- "Normalmente de forma anual" → Portal del Cliente Bancario (fuente 4), literal.

| Afirmación | Problema | Fuente comprobada | Nota |
|---|---|---|---|
| "Media" (VERIFICAR del guion) | Las notas del BdE no dicen "media", pero la definición oficial sí: "la media aritmética simple mensual de los valores diarios del índice de referencia euríbor®" | Circular 5/2017 del BdE, que modifica el anejo 8, apdo. 4, de la Circular 5/2012 (boe.es/eli/es/cir/2017/12/22/5) | "Media de noviembre" es correcto y se puede usar. La voz sin "media" también vale. Ver recomendado 1. |
| "La cuota pasa de 472 a 531" (bloques 1 y 3, post: "59 € más al mes que hace un año") | 531,38 es la cuota de un préstamo **nuevo** de 100.000 € a 25 años. Si la misma hipoteca se revisa un año después, quedan unos 97.260 € a 24 años y la cuota sale ≈ 529,3 € (**+56,8 €, no +59**). Presentado como "pasa de", sobrestima la subida | Cálculo de comprobación con cuota francesa (12 cuotas al 2,967 %, luego 288 meses al 4,064 %) | Es bloqueante (exactitud y Verdad del gancho). Hay dos arreglos posibles, en el obligatorio 1. |
| "472 € → 531 € · +59 €" | 472,50 redondea a 473 y 473 → 531 son 58: la resta no cuadra con lo que se ve (regla 14, el mismo caso de la 037) | Cifras del coordinador | Obligatorio 2. |
| "Ahora, tres coma tres" | 3,314 % es la media de noviembre, no el Euríbor de hoy (2 o 3 de diciembre). Además, el giro habla del Euríbor diario ("aunque baje un día") | Fuentes 1 y Circular 5/2017 | Recomendado 1. |

## Obligatorio (bloqueante)
1. **[Bloques 1 y 3, rótulos, portada y post] "Pasa de 472 a 531" no describe la revisión de una misma hipoteca.** Elige una de estas dos opciones y aplícala en todos los sitios (regla 31):
   - **A (recomendada; mantiene el +59):** compara las dos cuotas con la misma deuda pendiente.
     - Gancho: "Imagina: hipoteca variable, cien mil euros." → **"Imagina: debes cien mil euros, variable."** (6 palabras, como ahora)
     - Bloque 3: "Ejemplo: diferencial cero coma setenta y cinco, veinticinco años. La cuota pasa de cuatrocientos setenta y dos a quinientos treinta y uno." → **"Ejemplo: diferencial cero coma setenta y cinco, veinticinco años pendientes. Con el de entonces, cuatrocientos setenta y dos; con el de ahora, quinientos treinta y uno."**
     - Rótulo: "EJEMPLO: 100.000 € pendientes · 25 años por delante".
     - Post: "Hipoteca variable de 100.000 €: 59 € más al mes que hace un año" → "Por cada 100.000 € pendientes a 25 años: casi 59 € más al mes con el Euríbor de noviembre que con el de hace un año (ejemplo)". En el cuerpo, "la cuota pasaría de unos 472 € a unos 531 €" → "la cuota sería de 472,50 € con el Euríbor de noviembre de 2025 y de 531,38 € con el de noviembre de 2026".
   - **B:** mantener "pasa de", con la revisión real: 472,50 → ≈ 529,3 € (+≈ 56,8 €), recalculada con node sobre el capital pendiente tras 12 cuotas y 288 meses. Hay que cambiar el +59 en el gancho, la portada, el rótulo, el contador y el post.
2. **[Bloques 1, 3 y 5 y portada] Cuadre en pantalla (regla 14).** "472 € → 531 € · +59 €" → **"472,50 € → 531,38 € · +58,88 €"** en la ficha. En el golpe de cifra y en la portada, "+59 €" → "casi +59 €". En voz: "Cuota: casi cincuenta y nueve euros más al mes." El contador tiene que terminar en 531,38, no en 531.
3. **[Ganchos alternativos] Puntuación coherente.** Con el texto actual, al gancho elegido le corresponde Verdad = 0 (la subida real de esa hipoteca es de unos 57 €), y queda en 4/5. Con el obligatorio 1 (A o B) vuelve a 5/5: anótalo así en la tabla.

## Recomendado (máx. 3)
1. Bloque 2: "Ahora, tres coma tres." → "Este noviembre, tres coma tres." (es la media del mes; la de diciembre aún no existe). En el rótulo puedes poner "media de noviembre", que es correcto según la Circular 5/2012 del BdE (anejo 8, apdo. 4), y añadirlo a la tabla de fuentes.
2. El cálculo del 56 % de "bloque explicativo" está mal planteado. El bloque 3 es el ejemplo que resuelve el gancho, y la regla 22 dice que no se recorta. La explicación es 2b + giro, 25 de 84 palabras (30 %), así que cumple. Quita del guion la nota "si el revisor lo exige": la regla 22 pide entregarlo ya decidido.
3. Para no pasar de 88 palabras con los cambios, quita "Ojo:" del giro (−1).

# Revisión de guion · 124-mesa-de-edad-23d · vuelta 1
**Veredicto:** CAMBIOS  →  vuelve a: guionista
**Duración estimada:** 59 s a 165 pal/min (163 palabras; recuento frase a frase correcto; el guion calcula a 155 → 63 s). Dentro de 50–80 s.
**Formato:** gancho no (3/5) · idea única OK · duración OK
**Tema:** pasa (mecanismo institucional con contradicción + actor con nombre; publicación 21-12 antes de la sesión del 23-12).

## Comprobación de datos
Sin incidencias (8):
- Art. 2 RC: «presidida inicialmente por la diputada o diputado electos de mayor edad presente en la Cámara», dos más jóvenes en las Secretarías; texto modificado por la reforma de 22-7-2025 (BOE-A-2025-15844) → BOE consolidado BOE-A-1982-5196.
- Art. 3.1 (abre la sesión; lectura del RD, relación de electos y recursos contencioso-electorales) y 3.2 (elección de la Mesa «seguidamente») → ídem.
- Art. 4.1 (la Presidencia elegida presta y solicita el juramento o promesa y «declarará constituido el Congreso») → ídem.
- 23-12, a las 10:00 → RD 806/2026, art. 5 (BOE-A-2026-20742), releído hoy.
- **Edad de Asarta, 75 años: [VERIFICAR] CERRADO.** Ficha oficial del Congreso (XV Leg., codParlamentario=316): «Nacido el … Nov 14 … 1951 en Zaragoza»; Diputado por Castellón/Castelló, G.P. VOX. El 23-12-2026 tiene 75 (cumplió el 14-11). Coincide con Europa Press/Infobae («nació en Zaragoza en noviembre de 1951») y El Independiente (2019, «Nacido en Zaragoza en 1951»).
- Asarta, Vox, Castellón, presidirá la Mesa de Edad; secretarias Gómez-Caminero (Vox) y Álvarez Collada (PSOE, Asturias) → Infobae, sección agencias, 19-12 (firma visible «Newsroom Infobae»; Lanza Digital la firma Europa Press). Va atribuido: bien.
- Crédito musical = literal de `videos/musica/LICENCIAS.md`. Foto F1 ya validada en 119/120.
- Post: ≈ 1.500 caracteres en v1 (≈ 1.650 con los cambios pedidos) → muy por debajo de 2.200. **Recuento manual: en esta sesión no hay Bash, no he podido medir con node**; que lo mida el coordinador o el render antes de publicar.

| Afirmación | Problema | Fuente comprobada | Nota |
|---|---|---|---|
| «El miércoles veintitrés, a las diez, se constituyen las Cortes. El artículo dos del Reglamento del Congreso lo fija.» | El art. 2 no fija ni el día ni la hora: los fija el RD de convocatoria (RD 806/2026, art. 5), y el art. 1 del Reglamento remite a él. Tal como suena, atribuye la fecha al art. 2. | BOE-A-1982-5196 (arts. 1 y 2); BOE-A-2026-20742 (art. 5) | Obligatorio 1 |
| «Se llama Alberto Asarta, es de Vox.» | La edad es firme (ficha del Congreso), pero que sea el electo de más edad de los 350 y que esté presente es un cálculo de Europa Press: el Congreso no lo ha publicado y depende de la presencia (art. 2). | Infobae/EP 19-12; ficha Congreso | Obligatorio 2 (atribuir) |
| Edades de las secretarias (21 y 25) y «la más joven de la historia» | Siguen sin fuente oficial (nuevas diputadas, sin ficha). | — | Bien quitadas; no reponer. |
| Proclamación en el BOE | No usado en voz. | — | Sin cambios. |

## Obligatorio (bloqueante)
1. [2b, frases 5–6, tabla + texto limpio] Atribución errónea de la fecha al art. 2 → «El miércoles veintitrés, a las diez, se constituyen las Cortes. Lo fija el decreto de convocatoria. Y el Reglamento manda: preside el electo de mayor edad presente.» (sustituye «El artículo dos del Reglamento del Congreso lo fija. Preside el electo de mayor edad presente.»). El pie «RD 806/2026, art. 5 · Reglamento, art. 2» ya vale.
2. [2, frase 3, tabla + texto limpio + rótulo] → «Según Europa Press, es Alberto Asarta, de Vox.» Rótulo: «ALBERTO ASARTA (VOX) · 75 AÑOS» con pie «Edad: ficha del Congreso · Presidencia: Europa Press». Quita «The Objective» del pie.
3. [Gancho] Bucle = 0: «Abre el Congreso quien más años tiene. Un diputado de setenta y cinco años.» se resuelve solo (a los 5 s ya está dicho quién y por qué); el giro (quien constituye es la Presidencia elegida) no lo promete el gancho. Real: Tú 0 · Choque 1 · Bucle 0 · Breve 1 · Verdad 1 = **3/5**. El 5 («Votaste el 29-N. ¿Quién abre ahora el Congreso?») también se responde a los 5 s → 3/5. Ver alternativas abajo.
4. [5 · Cierre, voz + rótulo + post] «¿Abriría la sesión el diputado de más edad, o el del partido más votado?» se lee como adivinar algo fijado por norma (regla 17) → «¿Quién debería abrirla: el de más edad o alguien del partido más votado?» (13 palabras). Botones: «EL DE MÁS EDAD» / «EL PARTIDO MÁS VOTADO».
5. [Post] Actualiza la nota de fuentes: «Edad de Asarta: ficha del Congreso (nacido el 14-11-1951). Que presida él y el partido de las secretarias: Europa Press; depende de quién esté presente el 23-12.» Añade «(RD 806/2026, art. 5)» tras «a las 10:00, se constituyen las Cortes» y «Ficha de Alberto Asarta, Congreso» a Fuentes.

## Gancho (falla)
- Actual (3/5) → **A (4/5):** «Abre el Congreso el diputado de más edad. Y no es quien lo constituye.» (8 + 6 = 14). Tú 0 · Choque 1 (abre pero no constituye) · Bucle 1 (se resuelve en el giro, art. 4.1) · Breve 1 · Verdad 1. Frase 2 de la voz: «Este miércoles, uno de setenta y cinco años.»
- **B (4/5):** «Setenta y cinco años, y abre el Congreso. Pero no lo constituye.» (8 + 4 = 12). Tú 0 · Choque 1 (cifra) · Bucle 1 · Breve 1 · Verdad 1.
- Con cualquiera de los dos, el giro cierra el bucle con las mismas palabras: «Y aquí cambia el mando. Declarar constituido el Congreso lo hace la Presidencia elegida.» Recuenta palabras y tiempos de los bloques 1, 2, 2b y 5 (la duración seguirá en 57–61 s).

## Recomendado (máx. 3)
1. [2b] Hay redundancia «lo manda el Reglamento» (bloque 2) + «el Reglamento manda» (2b): si sobra tiempo, quita «Ninguna votación lo pone ahí: lo manda el Reglamento.» y deja el candado «ART. 2» solo en pantalla.
2. [3] «Son impugnaciones del resultado» → «Son impugnaciones de la elección ante los tribunales» (los recursos son contra la proclamación de electos).
3. [Ficha] La duración objetivo usa 155 pal/min; la referencia es 165 → «59 s (163 ÷ 165 × 60)».

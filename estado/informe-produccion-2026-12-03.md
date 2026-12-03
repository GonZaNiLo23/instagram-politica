# Informe de producción 2026-12-03 (rutina claude.ai, 03:15)
- Red: igual que siempre (curl 000 a ine, boe, ec.europa.eu, commons). Sin subagentes: no se puede cumplir §7 ni buscar imágenes con licencia.
- Hoy 3-12: cubierto en cola, pendiente: 091-inflacion-baja-precios-no v1 a las 13:30 y 092-euribor-hipoteca v2 a las 19:00.
- Mañana 4-12 (viernes): huecos de 13:30 y 19:00 vacíos → para produccion.yml. Próximo número libre: 093.
- **Fallo sin avisar:** 089-festivos-2027 v2 (2-12 13:30) quedó en "error" en la cola: Instagram devolvió "The ig container is not in the status to upload a video" (no reintentable). No se ha vuelto a encolar desde aquí (no se puede comprobar en Instagram si salió); si no está publicada, se puede reencolar en un hueco (por ejemplo, 4-12 13:30) cambiando hora y estado a "pendiente".
- TikTok a mano (pendiente de la persona usuaria): 091 y 092 (hoy) y, si no se subieron, 089 y 090.

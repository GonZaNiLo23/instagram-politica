# Informe de producción 2026-12-14 (rutina nocturna en la nube, 03:14 Madrid)

## En cola
- Hoy lunes 14-12: 114-depositos-fgd-100000 v2 a las 13:30 y 115-bizum-hacienda v3 a las 19:00 (ya estaban en la cola).
- Martes 15-12, 13:30: **110-rebajas-precio-anterior v2, reencolada**. El 12-12 falló por un error del contenedor de IG y no llegó a publicarse. Tenía los dos APROBADO (guion con literales aplicados; vídeo v2, 9/10). En el post se ha corregido el cierre a "👉 Síguenos para estar informado".

## A medias
- **116-coste-empresa-sueldo** ("¿Por qué tu sueldo le cuesta más a la empresa?", ejemplo con 2.000 €). Era para el **15-12 a las 19:00, que queda VACÍO**.
  - Guion v1 en guiones/borradores/. El revisor de guion da CAMBIOS (revisiones/guiones/116-coste-empresa-sueldo-v1.md): 7 cambios literales (12 pagas, cierre sobre la Orden ESS/2098/2014, post).
  - Falta verificar en la fuente primaria el tipo de desempleo de la empresa en 2026 (5,50 %) y el de FOGASA (los extractos dan 0,20 % y 0,10 %). Hay que leer directamente la Orden PJC/297/2026 (BOE-A-2026-7296, art. 4.a y art. 33.2).
  - La red de esta rutina en claude.ai **bloquea www.boe.es y www.seg-social.es**. No se ha inventado ni aproximado ningún dato.
  - Siguiente paso: que produccion.yml (GitHub Actions, con red completa) lea el BOE, aplique los literales, pase el guion a revisión y lo renderice para el hueco de las 19:00 del 15-12.

## TikTok a mano (pendiente de la persona usuaria)
- 114 y 115 (14-12) y 110 (15-12): subirlas desde el release "listos" si no llegan solas.

Próximo número libre: 117.

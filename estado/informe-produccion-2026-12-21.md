# Informe de producción 2026-12-21 (rutina nocturna claude.ai, 03:05)

- **Red:** igual que días anteriores (boe.es 403). Sin fuentes primarias no se puede verificar (§7): no se lanzó ningún subagente.
- **En cola:** 124-mesa-de-edad-23d v2 · 21-12 19:00 (pendiente). Recomprobar ese día que Asarta preside la Mesa de edad.
- **Hueco sin cubrir:** 22-12 19:00 → para produccion.yml (red completa). Propuestas 2 (Melilla) y 3 (juramento, falta leer STC 65/2023) en temas/propuestas/2026-12-20.md.
- **Aviso grave:** la 123-pp-60-senadores v2 (20-12 19:00) también falló en IG con ProcessingFailedError (retriable:false), pese al reintento con contenedor nuevo añadido ayer a instagram.mjs. Van 3 seguidas (121, 122, 123): la 124 probablemente fallará igual. Sospecha: el propio archivo (codificación/tamaño del mp4 de render.yml) más que el contenedor; revisar con ffprobe y recodificar (H.264 yuv420p, AAC, ≤ 60 fps, moov al inicio) antes de reencolar.
- **TikTok manual (pendiente de la persona usuaria):** 124 (y 121–123 si no se subieron).

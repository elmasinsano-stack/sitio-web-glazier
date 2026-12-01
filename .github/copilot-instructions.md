# Instrucciones del proyecto

Las reglas completas están en `docs/REGLAS-PROYECTO.md`; registra avance y decisiones en `PROGRESO.md`.

- Trabaja de forma autónoma, una fase por mensaje; no pidas confirmación. Registra decisiones y bloqueos en `PROGRESO.md`.
- No borres archivos ni uses comandos destructivos; si algo debe retirarse, muévelo a `_respaldo/`. No publiques cambios en repositorios remotos.
- Mantén HTML/CSS/JS nativos; conecta los datos con módulos ES y `fetch` a `/data/*.json`, sin migrar de framework ni añadir dependencias innecesarias.
- Documenta en el README cualquier dependencia estrictamente necesaria que se instale.
- Evoluciona el sitio existente sin perder contenido ni secciones. Reutiliza logo, colores, textos, imágenes y estructura disponibles.
- Fuente de contenido: datos proporcionados en cada fase y material existente del proyecto. No inventes datos.
- Deja campos desconocidos vacíos; usa placeholders con el logo para imágenes ausentes y registra cada faltante en `FALTANTES.md`.
- Marca como `// EDITAR AQUÍ:` los comentarios en español que orienten la edición. Mantén el código legible, sin minificar y con componentes de responsabilidad única.
- Sitio en español de Bolivia; prepara el código para poder añadir idiomas después.
- Mantén el recorrido progresivo por página: hero con imagen, categorías, lista y ficha de detalle con imagen, especificaciones, precio y cotización.
- Cada nivel debe tener breadcrumbs, URL propia y navegación atrás funcional.
- Adapta el sitio de forma mobile-first de 320 a 2560 px, sin scroll horizontal; respeta `prefers-reduced-motion` y anima solo `transform` y `opacity`.
- Sigue las fases 0–8 definidas en `PROGRESO.md`; no mezcles fases.
- No declares pruebas ni métricas aprobadas sin ejecutarlas. Anota pasos exactos pendientes de verificación.
- Al cerrar cada fase, actualiza `PROGRESO.md`, lista archivos creados/modificados/sin tocar e indica cómo probar.

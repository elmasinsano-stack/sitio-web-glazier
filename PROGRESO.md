# Progreso del proyecto

## Estado
- Fase actual: 0 — auditoría y base, completada.
- Fase siguiente: 1 — datos editables y validación.
- Proyecto preservado en la rama `mejoras-glazier` y en `_respaldo/`.
- No se modificó el código del sitio durante esta fase.

## Auditoría (resumen)
- Sitio estático multipágina: HTML, CSS y JavaScript nativos; no se encontró framework ni manifiesto de paquetes.
- Entrada: `index.html`; páginas actuales: Empresa, Soluciones, Maquinaria, Proyectos y Contacto.
- Estilos compartidos: `styles.css`; interacciones compartidas: `script.js`.
- Rutas implementadas como archivos HTML y anclas; `.vscode/launch.json` inicia Chrome en `http://localhost:8080`.
- Git existe, pero no tiene commits; los archivos iniciales estaban sin seguimiento.
- El PDF de referencia está en `C:\Users\HP\Documents\CV MECATRONICA GLAZIER.pdf` (fuera del proyecto).
- No existen todavía `docs/fuente/`, `assets/fuente/`, `.github/` ni `/data/` en el proyecto.

## Fuente revisada
El PDF presenta a Mecatrónica Glazier como empresa boliviana de maquinaria industrial, montaje y servicio técnico. Incluye lema, misión, visión, filosofía, política de calidad, más de 10 años de experiencia, servicios industriales y eléctricos, oficinas en Santa Cruz y Challapata, teléfonos, Facebook y catálogo de productos. Hay 34 páginas y material gráfico; los datos se deben transcribir y verificar en Fase 1 antes de publicarlos como contenido estructurado. No inventar especificaciones ni atribuir al PDF datos no comprobados.

## Plan por archivo/fase
- Fase 1: crear `/data/site.json`, `brands.json`, `categories.json`, `products.json`, `services.json`, `lines.json` y `clients.json`; añadir validador, inventario de imágenes y `FALTANTES.md`.
- Fase 2: adaptar `styles.css`, `script.js` y las páginas HTML existentes para tokens, navegación, breadcrumbs, responsive y acción móvil; respetar el aspecto actual.
- Fase 3: usar `maquinaria.html` y `script.js` como plantilla de categorías/listados/fichas, alimentada por `/data/`; no crear una página por producto.
- Fase 4: completar `index.html`, `empresa.html`, `soluciones.html`, `proyectos.html` y `contacto.html`; añadir páginas/rutas solo si son necesarias para líneas de proceso y fichas.
- Fase 5: añadir animaciones ligeras en `styles.css`/`script.js`, con soporte para `prefers-reduced-motion`.
- Fase 6: crear `README.md`, `README-EDICION.md`, `RESPONSIVE-QA.md`, optimización, SEO y checklist final.
- Mantener cada fase separada; no empezar la siguiente hasta que el usuario la autorice.

## Archivos de esta fase
- Creados: `PROGRESO.md`, `.github/copilot-instructions.md`.
- Respaldo: `_respaldo/` contiene el estado inicial del proyecto, excluyendo `.git`.
- Sin tocar: páginas HTML, `styles.css`, `script.js` y `.vscode/launch.json`.
- Verificación pendiente: revisar el contenido completo del catálogo y cotejarlo con imágenes del PDF durante Fase 1; Lighthouse y pruebas en dispositivos se documentarán, no se darán por hechas.

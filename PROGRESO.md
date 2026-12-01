# Progreso del proyecto

## Fases
| Fase | Alcance | Estado |
|---|---|---|
| 0 | Auditoría, respaldo y reglas del proyecto | hecha |
| 1 | Datos editables, inventario de contenido y validación | pendiente |
| 2 | Sistema base, navegación y responsive | pendiente |
| 3 | Catálogo de productos y desglose de fichas | pendiente |
| 4 | Páginas de empresa, servicios, líneas, clientes y contacto | pendiente |
| 5 | Animaciones y accesibilidad de movimiento | pendiente |
| 6 | Optimización, SEO y documentación de edición/QA | pendiente |
| 7 | Alcance no definido en las reglas disponibles | pendiente |
| 8 | Alcance no definido en las reglas disponibles | pendiente |

## Auditoría
- Sitio multipágina estático con HTML, CSS y JavaScript nativos; no se encontró framework ni manifiesto de dependencias.
- Entrada `index.html`; páginas existentes: Inicio, Empresa, Soluciones, Maquinaria, Proyectos y Contacto.
- `styles.css` centraliza estilos; `script.js` contiene menú, revelado al desplazarse y filtros del portafolio.
- Rutas con archivos HTML y anclas; `.vscode/launch.json` abre Chrome en `http://localhost:8080`, sin configuración de despliegue encontrada.
- El contenido actual incluye textos corporativos, servicios, ejemplos de proyectos/clientes y espacios gráficos; no hay catálogo estructurado en datos.
- No se encontraron carpetas `docs/fuente/`, `assets/fuente/` ni `/data/`; los gráficos actuales son SVG/CSS y placeholders.
- El PDF de referencia está fuera del proyecto en `C:\Users\HP\Documents\CV MECATRONICA GLAZIER.pdf`; tiene 34 páginas e imágenes incrustadas.
- La lectura inicial del PDF confirmó lema, misión, visión, filosofía, calidad, más de 10 años de experiencia, servicios, oficinas y teléfonos; el catálogo requiere cotejo en Fase 1.
- Git está en `mejoras-glazier`; se creó el commit de respaldo `143f832` y se conserva una copia inicial en `_respaldo/`.
- No se midieron Lighthouse, dispositivos reales ni despliegue público.

## Decisiones tomadas
- Se mantiene el stack estático existente; los datos se migrarán a JSON en lugar de introducir un framework.
- Se excluyó `_respaldo/` del commit para evitar duplicar el código en Git; contiene la copia del estado inicial.
- El bloque literal “REGLAS DEL PROYECTO” no estaba incluido en el último mensaje. `docs/REGLAS-PROYECTO.md` conserva sin reformular el bloque previamente compartido “REGLAS DE TRABAJO (OBLIGATORIAS)”.
- Se solicitan fases 0–8, pero las reglas anteriores solo definen 0–6; las fases 7 y 8 quedan reservadas y pendientes, sin inventar alcance.
- `FALTANTES.md` se crea con las secciones vacías solicitadas; los faltantes concretos se incorporarán al revisar catálogo e imágenes en Fase 1.
- El PDF original permanece en Documentos; no se copia al repositorio ni se extraen imágenes hasta inventariarlas.

## Plan de cambios por archivo
### Crear
- `data/site.json`, `brands.json`, `categories.json`, `products.json`, `services.json`, `lines.json`, `clients.json`: fuente editable del contenido.
- `scripts/validate-data.js`: validación de campos, slugs, categorías y recursos.
- `docs/REGLAS-PROYECTO.md`, `FALTANTES.md`, `.github/copilot-instructions.md`, `PROGRESO.md`: reglas, faltantes y seguimiento.
- `README.md`, `README-EDICION.md`, `RESPONSIVE-QA.md`: documentación técnica, edición y lista de pruebas.
- Rutas/páginas adicionales solo si las plantillas existentes no cubren líneas o fichas.

### Modificar
- `index.html`, `empresa.html`, `soluciones.html`, `maquinaria.html`, `proyectos.html`, `contacto.html`: conectar páginas y presentar contenido verificado desde datos.
- `styles.css`: tokens, accesibilidad, responsive y animaciones ligeras.
- `script.js`: carga/renderizado de datos, navegación progresiva, filtros y estado de URL.
- `.github/copilot-instructions.md` y `PROGRESO.md`: mantener reglas resumidas y avance por fase.

### Sin tocar salvo necesidad justificada
- `.vscode/launch.json`: conservar el mecanismo de vista previa local.
- `_respaldo/`: mantener inalterado el estado inicial.
- `C:\Users\HP\Documents\CV MECATRONICA GLAZIER.pdf`: fuente externa de solo lectura.
- No añadir frameworks, paquetes, CMS ni servicios de formularios externos sin autorización.

## Estado de Fase 0
- Creados: `docs/REGLAS-PROYECTO.md`, `FALTANTES.md`.
- Modificados: `.github/copilot-instructions.md`, `PROGRESO.md`.
- Sin tocar: páginas HTML, `styles.css`, `script.js`, `.vscode/launch.json` y PDF original.
- Respaldo: rama `mejoras-glazier`, commit inicial `143f832` y copia `_respaldo/`.
- Verificación pendiente: transcribir/cotejar todo el catálogo y las imágenes del PDF durante Fase 1; seguir las instrucciones de `RESPONSIVE-QA.md` cuando se cree.

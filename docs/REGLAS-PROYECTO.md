## REGLAS DEL PROYECTO (guardar en docs/REGLAS-PROYECTO.md)

### Autonomía
- No pidas confirmación ni hagas preguntas. Ante una duda, decide, anota la decisión en `PROGRESO.md` y continúa.
- Puedes ejecutar los comandos necesarios sin consultarme. Límites: no borres archivos míos (si algo debe salir, muévelo a `_respaldo/`), no uses comandos destructivos (`git reset --hard`, `rm -rf` fuera de carpetas de compilación, etc.), no subas nada a repositorios remotos y no instales dependencias que no sean estrictamente necesarias (si instalas una, anótala y justifícala en el README).
- Solo detente por un error que impida continuar; en ese caso, explica el error y la causa probable.

### Visión del proyecto
Evolucionar el sitio existente de MECATRÓNICA GLAZIER para que sea muy profesional, con muchas animaciones, responsive, muy optimizado y fácil de editar. Cada página sigue un patrón de desglose progresivo: hero grande a pantalla completa con imagen → botón → categorías → listado → ficha de detalle (características, especificaciones, precio y botón de cotización), mostrando siempre la imagen del producto, máquina o servicio. Todo con breadcrumbs, URL propia por nivel y botón "atrás" funcional.

### Contenido
- El contenido del sitio lo define este proyecto: cada fase trae lo que necesita, más lo que ya exista en el código. Reutiliza logo, colores, textos, imágenes y estructura actuales.
- Los datos que falten (precios, capacidades, potencias, especificaciones, imágenes, textos) los rellenaré yo manualmente. NO inventes ninguno: deja el campo vacío, usa un placeholder con el logo para imágenes y regístralo en `FALTANTES.md`.

### Contexto de la empresa
MECATRÓNICA GLAZIER, lema "Soluciones reales para necesidades actuales". Maquinaria industrial, montaje y servicio técnico. Más de 10 años de experiencia en provisión y montaje de plantas de procesos industriales; especialistas en seleccionadoras electrónicas por color y envasadoras automáticas.

Oficinas: Casa Matriz en Santa Cruz de la Sierra (Av. Décimo Anillo entre Av. Libertador y Av. Cumavi, Urb. Rosas del Este, Calle Rosas, Mza. 22 nro. 3) y sucursal en Challapata, Oruro (Calle Loa casi esq. Chuquisaca s/n).

Teléfonos/WhatsApp: +591 76096596 y +591 72641345. Facebook: www.facebook.com/mecatronicaglazier

Idioma: español (Bolivia). Estructura el código para poder añadir otros idiomas después.

### Reglas de trabajo
1. Mantén el stack actual. No migres de framework ni reescribas lo que ya funciona. Si el sitio es HTML/CSS/JS puro, usa módulos ES y `fetch` a `/data/*.json`, sin añadir frameworks.
2. Cambios mínimos y aditivos: edita los archivos existentes en vez de regenerarlos enteros. Cualquier componente existente que no sea responsive se adapta sin rehacer su diseño visual.
3. Puedes MEJORAR lo que veas débil (accesibilidad, rendimiento, orden, textos), pero NO elimines contenido ni secciones existentes. Si algo no encaja, déjalo y anótalo en `PROGRESO.md`.
4. Editabilidad como requisito central: cero contenido "quemado" en componentes (textos, teléfonos, precios, enlaces, colores y medidas viven en `/data` o en los tokens de tema), un componente por archivo con una sola responsabilidad, comentarios en español con marcas `// EDITAR AQUÍ:`, código legible y sin minificar, sin dependencias innecesarias. Añadir un producto debe requerir solo agregar un objeto a un JSON y subir una imagen.
5. No afirmes que algo funciona, pasa Lighthouse o cumple un criterio si no pudiste comprobarlo. Escribe "pendiente de verificar por el usuario" y deja los pasos exactos.
6. Responsive mobile-first de 320 px a 2560 px, sin scroll horizontal. Respeta `prefers-reduced-motion`. Anima solo `transform` y `opacity`.
7. Trabaja SOLO una fase por mensaje y deja el sitio funcionando al terminarla. Al final de cada fase: actualiza `PROGRESO.md`, lista archivos creados, modificados y sin tocar (una línea por archivo), indica cómo probar y termina sin preguntar nada.
8. Si te quedas sin contexto, `PROGRESO.md` debe bastar para retomar sin repetir trabajo. No pegues archivos enteros en el chat: edítalos directamente.

### Fases
0 Auditoría y base. 1 Datos. 2 Sistema base (tema, layout, navegación). 3 Productos (desglose). 4 Inicio, Nosotros, Clientes y Contacto. 5 Servicios y Líneas. 6 Animaciones. 7 Optimización, SEO y accesibilidad. 8 Documentación, QA y cierre.

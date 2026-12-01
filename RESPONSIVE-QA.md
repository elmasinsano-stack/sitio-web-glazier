# Lista de QA responsive

Ejecuta esta lista en las herramientas de dispositivo del navegador y registra un resultado por ancho. Prueba el sitio servido por HTTP, no abierto mediante `file://`. Incluye al menos Inicio, una categoría y ficha de producto, un servicio, una línea y Contacto.

## Comprobaciones comunes para cada ancho

- No aparece scroll horizontal, tampoco al ampliar el navegador al 200 %.
- Los controles táctiles miden al menos 44 × 44 px y tienen separación suficiente; el texto no se recorta ni se superpone.
- Las imágenes conservan su proporción, no desbordan y muestran el placeholder cuando falta el recurso.
- La galería funciona con swipe y botones alternativos; los filtros se usan en bottom sheet por debajo de 768 px y en el modo de escritorio/tablet a partir de ese ancho.
- Las tablas o especificaciones no ensanchan la página.
- El formulario mantiene campos legibles de al menos 16 px, labels visibles y errores en línea; comprueba el zoom automático en un dispositivo iOS real.
- Las rutas, breadcrumbs y el botón atrás/adelante del navegador mantienen el nivel actual.

## Tabla de pruebas

En cada fila aplica las comprobaciones comunes y añade el modo de navegación señalado. Anota `Pasa`, `Falla` o `N/A` y cualquier detalle en Resultado.

| Ancho | Prueba | Resultado |
|---|---|---|
| 320 px | Menú móvil, barra inferior, panel de filtros, galería con swipe y alternativa por botones; comprueba el área segura inferior. | |
| 360 px | Menú móvil, barra inferior, panel de filtros, galería con swipe y tablas adaptables. | |
| 390 px | Menú móvil, barra inferior, panel de filtros, galería con swipe y formulario. | |
| 412 px | Menú móvil, barra inferior, panel de filtros, galería con swipe y tablas adaptables. | |
| 768 px | Menú drawer/tablet; confirma que la barra inferior móvil esté oculta y que los filtros sean utilizables. | |
| 820 px | Menú drawer/tablet, filtros, galería y tablas; confirma que no se muestre la barra inferior. | |
| 1024 px | Header de escritorio, menú Productos/Servicios, filtros laterales y ficha en columnas; sin drawer ni barra inferior. | |
| 1280 px | Header y mega-menús con teclado y puntero; filtros, galería, ficha y tablas en escritorio. | |
| 1440 px | Comprueba el ancho máximo del contenido, navegación, ficha y que el layout no se estire en exceso. | |
| 1920 px | Comprueba el ancho máximo centrado, imágenes, ficha y márgenes; el contenido no debe estirarse. | |
| Móvil horizontal | Con altura de ventana menor a 500 px: abre/cierra el menú, navega el hero, usa filtros y verifica que el contenido siga accesible. | |

## Teclado, movimiento y estados

- Recorre con `Tab` y `Shift+Tab`; confirma foco visible y orden lógico.
- Abre y cierra el drawer con teclado y `Escape`; revisa foco y bloqueo del scroll de fondo.
- Cambia pestañas y navega la galería con teclado; el swipe debe tener botones equivalentes.
- Prueba con la preferencia del sistema “Reducir movimiento” activada.
- Envía el formulario con datos válidos e inválidos y revisa estados y errores.
- Usa `Ctrl+P` en una ficha y confirma que no se impriman menús ni botones flotantes.
- Recarga una ruta profunda en el hosting final y prueba atrás/adelante. La vista local con Python no resuelve por sí sola el fallback de rutas limpias.

No se añadió Playwright: el proyecto no usa paquetes ni tiene un `package.json`, y añadir el navegador automatizado requeriría nuevas dependencias. Esta fase deja el checklist manual para ejecutar en el navegador disponible.

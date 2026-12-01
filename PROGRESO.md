# Progreso del proyecto

## Fases
| Fase | Alcance | Estado |
|---|---|---|
| 0 | Auditoría y base | hecha |
| 1 | Datos | hecha |
| 2 | Sistema base (tema, layout, navegación) | hecha |
| 3 | Productos (desglose) | hecha |
| 4 | Inicio, Nosotros, Clientes y Contacto | hecha |
| 5 | Servicios y Líneas | hecha |
| 6 | Animaciones | hecha |
| 7 | Optimización, SEO y accesibilidad | hecha |
| 8 | Documentación, QA y cierre | hecha |

## Auditoría
- Sitio multipágina estático con HTML, CSS y JavaScript nativos; no se encontró framework ni manifiesto de dependencias.
- Entrada `index.html`; páginas existentes: Inicio, Empresa, Soluciones, Maquinaria, Proyectos y Contacto.
- `styles.css` centraliza estilos; `script.js` contiene menú, revelado al desplazarse y filtros del portafolio.
- Rutas con archivos HTML y anclas; `.vscode/launch.json` abre Chrome en `http://localhost:8080`, sin configuración de despliegue encontrada.
- El sitio existente conserva textos y placeholders en HTML; esta fase creó la estructura de datos sin cambiar las páginas ni su apariencia.
- `data/` contiene 45 productos, 9 categorías, 10 marcas, 6 servicios, 11 líneas y 20 clientes, además de los datos corporativos.
- No se encontraron carpetas `docs/fuente/` ni `assets/fuente/`; faltan las imágenes listadas en `FALTANTES.md`.
- El PDF de referencia está fuera del proyecto en `C:\Users\HP\Documents\CV MECATRONICA GLAZIER.pdf`; tiene 34 páginas e imágenes incrustadas.
- La lectura inicial del PDF confirmó lema, misión, visión, filosofía, calidad, experiencia, servicios, oficinas y teléfonos; los detalles del catálogo de esta fase provienen del texto proporcionado por el usuario, no de una revisión integral del PDF.
- Git está en `mejoras-glazier`; se creó el commit de respaldo `143f832` y se conserva una copia inicial en `_respaldo/`.
- No se midieron Lighthouse, dispositivos reales ni despliegue público.

## Decisiones tomadas
- Se mantiene el stack estático existente; los datos se migrarán a JSON en lugar de introducir un framework.
- Se excluyó `_respaldo/` del commit para evitar duplicar el código en Git; contiene la copia del estado inicial.
- El usuario proporcionó el bloque definitivo “REGLAS DEL PROYECTO”; `docs/REGLAS-PROYECTO.md` ahora lo conserva íntegro y sin reformular.
- El usuario proporcionó contexto empresarial, reglas de trabajo y alcance para las fases 0–8; quedan documentados en `docs/REGLAS-PROYECTO.md`.
- Los datos de lema, experiencia, especialidades, oficinas, teléfonos, Facebook e idioma provienen directamente del usuario y pueden usarse como contenido autorizado.
- Español de Bolivia es el idioma inicial; la implementación debe permitir añadir traducciones en una fase futura.
- Los datos del catálogo se tomaron del texto explícito de Fase 1; no se atribuyen al PDF los detalles que no se cotejaron directamente.
- `FALTANTES.md` se crea con las secciones vacías solicitadas; los faltantes concretos se incorporarán al revisar catálogo e imágenes en Fase 1.
- El PDF original permanece en Documentos; no se copia al repositorio ni se extraen imágenes hasta inventariarlas.
- Los datos proporcionados para la Fase 1 se guardan en JSON; el correo, coordenadas, logotipos, rutas de imágenes no definidas y otros datos sin fuente permanecen vacíos o pendientes.
- Los nombres y textos de muestra preexistentes en las páginas se preservan sin cambios en esta fase; se anotaron en `FALTANTES.md` los contenidos que requieren reemplazo o confirmación.
- Las imágenes de producto usan exactamente `/assets/products/{slug}-1.webp`; para categorías, servicios y líneas no se inventaron rutas porque la especificación no las definió.
- Fase 2 conserva las páginas HTML y añade navegación modular con rutas hash para los niveles de productos, servicios, líneas, clientes y páginas de construcción.
- `theme.css` centraliza tokens; las media queries repiten los valores de breakpoint porque CSS no permite usar custom properties directamente en condiciones `@media`.
- `site.json` continúa siendo la fuente de teléfonos, oficinas, redes, etiquetas y banderas; mapa y botón flotante de WhatsApp siguen desactivados según su configuración.
- La barra de acciones móvil incluye Llamar, WhatsApp y Cotizar; el drawer se activa por debajo de 1024 px y la barra por debajo de 768 px.
- Se eliminó el ancho mínimo forzado del `body` y se compacta la marca bajo 240 px para evitar desbordamiento al ampliar el zoom.
- Fase 3: el catálogo dinámico usa los productos, categorías y marcas publicados en JSON; no se añadieron precios, imágenes ni especificaciones nuevas.
- Fase 3: cuando falta una imagen se muestra un placeholder MG y se conserva la ruta de cada foto en `FALTANTES.md`; el hero usa una ilustración vectorial con tokens del tema hasta que se agreguen sus dos imágenes.
- Fase 3: los filtros se comparten por categoría/marca, y las rutas de marca usan `#/productos/marca/:marca`; la selección de filtros no cambia el URL salvo al cambiar de categoría o marca de ruta.
- Fase 3: la vista heredada de `maquinaria.html` se conserva; su botón “Ver categorías” ahora abre el catálogo dinámico.
- Fase 4: Inicio usa el lema, presentación, teléfonos y listas del JSON; los accesos rápidos, carrusel de marcas, contadores y vista previa de clientes se calculan desde los datos existentes.
- Fase 4: `#/nosotros`, `#/clientes` y `#/contacto` ahora muestran páginas dinámicas; las páginas estáticas heredadas conservan sus secciones y suman los bloques conectados a datos.
- Fase 4: el correo de destino sigue vacío; el formulario usa WhatsApp como alternativa operativa, admite `mailto:` cuando se complete `contact.email` y queda listo para un endpoint público en `contact.formEndpoint`, sin claves.
- Fase 4: la bandera de mapas permanece desactivada y las coordenadas de las dos oficinas faltan; se muestran direcciones enlazadas a búsquedas de mapas, sin insertar mapas hasta completar datos y activar la bandera.
- Fase 4: se activaron las banderas `brandCarousel` y `counters` porque ambas funciones forman parte del alcance de esta fase.
- Fase 5: Servicios y Líneas usan plantillas dinámicas compartidas, rutas hash con breadcrumbs y el helper de imagen de Productos; no se duplican páginas por servicio o línea.
- Fase 5: los textos y tareas visibles se leen de `services.json` y `lines.json`; los CTA usan plantillas de WhatsApp editables y teléfonos desde `site.json`.
- Fase 5: las marcas del soporte se enlazan al filtro por marca solo cuando existe al menos un producto publicado de esa marca; las demás marcas se conservan en el texto del servicio sin inventar destinos.
- Fase 5: la línea de beneficiadoras muestra solo los productos referenciados que están publicados; las otras diez líneas no muestran una sección vacía de máquinas y se registran en `FALTANTES.md`.
- Fase 5: imágenes faltantes de servicios y líneas usan el placeholder MG existente; se registran por nombre en `FALTANTES.md`.
- Fase 6: se usa un único módulo nativo con `IntersectionObserver` y `requestAnimationFrame`; no se instaló una librería.
- Fase 6: `advancedAnimations` queda activada, pero `prefers-reduced-motion` y `Save-Data` desactivan los efectos; el usuario también puede apagar la bandera.
- Fase 6: las transiciones usan `transform` y `opacity`; las imágenes muestran un skeleton estático y revelado con opacidad/escala, sin desenfoque para respetar la regla de propiedades animables.
- Fase 6: el parallax depende de `animation-timeline` y se limita a escritorio con puntero fino; los navegadores sin soporte simplemente no lo muestran.
- Fase 6: no se implementa shared element porque el router reemplaza el contenido de cada ruta; se conserva el cambio de página con transición inversa existente.

## Plan de cambios por archivo
### Crear
- Creados en Fase 1: `data/site.json`, `data/brands.json`, `data/categories.json`, `data/products.json`, `data/services.json`, `data/lines.json`, `data/clients.json`.
- Creado en Fase 1: `scripts/validate-data.js`, validación local de campos, slugs, referencias e imágenes.
- Creados en Fase 3: `product-catalog.css`, `scripts/components/product-pages.js`, `scripts/components/product-filters.js`, `scripts/components/product-gallery.js`, `scripts/components/product-media.js`.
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
- Verificación pendiente: cotejo integral del PDF y sus imágenes, si se necesitan; seguir las instrucciones de `RESPONSIVE-QA.md` cuando se cree.

## Estado de Fase 1
- Creados: `data/site.json`, `data/brands.json`, `data/categories.json`, `data/products.json`, `data/services.json`, `data/lines.json`, `data/clients.json`, `scripts/validate-data.js`.
- Modificados: `FALTANTES.md`, `PROGRESO.md`.
- Sin tocar: `index.html`, `empresa.html`, `soluciones.html`, `maquinaria.html`, `proyectos.html`, `contacto.html`, `styles.css`, `script.js`, `.github/copilot-instructions.md`, `docs/REGLAS-PROYECTO.md`.
- Cargados: 45 productos en 9 categorías, 10 marcas, 6 servicios con 11 subservicios, 11 líneas y 20 clientes.
- Validación ejecutada: `node scripts/validate-data.js` — 0 errores y 101 avisos no bloqueantes por imágenes/logotipos pendientes.
- Cómo validar: desde la raíz del proyecto, ejecutar `node scripts/validate-data.js`; los avisos de recursos visuales solo desaparecen al agregar los archivos listados en `FALTANTES.md`.
- Las páginas siguen mostrando el contenido estático previo; la conexión de los datos a las vistas se realizará en las fases correspondientes sin rediseñar los componentes en esta fase.

## Estado de Fase 2
- Creados: `theme.css` — tokens de tema.
- Creados: `site-layout.css` — layout responsive y estilos compartidos.
- Creados: `scripts/app.js` — inicialización de componentes.
- Creados: `scripts/data-loader.js` — carga de JSON.
- Creados: `scripts/router.js` — rutas hash y 404.
- Creados: `scripts/components/header.js` — cabecera y navegación.
- Creados: `scripts/components/mega-menu.js` — menús de productos y servicios.
- Creados: `scripts/components/mobile-drawer.js` — drawer, foco y cierre.
- Creados: `scripts/components/breadcrumbs.js` — navegación por niveles.
- Creados: `scripts/components/bottom-action-bar.js` — acciones móviles.
- Creados: `scripts/components/footer.js` — footer con datos globales.
- Modificados: `index.html` — carga modular y ancla superior.
- Modificados: `empresa.html` — carga modular y estilos compartidos.
- Modificados: `soluciones.html` — carga modular y estilos compartidos.
- Modificados: `maquinaria.html` — carga modular y estilos compartidos.
- Modificados: `proyectos.html` — carga modular y estilos compartidos.
- Modificados: `contacto.html` — carga modular y estilos compartidos.
- Modificados: `styles.css` — tokens y efectos hover limitados a puntero fino.
- Modificados: `script.js` — conserva revelados/filtros e inicializa el sistema.
- Modificados: `data/site.json` — etiquetas de navegación y componentes.
- Modificados: `PROGRESO.md` — avance y verificación de Fase 2.
- Sin tocar: `.github/copilot-instructions.md` — instrucciones resumidas.
- Sin tocar: `docs/REGLAS-PROYECTO.md` — reglas completas del proyecto.
- Sin tocar: `FALTANTES.md` — inventario de datos e imágenes pendientes.
- Sin tocar: `.vscode/launch.json` — configuración de vista previa.
- Sin tocar: `data/brands.json` — datos de marcas.
- Sin tocar: `data/categories.json` — datos de categorías.
- Sin tocar: `data/products.json` — datos de productos.
- Sin tocar: `data/services.json` — datos de servicios.
- Sin tocar: `data/lines.json` — datos de líneas.
- Sin tocar: `data/clients.json` — datos de clientes.
- Sin tocar: `scripts/validate-data.js` — validador de datos.
- Sin tocar: `_respaldo/` — copia del estado inicial.
- Verificado: `node scripts/validate-data.js` — 0 errores y 101 avisos existentes por recursos visuales sin proporcionar; sintaxis de módulos JavaScript, estructura CSS, selectores hover y `git diff --check`.
- Verificado en navegador: drawer, acordeón, foco atrapado, Escape, toque fuera, barra móvil, footer desde JSON, mega-menú con 9 categorías, breadcrumbs móviles/escritorio, ruta de producto, 404 y navegación atrás.
- Verificado en navegador: no hay desbordamiento horizontal en las seis páginas a 320 px y 360 px; la página de inicio también se comprobó a 768, 1024, 1280, 1920, 2560, 200 y 160 px.
- Cómo probar: servir el proyecto desde su raíz con `python -m http.server 8080` y abrir `http://localhost:8080`; no abrir los HTML mediante `file://`, porque la carga de JSON usa `fetch`.
- Cómo probar: a 360 px comprobar hamburguesa, abrir Productos y Servicios, comprobar Llamar/WhatsApp/Cotizar y navegar por breadcrumbs; probar `#/productos/limpieza-prelimpieza/prelimpieza-tambor-dingxin`, usar atrás y abrir una ruta inválida para revisar el 404.
- Pendiente de verificar por el usuario: Lighthouse, dispositivos físicos, lector de pantalla y publicación en el servidor final.

## Estado de Fase 3
- Creados: `product-catalog.css` — estilos responsive del catálogo, filtros, fichas, galería y transiciones.
- Creados: `scripts/components/product-pages.js` — hero, categorías, marcas, listados, fichas y resolución de rutas.
- Creados: `scripts/components/product-filters.js` — filtros por marca/categoría, chips y panel móvil.
- Creados: `scripts/components/product-gallery.js` — galería, swipe, miniaturas, controles y lightbox.
- Creados: `scripts/components/product-media.js` — imágenes con dimensiones/carga diferida y placeholders MG.
- Modificados: `scripts/router.js` — rutas dinámicas `#/productos`, `#/productos/:categoria`, `#/productos/:categoria/:producto` y `#/productos/marca/:marca`; transición inversa y limpieza de filtros.
- Modificados: `data/site.json` — textos de interfaz y campos de imágenes del hero, vacíos hasta que se entreguen las fotos.
- Modificados: `FALTANTES.md` — registro de imágenes vertical/horizontal faltantes para el hero del catálogo.
- Modificados: `theme.css` — token para el indicador de desplazamiento.
- Modificados: `index.html` — carga de estilos del catálogo.
- Modificados: `empresa.html` — carga de estilos del catálogo.
- Modificados: `soluciones.html` — carga de estilos del catálogo.
- Modificados: `maquinaria.html` — carga de estilos y enlace al catálogo dinámico; el contenido existente permanece.
- Modificados: `proyectos.html` — carga de estilos del catálogo.
- Modificados: `contacto.html` — carga de estilos del catálogo.
- Modificados: `PROGRESO.md` — estado, decisiones, archivos y pasos de prueba de Fase 3.
- Sin tocar: `data/products.json` — se conservaron sus datos existentes sin inventar contenido.
- Sin tocar: `data/categories.json` — se conservaron sus datos existentes sin inventar contenido.
- Sin tocar: `data/brands.json` — se conservaron sus datos existentes sin inventar contenido.
- Sin tocar: `scripts/data-loader.js` — se conserva el cargador existente.
- Sin tocar: `scripts/validate-data.js` — se conserva el validador existente.
- Sin tocar: `styles.css` — se conserva el diseño existente.
- Sin tocar: `script.js` — se conserva la inicialización de las páginas heredadas.
- Sin tocar: `site-layout.css`, `.github/copilot-instructions.md`, `docs/REGLAS-PROYECTO.md`, `.vscode/launch.json` — sin cambios en Fase 3.
- Verificado: `node --check` para los cinco módulos de catálogo/router y `node scripts/validate-data.js` — 0 errores; se mantienen 101 avisos por imágenes/logotipos pendientes.
- Verificado en navegador: flujo hero → categoría → listado → ficha y atrás; URL directa, ruta de marca, cambio de vista por marca, filtros móvil/escritorio, cotización WhatsApp, precio de consulta, especificaciones/materiales y productos relacionados.
- Verificado en navegador: 0 desbordamiento horizontal en la ficha a 320, 360, 479, 480, 767, 768, 1023, 1024, 1280, 1920 y 2560 px; la lista y el hero también se comprobaron a 360 px.
- Pendiente de verificar por el usuario: cargar fotografías reales y revisar el hero/galería con los archivos finales; Lighthouse, dispositivos físicos, lector de pantalla y despliegue.
- Cómo probar: desde la raíz, ejecutar `python -m http.server 8080` y abrir `http://localhost:8080/#/productos` (no abrir mediante `file://`, porque el sitio carga JSON con `fetch`).
- Cómo probar: seleccionar una categoría y luego un producto; comprobar breadcrumbs y atrás del navegador; abrir `#/productos/marca/dingxin`; probar filtros a 360 px y escritorio; revisar que la cotización abra WhatsApp con el nombre y la marca del producto.
- Cómo probar: reemplazar `productCatalog.hero.mobileImage` y `desktopImage` en `data/site.json` por imágenes reales; las rutas de producto existentes se completan en `data/products.json` y están listadas en `FALTANTES.md`.

## Estado de Fase 4
- Creados: `phase4.css` — estilos responsive de las vistas nuevas, tarjetas, oficinas, formulario y estados.
- Creados: `scripts/components/home-page.js` — hero, accesos, marcas, contadores, clientes y contactos desde JSON.
- Creados: `scripts/components/about-page.js` — misión, visión, filosofía, calidad, pestañas de oficinas y enlaces a mapas.
- Creados: `scripts/components/clients-page.js` — vista de clientes completa y vista previa reutilizable.
- Creados: `scripts/components/contact-page.js` — teléfonos, WhatsApp, Facebook, oficinas y páginas de contacto.
- Creados: `scripts/components/contact-form.js` — validación accesible, honeypot, estados y rutas de envío configurables.
- Modificados: `data/site.json` — textos editables, destinos configurables, experiencia, banderas y datos para Inicio/Contacto.
- Modificados: `scripts/app.js` — inicialización de los componentes de Fase 4.
- Modificados: `scripts/router.js` — rutas dinámicas `#/nosotros`, `#/clientes` y `#/contacto`.
- Modificados: `scripts/components/header.js` — enlaces a las nuevas rutas y sincronización de página activa.
- Modificados: `index.html` — host de contenido dinámico de Inicio y carga de estilos de Fase 4.
- Modificados: `empresa.html` — host de contenido corporativo y carga de estilos de Fase 4.
- Modificados: `contacto.html` — hosts de datos/formulario y carga de estilos de Fase 4.
- Modificado: `soluciones.html` — carga de estilos de Fase 4 para las rutas compartidas.
- Modificado: `maquinaria.html` — carga de estilos de Fase 4 para las rutas compartidas.
- Modificado: `proyectos.html` — carga de estilos de Fase 4 para las rutas compartidas.
- Modificados: `theme.css` — tokens de estado de éxito y error.
- Modificados: `FALTANTES.md` — imágenes de accesos rápidos, correo y coordenadas pendientes.
- Modificados: `PROGRESO.md` — decisiones, estado y pasos para retomar.
- Sin tocar: `data/brands.json` — datos de marcas preservados.
- Sin tocar: `data/clients.json` — datos de clientes preservados.
- Sin tocar: `data/services.json` — datos de servicios preservados.
- Sin tocar: `data/lines.json` — datos de líneas preservados.
- Sin tocar: `data/products.json` — catálogo de productos preservado.
- Sin tocar: `data/categories.json` — categorías preservadas.
- Sin tocar: `scripts/data-loader.js` — cargador existente reutilizado.
- Sin tocar: `scripts/validate-data.js` — validador existente reutilizado.
- Sin tocar: `scripts/components/footer.js` — componente base conservado.
- Sin tocar: `scripts/components/bottom-action-bar.js` — componente base conservado.
- Sin tocar: `scripts/components/breadcrumbs.js` — componente base conservado.
- Sin tocar: `scripts/components/mega-menu.js` — componente base conservado.
- Sin tocar: `scripts/components/mobile-drawer.js` — componente base conservado.
- Sin tocar: `scripts/components/product-pages.js` — catálogo de Fase 3 conservado.
- Sin tocar: `scripts/components/product-filters.js` — filtros de Fase 3 conservados.
- Sin tocar: `scripts/components/product-gallery.js` — galería de Fase 3 conservada.
- Sin tocar: `scripts/components/product-media.js` — medios de Fase 3 conservados.
- Sin tocar: `styles.css` — estilos heredados preservados.
- Sin tocar: `site-layout.css` — layout compartido preservado.
- Sin tocar: `product-catalog.css` — estilos del catálogo preservados.
- Sin tocar: `script.js` — comportamiento heredado preservado.
- Sin tocar: `README.md` — documentación existente preservada.
- Sin tocar: `README-EDICION.md` — documentación existente preservada.
- Sin tocar: `RESPONSIVE-QA.md` — documentación existente preservada.
- Sin tocar: `.github/copilot-instructions.md` — instrucciones existentes preservadas.
- Sin tocar: `docs/REGLAS-PROYECTO.md` — reglas existentes preservadas.
- Sin tocar: `.vscode/launch.json` — configuración de vista previa preservada.
- Sin tocar: `_respaldo/` — respaldo inicial preservado.
- Sin tocar: `C:\Users\HP\Documents\CV MECATRONICA GLAZIER.pdf` — fuente externa preservada.
- Verificado: `node --check` para los módulos JavaScript, parseo de `data/site.json`, `node scripts/validate-data.js` — 0 errores y 101 avisos existentes por recursos visuales pendientes; `git diff --check` sin errores.
- Verificado: el servidor local responde HTTP 200 para páginas, módulos, estilos y JSON con tipos MIME correctos.
- No verificado en navegador: el navegador integrado recibió respuestas 504 al cargar módulos y estilos mediante el túnel local; no se confirma visualmente el funcionamiento de rutas, pestañas, formulario ni responsive.
- Pendiente de verificar por el usuario: servir desde la raíz con `python -m http.server 8080`; abrir `http://localhost:8080`; probar Inicio → Productos/Servicios/Líneas y Clientes; navegar a `#/nosotros` y cambiar ambas pestañas con mouse y teclado; comprobar que cada dirección abre una búsqueda de mapas.
- Pendiente de verificar por el usuario: en `#/contacto`, enviar vacío y comprobar errores en línea; enviar con nombre, mensaje y correo válido (o teléfono) y comprobar el enlace de WhatsApp; probar con el honeypot lleno; completar `contact.email` para probar `mailto:` o `contact.formEndpoint` para probar el servicio configurado.
- Pendiente de verificar por el usuario: probar 320, 360, 768, 1024, 1280 y 1920 px, más horizontal móvil, comprobar menú, barra inferior, tarjetas, tabs, foco visible y ausencia de scroll horizontal; mapa embebido requiere completar coordenadas y activar su bandera.

## Estado de Fase 5
- Creado: `scripts/components/process-pages.js` — catálogos y detalles dinámicos para servicios, subservicios y líneas.
- Creado: `process-pages.css` — estilos responsive para tarjetas, subservicios, acordeón y hero de Servicios/Líneas.
- Modificados: `scripts/router.js` — rutas `#/servicios/:servicio/:subservicio` y `#/lineas/:linea`, breadcrumbs y 404 para rutas inválidas.
- Modificados: `data/site.json` — textos de la interfaz y plantillas editables para cotizaciones de servicios y líneas.
- Modificado: `index.html` — carga de `process-pages.css`.
- Modificado: `empresa.html` — carga de `process-pages.css`.
- Modificado: `soluciones.html` — carga de `process-pages.css`.
- Modificado: `maquinaria.html` — carga de `process-pages.css`.
- Modificado: `proyectos.html` — carga de `process-pages.css`.
- Modificado: `contacto.html` — carga de `process-pages.css`.
- Modificados: `FALTANTES.md` — imágenes de los seis servicios y once líneas, detalles de dos servicios, descripciones de líneas y máquinas pendientes.
- Modificados: `PROGRESO.md` — estado, decisiones, archivos y pasos de verificación de Fase 5.
- Sin tocar: `data/services.json` — datos fuente preservados.
- Sin tocar: `data/lines.json` — datos fuente preservados.
- Sin tocar: `data/products.json` — catálogo preservado.
- Sin tocar: `data/brands.json` — marcas preservadas.
- Sin tocar: `scripts/components/product-pages.js` — plantilla de Productos preservada.
- Sin tocar: `scripts/components/product-media.js` — helper de imágenes reutilizado.
- Sin tocar: `scripts/components/breadcrumbs.js` — breadcrumbs reutilizados.
- Verificado: `node --check` para `process-pages.js` y `router.js`, JSON de `site.json` válido, `node scripts/validate-data.js` — 0 errores y 101 avisos por recursos visuales pendientes; `process-pages.css` está enlazado desde las seis páginas HTML.
- No verificado en navegador: el túnel integrado agotó el tiempo de espera al abrir la ruta dinámica; la vista previa interactiva queda pendiente, sin afirmar que los flujos visuales estén comprobados.
- Cómo probar: servir desde la raíz con `python -m http.server 8080` y abrir `http://localhost:8080/#/servicios`; abrir un servicio, un subservicio y usar breadcrumbs y atrás del navegador.
- Cómo probar: abrir el servicio de consultoría, recorrer sus 22 puntos con teclado y ratón en móvil y escritorio; abrir los tres bloques de soporte y probar los enlaces de marca existentes en Productos.
- Cómo probar: navegar a `http://localhost:8080/#/lineas`, abrir Beneficiadoras de granos y comprobar los enlaces de máquinas; abrir otra línea y confirmar que no aparece una sección vacía.
- Cómo probar: verificar los CTA de cada servicio/línea y comprobar que WhatsApp recibe el nombre correspondiente; probar en 360 px y escritorio.
- Pendiente de verificar por el usuario: cargar fotos y completar descripciones/listas de máquinas marcadas en `FALTANTES.md`; revisar el diseño con recursos reales y probar en dispositivos físicos.

## Estado de Fase 6
- Creado: `scripts/components/animations.js` — revelado, contadores, carrusel, preferencias de movimiento/datos y pausa fuera de pantalla.
- Creado: `animations.css` — transiciones, stagger, hover, skeleton, parallax, acordeón y animaciones de interfaz basadas en tokens.
- Modificado: `theme.css` — tokens de duración, stagger, easing y velocidad del carrusel, con valores móviles y reducidos.
- Modificado: `data/site.json` — activación configurable de `advancedAnimations`.
- Modificado: `script.js` — eliminado el revelado duplicado; usa el módulo inicializado desde la aplicación.
- Modificado: `scripts/app.js` — inicializa animaciones tras cargar datos y refresca secciones dinámicas.
- Modificado: `scripts/router.js` — anima el contenido al renderizar rutas dinámicas.
- Modificado: `scripts/components/home-page.js` — valores/prefijos de contadores desde los datos calculados.
- Modificado: `scripts/components/product-media.js` — skeleton y revelado progresivo de imágenes con fallback existente.
- Modificado: `scripts/components/contact-form.js` — animación de estados del formulario.
- Modificado: `index.html` — carga `animations.css`.
- Modificado: `empresa.html` — carga `animations.css`.
- Modificado: `soluciones.html` — carga `animations.css`.
- Modificado: `maquinaria.html` — carga `animations.css`.
- Modificado: `proyectos.html` — carga `animations.css`.
- Modificado: `contacto.html` — carga `animations.css`.
- Modificado: `PROGRESO.md` — decisiones, verificación y pasos de Fase 6.
- Sin tocar: `styles.css` — reglas existentes conservadas y gobernadas por el módulo/hoja de animaciones.
- Sin tocar: `site-layout.css` — drawer y layout conservados.
- Sin tocar: `product-catalog.css` — transición inversa y galería conservadas.
- Sin tocar: `phase4.css` — componentes y estados existentes conservados.
- Sin tocar: `process-pages.css` — estilos de Servicios y Líneas conservados.
- Sin tocar: `data/products.json` — contenido de productos preservado.
- Sin tocar: `data/services.json` — contenido de servicios preservado.
- Sin tocar: `data/lines.json` — contenido de líneas preservado.
- Verificado: `node --check` para los siete módulos JavaScript modificados, `data/site.json` válido, `node scripts/validate-data.js` — 0 errores y 101 avisos por recursos visuales pendientes; `animations.css` enlazado desde las seis páginas.
- No verificado en navegador: el túnel integrado agotó el tiempo de espera en la fase anterior; no se afirma una comprobación visual/interactiva.
- Cómo probar: servir desde la raíz con `python -m http.server 8080` y abrir `http://localhost:8080`; recorrer Inicio, Productos, Servicios y Líneas en un ancho de 360 px y luego en escritorio.
- Cómo probar: en escritorio, revisar revelados, hover de tarjetas, pausa del carrusel al pasar el puntero, contadores al entrar en pantalla y compactación del header; en móvil, comprobar el desplazamiento táctil del carrusel y la apertura del filtro.
- Cómo probar: activar “Reducir movimiento” en el sistema operativo y recargar; los elementos deben mostrarse sin animaciones. En DevTools, activar Save-Data o poner `featureFlags.advancedAnimations` en `false` y confirmar que se desactivan los efectos.
- Pendiente de verificar por el usuario: la prueba visual en navegador integrado, el comportamiento de Save-Data en dispositivos compatibles y el parallax en un navegador con soporte de scroll timelines.

## Estado de Fase 7
- Creado: `scripts/components/seo.js` — títulos/descripciones por ruta, canonical, Open Graph/Twitter, `Organization`/`LocalBusiness` y `Product` JSON-LD sin ofertas cuando el precio no está publicado ni imágenes que no hayan cargado.
- Creado: `scripts/components/product-search.js` — búsqueda global accesible por producto, marca, categoría y aplicación; resultados con teclado y modal adaptable a móvil.
- Creado: `scripts/generate-seo.cjs` — generador reutilizable de sitemap y robots desde los JSON; acepta `SITE_URL`, `seo.baseUrl` o `--site-url=...`, con modo `--dry-run`.
- Creado: `social-card.svg` — imagen social temporal basada únicamente en nombre/lema del sitio.
- Creado: `print.css` — formato de impresión de ficha, especificaciones y datos de contacto.
- Creado: `robots.txt` — generado por el script; permite rastreo y no anuncia sitemap hasta configurar un dominio.
- Modificado: `data/site.json` — base URL vacía (no proporcionada), imagen social y etiquetas de búsqueda/errores.
- Modificado: `index.html` — etiquetas sociales, precarga de fuentes, enlace de salto y estilos de impresión.
- Modificado: `empresa.html` — etiquetas sociales, precarga de fuentes, enlace de salto y estilos de impresión.
- Modificado: `soluciones.html` — etiquetas sociales, precarga de fuentes, enlace de salto y estilos de impresión.
- Modificado: `maquinaria.html` — etiquetas sociales, precarga de fuentes, enlace de salto y estilos de impresión.
- Modificado: `proyectos.html` — etiquetas sociales, precarga de fuentes, enlace de salto y estilos de impresión.
- Modificado: `contacto.html` — etiquetas sociales, precarga de fuentes, enlace de salto y estilos de impresión.
- Modificado: `theme.css` — eliminada la importación CSS bloqueante de Google Fonts y foco con el azul de marca.
- Modificado: `site-layout.css` — estilos de búsqueda, enlace de salto, foco y ajuste del header para el control de búsqueda.
- Modificado: `styles.css` — contraste del indicador de foco.
- Modificado: `product-catalog.css` — esconde los datos de contacto exclusivos de impresión en pantalla.
- Modificado: `scripts/app.js` — carga diferida de animaciones y omisión bajo movimiento reducido, Save-Data o bandera apagada.
- Modificado: `scripts/router.js` — módulos de productos/servicios/líneas diferidos, metadatos dinámicos y rutas limpias con compatibilidad de rutas hash heredadas.
- Modificado: `scripts/components/header.js` — búsqueda global y sincronización de navegación para rutas limpias.
- Modificado: `scripts/components/product-media.js` — prioridad alta para imágenes eager.
- Modificado: `scripts/components/product-gallery.js` — prioridad alta para la primera imagen de ficha.
- Modificado: `scripts/components/product-pages.js` — descripción SEO de ficha, datos estructurados, contacto imprimible y navegación de pestañas con flechas.
- Modificado: `scripts/components/process-pages.js` — resúmenes para metadatos de servicios y líneas.
- Modificado: `FALTANTES.md` — dominio, reescrituras del hosting, formatos sociales y variantes de imagen pendientes.
- Modificado: `PROGRESO.md` — estado, validaciones, inventario de archivos y pasos de cierre.
- Sin tocar: `data/products.json` — catálogo preservado.
- Sin tocar: `data/categories.json` — categorías preservadas.
- Sin tocar: `data/brands.json` — marcas preservadas.
- Sin tocar: `data/services.json` — servicios preservados.
- Sin tocar: `data/lines.json` — líneas preservadas.
- Sin tocar: `data/clients.json` — clientes preservados.
- Sin tocar: `scripts/data-loader.js` — cargador preservado.
- Sin tocar: `scripts/components/animations.js` — lógica de animación reutilizada.
- Sin tocar: `animations.css` — estilos de animación preservados.
- Sin tocar: `phase4.css` — estilos preservados.
- Sin tocar: `process-pages.css` — estilos preservados.
- Sin tocar: `README.md` — preservado; no se añadieron dependencias.
- Sin tocar: `_respaldo/` — copia de respaldo preservada.
- Verificado: `node --check` pasó para todos los módulos JavaScript y el generador CommonJS; los JSON de `data/` son válidos y las llaves de las hojas CSS están balanceadas.
- Verificado: `node scripts/validate-data.js` — 0 errores y 101 avisos por imágenes/logotipos que no existen o tienen la ruta vacía.
- Verificado: `node scripts/generate-seo.cjs --dry-run --site-url=https://example.invalid` generó en memoria 103 URL y validó sitemap/robots; no escribió usando ese dominio de prueba.
- Verificado: `node scripts/generate-seo.cjs` generó `robots.txt`; omitió `sitemap.xml` porque `data/site.json` no contiene el dominio público.
- Decisiones tomadas: se mantienen las dos fuentes existentes y se precargan sus WOFF2 con `font-display: swap`; las imágenes conservan `sizes`, dimensiones y lazy loading existentes, y la primera imagen/hero usa prioridad alta. No se fabrican `srcset` ni variantes porque los archivos de imagen no están en el proyecto.
- Decisiones tomadas: la navegación conserva compatibilidad con enlaces `#/...` y reemplaza la barra de direcciones por rutas limpias. Se agregó `<base href="/">`; el despliegue asumido es en la raíz del dominio.
- Pendiente de verificar por el usuario: configurar `data/site.json` → `seo.baseUrl` con el dominio público y ejecutar `node scripts/generate-seo.cjs`; esto generará `sitemap.xml` y actualizará `robots.txt`.
- Pendiente de verificar por el usuario: configurar fallback/rewrite del hosting a `index.html` para `/productos/*`, `/servicios/*`, `/lineas/*`, `/nosotros` y `/clientes`. El servidor estático simple de Python no resuelve una ruta limpia tras recargarla.
- Pendiente de verificar por el usuario: la tarjeta social es SVG; revisar su aceptación en las redes objetivo y reemplazarla por imagen oficial PNG/JPG si lo requieren.
- Problemas encontrados y no resueltos: faltan las 45 fotos de productos, imágenes de categorías/servicios/líneas y logotipos; por eso no fue posible generar tamaños 320/480/640/768/1024/1280/1600, WebP/AVIF, listar pesos reales ni confirmar CLS/LCP.
- Problemas encontrados y no resueltos: no se encontró dominio ni configuración de despliegue/cache. El sitemap final, las rutas limpias en recarga y headers `Cache-Control` dependen del dominio/hosting. Se documenta aplicar cache immutable solo a assets con nombre versionado.
- Problemas encontrados y no resueltos: no se purgó CSS/JS legado porque las hojas y scripts son compartidos por las seis páginas existentes y no hay cobertura de uso ni build para medir riesgo. No hay dependencias de terceros instaladas que retirar.
- No verificado: no se ejecutó Lighthouse, auditoría automática WCAG, lector de pantalla, zoom 200 %, prueba visual ni impresión real; no se reportan puntajes ni métricas. Las metas Lighthouse móvil ≥90, LCP <2,5 s, CLS <0,1 e INP <200 ms quedan pendientes de medición.
- Cómo probar localmente: desde la raíz ejecutar `python -m http.server 8080` y abrir `http://localhost:8080`; usar el botón de búsqueda, escribir al menos dos caracteres (por ejemplo, “arroz”), navegar sugerencias con flechas y abrir una ficha con Enter.
- Cómo probar rutas: abrir un producto desde la búsqueda y comprobar que la URL cambia a `/productos/<categoria>/<producto>`; probar volver/adelante. No recargar una ruta limpia hasta configurar el fallback del servidor.
- Cómo probar impresión: abrir una ficha con imágenes/datos disponibles y usar `Ctrl+P` o “Guardar como PDF”; confirmar que no aparezcan menú/CTAs flotantes y que se impriman imagen, características, especificaciones, teléfonos y oficinas.
- Cómo medir Lighthouse: iniciar el servidor con el fallback de rutas ya configurado; abrir la página pública o local en Chrome → DevTools → Lighthouse → Mobile; seleccionar Performance, Accessibility, Best Practices y SEO; en throttling usar “Slow 4G” y guardar el informe por separado para Inicio, catálogo y una ficha.
- Cómo medir Core Web Vitals: revisar LCP/CLS en los informes Lighthouse y Performance; INP requiere datos de interacción de campo, medirlo con PageSpeed Insights/CrUX sobre el dominio público o con una sesión de Performance que incluya interacciones. Registrar valores reales en esta sección antes de declarar los umbrales.
- Cómo comprobar accesibilidad: recorrer con Tab/Shift+Tab, abrir/cerrar búsqueda y drawer con teclado, usar flechas en pestañas, verificar foco y “Saltar al contenido”; probar zoom del navegador al 200 % y lector de pantalla. Marcar los criterios WCAG AA solo después de esa revisión.

## Estado de Fase 8
- Creados: `README.md` — requisitos, estructura, comandos reales, decisiones y publicación estática.
- Creados: `README-EDICION.md` — plantillas de edición para productos, categorías, servicios, líneas, clientes, contactos, imágenes y banderas.
- Creado: `.env.example` — referencia sin secretos; aclara que el generador no carga `.env` automáticamente.
- Creado: `RESPONSIVE-QA.md` — matriz vacía para 320, 360, 390, 412, 768, 820, 1024, 1280, 1440, 1920 px y móvil horizontal.
- Modificado: `FALTANTES.md` — prioridades de imágenes, precios, especificaciones, logos de clientes, coordenadas, textos y otros datos; rutas de imagen sin asignar se identifican como propuestas y se vinculan a sus campos JSON.
- Modificado: `PROGRESO.md` — fase 8, criterios de aceptación, decisiones, verificación e inventario final.
- No se modificaron módulos de aplicación, hojas de estilo ni datos durante la Fase 8.
- Decisión de CMS: no es viable implementar `/admin` sin confirmar proveedor Git con autenticación OAuth y hosting. Alternativa: editar JSON en VS Code y ejecutar el validador. Ventajas: gratuita, simple y sin backend; desventajas: requiere cuidado con JSON, no tiene interfaz visual de edición y el despliegue es manual.
- Decisión de QA automatizado: no se agregó Playwright; no hay `package.json` y requeriría nuevas dependencias y navegadores. Se dejó la matriz manual para el navegador disponible.
- Decisión de `.env.example`: no se añadieron variables secretas ni se cambió el generador; `SITE_URL` es un dominio público y se configura en el entorno o en `data/site.json`.
- Revisión de comentarios: las marcas existentes `// EDITAR AQUÍ:` se encuentran en `scripts/data-loader.js` y `scripts/components/animations.js`; `theme.css` usa el comentario CSS equivalente. Los JSON no admiten comentarios, por lo que las instrucciones frecuentes se documentan en `README-EDICION.md`.
- El directorio `assets/` todavía no existe; FALTANTES distingue entre rutas de producto ya presentes en JSON y destinos propuestos para otros recursos. No se inventaron fotos, precios, descripciones ni datos técnicos.
- Verificado en esta fase: `node scripts/validate-data.js` — 0 errores; los avisos corresponden a recursos gráficos pendientes.
- Verificado en esta fase: `node --check scripts/generate-seo.cjs` y `node scripts/generate-seo.cjs --dry-run --site-url=https://example.invalid`; no se escribió un sitemap con un dominio de prueba.
- Verificado en esta fase: `git diff --check`; documentos relacionados y esquemas JSON revisados.
- No verificado: no se ejecutó QA visual final de todos los anchos, zoom real al 200 %, dispositivos físicos, lector de pantalla, Lighthouse, impresión física ni pruebas de hosting. Los procedimientos quedan en `RESPONSIVE-QA.md`, `README.md` y en las secciones de medición de Fase 7.

### Criterios de aceptación al cierre

| Criterio | Estado | Motivo |
|---|---|---|
| Flujo hero → botón → categoría → listado → ficha donde aplica, breadcrumbs, URL y atrás | Pendiente de verificar | Las plantillas dinámicas y el router están implementados; faltan pruebas finales de navegador y el fallback del hosting para recargar rutas limpias. |
| Todo el contenido proviene de datos; agregar producto con un JSON y una imagen | No cumple | Productos, servicios y líneas usan datos; las páginas heredadas conservan contenido HTML y una marca/categoría nuevas requieren actualizar sus JSON además del producto. |
| No se perdió contenido del sitio anterior | Pendiente de verificar | Se conservaron las páginas y existe `_respaldo/`; falta una comparación visual completa contra la copia inicial. |
| Sin scroll horizontal a 320 px ni con zoom al 200 % | Pendiente de verificar | No se hizo una comprobación visual final tras las últimas fases; la matriz indica cómo repetirla. |
| Menú móvil, barra inferior, swipe, bottom sheet de filtros y tablas adaptables | Pendiente de verificar | Los componentes están implementados; no se confirma su funcionamiento visual final en cada ancho/dispositivo. |
| Teclado y `prefers-reduced-motion` | Pendiente de verificar | Hay soporte implementado en navegación y animaciones; falta recorrido final con teclado, preferencia del sistema y lector de pantalla. |
| Código editable y documentado | No cumple | Se añadieron guías y los datos editables están centralizados, pero parte del contenido heredado sigue en HTML y las marcas de edición no están uniformes en todo el código. |
| Lo no verificado (Lighthouse y dispositivos reales) queda con pasos | Cumple | `README.md`, `README-EDICION.md`, `RESPONSIVE-QA.md` y las instrucciones de medición de Fase 7 registran lo pendiente y cómo probarlo. |

### CMS y commits propuestos

- CMS: Decisión final — no implementar `/admin` en este hosting aún no identificado y sin autenticación Git configurada. Alternativa operativa: editar los JSON en VS Code, validar, previsualizar y publicar manualmente.
- Git: repositorio en rama `mejoras-glazier`; commit base confirmado `143f832` (`chore: snapshot Glazier site baseline`). No se creó ningún commit ni se envió nada a remotos.
- Commits propuestos, si se desea ordenar los cambios actuales antes de publicar:
  - `feat: add data-driven catalog and shared navigation`
  - `feat: add company pages, services, and process lines`
  - `feat: add shared animations, search, and SEO metadata`
  - `docs: add editing guide and responsive QA checklist`

### Inventario final por archivo

#### Creados
- `.env.example` — referencia de la variable pública `SITE_URL`, sin secretos.
- `README.md` — documentación técnica, requisitos, ejecución, validación y despliegue.
- `README-EDICION.md` — guía en español para actualizar contenido y datos.
- `RESPONSIVE-QA.md` — checklist responsive y tabla vacía de resultados.
- `_respaldo/.vscode/launch.json` — copia de respaldo de la configuración inicial del editor.
- `_respaldo/contacto.html` — copia de respaldo de la página inicial de contacto.
- `_respaldo/empresa.html` — copia de respaldo de la página inicial de empresa.
- `_respaldo/index.html` — copia de respaldo de la página inicial.
- `_respaldo/maquinaria.html` — copia de respaldo de la página inicial de maquinaria.
- `_respaldo/proyectos.html` — copia de respaldo de la página inicial de proyectos.
- `_respaldo/script.js` — copia de respaldo del JavaScript inicial.
- `_respaldo/soluciones.html` — copia de respaldo de la página inicial de soluciones.
- `_respaldo/styles.css` — copia de respaldo de los estilos iniciales.
- `animations.css` — animaciones compartidas.
- `data/brands.json` — datos de marcas.
- `data/categories.json` — datos de categorías.
- `data/clients.json` — datos de clientes.
- `data/lines.json` — datos de líneas de proceso.
- `data/products.json` — catálogo de productos.
- `data/services.json` — datos de servicios.
- `data/site.json` — datos corporativos, contactos y banderas.
- `phase4.css` — estilos de páginas corporativas y contacto.
- `print.css` — estilos de impresión.
- `process-pages.css` — estilos de servicios y líneas.
- `product-catalog.css` — estilos de catálogo, filtros y fichas.
- `robots.txt` — directivas actuales para rastreo, sin sitemap por falta de dominio.
- `scripts/app.js` — inicialización de la aplicación.
- `scripts/components/about-page.js` — página Nosotros.
- `scripts/components/animations.js` — utilidades de animación compartidas.
- `scripts/components/bottom-action-bar.js` — barra inferior móvil.
- `scripts/components/breadcrumbs.js` — breadcrumbs.
- `scripts/components/clients-page.js` — páginas y vista previa de clientes.
- `scripts/components/contact-form.js` — validación y estados del formulario.
- `scripts/components/contact-page.js` — página de contacto.
- `scripts/components/footer.js` — pie de página basado en datos.
- `scripts/components/header.js` — cabecera, navegación y búsqueda.
- `scripts/components/home-page.js` — página de inicio.
- `scripts/components/mega-menu.js` — menús de productos y servicios.
- `scripts/components/mobile-drawer.js` — navegación móvil.
- `scripts/components/process-pages.js` — vistas de servicios y líneas.
- `scripts/components/product-filters.js` — filtros de productos.
- `scripts/components/product-gallery.js` — galería y ampliación de imágenes.
- `scripts/components/product-media.js` — imágenes y placeholders de productos.
- `scripts/components/product-pages.js` — plantillas del catálogo y fichas.
- `scripts/components/product-search.js` — búsqueda de productos.
- `scripts/components/seo.js` — metadatos y datos estructurados.
- `scripts/data-loader.js` — carga de JSON.
- `scripts/generate-seo.cjs` — generación de sitemap y robots.
- `scripts/router.js` — navegación y rutas dinámicas.
- `scripts/validate-data.js` — validación de datos.
- `site-layout.css` — layout y estilos compartidos.
- `social-card.svg` — tarjeta social provisional.
- `theme.css` — tokens del tema.

#### Modificados
- `.github/copilot-instructions.md` — instrucciones resumidas del proyecto.
- `FALTANTES.md` — inventario priorizado de información y recursos por completar.
- `PROGRESO.md` — estados, decisiones, verificaciones y cierre.
- `contacto.html` — integración con layout y contenido dinámico.
- `docs/REGLAS-PROYECTO.md` — reglas acordadas del proyecto.
- `empresa.html` — integración con layout y contenido dinámico.
- `index.html` — punto de entrada, layout y metadatos.
- `maquinaria.html` — acceso al catálogo dinámico y preservación de la página anterior.
- `proyectos.html` — integración con layout y metadatos.
- `script.js` — integración con módulos compartidos.
- `soluciones.html` — integración con servicios y contenido dinámico.
- `styles.css` — estilos heredados y ajustes de accesibilidad/responsive.

#### Sin tocar
- `.vscode/launch.json` — configuración de vista previa original conservada.
- `C:\Users\HP\Documents\CV MECATRONICA GLAZIER.pdf` — fuente externa preservada sin cambios.

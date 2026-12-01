# MECATRÓNICA GLAZIER

Sitio web estático en español, construido con HTML, CSS, JavaScript nativo y datos JSON.

## Requisitos

- Navegador moderno con soporte para módulos JavaScript, `fetch` y `IntersectionObserver`.
- Python 3 para servir el sitio localmente.
- Node.js 18 o posterior para validar los datos y generar archivos SEO.
- No se necesita `npm install`: el proyecto no tiene `package.json`, proceso de compilación ni dependencias JavaScript externas.

## Desarrollo local

Desde la carpeta raíz del proyecto, en PowerShell:

```powershell
python -m http.server 8080
```

Abre <http://localhost:8080>. No abras las páginas mediante `file://`: el navegador necesita un servidor HTTP para cargar los JSON. Para detener el servidor, usa `Ctrl+C`.

La navegación dentro del sitio funciona localmente. Para probar una URL limpia después de recargarla, el servidor debe tener un fallback a `index.html`; el servidor sencillo de Python no lo configura.

## Validación y SEO

```powershell
node scripts/validate-data.js
node --check scripts/generate-seo.cjs
```

El validador termina con error si encuentra datos estructurales inválidos. Los avisos de imágenes o logotipos faltantes son intencionales hasta que se agreguen los archivos descritos en [FALTANTES.md](./FALTANTES.md).

Para generar `sitemap.xml` y `robots.txt`, primero completa `seo.baseUrl` en `data/site.json` con el origen público, por ejemplo `https://www.tu-dominio.example`, y luego ejecuta:

```powershell
node scripts/generate-seo.cjs
```

El script también acepta `SITE_URL` en el entorno o `--site-url=https://www.tu-dominio.example`. Para validar sin escribir archivos:

```powershell
node scripts/generate-seo.cjs --dry-run --site-url=https://www.tu-dominio.example
```

`SITE_URL` es una URL pública, no una clave secreta. `.env.example` sirve como referencia; el script no carga archivos `.env` automáticamente.

## Compilación y publicación

No hay un comando de build ni una salida compilada. Para publicar, copia el contenido del proyecto al directorio raíz de un hosting estático y conserva la estructura de carpetas. Configura el hosting para que las rutas limpias de la aplicación entreguen `index.html`; define una política de caché adecuada para los recursos estáticos. La configuración exacta depende del proveedor, que todavía no está definido.

## Estructura principal

| Ruta | Contenido |
|---|---|
| `index.html`, `empresa.html`, `soluciones.html`, `maquinaria.html`, `proyectos.html`, `contacto.html` | Páginas HTML existentes y puntos de entrada del sitio |
| `data/` | Contenido editable: empresa, productos, categorías, marcas, servicios, líneas y clientes |
| `scripts/` | Carga de datos, router, componentes, búsqueda, SEO, animaciones y validación |
| `theme.css` | Tokens de color, tipografía, espaciado, radios, sombras y movimiento |
| `site-layout.css`, `product-catalog.css`, `phase4.css`, `process-pages.css`, `animations.css`, `print.css` | Estilos compartidos por área |
| `assets/` | Destino recomendado para imágenes; la carpeta todavía no existe y los recursos pendientes están en `FALTANTES.md` |
| `_respaldo/` | Copia del estado inicial; no se usa como fuente de contenido del sitio |
| `scripts/generate-seo.cjs` | Generador de sitemap y robots para el dominio configurado |
| `scripts/validate-data.js` | Comprobación local de la estructura y referencias de los JSON |

## Decisiones técnicas

- Se conserva el sitio estático existente y se usan módulos JavaScript y JSON; no se añadió framework ni librerías de terceros.
- Las plantillas dinámicas comparten componentes para catálogo, servicios y líneas. Las páginas HTML anteriores se mantienen.
- Los datos de contacto y las opciones configurables se centralizan en `data/site.json`.
- No se implementó un CMS: no hay backend de autenticación ni configuración confirmada del proveedor Git/hosting.
- La generación de sitemap requiere conocer el dominio definitivo. Las rutas limpias en producción requieren un fallback del hosting.
- No se declaran resultados Lighthouse ni métricas de rendimiento: falta medir el sitio publicado con las imágenes definitivas.

## Recursos de edición y QA

- [README-EDICION.md](./README-EDICION.md): cómo mantener los datos, contactos, imágenes y banderas.
- [RESPONSIVE-QA.md](./RESPONSIVE-QA.md): lista manual de comprobación por ancho de pantalla.
- [PROGRESO.md](./PROGRESO.md): fases realizadas, criterios de aceptación y pendientes de verificación.
- [FALTANTES.md](./FALTANTES.md): inventario priorizado de contenido y recursos por completar.

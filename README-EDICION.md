# Guía de edición

El contenido del catálogo y los datos generales se mantienen en archivos JSON dentro de `data/`. Conserva la estructura, usa comillas dobles y no agregues comas después del último elemento. Después de editar, ejecuta `node scripts/validate-data.js`.

## Agregar un producto

1. Confirma que la marca ya exista en `data/brands.json` y la categoría en `data/categories.json`. Usa sus valores `id` exactos.
2. Copia esta plantilla en el arreglo de `data/products.json`, reemplazando todos los valores de ejemplo por datos confirmados.
3. Coloca la imagen en la ruta declarada en `images`.
4. Ejecuta el validador y revisa la ficha en el navegador.

```json
{
  "id": "id-unico-del-producto",
  "slug": "id-unico-del-producto",
  "name": "Nombre confirmado",
  "brand": "id-de-marca-existente",
  "category": "id-de-categoria-existente",
  "featured": false,
  "published": false,
  "images": ["/assets/products/id-unico-del-producto-1.webp"],
  "summary": "Resumen confirmado.",
  "description": "",
  "features": [],
  "applications": [],
  "specs": [],
  "price": { "show": false, "amount": null, "currency": "USD", "note": "" },
  "priceFallbackText": "Consultar precio",
  "datasheetPdf": "",
  "related": []
}
```

La plantilla es una estructura, no información real del producto. Antes de publicar, sustituye los identificadores, nombre, resumen, marca, categoría y ruta de imagen por valores válidos. Deja `published` en `false` hasta completar la revisión. Para mostrar un precio, completa `amount` con el precio confirmado y activa `show`; si no se publica el precio, déjalo oculto.

## Agregar una categoría

Añade un objeto en `data/categories.json`. Los productos deben apuntar a su `id`.

```json
{
  "id": "categoria-en-kebab-case",
  "name": "Nombre confirmado",
  "summary": "",
  "image": ""
}
```

Los campos `summary` e `image` pendientes están anotados en [FALTANTES.md](./FALTANTES.md). Las rutas de imagen descritas allí son destinos propuestos, no archivos existentes; registra una ruta en el JSON cuando el recurso esté confirmado y agregado.

## Agregar un servicio

Añade un objeto en `data/services.json`. Los `slug` deben ser únicos. Usa `items` para una lista confirmada y `subservices` para apartados relacionados.

```json
{
  "slug": "servicio-en-kebab-case",
  "name": "Nombre confirmado",
  "summary": "",
  "image": "",
  "items": [],
  "subservices": []
}
```

No completes descripciones ni listas con suposiciones. Añade solo información aprobada y completa `image` cuando el recurso exista.

## Agregar una línea de proceso

Añade un objeto en `data/lines.json`. Cada elemento de `machines` debe ser el `id` de un producto que exista en `data/products.json`.

```json
{
  "slug": "linea-en-kebab-case",
  "name": "Nombre confirmado",
  "summary": "",
  "image": "",
  "machines": [],
  "published": false
}
```

Activa `published` solo cuando el nombre, la descripción, la imagen y las máquinas se hayan revisado. Si la línea aún no tiene máquinas confirmadas, deja el arreglo vacío.

## Agregar un cliente

Añade el nombre y, cuando se disponga del archivo autorizado, la ruta de su logo en `data/clients.json`.

```json
{
  "name": "Nombre confirmado del cliente",
  "logo": ""
}
```

Los logos vacíos se muestran como tarjetas de texto; no uses logos encontrados en Internet sin autorización.

## Cambiar datos generales, teléfonos y funciones

Edita `data/site.json`:

- Empresa y textos corporativos: `company`.
- Teléfonos, correo y plantillas de WhatsApp: `contact`.
- Facebook: `contact.facebook`.
- Oficinas, direcciones y coordenadas: `offices`.
- Dominio público y tarjeta social: `seo`.
- Opciones: `featureFlags`.

Las banderas disponibles son `brandCarousel`, `counters`, `map`, `floatingWhatsApp`, `advancedAnimations` y `quoteList`. Usa valores booleanos `true` o `false`. Los mapas requieren además coordenadas confirmadas. No guardes contraseñas ni claves privadas en JSON ni en este repositorio.

## Cambiar colores y marca

Edita los tokens en `theme.css`; los componentes deben consumir esos tokens en lugar de duplicar colores. La marca y el lema se leen de `data/site.json` (`company.name` y `company.slogan`). La marca gráfica actual se forma con las iniciales del nombre; no hay un archivo de logo corporativo separado. Para usar un logo oficial hace falta recibir el recurso y adaptar los componentes de cabecera/footer.

Los comentarios `// EDITAR AQUÍ:` se usan en código JavaScript para señalar valores que se mantienen con frecuencia. JSON no admite comentarios: no pegues comentarios dentro de los archivos `.json`; documenta las dudas en `FALTANTES.md`.

## Imágenes y otros archivos

- Conserva los originales fuera de la carpeta publicada y agrega al proyecto únicamente recursos autorizados y optimizados.
- Para fotografías de maquinaria, usa encuadre completo, fondo neutro y formato WebP cuando sea posible; evita recortar partes del equipo. No sobrescribas originales.
- La ruta debe coincidir exactamente con el valor del JSON. Las imágenes de producto actuales usan rutas registradas en `data/products.json`; las rutas sin definir de categorías, servicios, líneas y hero se detallan en `FALTANTES.md`.
- El proyecto no trae una herramienta para convertir imágenes ni genera variantes automáticamente. Actualmente no hay recursos para crear o verificar `srcset`; no inventes rutas de variantes.
- Revisa las dimensiones y peso del archivo antes de subirlo. No declares que una imagen está optimizada hasta comprobar el archivo final.

## Validar y previsualizar

```powershell
node scripts/validate-data.js
python -m http.server 8080
```

Abre <http://localhost:8080>. El validador exige referencias válidas entre productos, marcas, categorías y máquinas. Los recursos ausentes aparecen como avisos hasta que se agreguen sus archivos.

## Publicar cambios

1. Ejecuta la validación y revisa el sitio localmente.
2. Sube los archivos del sitio y la carpeta `data/` conservando sus rutas.
3. En el hosting configura un fallback de rutas limpias a `index.html`.
4. Completa `seo.baseUrl` en `data/site.json` y ejecuta `node scripts/generate-seo.cjs` antes de publicar `robots.txt` y `sitemap.xml`.
5. Prueba una ruta profunda recargándola en el dominio público.

No hay proveedor de hosting definido, por lo que las reglas específicas de publicación y caché se deben adaptar a la plataforma elegida.

## Panel de administración

No se agregó `/admin`: un CMS Git como Decap CMS necesita proveedor Git, OAuth/autenticación y configuración del hosting, elementos que no están confirmados en este proyecto. La alternativa actual es editar JSON en VS Code, revisar los cambios y ejecutar el validador. Es gratuito y no requiere backend, pero sí familiaridad con JSON y un flujo de publicación manual.

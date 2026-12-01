const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const dataDirectory = path.join(projectRoot, "data");
const errors = [];
const warnings = [];

function readJson(fileName) {
  const filePath = path.join(dataDirectory, fileName);

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    errors.push(`No se pudo leer data/${fileName}: ${error.message}`);
    return null;
  }
}

function checkCollection(collection, label, key = "slug") {
  const seen = new Set();

  if (!Array.isArray(collection)) {
    errors.push(`${label} debe ser una lista.`);
    return seen;
  }

  collection.forEach((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      errors.push(`${label}[${index}] debe ser un objeto.`);
      return;
    }

    const value = item[key];
    if (typeof value !== "string" || value.trim() === "") {
      errors.push(`${label}[${index}] no tiene ${key}.`);
      return;
    }

    if (seen.has(value)) {
      errors.push(`${label} tiene un ${key} duplicado: ${value}.`);
    }
    seen.add(value);
  });

  return seen;
}

function requireText(value, label) {
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`Falta un campo obligatorio: ${label}.`);
  }
}

function warnForImage(imagePath, label) {
  if (typeof imagePath !== "string" || imagePath.trim() === "") {
    warnings.push(`Imagen pendiente: ${label} (ruta no definida).`);
    return;
  }

  const normalizedPath = imagePath.replace(/^\/+/, "");
  const absolutePath = path.resolve(projectRoot, normalizedPath);
  if (!absolutePath.startsWith(projectRoot + path.sep) || !fs.existsSync(absolutePath)) {
    warnings.push(`Imagen inexistente: ${label} (${imagePath}).`);
  }
}

const site = readJson("site.json");
const brands = readJson("brands.json");
const categories = readJson("categories.json");
const products = readJson("products.json");
const services = readJson("services.json");
const lines = readJson("lines.json");
const clients = readJson("clients.json");

const brandIds = checkCollection(brands, "Marcas", "id");
const categoryIds = checkCollection(categories, "Categorías", "id");
const productIds = checkCollection(products, "Productos", "id");
checkCollection(products, "Productos", "slug");
checkCollection(services, "Servicios");
checkCollection(lines, "Líneas");

if (site) {
  requireText(site.locale, "site.locale");
  requireText(site.company && site.company.name, "site.company.name");
  requireText(site.contact && site.contact.whatsappMessageTemplate, "site.contact.whatsappMessageTemplate");
  if (!Array.isArray(site.contact && site.contact.phones)) {
    errors.push("site.contact.phones debe ser una lista.");
  }
}

if (Array.isArray(brands)) {
  brands.forEach((brand) => {
    requireText(brand.name, `marca ${brand.id}: name`);
    if (typeof brand.logo !== "string") {
      errors.push(`El campo logo de la marca ${brand.name} debe ser texto.`);
    }
    warnForImage(brand.logo, `logo de marca ${brand.name}`);
  });
}

if (Array.isArray(categories)) {
  categories.forEach((category) => {
    requireText(category.name, `categoría ${category.id}: name`);
    if (typeof category.image !== "string") {
      errors.push(`El campo image de la categoría ${category.name} debe ser texto.`);
    }
    warnForImage(category.image, `categoría ${category.name}`);
  });
}

if (Array.isArray(products)) {
  products.forEach((product) => {
    ["id", "slug", "name", "brand", "category", "summary"].forEach((field) => {
      requireText(product[field], `producto ${product.id || "(sin id)"}: ${field}`);
    });

    if (!brandIds.has(product.brand)) {
      errors.push(`El producto ${product.id} referencia la marca inexistente "${product.brand}".`);
    }
    if (!categoryIds.has(product.category)) {
      errors.push(`El producto ${product.id} referencia la categoría inexistente "${product.category}".`);
    }
    if (!Array.isArray(product.images) || product.images.length === 0) {
      errors.push(`El producto ${product.id} debe tener al menos una ruta en images.`);
    } else {
      product.images.forEach((imagePath) => warnForImage(imagePath, `producto ${product.id}`));
    }
    if (typeof product.featured !== "boolean" || typeof product.published !== "boolean") {
      errors.push(`El producto ${product.id} debe definir featured y published como valores booleanos.`);
    }
    if (!Array.isArray(product.related)) {
      errors.push(`El campo related del producto ${product.id} debe ser una lista.`);
    } else {
      product.related.forEach((relatedId) => {
        if (!productIds.has(relatedId)) {
          errors.push(`El producto ${product.id} referencia el producto relacionado inexistente "${relatedId}".`);
        }
      });
    }
    if (!product.price || typeof product.price.show !== "boolean") {
      errors.push(`El producto ${product.id} debe definir price.show.`);
    }
    if (!product.priceFallbackText) {
      errors.push(`El producto ${product.id} debe definir priceFallbackText.`);
    }
  });
}

function checkServiceImages(items, parentName = "") {
  if (!Array.isArray(items)) return;

  items.forEach((service) => {
    const label = parentName ? `${parentName} / ${service.name}` : service.name;
    requireText(service.slug, `servicio ${label}: slug`);
    requireText(service.name, `servicio ${label}: name`);
    if (typeof service.summary !== "string") {
      errors.push(`El servicio ${label} debe definir summary como texto.`);
    }
    if (!Array.isArray(service.items)) {
      errors.push(`El campo items del servicio ${label} debe ser una lista.`);
    }
    if (!parentName) {
      if (typeof service.image !== "string") {
        errors.push(`El campo image del servicio ${label} debe ser texto.`);
      }
      warnForImage(service.image, `servicio ${label}`);
    }
    if (service.subservices !== undefined) checkServiceImages(service.subservices, label);
  });
}

function collectServices(items) {
  if (!Array.isArray(items)) return [];
  return items.flatMap((service) => [
    service,
    ...collectServices(service.subservices),
  ]);
}

checkCollection(collectServices(services), "Servicios y subservicios");
checkServiceImages(services);

if (Array.isArray(lines)) {
  lines.forEach((line) => {
    requireText(line.name, `línea ${line.slug}: name`);
    if (typeof line.published !== "boolean") {
      errors.push(`La línea ${line.slug} debe definir published como valor booleano.`);
    }
    if (typeof line.image !== "string") {
      errors.push(`El campo image de la línea ${line.slug} debe ser texto.`);
    }
    warnForImage(line.image, `línea ${line.name}`);
    if (!Array.isArray(line.machines)) {
      errors.push(`El campo machines de la línea ${line.slug} debe ser una lista.`);
      return;
    }
    line.machines.forEach((productId) => {
      if (!productIds.has(productId)) {
        errors.push(`La línea ${line.slug} referencia el producto inexistente "${productId}".`);
      }
    });
  });
}

if (Array.isArray(clients)) {
  clients.forEach((client, index) => {
    requireText(client.name, `cliente ${index + 1}: name`);
    if (typeof client.logo !== "string") {
      errors.push(`El logo del cliente ${client.name} debe ser texto.`);
    }
    if (client.logo) warnForImage(client.logo, `logo de cliente ${client.name}`);
    else warnings.push(`Logo pendiente: cliente ${client.name}.`);
  });
}

warnings.forEach((warning) => console.warn(`AVISO: ${warning}`));
errors.forEach((error) => console.error(`ERROR: ${error}`));
console.log(`Validación de datos: ${errors.length} error(es), ${warnings.length} aviso(s).`);

if (errors.length > 0) {
  process.exitCode = 1;
}

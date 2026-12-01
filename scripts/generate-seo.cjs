const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dataRoot = path.join(root, "data");
const site = JSON.parse(fs.readFileSync(path.join(dataRoot, "site.json"), "utf8"));
const products = JSON.parse(fs.readFileSync(path.join(dataRoot, "products.json"), "utf8"));
const categories = JSON.parse(fs.readFileSync(path.join(dataRoot, "categories.json"), "utf8"));
const brands = JSON.parse(fs.readFileSync(path.join(dataRoot, "brands.json"), "utf8"));
const services = JSON.parse(fs.readFileSync(path.join(dataRoot, "services.json"), "utf8"));
const lines = JSON.parse(fs.readFileSync(path.join(dataRoot, "lines.json"), "utf8"));

const cliBaseUrl = process.argv.find((argument) => argument.startsWith("--site-url="));
const siteUrl = (cliBaseUrl && cliBaseUrl.slice("--site-url=".length))
  || process.env.SITE_URL
  || site.seo.baseUrl;
const dryRun = process.argv.includes("--dry-run");
const xmlEscape = (value) => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&apos;");

function validateSiteUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Configura data/site.json seo.baseUrl o usa --site-url=https://tu-dominio.");
  }
  if (!["http:", "https:"].includes(url.protocol) || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("La URL del sitio debe ser un origen público HTTP(S), sin ruta, consulta ni fragmento.");
  }
  return url.origin;
}

function uniqueRoutes() {
  const routes = new Set([
    "/",
    "/empresa.html",
    "/soluciones.html",
    "/maquinaria.html",
    "/proyectos.html",
    "/contacto.html",
    "/nosotros",
    "/clientes",
    "/productos",
    "/servicios",
    "/lineas",
  ]);
  categories.forEach((category) => routes.add(`/productos/${category.id}`));
  brands.forEach((brand) => routes.add(`/productos/marca/${brand.id}`));
  products.filter((product) => product.published).forEach((product) => {
    routes.add(`/productos/${product.category}/${product.slug}`);
  });
  services.forEach((service) => {
    routes.add(`/servicios/${service.slug}`);
    service.subservices.forEach((subservice) => {
      routes.add(`/servicios/${service.slug}/${subservice.slug}`);
    });
  });
  lines.filter((line) => line.published).forEach((line) => {
    routes.add(`/lineas/${line.slug}`);
  });
  return [...routes];
}

function buildSitemap(origin, routes) {
  const entries = routes.map((route) => `  <url><loc>${xmlEscape(new URL(route, origin).href)}</loc></url>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

function buildRobots(origin) {
  const lines = [
    "User-agent: *",
    "Allow: /",
  ];
  if (origin) lines.push(`Sitemap: ${origin}/sitemap.xml`);
  return `${lines.join("\n")}\n`;
}

try {
  const routes = uniqueRoutes();
  const origin = siteUrl ? validateSiteUrl(siteUrl) : "";
  const robots = buildRobots(origin);

  if (dryRun) {
    console.log(origin
      ? `SEO generado en memoria: ${routes.length} URL; sitemap.xml y robots.txt válidos.`
      : `robots.txt válido; sitemap.xml pendiente: configura data/site.json seo.baseUrl.`);
  } else {
    fs.writeFileSync(path.join(root, "robots.txt"), robots, "utf8");
    if (origin) {
      fs.writeFileSync(path.join(root, "sitemap.xml"), buildSitemap(origin, routes), "utf8");
      console.log(`Generados sitemap.xml (${routes.length} URL) y robots.txt para ${origin}.`);
    } else {
      console.warn("Generado robots.txt. No se generó sitemap.xml: configura primero data/site.json seo.baseUrl.");
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

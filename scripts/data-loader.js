// EDITAR AQUÍ: registra aquí los archivos JSON que cargan las páginas.
const dataFiles = {
  site: "../data/site.json",
  brands: "../data/brands.json",
  categories: "../data/categories.json",
  products: "../data/products.json",
  services: "../data/services.json",
  lines: "../data/lines.json",
  clients: "../data/clients.json",
};

export async function loadProjectData() {
  const entries = await Promise.all(
    Object.entries(dataFiles).map(async ([name, file]) => {
      const response = await fetch(new URL(file, import.meta.url));
      if (!response.ok) {
        throw new Error(`No se pudo cargar ${file}: ${response.status}`);
      }
      return [name, await response.json()];
    }),
  );

  return Object.fromEntries(entries);
}

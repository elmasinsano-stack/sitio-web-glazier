function createThumbnail(imagePath, label, brandMark) {
  const thumbnail = document.createElement("span");
  thumbnail.className = "mega-menu__thumbnail";

  if (imagePath) {
    const image = document.createElement("img");
    image.src = imagePath;
    image.alt = "";
    image.loading = "lazy";
    thumbnail.append(image);
  } else {
    const placeholder = document.createElement("span");
    placeholder.className = "mega-menu__placeholder";
    placeholder.textContent = brandMark;
    placeholder.setAttribute("aria-label", label);
    thumbnail.append(placeholder);
  }

  return thumbnail;
}

function createMenuItem(item, route, label, brandMark) {
  const link = document.createElement("a");
  link.className = "mega-menu__item";
  link.href = route;
  link.append(createThumbnail(item.image, item.name, brandMark));

  const copy = document.createElement("span");
  copy.className = "mega-menu__copy";
  const title = document.createElement("strong");
  title.textContent = item.name;
  copy.append(title);
  if (item.summary) {
    const summary = document.createElement("span");
    summary.textContent = item.summary;
    copy.append(summary);
  }

  link.append(copy);
  link.setAttribute("aria-label", `${label}: ${item.name}`);
  return link;
}

function createMenuGroup({ id, label, title, items, itemRoute, allRoute, allLabel, brandMark }) {
  const details = document.createElement("details");
  details.className = "nav-mega";
  details.dataset.megaMenu = id;

  const summary = document.createElement("summary");
  summary.textContent = label;
  summary.setAttribute("aria-haspopup", "true");
  details.append(summary);

  const panel = document.createElement("div");
  panel.className = "mega-menu";
  const heading = document.createElement("p");
  heading.className = "mega-menu__heading";
  heading.textContent = title;
  panel.append(heading);

  const grid = document.createElement("div");
  grid.className = "mega-menu__grid";
  items.forEach((item) => {
    grid.append(createMenuItem(item, itemRoute(item), label, brandMark));
  });
  panel.append(grid);

  const allLink = document.createElement("a");
  allLink.className = "mega-menu__all";
  allLink.href = allRoute;
  allLink.textContent = allLabel;
  panel.append(allLink);
  details.append(panel);
  return details;
}

export function createProductMenu(data) {
  const { navigation, interface: labels } = data.site;
  const brandMark = data.site.company.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");
  return createMenuGroup({
    id: "products",
    label: navigation.products,
    title: labels.menuProductsLabel,
    items: data.categories,
    itemRoute: (category) => `#/productos/${encodeURIComponent(category.id)}`,
    allRoute: "#/productos",
    allLabel: navigation.allProducts,
    brandMark,
  });
}

export function createServiceMenu(data) {
  const { navigation, interface: labels } = data.site;
  const brandMark = data.site.company.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");
  return createMenuGroup({
    id: "services",
    label: navigation.services,
    title: labels.menuServicesLabel,
    items: data.services,
    itemRoute: (service) => `#/servicios/${encodeURIComponent(service.slug)}`,
    allRoute: "soluciones.html",
    allLabel: labels.servicesExisting || navigation.allServices,
    brandMark,
  });
}

function createBreadcrumbItem(item, isCurrent) {
  const listItem = document.createElement("li");
  if (isCurrent) {
    const current = document.createElement("span");
    current.textContent = item.label;
    current.setAttribute("aria-current", "page");
    listItem.append(current);
  } else {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.label;
    listItem.append(link);
  }
  return listItem;
}

export function renderBreadcrumbs(container, items, site) {
  container.replaceChildren();
  if (!items.length) return;

  const nav = document.createElement("nav");
  nav.className = "breadcrumbs";
  nav.classList.toggle("breadcrumbs--collapsed", items.length > 2);
  nav.setAttribute("aria-label", site.interface.breadcrumbLabel);

  const backButton = document.createElement("button");
  backButton.className = "breadcrumbs__back";
  backButton.type = "button";
  backButton.textContent = `‹ ${site.interface.back}`;
  backButton.addEventListener("click", () => {
    if (window.history.length > 1) window.history.back();
    else window.location.assign(items.length > 1 ? items[items.length - 2].href : "index.html");
  });
  nav.append(backButton);

  const list = document.createElement("ol");
  items.forEach((item, index) => {
    if (index > 0) {
      const separator = document.createElement("li");
      separator.className = "breadcrumbs__separator";
      separator.setAttribute("aria-hidden", "true");
      separator.textContent = "›";
      list.append(separator);
    }
    list.append(createBreadcrumbItem(item, index === items.length - 1));
  });
  nav.append(list);
  container.append(nav);
}

export function getPageBreadcrumbs(page, site) {
  const home = { label: site.navigation.home, href: "index.html" };
  const pages = {
    empresa: { label: site.navigation.about, href: "empresa.html" },
    soluciones: { label: site.navigation.services, href: "soluciones.html" },
    maquinaria: { label: site.navigation.machinery, href: "maquinaria.html" },
    proyectos: { label: site.navigation.projects, href: "proyectos.html" },
    contacto: { label: site.navigation.contact, href: "contacto.html" },
  };
  const current = pages[page];
  return current ? [home, current] : [];
}

export function initializeBreadcrumbs(site) {
  const main = document.querySelector("body > main:not(.route-main)");
  if (!main) return null;

  let host = main.querySelector(":scope > .breadcrumbs-host");
  if (!host) {
    host = document.createElement("div");
    host.className = "breadcrumbs-host";
    main.prepend(host);
  }
  renderBreadcrumbs(host, getPageBreadcrumbs(document.body.dataset.page, site), site);
  return host;
}

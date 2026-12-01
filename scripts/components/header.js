import { createProductMenu, createServiceMenu } from "./mega-menu.js";
import { initializeMobileDrawer } from "./mobile-drawer.js";
import { createProductSearch } from "./product-search.js";

function createLink(label, href, pageKey, className = "") {
  const link = document.createElement("a");
  link.textContent = label;
  link.href = href;
  if (className) link.className = className;
  if (pageKey) link.dataset.pageLink = pageKey;
  return link;
}

function syncCurrentPage(nav) {
  const hashRoute = window.location.hash.startsWith("#/") ? window.location.hash.slice(2).split("/")[0] : "";
  const basePath = document.querySelector("base[href]")?.pathname || "/";
  const relativePath = window.location.pathname.startsWith(basePath)
    ? window.location.pathname.slice(basePath.length)
    : "";
  const cleanRoute = relativePath.split("/").filter(Boolean)[0] || "";
  const route = hashRoute || cleanRoute;
  const routePages = {
    nosotros: "empresa",
    productos: "maquinaria",
    servicios: "soluciones",
    lineas: "lineas",
    clientes: "clientes",
    contacto: "contacto",
  };
  const page = routePages[route] || document.body.dataset.page;
  nav.querySelectorAll("[aria-current=\"page\"]").forEach((link) => link.removeAttribute("aria-current"));
  nav.querySelectorAll("[data-page-link]").forEach((link) => {
    if (link.dataset.pageLink === page) {
      const currentItem = link.matches(".nav-mega") ? link.querySelector("summary") : link;
      currentItem?.setAttribute("aria-current", "page");
    }
  });
}

export function initializeHeader(data) {
  const header = document.querySelector(".site-header");
  const nav = header && header.querySelector(".main-nav");
  const toggle = header && header.querySelector(".menu-toggle");
  if (!header || !nav || !toggle) return;

  const { navigation, interface: labels } = data.site;
  const productSearch = createProductSearch(data);
  const searchButton = document.createElement("button");
  searchButton.className = "header-search-toggle";
  searchButton.type = "button";
  searchButton.setAttribute("aria-label", labels.searchProductsLabel);
  searchButton.setAttribute("aria-haspopup", "dialog");
  searchButton.setAttribute("aria-controls", productSearch.dialog.id);
  searchButton.setAttribute("aria-expanded", "false");
  searchButton.textContent = "⌕";
  searchButton.addEventListener("click", () => {
    searchButton.setAttribute("aria-expanded", "true");
    productSearch.open();
  });
  productSearch.dialog.addEventListener("close", () => {
    searchButton.setAttribute("aria-expanded", "false");
  });
  document.body.append(productSearch.dialog);
  header.insertBefore(searchButton, toggle);
  const brand = header.querySelector(".brand");
  if (brand) {
    brand.setAttribute("aria-label", `${data.site.company.name}, ${navigation.home}`);
    const mark = brand.querySelector(".brand-mark");
    if (mark) mark.textContent = data.site.company.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");
    const name = brand.querySelector(".brand-name");
    if (name) {
      const [first, ...rest] = data.site.company.name.split(/\s+/);
      name.replaceChildren(document.createTextNode(`${first} `));
      if (rest.length) {
        const emphasized = document.createElement("strong");
        emphasized.textContent = rest.join(" ");
        name.append(emphasized);
      }
    }
  }
  const productsMenu = createProductMenu(data);
  productsMenu.dataset.pageLink = "maquinaria";
  const servicesMenu = createServiceMenu(data);
  servicesMenu.dataset.pageLink = "soluciones";
  nav.setAttribute("aria-label", navigation.primaryLabel);
  nav.replaceChildren(
    createLink(navigation.home, "index.html", "inicio"),
    createLink(navigation.about, "#/nosotros", "empresa"),
    productsMenu,
    servicesMenu,
    createLink(navigation.lines, "#/lineas", "lineas"),
    createLink(navigation.clients, "#/clientes", "clientes"),
    createLink(navigation.projects, "proyectos.html", "proyectos"),
    createLink(navigation.machinery, "maquinaria.html", "maquinaria"),
    createLink(navigation.contact, "#/contacto", "contacto", "nav-contact"),
  );
  toggle.setAttribute("aria-label", labels.openMenu);
  syncCurrentPage(nav);

  header.querySelectorAll(".nav-mega").forEach((menu) => {
    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      header.querySelectorAll(".nav-mega").forEach((otherMenu) => {
        if (otherMenu !== menu) otherMenu.open = false;
      });
    });
  });

  const compactHeader = () => {
    header.classList.toggle("is-compact", window.scrollY > 24);
  };
  window.addEventListener("scroll", compactHeader, { passive: true });
  window.addEventListener("hashchange", () => syncCurrentPage(nav));
  window.addEventListener("popstate", () => syncCurrentPage(nav));
  compactHeader();
  initializeMobileDrawer({ header, nav, toggle, labels });
}

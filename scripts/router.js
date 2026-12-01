import { getPageBreadcrumbs, renderBreadcrumbs } from "./components/breadcrumbs.js";

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function createPlaceholder(route, data) {
  const { site } = data;
  const section = document.createElement("section");
  section.className = "route-placeholder";
  const mark = createText("span", "route-placeholder__mark", site.company.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join(""));
  mark.setAttribute("aria-hidden", "true");
  section.append(mark);
  section.append(createText("p", "eyebrow", route.eyebrow || site.interface.underConstruction));
  section.append(createText("h1", "", route.title));
  section.append(createText("p", "route-placeholder__copy", route.message || site.interface.underConstructionMessage));

  const link = document.createElement("a");
  link.className = "button button-red";
  link.href = route.existingHref || "index.html";
  link.textContent = route.existingLabel || site.interface.backToHome;
  section.append(link);
  return section;
}

function createNotFound(data) {
  const { site } = data;
  return {
    title: site.interface.notFound,
    summary: site.interface.notFoundMessage,
    breadcrumbs: [
      { label: site.navigation.home, href: "index.html" },
      { label: site.interface.notFound, href: "#/404" },
    ],
    content: createPlaceholder({
      title: site.interface.notFound,
      existingHref: "index.html",
      existingLabel: site.interface.backToHome,
      eyebrow: site.interface.notFound,
      message: site.interface.notFoundMessage,
    }, data),
    depth: 0,
  };
}

function getBasePath() {
  const base = document.querySelector("base[href]");
  if (base) return new URL(base.href).pathname;
  const moduleScript = [...document.scripts].find((script) => script.src.endsWith("/script.js"));
  return moduleScript ? new URL(".", moduleScript.src).pathname : "/";
}

function decodeSegments(value) {
  try {
    return value.split("/").filter(Boolean).map(decodeURIComponent);
  } catch (error) {
    if (error instanceof URIError) return null;
    throw error;
  }
}

function getRouteRequest() {
  const basePath = getBasePath();
  if (window.location.hash.startsWith("#/")) {
    const segments = decodeSegments(window.location.hash.slice(2));
    return {
      segments: segments || ["404"],
      legacyHash: true,
      basePath,
    };
  }
  const pathname = window.location.pathname;
  const relativePath = pathname.startsWith(basePath)
    ? pathname.slice(basePath.length)
    : pathname.replace(/^\/+/, "");
  if (!relativePath || relativePath === "index.html" || relativePath.endsWith(".html")) {
    return { segments: null, legacyHash: false, basePath };
  }
  const segments = decodeSegments(relativePath);
  return {
    segments: segments || ["404"],
    legacyHash: false,
    basePath,
  };
}

async function resolveRoute(segments, data) {
  if (!segments) return createNotFound(data);
  if (segments.length === 0) return null;
  if (segments[0] === "404") return createNotFound(data);

  const { site } = data;
  const home = { label: site.navigation.home, href: `${getBasePath()}` };

  if (segments[0] === "productos") {
    const { resolveProductsRoute } = await import("./components/product-pages.js");
    return resolveProductsRoute(segments, data);
  }
  if (segments[0] === "servicios") {
    const { resolveServicesRoute } = await import("./components/process-pages.js");
    return resolveServicesRoute(segments, data);
  }
  if (segments[0] === "lineas") {
    const { resolveLinesRoute } = await import("./components/process-pages.js");
    return resolveLinesRoute(segments, data);
  }

  const dataRoutes = new Map([
    ["nosotros", [site.navigation.about, async () => {
      const { createAboutPage } = await import("./components/about-page.js");
      return createAboutPage(data);
    }]],
    ["clientes", [site.navigation.clients, async () => {
      const { createClientsPage } = await import("./components/clients-page.js");
      return createClientsPage(data);
    }]],
    ["contacto", [site.navigation.contact, async () => {
      const { createContactPage } = await import("./components/contact-page.js");
      return createContactPage(data);
    }]],
  ]);
  const dataRoute = dataRoutes.get(segments[0]);
  if (dataRoute) {
    if (segments.length > 1) return createNotFound(data);
    return {
      title: dataRoute[0],
      summary: segments[0] === "nosotros"
        ? site.company.presentation[0]
        : segments[0] === "clientes"
          ? site.interface.clientsPageDescription
          : site.company.industry,
      breadcrumbs: [home, { label: dataRoute[0], href: `/${segments[0]}` }],
      content: await dataRoute[1](),
      depth: 0,
    };
  }
  return createNotFound(data);
}

function getCleanPath(basePath, segments) {
  const path = segments.map((segment) => encodeURIComponent(segment)).join("/");
  return path ? `${basePath}${path}` : basePath;
}

function createRouteLoadError(data) {
  const message = createText("p", "site-startup-error", data.site.interface.routeLoadError);
  message.setAttribute("role", "alert");
  return message;
}

export function initializeRouter(data, animations, updateSEO) {
  const staticMain = document.querySelector("body > main:not(.route-main)");
  if (!staticMain) return;
  const staticTitle = document.title;
  const staticDescription = document.querySelector('meta[name="description"]')?.content || "";
  const routeMain = document.createElement("main");
  routeMain.className = "route-main";
  routeMain.id = "route-main";
  routeMain.tabIndex = -1;
  routeMain.hidden = true;
  document.body.insertBefore(routeMain, staticMain.nextSibling);
  let currentRouteCleanup = null;
  let previousDepth = 0;
  let renderVersion = 0;

  async function render() {
    const version = ++renderVersion;
    const request = getRouteRequest();
    if (request.segments === null) {
      if (currentRouteCleanup) currentRouteCleanup();
      currentRouteCleanup = null;
      routeMain.hidden = true;
      routeMain.removeAttribute("id");
      staticMain.hidden = false;
      staticMain.id = "main-content";
      document.title = staticTitle;
      const description = document.querySelector('meta[name="description"]');
      if (description) description.content = staticDescription;
      document.body.classList.remove("is-printable-product");
      updateSEO({
        title: staticTitle,
        description: staticDescription,
        exactTitle: true,
      }, null, window.location.pathname);
      const breadcrumbHost = staticMain.querySelector(".breadcrumbs-host");
      if (breadcrumbHost) {
        renderBreadcrumbs(breadcrumbHost, getPageBreadcrumbs(document.body.dataset.page, data.site), data.site);
      }
      return;
    }

    if (request.segments === null) return;
    if (request.legacyHash && request.segments) {
      history.replaceState(history.state, "", getCleanPath(request.basePath, request.segments));
    }
    if (request.segments.length === 0) {
      if (currentRouteCleanup) currentRouteCleanup();
      currentRouteCleanup = null;
      if (request.legacyHash) {
        history.replaceState(history.state, "", request.basePath);
      }
      routeMain.hidden = true;
      routeMain.removeAttribute("id");
      staticMain.hidden = false;
      staticMain.id = "main-content";
      document.body.classList.remove("is-printable-product");
      document.title = staticTitle;
      const description = document.querySelector('meta[name="description"]');
      if (description) description.content = staticDescription;
      updateSEO({
        title: staticTitle,
        description: staticDescription,
        exactTitle: true,
      }, null, window.location.pathname);
      const breadcrumbHost = staticMain.querySelector(".breadcrumbs-host");
      if (breadcrumbHost) {
        renderBreadcrumbs(breadcrumbHost, getPageBreadcrumbs(document.body.dataset.page, data.site), data.site);
      }
      return;
    }

    let route;
    try {
      route = await resolveRoute(request.segments, data);
    } catch (error) {
      console.error("No se pudo cargar el módulo de esta ruta.", error);
      if (version !== renderVersion) return;
      staticMain.hidden = true;
      routeMain.hidden = false;
      routeMain.id = "main-content";
      routeMain.replaceChildren(createRouteLoadError(data));
      return;
    }
    if (version !== renderVersion) return;
    if (!route) route = createNotFound(data);
    if (currentRouteCleanup) currentRouteCleanup();
    currentRouteCleanup = route.cleanup || null;
    staticMain.hidden = true;
    staticMain.removeAttribute("id");
    routeMain.hidden = false;
    routeMain.id = "main-content";
    routeMain.classList.toggle("is-back", route.depth < previousDepth);
    routeMain.dataset.navigationDirection = route.depth < previousDepth ? "back" : "forward";
    previousDepth = route.depth || 0;
    routeMain.replaceChildren();

    const breadcrumbHost = document.createElement("div");
    breadcrumbHost.className = "breadcrumbs-host";
    routeMain.append(breadcrumbHost);
    renderBreadcrumbs(breadcrumbHost, route.breadcrumbs, data.site);
    routeMain.append(route.content);
    animations.refresh(routeMain);
    document.body.classList.toggle("is-printable-product", Boolean(route.product));
    const canonicalPath = getCleanPath(request.basePath, request.segments);
    updateSEO(route, route.product || null, canonicalPath);
    window.scrollTo({ top: 0, behavior: "auto" });
    routeMain.focus({ preventScroll: true });
  }

  window.addEventListener("hashchange", render);
  window.addEventListener("popstate", render);
  render();
}

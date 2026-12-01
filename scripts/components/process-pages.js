import { createProductPicture } from "./product-media.js";

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function quoteUrl(site, template, value, token) {
  const phone = site.contact.phones[0] || "";
  const number = phone.replace(/\D/g, "");
  const message = template.replace(token, value);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function createQuoteLink(site, href, label, className = "button button-red") {
  const link = document.createElement("a");
  link.className = className;
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  return link;
}

function createHero(data, { sectionLabel, title, summary, image, actionLabel, actionHref, scrollTarget }) {
  const { site } = data;
  const hero = document.createElement("section");
  hero.className = "products-hero process-hero";

  const media = document.createElement("div");
  media.className = "process-hero__media";
  media.append(createProductPicture({
    src: image,
    alt: title,
    site,
    variant: "category",
    loading: "eager",
    sizes: "100vw",
  }));

  const copy = document.createElement("div");
  copy.className = "products-hero__copy";
  copy.append(
    createText("p", "eyebrow", sectionLabel),
    createText("h1", "", title),
  );
  if (summary) copy.append(createText("p", "products-hero__slogan", summary));
  if (!summary) copy.append(createText("p", "products-hero__industry", site.company.industry));

  let action;
  if (actionHref) {
    action = createQuoteLink(site, actionHref, actionLabel, "button button-red products-hero__explore");
  } else {
    action = document.createElement("button");
    action.className = "button button-red products-hero__explore";
    action.type = "button";
    action.textContent = actionLabel;
    action.addEventListener("click", () => {
      const target = document.getElementById(scrollTarget);
      if (!target) return;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  const indicator = document.createElement("span");
  indicator.className = "products-hero__scroll";
  indicator.setAttribute("aria-hidden", "true");
  indicator.textContent = "↓";
  copy.append(action, indicator);
  hero.append(media, copy);
  return hero;
}

function createProcessCard(data, { name, summary, image, href, quoteHref, quoteLabel }) {
  const card = document.createElement("article");
  card.className = "product-category-card process-card";
  card.append(createProductPicture({
    src: image,
    alt: name,
    site: data.site,
    className: "product-category-card__picture",
    variant: "category",
    sizes: "(max-width: 479px) 100vw, (max-width: 767px) 50vw, 25vw",
  }));

  const copy = document.createElement("div");
  copy.className = "product-category-card__copy";
  const heading = document.createElement("h3");
  const headingLink = document.createElement("a");
  headingLink.href = href;
  headingLink.textContent = name;
  heading.append(headingLink);
  copy.append(heading);
  if (summary) copy.append(createText("p", "", summary));

  const arrow = createText("span", "product-category-card__arrow", "→");
  arrow.setAttribute("aria-hidden", "true");
  card.append(copy, arrow, createQuoteLink(
    data.site,
    quoteHref,
    quoteLabel,
    "button button-red process-card__quote",
  ));
  return card;
}

function createList(items, className = "process-item-list") {
  if (!items.length) return null;
  const list = document.createElement("ul");
  list.className = className;
  items.forEach((item) => list.append(createText("li", "", item)));
  return list;
}

function createConsultancyAccordion(items, site) {
  const accordion = document.createElement("div");
  accordion.className = "service-accordion";
  accordion.setAttribute("role", "group");
  accordion.setAttribute("aria-label", site.interface.serviceAccordionLabel);

  items.forEach((item, index) => {
    const details = document.createElement("details");
    details.className = "service-accordion__item";
    const separator = item.indexOf(":");
    const title = separator > 0
      ? item.slice(0, separator).trim()
      : `${site.interface.servicePointLabel} ${index + 1}`;
    const summary = document.createElement("summary");
    summary.append(
      createText("span", "service-accordion__number", String(index + 1).padStart(2, "0")),
      createText("span", "service-accordion__title", title),
    );
    details.append(summary);
    const content = separator > 0 ? item.slice(separator + 1).trim() : item;
    details.append(createText("p", "service-accordion__content", content));
    accordion.append(details);
  });
  return accordion;
}

function createCatalogHeading(site, eyebrow, title, summary) {
  const heading = document.createElement("header");
  heading.className = "product-catalog-browser__heading";
  heading.append(createText("p", "eyebrow", eyebrow), createText("h2", "", title));
  if (summary) heading.append(createText("p", "process-section__summary", summary));
  return heading;
}

function createCatalogPage(data, { title, eyebrow, summary, entries, createCard, exploreLabel }) {
  const { site } = data;
  const targetId = "process-catalog-list";
  const page = document.createElement("div");
  page.className = "product-route-view process-route-view";
  page.append(createHero(data, {
    sectionLabel: eyebrow,
    title,
    summary: site.company.slogan,
    image: "",
    actionLabel: exploreLabel,
    scrollTarget: targetId,
  }));

  const listing = document.createElement("section");
  listing.className = "product-catalog-browser";
  listing.id = targetId;
  listing.append(createCatalogHeading(site, eyebrow, title, summary));

  const grid = document.createElement("div");
  grid.className = "product-category-grid";
  entries.forEach((entry) => grid.append(createCard(entry, data)));
  listing.append(grid);
  page.append(listing);
  return page;
}

function getBrandMentions(summary, data) {
  if (!summary) return [];
  return data.brands.filter((brand) => {
    const inCatalog = data.products.some((product) => product.published && product.brand === brand.id);
    if (!inCatalog) return false;
    const alias = brand.name.split(/\s+/)[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${alias}\\b`, "i").test(summary);
  });
}

function createBrandLinks(summary, data) {
  const brands = getBrandMentions(summary, data);
  if (!brands.length) return null;

  const section = document.createElement("section");
  section.className = "service-brand-links";
  section.append(createText("h3", "", data.site.interface.serviceBrandsInCatalog));
  const list = document.createElement("ul");
  brands.forEach((brand) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#/productos/marca/${encodeURIComponent(brand.id)}`;
    link.textContent = brand.name;
    item.append(link);
    list.append(item);
  });
  section.append(list);
  return section;
}

function createSubserviceCard(service, subservice, data) {
  const href = `#/servicios/${encodeURIComponent(service.slug)}/${encodeURIComponent(subservice.slug)}`;
  const quoteHref = quoteUrl(
    data.site,
    data.site.contact.serviceWhatsAppMessageTemplate,
    subservice.name,
    "[servicio]",
  );
  const card = document.createElement("article");
  card.className = "process-subservice-card";
  card.append(createProductPicture({
    src: service.image,
    alt: subservice.name,
    site: data.site,
    className: "process-subservice-card__picture",
    variant: "category",
    sizes: "(max-width: 767px) 100vw, 50vw",
  }));
  const heading = document.createElement("h3");
  const link = document.createElement("a");
  link.href = href;
  link.textContent = subservice.name;
  heading.append(link);
  card.append(heading);
  if (subservice.summary) card.append(createText("p", "", subservice.summary));
  const items = createList(subservice.items);
  if (items) card.append(items);
  const brandLinks = createBrandLinks(subservice.summary, data);
  if (brandLinks) card.append(brandLinks);
  card.append(createQuoteLink(
    data.site,
    quoteHref,
    data.site.interface.serviceQuote,
    "button button-red process-subservice-card__quote",
  ));
  return card;
}

function createServiceCard(service, data) {
  const href = `#/servicios/${encodeURIComponent(service.slug)}`;
  const quoteHref = quoteUrl(
    data.site,
    data.site.contact.serviceWhatsAppMessageTemplate,
    service.name,
    "[servicio]",
  );
  return createProcessCard(data, {
    name: service.name,
    summary: service.summary || "",
    image: service.image,
    href,
    quoteHref,
    quoteLabel: data.site.interface.serviceQuote,
  });
}

function createServiceCatalog(data) {
  return createCatalogPage(data, {
    title: data.site.navigation.services,
    summary: data.site.company.industry,
    eyebrow: data.site.navigation.services,
    summary: "",
    entries: data.services,
    createCard: createServiceCard,
    exploreLabel: data.site.interface.serviceCatalogExplore,
  });
}

function createServiceDetail(data, service) {
  const { site } = data;
  const page = document.createElement("div");
  page.className = "product-route-view process-route-view";
  const quoteHref = quoteUrl(
    site,
    site.contact.serviceWhatsAppMessageTemplate,
    service.name,
    "[servicio]",
  );
  const sectionId = `service-content-${service.slug}`;
  page.append(createHero(data, {
    sectionLabel: site.navigation.services,
    title: service.name,
    summary: service.summary,
    summary: service.summary,
    image: service.image,
    actionLabel: site.interface.serviceQuote,
    actionHref: quoteHref,
  }));

  const content = document.createElement("section");
  content.className = "product-catalog-browser process-detail";
  content.id = sectionId;
  if (service.summary) {
    content.append(createCatalogHeading(site, site.navigation.services, service.name, service.summary));
  }

  if (service.items.length) {
    const itemsHeading = createCatalogHeading(
      site,
      site.navigation.services,
      service.slug === "consultoria-proyectos-industriales"
        ? site.interface.serviceConsultancyItemsTitle
        : site.interface.serviceIncludes,
      "",
    );
    content.append(itemsHeading);
    content.append(service.slug === "consultoria-proyectos-industriales"
      ? createConsultancyAccordion(service.items, site)
      : createList(service.items));
  }

  if (service.subservices.length) {
    content.append(createCatalogHeading(site, site.navigation.services, site.interface.serviceSubservices, ""));
    const grid = document.createElement("div");
    grid.className = "process-subservice-grid";
    service.subservices.forEach((subservice) => {
      grid.append(createSubserviceCard(service, subservice, data));
    });
    content.append(grid);
  }

  const quote = createQuoteLink(site, quoteHref, site.interface.serviceQuote);
  quote.classList.add("process-detail__quote");
  content.append(quote);
  page.append(content);
  return page;
}

function createSubserviceDetail(data, service, subservice) {
  const { site } = data;
  const page = document.createElement("div");
  page.className = "product-route-view process-route-view";
  const quoteHref = quoteUrl(
    site,
    site.contact.serviceWhatsAppMessageTemplate,
    subservice.name,
    "[servicio]",
  );
  page.append(createHero(data, {
    sectionLabel: service.name,
    title: subservice.name,
    summary: subservice.summary,
    summary: subservice.summary,
    image: service.image,
    actionLabel: site.interface.serviceQuote,
    actionHref: quoteHref,
  }));

  const content = document.createElement("section");
  content.className = "product-catalog-browser process-detail";
  if (subservice.summary) {
    content.append(createCatalogHeading(site, service.name, subservice.name, subservice.summary));
  }
  if (subservice.items.length) {
    content.append(
      createCatalogHeading(site, service.name, site.interface.serviceIncludes, ""),
      createList(subservice.items),
    );
  }
  const brandLinks = createBrandLinks(subservice.summary, data);
  if (brandLinks) content.append(brandLinks);
  const quote = createQuoteLink(site, quoteHref, site.interface.serviceQuote);
  quote.classList.add("process-detail__quote");
  content.append(quote);
  page.append(content);
  return page;
}

export function resolveServicesRoute(segments, data) {
  if (segments.length === 1) {
    return {
      title: data.site.navigation.services,
      breadcrumbs: [
        { label: data.site.navigation.home, href: "index.html" },
        { label: data.site.navigation.services, href: "#/servicios" },
      ],
      content: createServiceCatalog(data),
      depth: 0,
    };
  }
  if (segments.length > 3) return null;

  const service = data.services.find((item) => item.slug === segments[1]);
  if (!service) return null;
  if (segments.length === 2) {
    return {
      title: service.name,
      breadcrumbs: [
        { label: data.site.navigation.home, href: "index.html" },
        { label: data.site.navigation.services, href: "#/servicios" },
        { label: service.name, href: `#/servicios/${service.slug}` },
      ],
      content: createServiceDetail(data, service),
      depth: 1,
    };
  }

  const subservice = service.subservices.find((item) => item.slug === segments[2]);
  if (!subservice) return null;
  return {
    title: subservice.name,
    breadcrumbs: [
      { label: data.site.navigation.home, href: "index.html" },
      { label: data.site.navigation.services, href: "#/servicios" },
      { label: service.name, href: `#/servicios/${service.slug}` },
      { label: subservice.name, href: `#/servicios/${service.slug}/${subservice.slug}` },
    ],
    content: createSubserviceDetail(data, service, subservice),
    depth: 2,
  };
}

function createMachineCard(product, data) {
  const brand = data.brands.find((item) => item.id === product.brand);
  const category = data.categories.find((item) => item.id === product.category);
  const card = document.createElement("a");
  card.className = "product-card";
  card.href = `#/productos/${encodeURIComponent(product.category)}/${encodeURIComponent(product.slug)}`;
  card.append(createProductPicture({
    src: product.images[0] || "",
    alt: product.name,
    site: data.site,
    className: "product-card__picture",
    sizes: "(max-width: 479px) 100vw, (max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw",
  }));

  const copy = document.createElement("div");
  copy.className = "product-card__copy";
  copy.append(
    createText("span", "product-card__brand", brand?.name || ""),
    createText("h3", "", product.name),
  );
  if (product.summary) copy.append(createText("p", "product-card__summary", product.summary));
  if (category) copy.append(createText("span", "product-card__category", category.name));
  card.append(copy);
  return card;
}

function createLineCard(line, data) {
  const href = `#/lineas/${encodeURIComponent(line.slug)}`;
  const quoteHref = quoteUrl(
    data.site,
    data.site.contact.lineWhatsAppMessageTemplate,
    line.name,
    "[línea]",
  );
  return createProcessCard(data, {
    name: line.name,
    summary: line.summary,
    image: line.image,
    href,
    quoteHref,
    quoteLabel: data.site.interface.lineQuote,
  });
}

function createLineCatalog(data) {
  return createCatalogPage(data, {
    title: data.site.navigation.lines,
    summary: data.site.company.industry,
    eyebrow: data.site.navigation.lines,
    summary: "",
    entries: data.lines.filter((line) => line.published),
    createCard: createLineCard,
    exploreLabel: data.site.interface.lineCatalogExplore,
  });
}

function createLineDetail(data, line) {
  const { site } = data;
  const page = document.createElement("div");
  page.className = "product-route-view process-route-view";
  const quoteHref = quoteUrl(
    site,
    site.contact.lineWhatsAppMessageTemplate,
    line.name,
    "[línea]",
  );
  page.append(createHero(data, {
    sectionLabel: site.navigation.lines,
    title: line.name,
    summary: line.summary,
    summary: line.summary,
    image: line.image,
    actionLabel: site.interface.lineQuote,
    actionHref: quoteHref,
  }));

  const products = line.machines
    .map((slug) => data.products.find((product) => product.published && product.slug === slug))
    .filter(Boolean);
  if (products.length) {
    const content = document.createElement("section");
    content.className = "product-catalog-browser process-detail";
    content.append(
      createCatalogHeading(site, site.navigation.lines, site.interface.lineMachinesTitle, ""),
    );
    const grid = document.createElement("div");
    grid.className = "product-card-grid";
    products.forEach((product) => grid.append(createMachineCard(product, data)));
    content.append(grid);
    const quote = createQuoteLink(site, quoteHref, site.interface.lineQuote);
    quote.classList.add("process-detail__quote");
    content.append(quote);
    page.append(content);
  }
  return page;
}

export function resolveLinesRoute(segments, data) {
  const lines = data.lines.filter((line) => line.published);
  if (segments.length === 1) {
    return {
      title: data.site.navigation.lines,
      breadcrumbs: [
        { label: data.site.navigation.home, href: "index.html" },
        { label: data.site.navigation.lines, href: "#/lineas" },
      ],
      content: createLineCatalog(data),
      depth: 0,
    };
  }
  if (segments.length !== 2) return null;

  const line = lines.find((item) => item.slug === segments[1]);
  if (!line) return null;
  return {
    title: line.name,
    breadcrumbs: [
      { label: data.site.navigation.home, href: "index.html" },
      { label: data.site.navigation.lines, href: "#/lineas" },
      { label: line.name, href: `#/lineas/${line.slug}` },
    ],
    content: createLineDetail(data, line),
    depth: 1,
  };
}

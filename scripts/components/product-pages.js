import { createProductFilters } from "./product-filters.js";
import { createProductGallery } from "./product-gallery.js";
import { createImagePlaceholder, createProductPicture } from "./product-media.js";

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function getPublishedProducts(data) {
  return data.products.filter((product) => product.published);
}

function getBrand(data, id) {
  return data.brands.find((brand) => brand.id === id);
}

function getCategory(data, id) {
  return data.categories.find((category) => category.id === id);
}

function getBrandName(data, id) {
  return getBrand(data, id)?.name || "";
}

function getCategoryName(data, id) {
  return getCategory(data, id)?.name || "";
}

function productCountText(count, site) {
  const label = count === 1
    ? site.interface.productsProduct
    : site.interface.productsProducts;
  return `${count} ${label}`;
}

function createHeroIllustration(site) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.classList.add("products-hero__illustration");
  svg.setAttribute("viewBox", "0 0 1200 800");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", site.company.name);

  const lines = document.createElementNS(namespace, "g");
  lines.setAttribute("fill", "none");
  lines.setAttribute("stroke", "var(--blue)");
  lines.setAttribute("stroke-opacity", "0.48");
  lines.setAttribute("stroke-width", "2");
  const drawing = document.createElementNS(namespace, "path");
  drawing.setAttribute(
    "d",
    "M80 160h480M80 190h330M80 220h410M130 650V420h90v230m35 0V345h110v305m45 0V470h130v180M115 420h120m-95 42h70m-70 42h70m-70 42h70m-70 42h70m-70 42h70m-35-285v-70h235v70m-205 0v-42h175v42M430 225a95 95 0 1 0 0 190a95 95 0 1 0 0-190m0 0v190m-95-95h190m-163-68 136 136m0-136L362 388",
  );
  lines.append(drawing);

  const accent = document.createElementNS(namespace, "circle");
  accent.setAttribute("cx", "430");
  accent.setAttribute("cy", "320");
  accent.setAttribute("r", "9");
  accent.setAttribute("fill", "var(--red)");

  const mark = document.createElementNS(namespace, "text");
  mark.setAttribute("x", "80");
  mark.setAttribute("y", "540");
  mark.setAttribute("fill", "var(--white)");
  mark.setAttribute("font-family", "var(--font-heading)");
  mark.setAttribute("font-size", "96");
  mark.setAttribute("font-weight", "800");
  mark.setAttribute("letter-spacing", "3");
  mark.textContent = site.company.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");
  svg.append(lines, accent, mark);
  return svg;
}

function createCatalogHero(data) {
  const { site } = data;
  const heroImages = site.productCatalog?.hero || {};

  const hero = document.createElement("section");
  hero.className = "products-hero";
  let heroMedia;
  const mobileImage = heroImages.mobileImage;
  const desktopImage = heroImages.desktopImage;
  if (mobileImage || desktopImage) {
    const picture = document.createElement("picture");
    picture.className = "products-hero__picture";
    if (mobileImage && desktopImage) {
      const mobileSource = document.createElement("source");
      mobileSource.media = "(max-width: 767px)";
      mobileSource.srcset = mobileImage;
      const desktopSource = document.createElement("source");
      desktopSource.media = "(min-width: 768px)";
      desktopSource.srcset = desktopImage;
      picture.append(mobileSource, desktopSource);
    }
    const image = document.createElement("img");
    image.src = desktopImage || mobileImage;
    image.alt = "";
    image.width = desktopImage ? 1600 : 640;
    image.height = desktopImage ? 1000 : 960;
    image.sizes = "100vw";
    image.fetchPriority = "high";
    image.decoding = "async";
    image.addEventListener("error", () => {
      picture.replaceWith(createHeroIllustration(site));
    }, { once: true });
    picture.append(image);
    heroMedia = picture;
  } else {
    heroMedia = createHeroIllustration(site);
  }

  const copy = document.createElement("div");
  copy.className = "products-hero__copy";
  copy.append(
    createText("p", "eyebrow", site.navigation.products),
    createText("h1", "", site.company.name),
    createText("p", "products-hero__slogan", site.company.slogan),
    createText("p", "products-hero__industry", site.company.industry),
  );
  const explore = document.createElement("button");
  explore.className = "button button-red products-hero__explore";
  explore.type = "button";
  explore.textContent = site.interface.productsExplore;
  const indicator = document.createElement("span");
  indicator.className = "products-hero__scroll";
  indicator.setAttribute("aria-hidden", "true");
  indicator.textContent = "↓";
  copy.append(explore, indicator);
  hero.append(heroMedia, copy);
  return hero;
}

function createCategoryCard(category, data, products) {
  const count = products.filter((product) => product.category === category.id).length;
  const card = document.createElement("a");
  card.className = "product-category-card";
  card.href = `#/productos/${encodeURIComponent(category.id)}`;
  card.append(category.image
    ? createProductPicture({
      src: category.image,
      alt: category.name,
      site: data.site,
      className: "product-category-card__picture",
      variant: "category",
      sizes: "(max-width: 479px) 100vw, (max-width: 767px) 50vw, 25vw",
    })
    : createImagePlaceholder(data.site, category.name, "category"));
  const copy = document.createElement("div");
  copy.className = "product-category-card__copy";
  copy.append(
    createText("h3", "", category.name),
    createText("p", "", productCountText(count, data.site)),
  );
  const arrow = createText("span", "product-category-card__arrow", "→");
  arrow.setAttribute("aria-hidden", "true");
  card.append(copy, arrow);
  return card;
}

function createBrandCard(brand, data, products) {
  const count = products.filter((product) => product.brand === brand.id).length;
  const card = document.createElement("a");
  card.className = "product-brand-card";
  card.href = `#/productos/marca/${encodeURIComponent(brand.id)}`;
  card.append(brand.logo
    ? createProductPicture({
      src: brand.logo,
      alt: brand.name,
      site: data.site,
      className: "product-brand-card__logo",
      variant: "brand",
      sizes: "(max-width: 640px) 50vw, 25vw",
    })
    : createImagePlaceholder(data.site, brand.name, "brand"));
  const copy = document.createElement("div");
  copy.className = "product-brand-card__copy";
  copy.append(createText("h3", "", brand.name));
  if (brand.summary) copy.append(createText("p", "", brand.summary));
  copy.append(createText("span", "product-brand-card__count", productCountText(count, data.site)));
  card.append(copy);
  return card;
}

function createProductCard(product, data) {
  const brandName = getBrandName(data, product.brand);
  const card = document.createElement("a");
  card.className = "product-card";
  card.href = `#/productos/${encodeURIComponent(product.category)}/${encodeURIComponent(product.slug)}`;
  const imagePath = Array.isArray(product.images) ? product.images[0] : "";
  card.append(createProductPicture({
    src: imagePath,
    alt: product.name,
    site: data.site,
    className: "product-card__picture",
    sizes: "(max-width: 479px) 100vw, (max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw",
  }));
  const copy = document.createElement("div");
  copy.className = "product-card__copy";
  copy.append(
    createText("span", "product-card__brand", brandName),
    createText("h3", "", product.name),
  );
  if (product.summary) {
    copy.append(createText("p", "product-card__summary", product.summary));
  }
  const categoryName = getCategoryName(data, product.category);
  if (categoryName) {
    copy.append(createText("span", "product-card__category", categoryName));
  }
  card.append(copy);
  return card;
}

function createViewTabs(site, onChange) {
  const tabs = document.createElement("div");
  tabs.className = "product-view-tabs";
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", site.navigation.products);

  const categoryTab = document.createElement("button");
  categoryTab.className = "product-view-tabs__button";
  categoryTab.type = "button";
  categoryTab.id = "product-view-categories";
  categoryTab.setAttribute("role", "tab");
  categoryTab.setAttribute("aria-controls", "product-catalog-grid");
  categoryTab.textContent = site.interface.productsViewCategory;

  const brandTab = document.createElement("button");
  brandTab.className = "product-view-tabs__button";
  brandTab.type = "button";
  brandTab.id = "product-view-brands";
  brandTab.setAttribute("role", "tab");
  brandTab.setAttribute("aria-controls", "product-catalog-grid");
  brandTab.textContent = site.interface.productsViewBrand;
  categoryTab.addEventListener("click", () => onChange("category"));
  brandTab.addEventListener("click", () => onChange("brand"));
  tabs.append(categoryTab, brandTab);
  return { tabs, categoryTab, brandTab };
}

function createCatalogView(data) {
  const { site } = data;
  const products = getPublishedProducts(data);
  const page = document.createElement("div");
  page.className = "product-route-view product-catalog-view";
  const hero = createCatalogHero(data);
  page.append(hero);

  const browser = document.createElement("section");
  browser.className = "product-catalog-browser";
  browser.id = "product-browser";
  const exploreButton = hero.querySelector(".products-hero__explore");
  exploreButton.addEventListener("click", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    browser.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
  const heading = document.createElement("div");
  heading.className = "product-catalog-browser__heading";
  heading.append(
    createText("p", "eyebrow", site.navigation.products),
    createText("h2", "", site.interface.productsCategories),
  );

  const grid = document.createElement("div");
  grid.className = "product-catalog-grid";
  grid.id = "product-catalog-grid";
  grid.setAttribute("role", "tabpanel");
  grid.tabIndex = 0;
  const viewGrid = document.createElement("div");
  viewGrid.className = "product-category-grid";

  let activeView = "category";
  let tabs;
  function renderView(view) {
    activeView = view;
    const categoriesView = view === "category";
    tabs.categoryTab.setAttribute("aria-selected", String(categoriesView));
    tabs.categoryTab.tabIndex = categoriesView ? 0 : -1;
    grid.setAttribute("aria-labelledby", categoriesView ? tabs.categoryTab.id : tabs.brandTab.id);
    tabs.brandTab.setAttribute("aria-selected", String(!categoriesView));
    tabs.brandTab.tabIndex = categoriesView ? -1 : 0;
    heading.querySelector("h2").textContent = categoriesView
      ? site.interface.productsCategories
      : site.interface.productsBrands;
    viewGrid.className = categoriesView ? "product-category-grid" : "product-brand-grid";
    viewGrid.replaceChildren(...(categoriesView
      ? data.categories.map((category) => createCategoryCard(category, data, products))
      : data.brands
        .filter((brand) => products.some((product) => product.brand === brand.id))
        .map((brand) => createBrandCard(brand, data, products))));
  }

  tabs = createViewTabs(site, renderView);
  tabs.categoryTab.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      tabs.brandTab.focus();
      renderView("brand");
    }
  });
  tabs.brandTab.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      tabs.categoryTab.focus();
      renderView("category");
    }
  });
  grid.append(viewGrid);
  browser.append(heading, tabs.tabs, grid);
  page.append(browser);
  renderView(activeView);
  return page;
}

function renderProductResults(grid, count, emptyMessage, products, data) {
  grid.replaceChildren(...products.map((product) => createProductCard(product, data)));
  count.textContent = productCountText(products.length, data.site);
  emptyMessage.hidden = products.length > 0;
}

function createListingView(data, { category, brand }) {
  const { site } = data;
  const routeType = category ? "category" : "brand";
  const page = document.createElement("section");
  page.className = "product-route-view product-listing-view";

  const heading = document.createElement("header");
  heading.className = "product-listing-heading";
  heading.append(
    createText("p", "eyebrow", site.navigation.products),
    createText("h1", "", category ? category.name : brand.name),
  );
  const summary = category?.summary || brand?.summary;
  if (summary) heading.append(createText("p", "product-listing-heading__summary", summary));

  const layout = document.createElement("div");
  layout.className = "product-listing-layout";
  const sidebar = document.createElement("aside");
  sidebar.className = "product-listing-sidebar";
  const results = document.createElement("section");
  results.className = "product-listing-results";
  results.setAttribute("aria-label", site.interface.productsListTitle);

  const resultsHeader = document.createElement("div");
  resultsHeader.className = "product-listing-results__heading";
  resultsHeader.append(
    createText("h2", "", site.interface.productsListTitle),
    createText("p", "product-listing-results__count", ""),
  );
  const count = resultsHeader.querySelector("p");
  count.setAttribute("aria-live", "polite");
  const grid = document.createElement("div");
  grid.className = "product-card-grid";
  const emptyMessage = createText(
    "p",
    "product-listing-empty",
    site.interface.productsNoResults,
  );
  emptyMessage.hidden = true;

  const filters = createProductFilters({
    site,
    categories: data.categories,
    brands: data.brands,
    initialCategory: category?.id || "",
    initialBrand: brand?.id || "",
    routeType,
    onChange: (selection) => {
      let products = getPublishedProducts(data);
      if (selection.category) {
        products = products.filter((product) => product.category === selection.category);
      }
      if (selection.brand) {
        products = products.filter((product) => product.brand === selection.brand);
      }
      renderProductResults(grid, count, emptyMessage, products, data);
    },
    onCategoryRouteChange: (categoryId) => {
      window.location.hash = categoryId
        ? `#/productos/${encodeURIComponent(categoryId)}`
        : "#/productos";
    },
    onBrandRouteChange: (brandId) => {
      window.location.hash = brandId
        ? `#/productos/marca/${encodeURIComponent(brandId)}`
        : "#/productos";
    },
  });

  sidebar.append(filters.panel);
  results.append(filters.toolbar, resultsHeader, grid, emptyMessage);
  layout.append(sidebar, results);
  page.append(heading, layout);
  return {
    content: page,
    cleanup: filters.destroy,
  };
}

function createQuoteLink(product, brand, site) {
  const phone = site.contact.phones.find((number) => typeof number === "string" && number.trim());
  const link = document.createElement("a");
  link.className = "button button-red product-detail__quote";
  link.textContent = site.interface.productsQuote;
  if (!phone) {
    link.href = "contacto.html";
    return link;
  }
  const message = site.contact.whatsappMessageTemplate
    .replace(/\[producto\]/g, product.name)
    .replace(/\[marca\]/g, brand.name);
  link.href = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function formatProductPrice(product, site) {
  const price = product.price;
  if (price?.show && price.amount !== null && price.amount !== "") {
    const amount = Number(price.amount);
    if (Number.isFinite(amount)) {
      const formatter = price.currency
        ? new Intl.NumberFormat(site.locale, {
          style: "currency",
          currency: price.currency,
        })
        : new Intl.NumberFormat(site.locale);
      return formatter.format(amount);
    }
  }
  return product.priceFallbackText || site.interface.productsPriceOnRequest;
}

function createListSection(title, values, className) {
  const items = Array.isArray(values)
    ? values.filter((value) => typeof value === "string" && value.trim())
    : [];
  if (!items.length) return null;
  const section = document.createElement("section");
  section.className = `product-detail-section ${className}`;
  section.append(createText("h2", "", title));
  const list = document.createElement("ul");
  list.className = "product-detail-list";
  items.forEach((value) => list.append(createText("li", "", value)));
  section.append(list);
  return section;
}

function createSpecificationsSection(title, specs) {
  const validSpecs = Array.isArray(specs)
    ? specs.filter((spec) => (
      spec?.label
      && spec.value !== null
      && spec.value !== undefined
      && String(spec.value).trim()
    ))
    : [];
  if (!validSpecs.length) return null;
  const section = document.createElement("section");
  section.className = "product-detail-section product-specifications";
  section.append(createText("h2", "", title));
  const list = document.createElement("dl");
  list.className = "product-specifications__list";
  validSpecs.forEach((spec) => {
    list.append(
      createText("dt", "", spec.label),
      createText("dd", "", String(spec.value)),
    );
  });
  section.append(list);
  return section;
}

function createMaterialsSection(product, site) {
  const materials = Array.isArray(product.materials)
    ? product.materials.filter((material) => material && typeof material === "object")
    : [];
  const records = materials.map((material) => {
    const entries = Object.entries(material).filter(([, value]) => (
      value !== null && value !== undefined && String(value).trim()
    ));
    return { material, entries };
  }).filter((record) => record.entries.length);
  if (!records.length) return null;

  const section = document.createElement("section");
  section.className = "product-detail-section product-materials";
  section.append(createText("h2", "", site.interface.productsMaterials));
  const cards = document.createElement("div");
  cards.className = "product-materials__grid";
  records.forEach(({ material, entries }) => {
    const card = document.createElement("article");
    card.className = "product-material-card";
    const component = material.component;
    if (component) card.append(createText("h3", "", String(component)));
    const values = document.createElement("dl");
    values.className = "product-material-card__values";
    entries.forEach(([key, value]) => {
      if (key === "component") return;
      const label = site.interface.productsMaterialFields?.[key];
      if (!label) return;
      values.append(
        createText("dt", "", label),
        createText("dd", "", String(value)),
      );
    });
    if (values.childElementCount) card.append(values);
    cards.append(card);
  });
  if (cards.childElementCount) section.append(cards);
  return section.childElementCount > 1 ? section : null;
}

function createProductDetailView(product, data) {
  const { site } = data;
  const brand = getBrand(data, product.brand);
  const category = getCategory(data, product.category);
  const page = document.createElement("article");
  page.className = "product-route-view product-detail-view";

  const detail = document.createElement("div");
  detail.className = "product-detail-layout";
  const gallery = createProductGallery(product, site);
  const information = document.createElement("aside");
  information.className = "product-detail-information";
  information.append(
    createText("p", "eyebrow", brand.name),
    createText("h1", "", product.name),
  );
  if (category) {
    information.append(createText("p", "product-detail-information__category", category.name));
  }
  const description = product.description || product.summary;
  if (description) {
    information.append(createText("p", "product-detail-information__summary", description));
  }

  const price = document.createElement("div");
  price.className = "product-detail__price";
  price.append(
    createText("span", "", site.interface.productsPrice),
    createText("strong", "", formatProductPrice(product, site)),
  );
  if (product.price?.note) {
    price.append(createText("small", "product-detail__price-note", product.price.note));
  }
  information.append(price, createQuoteLink(product, brand, site));
  if (product.datasheetPdf) {
    const datasheet = document.createElement("a");
    datasheet.className = "product-detail__datasheet";
    datasheet.href = product.datasheetPdf;
    datasheet.textContent = site.interface.productsDatasheet;
    datasheet.download = "";
    information.append(datasheet);
  }
  detail.append(gallery, information);

  const sections = document.createElement("div");
  sections.className = "product-detail-sections";
  const features = createListSection(
    site.interface.productsFeatures,
    product.features,
    "product-features",
  );
  const applications = createListSection(
    site.interface.productsApplications,
    product.applications,
    "product-applications",
  );
  const specifications = createSpecificationsSection(
    site.interface.productsSpecifications,
    product.specs,
  );
  const materials = createMaterialsSection(product, site);
  [features, applications, specifications, materials]
    .filter(Boolean)
    .forEach((section) => sections.append(section));

  const relatedProducts = Array.isArray(product.related) && product.related.length
    ? product.related.map((id) => data.products.find((item) => item.id === id)).filter(Boolean)
    : getPublishedProducts(data).filter((item) => (
      item.category === product.category && item.id !== product.id
    ));
  const relatedSection = document.createElement("section");
  relatedSection.className = "product-related";
  relatedSection.append(createText("h2", "", site.interface.productsRelated));
  const relatedGrid = document.createElement("div");
  relatedGrid.className = "product-card-grid";
  relatedGrid.append(...relatedProducts.map((item) => createProductCard(item, data)));
  if (relatedGrid.childElementCount) {
    relatedSection.append(relatedGrid);
    sections.append(relatedSection);
  }

  page.append(detail);
  if (sections.childElementCount) page.append(sections);
  const printContact = document.createElement("section");
  printContact.className = "product-detail-contact";
  printContact.append(createText("h2", "", site.interface.contactOfficesTitle));
  site.contact.phones.forEach((phone) => {
    const link = document.createElement("a");
    link.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
    link.textContent = phone;
    printContact.append(link);
  });
  site.offices.forEach((office) => {
    const address = document.createElement("address");
    address.append(
      createText("strong", "", office.name),
      document.createTextNode(` — ${office.address}, ${office.city}, ${office.department}`),
    );
    printContact.append(address);
  });
  page.append(printContact);
  return page;
}

function createProductBreadcrumbs(site, category, product, brand) {
  const items = [
    { label: site.navigation.home, href: "index.html" },
    { label: site.navigation.products, href: "#/productos" },
  ];
  if (brand) {
    items.push({
      label: brand.name,
      href: `#/productos/marca/${encodeURIComponent(brand.id)}`,
    });
  } else if (category) {
    items.push({
      label: category.name,
      href: `#/productos/${encodeURIComponent(category.id)}`,
    });
  }
  if (product) {
    items.push({
      label: product.name,
      href: `#/productos/${encodeURIComponent(category.id)}/${encodeURIComponent(product.slug)}`,
    });
  }
  return items;
}

export function resolveProductsRoute(segments, data) {
  if (segments[0] !== "productos") return null;
  const { site } = data;
  if (segments.length === 1) {
    return {
      title: site.navigation.products,
      summary: site.company.industry,
      breadcrumbs: createProductBreadcrumbs(site),
      content: createCatalogView(data),
      depth: 0,
    };
  }

  if (segments[1] === "marca") {
    if (segments.length !== 3) return null;
    const brand = getBrand(data, segments[2]);
    if (!brand) return null;
    const listing = createListingView(data, { brand });
    return {
      title: brand.name,
      summary: brand.summary,
      breadcrumbs: createProductBreadcrumbs(site, null, null, brand),
      content: listing.content,
      cleanup: listing.cleanup,
      depth: 1,
    };
  }

  const category = getCategory(data, segments[1]);
  if (!category) return null;
  if (segments.length === 2) {
    const listing = createListingView(data, { category });
    return {
      title: category.name,
      summary: category.summary,
      breadcrumbs: createProductBreadcrumbs(site, category),
      content: listing.content,
      cleanup: listing.cleanup,
      depth: 1,
    };
  }
  if (segments.length !== 3) return null;
  const product = getPublishedProducts(data).find((item) => (
    item.slug === segments[2] && item.category === category.id
  ));
  if (!product) return null;
  return {
    title: product.name,
    summary: product.description || product.summary,
    product,
    breadcrumbs: createProductBreadcrumbs(site, category, product),
    content: createProductDetailView(product, data),
    depth: 2,
  };
}

function ensureMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

function ensureCanonical() {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.append(link);
  }
  return link;
}

function absoluteUrl(value, baseUrl) {
  try {
    return new URL(value, baseUrl).href;
  } catch {
    return "";
  }
}

function setStructuredData(id, value) {
  let script = document.getElementById(id);
  if (!value) {
    script?.remove();
    return;
  }
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.append(script);
  }
  script.textContent = JSON.stringify(value).replace(/</g, "\\u003c");
}

function createOrganizationData(site, rootUrl) {
  const sameAs = site.contact.facebook ? [site.contact.facebook] : [];
  const contactPoints = site.contact.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone,
    contactType: "customer service",
    areaServed: "BO",
    availableLanguage: "Spanish",
  }));
  const offices = site.offices.map((office, index) => ({
    "@type": "LocalBusiness",
    "@id": `${rootUrl}#office-${index + 1}`,
    name: `${site.company.name} — ${office.name}`,
    telephone: site.contact.phones,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressRegion: office.department,
      addressCountry: office.country,
    },
  }));
  const organization = {
    "@type": "Organization",
    "@id": `${rootUrl}#organization`,
    name: site.company.name,
    slogan: site.company.slogan,
    description: site.company.industry,
    areaServed: "BO",
    contactPoint: contactPoints,
    subOrganization: offices,
    sameAs,
  };
  if (rootUrl) organization.url = rootUrl;
  return {
    "@context": "https://schema.org",
    "@graph": [organization, ...offices],
  };
}

function createProductData(product, data, canonicalUrl) {
  const brand = data.brands.find((item) => item.id === product.brand);
  const value = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: brand?.name || product.brand },
    url: canonicalUrl,
  };
  const description = product.description || product.summary;
  if (description) value.description = description;
  const images = [...document.querySelectorAll(".product-gallery__stage img")]
    .filter((image) => image.complete && image.naturalWidth > 0)
    .map((image) => image.currentSrc)
    .filter(Boolean);
  if (images.length) value.image = images;
  const price = product.price;
  if (price?.show && price.amount !== null && price.amount !== "" && price.currency) {
    const amount = Number(price.amount);
    if (Number.isFinite(amount) && amount >= 0) {
      value.offers = {
        "@type": "Offer",
        price: amount,
        priceCurrency: price.currency,
      };
    }
  }
  return value;
}

export function initializeSEO(data) {
  const { site } = data;
  const baseUrl = site.seo.baseUrl
    ? new URL(site.seo.baseUrl).href.replace(/\/?$/, "/")
    : new URL(document.querySelector("base[href]")?.href || "/", window.location.href).href;
  setStructuredData("site-structured-data", createOrganizationData(site, baseUrl));

  return function updateRouteSEO(route, product, canonicalPath) {
    const canonicalUrl = absoluteUrl(canonicalPath || window.location.pathname, baseUrl);
    let title = `${site.company.name} | ${site.company.industry}`;
    if (route) {
      title = route.exactTitle ? route.title : `${route.title} | ${site.company.name}`;
    }
    const description = route?.description
      || route?.summary
      || (route ? `${route.title}. ${site.company.slogan}` : "")
      || document.querySelector('meta[name="description"]')?.content
      || site.company.slogan;
    const loadedProductImage = document.querySelector(".product-gallery__stage img");
    const hasProductImage = Boolean(
      product && loadedProductImage?.complete && loadedProductImage.naturalWidth > 0,
    );
    const socialImage = hasProductImage ? loadedProductImage.currentSrc : site.seo.socialImage;
    const imageUrl = absoluteUrl(socialImage, baseUrl);

    document.title = title;
    ensureMeta("name", "description", description.slice(0, 180));
    ensureMeta("property", "og:type", product ? "product" : "website");
    ensureMeta("property", "og:site_name", site.company.name);
    ensureMeta("property", "og:locale", site.locale.replace("-", "_"));
    ensureMeta("property", "og:title", title);
    ensureMeta("property", "og:description", description.slice(0, 180));
    ensureMeta("property", "og:url", canonicalUrl);
    ensureMeta("property", "og:image", imageUrl);
    ensureMeta("property", "og:image:alt", hasProductImage ? product.name : site.company.name);
    if (hasProductImage) {
      document.head.querySelector('meta[property="og:image:width"]')?.remove();
      document.head.querySelector('meta[property="og:image:height"]')?.remove();
    } else {
      ensureMeta("property", "og:image:width", "1200");
      ensureMeta("property", "og:image:height", "630");
    }
    ensureMeta("name", "twitter:card", "summary_large_image");
    ensureMeta("name", "twitter:title", title);
    ensureMeta("name", "twitter:description", description.slice(0, 180));
    ensureMeta("name", "twitter:image", imageUrl);
    ensureCanonical().href = canonicalUrl;

    setStructuredData(
      "page-structured-data",
      product ? createProductData(product, data, canonicalUrl) : null,
    );
  };
}

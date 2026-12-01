function companyMark(site) {
  return site.company.name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("");
}

export function createImagePlaceholder(site, label, variant = "product") {
  const placeholder = document.createElement("div");
  placeholder.className = `product-image-placeholder product-image-placeholder--${variant}`;
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute(
    "aria-label",
    `${site.company.name}: ${label}. ${site.interface.productsImageUnavailable}`,
  );

  const mark = document.createElement("span");
  mark.className = "product-image-placeholder__mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = companyMark(site);

  const name = document.createElement("span");
  name.className = "product-image-placeholder__name";
  name.setAttribute("aria-hidden", "true");
  name.textContent = site.company.name;
  placeholder.append(mark, name);
  return placeholder;
}

export function createProductPicture({
  src,
  alt,
  site,
  className = "",
  variant = "product",
  loading = "lazy",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}) {
  if (typeof src !== "string" || !src.trim()) {
    return createImagePlaceholder(site, alt, variant);
  }

  const picture = document.createElement("picture");
  picture.className = className;
  picture.classList.add("image-loading");

  const image = document.createElement("img");
  image.alt = alt;
  image.width = 800;
  image.height = 600;
  image.loading = loading;
  if (loading === "eager") image.fetchPriority = "high";
  image.decoding = "async";
  image.sizes = sizes;
  const markLoaded = () => {
    picture.classList.remove("image-loading");
    picture.classList.add("image-loaded");
  };
  image.addEventListener("load", markLoaded, { once: true });
  image.addEventListener("error", () => {
    picture.replaceWith(createImagePlaceholder(site, alt, variant));
  }, { once: true });

  image.src = src;
  picture.append(image);
  if (image.complete) {
    if (image.naturalWidth) markLoaded();
    else return createImagePlaceholder(site, alt, variant);
  }
  return picture;
}

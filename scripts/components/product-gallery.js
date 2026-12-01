import { createImagePlaceholder, createProductPicture } from "./product-media.js";

function createButton(text, className, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.setAttribute("aria-label", label);
  return button;
}

export function createProductGallery(product, site) {
  const images = Array.isArray(product.images) && product.images.length
    ? product.images
    : [""];
  const gallery = document.createElement("section");
  gallery.className = "product-gallery";
  gallery.setAttribute("aria-label", site.interface.productsGallery);

  const stage = document.createElement("div");
  stage.className = "product-gallery__stage";
  stage.tabIndex = 0;
  stage.setAttribute("role", "group");
  stage.setAttribute("aria-label", site.interface.productsGallery);

  const imageFrame = document.createElement("div");
  imageFrame.className = "product-gallery__image";
  const zoom = createButton(
    "↗",
    "product-gallery__zoom",
    site.interface.productsOpenImage,
  );
  const counter = document.createElement("span");
  counter.className = "product-gallery__counter";
  counter.setAttribute("aria-live", "polite");

  const controls = document.createElement("div");
  controls.className = "product-gallery__controls";
  const previous = createButton(
    "‹",
    "product-gallery__arrow",
    site.interface.productsPreviousImage,
  );
  const next = createButton(
    "›",
    "product-gallery__arrow",
    site.interface.productsNextImage,
  );
  controls.append(previous, next);

  const indicators = document.createElement("div");
  indicators.className = "product-gallery__indicators";
  indicators.setAttribute("role", "group");
  indicators.setAttribute("aria-label", site.interface.productsGallery);

  const thumbnails = document.createElement("div");
  thumbnails.className = "product-gallery__thumbnails";
  const lightbox = document.createElement("dialog");
  lightbox.className = "product-lightbox";
  lightbox.setAttribute("aria-label", site.interface.productsGallery);

  const lightboxClose = createButton(
    "×",
    "product-lightbox__close",
    site.interface.productsCloseImage,
  );
  const lightboxStage = document.createElement("div");
  lightboxStage.className = "product-lightbox__stage";
  const lightboxPrevious = createButton(
    "‹",
    "product-lightbox__arrow",
    site.interface.productsPreviousImage,
  );
  const lightboxNext = createButton(
    "›",
    "product-lightbox__arrow",
    site.interface.productsNextImage,
  );
  lightbox.append(lightboxClose, lightboxPrevious, lightboxStage, lightboxNext);

  let selectedIndex = 0;
  let pointerStart = null;
  const imageButtons = [];
  const thumbnailButtons = [];

  function getImageLabel(index) {
    return `${product.name}, ${index + 1} ${site.interface.productsImageOf} ${images.length}`;
  }

  function renderSelectedImage(target, index, loading = "lazy") {
    const imagePath = images[index];
    if (typeof imagePath === "string" && imagePath.trim()) {
      const picture = createProductPicture({
        src: imagePath,
        alt: getImageLabel(index),
        site,
        className: "product-gallery__picture",
        loading,
        sizes: "(max-width: 767px) 100vw, 55vw",
      });
      const image = picture.querySelector("img");
      if (target === imageFrame && image) {
        image.addEventListener("error", () => {
          zoom.disabled = true;
        }, { once: true });
      }
      target.replaceChildren(picture);
      return;
    }
    target.replaceChildren(createImagePlaceholder(site, product.name));
  }

  function renderLightboxImage() {
    renderSelectedImage(lightboxStage, selectedIndex, "eager");
  }

  function selectImage(index) {
    selectedIndex = (index + images.length) % images.length;
    renderSelectedImage(imageFrame, selectedIndex, selectedIndex === 0 ? "eager" : "lazy");
    counter.textContent = `${selectedIndex + 1} ${site.interface.productsImageOf} ${images.length}`;
    imageButtons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === selectedIndex));
    });
    thumbnailButtons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-current", String(buttonIndex === selectedIndex));
    });
    zoom.disabled = !stage.querySelector("img");
    if (lightbox.open) renderLightboxImage();
  }

  images.forEach((imagePath, index) => {
    const indicator = createButton(
      String(index + 1),
      "product-gallery__indicator",
      getImageLabel(index),
    );
    indicator.addEventListener("click", () => selectImage(index));
    imageButtons.push(indicator);
    indicators.append(indicator);

    const thumbnail = createButton(
      "",
      "product-gallery__thumbnail",
      getImageLabel(index),
    );
    if (typeof imagePath === "string" && imagePath.trim()) {
      thumbnail.append(createProductPicture({
        src: imagePath,
        alt: "",
        site,
        className: "product-gallery__thumbnail-picture",
        loading: "lazy",
        sizes: "96px",
      }));
    } else {
      thumbnail.append(createImagePlaceholder(site, product.name, "thumbnail"));
    }
    thumbnail.addEventListener("click", () => selectImage(index));
    thumbnailButtons.push(thumbnail);
    thumbnails.append(thumbnail);
  });

  previous.addEventListener("click", () => selectImage(selectedIndex - 1));
  next.addEventListener("click", () => selectImage(selectedIndex + 1));
  lightboxPrevious.addEventListener("click", () => selectImage(selectedIndex - 1));
  lightboxNext.addEventListener("click", () => selectImage(selectedIndex + 1));
  zoom.addEventListener("click", () => {
    const image = stage.querySelector("img");
    if (image && image.complete && image.naturalWidth > 0) {
      renderLightboxImage();
      lightbox.showModal();
    }
  });
  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectImage(selectedIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      selectImage(selectedIndex + 1);
    }
  });
  lightbox.addEventListener("cancel", (event) => {
    event.preventDefault();
    lightbox.close();
  });
  stage.addEventListener("pointerdown", (event) => {
    pointerStart = event.clientX;
  });
  stage.addEventListener("pointerup", (event) => {
    if (pointerStart === null || images.length < 2) return;
    const difference = event.clientX - pointerStart;
    pointerStart = null;
    if (Math.abs(difference) < 48) return;
    selectImage(selectedIndex + (difference < 0 ? 1 : -1));
  });
  stage.addEventListener("pointercancel", () => {
    pointerStart = null;
  });

  stage.append(imageFrame, zoom, counter, controls);
  gallery.append(stage, indicators, thumbnails, lightbox);
  selectImage(0);

  if (images.length < 2) {
    controls.hidden = true;
    indicators.hidden = true;
    thumbnails.hidden = true;
  }

  return gallery;
}

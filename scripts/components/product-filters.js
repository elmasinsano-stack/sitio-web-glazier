function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = value;
  return element;
}

function createOption(value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  return option;
}

export function createProductFilters({
  site,
  categories,
  brands,
  initialCategory = "",
  initialBrand = "",
  routeType,
  onChange,
  onCategoryRouteChange,
  onBrandRouteChange,
}) {
  const state = { category: initialCategory, brand: initialBrand };
  const toolbar = document.createElement("div");
  toolbar.className = "product-filters-toolbar";
  toolbar.setAttribute("aria-label", site.interface.productsActiveFilters);

  const openButton = document.createElement("button");
  openButton.className = "product-filters-toolbar__open";
  openButton.type = "button";
  openButton.textContent = site.interface.productsFilter;

  const chips = document.createElement("div");
  chips.className = "product-filter-chips";
  chips.setAttribute("aria-label", site.interface.productsActiveFilters);
  toolbar.append(openButton, chips);

  const dialog = document.createElement("dialog");
  dialog.className = "product-filter-panel";
  const heading = document.createElement("div");
  heading.className = "product-filter-panel__heading";
  const title = createText("h2", "", site.interface.productsFilterTitle);
  title.id = "product-filter-panel-title";
  dialog.setAttribute("aria-labelledby", title.id);
  const closeButton = document.createElement("button");
  closeButton.className = "product-filter-panel__close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", site.interface.productsCloseFilters);
  closeButton.textContent = "×";
  heading.append(title, closeButton);

  const form = document.createElement("form");
  form.className = "product-filter-panel__form";
  form.addEventListener("submit", (event) => event.preventDefault());

  const categoryLabel = document.createElement("label");
  categoryLabel.className = "product-filter-panel__field";
  categoryLabel.append(createText("span", "", site.interface.productsFilterCategory));
  const categorySelect = document.createElement("select");
  categorySelect.name = "category";
  categorySelect.append(createOption("", site.interface.productsAllCategories));
  categories.forEach((category) => categorySelect.append(
    createOption(category.id, category.name),
  ));
  categoryLabel.append(categorySelect);

  const brandLabel = document.createElement("label");
  brandLabel.className = "product-filter-panel__field";
  brandLabel.append(createText("span", "", site.interface.productsFilterBrand));
  const brandSelect = document.createElement("select");
  brandSelect.name = "brand";
  brandSelect.append(createOption("", site.interface.productsAllBrands));
  brands.forEach((brand) => brandSelect.append(createOption(brand.id, brand.name)));
  brandLabel.append(brandSelect);

  const actions = document.createElement("div");
  actions.className = "product-filter-panel__actions";
  const clearButton = document.createElement("button");
  clearButton.className = "product-filter-panel__clear";
  clearButton.type = "button";
  clearButton.textContent = site.interface.productsClearFilters;
  const applyButton = document.createElement("button");
  applyButton.className = "button button-blue product-filter-panel__apply";
  applyButton.type = "button";
  applyButton.textContent = site.interface.productsApplyFilters;
  actions.append(clearButton, applyButton);
  form.append(categoryLabel, brandLabel, actions);
  dialog.append(heading, form);

  let modalOpen = false;
  const mediaQuery = window.matchMedia("(min-width: 768px)");

  function getCategoryName(id) {
    return categories.find((category) => category.id === id)?.name || "";
  }

  function getBrandName(id) {
    return brands.find((brand) => brand.id === id)?.name || "";
  }

  function renderChips() {
    chips.replaceChildren();
    const active = [];
    if (state.category) active.push({
      key: "category",
      label: getCategoryName(state.category),
    });
    if (state.brand) active.push({
      key: "brand",
      label: getBrandName(state.brand),
    });

    active.forEach(({ key, label }) => {
      const chip = document.createElement("button");
      chip.className = "product-filter-chip";
      chip.type = "button";
      chip.setAttribute("aria-label", `${label} ×`);
      chip.textContent = `${label} ×`;
      chip.addEventListener("click", () => clearOne(key));
      chips.append(chip);
    });
  }

  function publishChange() {
    categorySelect.value = state.category;
    brandSelect.value = state.brand;
    renderChips();
    onChange({ ...state });
  }

  function clearOne(key) {
    if (key === "category") {
      if (routeType === "category") {
        onCategoryRouteChange("");
        return;
      }
      state.category = "";
    } else {
      if (routeType === "brand") {
        onBrandRouteChange("");
        return;
      }
      state.brand = "";
    }
    publishChange();
  }

  categorySelect.addEventListener("change", () => {
    if (routeType === "category" && categorySelect.value !== initialCategory) {
      onCategoryRouteChange(categorySelect.value);
      return;
    }
    state.category = categorySelect.value;
    publishChange();
  });
  brandSelect.addEventListener("change", () => {
    if (routeType === "brand" && brandSelect.value !== initialBrand) {
      onBrandRouteChange(brandSelect.value);
      return;
    }
    state.brand = brandSelect.value;
    publishChange();
  });
  clearButton.addEventListener("click", () => {
    state.category = routeType === "category" ? initialCategory : "";
    state.brand = routeType === "brand" ? initialBrand : "";
    publishChange();
  });

  function syncLayout() {
    if (mediaQuery.matches) {
      if (modalOpen) {
        dialog.close();
        modalOpen = false;
      }
      if (!dialog.open) dialog.setAttribute("open", "");
      return;
    }
    if (modalOpen) {
      dialog.close();
      modalOpen = false;
    } else if (dialog.open) {
      dialog.removeAttribute("open");
    }
  }

  function openFilters() {
    if (!mediaQuery.matches && !dialog.open) {
      dialog.showModal();
      modalOpen = true;
      categorySelect.focus();
    }
  }

  function closeFilters() {
    if (modalOpen) {
      dialog.close();
      modalOpen = false;
    }
  }

  openButton.addEventListener("click", openFilters);
  closeButton.addEventListener("click", closeFilters);
  applyButton.addEventListener("click", closeFilters);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeFilters();
  });
  dialog.addEventListener("close", () => {
    modalOpen = false;
  });
  window.addEventListener("resize", syncLayout);

  syncLayout();
  publishChange();

  return {
    toolbar,
    panel: dialog,
    destroy() {
      window.removeEventListener("resize", syncLayout);
      if (modalOpen) {
        dialog.close();
        modalOpen = false;
      }
    },
  };
}

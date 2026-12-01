function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

export function createProductSearch(data) {
  const dialog = document.createElement("dialog");
  dialog.id = "product-search-dialog";
  dialog.className = "product-search-dialog";
  dialog.setAttribute("aria-labelledby", "product-search-title");

  const heading = document.createElement("div");
  heading.className = "product-search-dialog__heading";
  const title = createText("h2", "", data.site.interface.searchProductsLabel);
  title.id = "product-search-title";
  const close = document.createElement("button");
  close.className = "product-search-dialog__close";
  close.type = "button";
  close.setAttribute("aria-label", data.site.interface.closeSearch);
  close.textContent = "×";
  heading.append(title, close);

  const fieldLabel = document.createElement("label");
  fieldLabel.className = "product-search-dialog__label";
  fieldLabel.htmlFor = "product-site-search";
  fieldLabel.textContent = data.site.interface.searchProductsLabel;

  const input = document.createElement("input");
  input.id = "product-site-search";
  input.className = "product-search-dialog__input";
  input.type = "search";
  input.autocomplete = "off";
  input.placeholder = data.site.interface.searchProductsPlaceholder;
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-controls", "product-search-results");

  const results = document.createElement("div");
  results.id = "product-search-results";
  results.className = "product-search-dialog__results";
  results.setAttribute("role", "listbox");
  results.setAttribute("aria-label", data.site.interface.searchProductsLabel);

  const status = createText("p", "product-search-dialog__status", "");
  status.id = "product-search-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  input.setAttribute("aria-describedby", status.id);
  dialog.append(heading, fieldLabel, input, results, status);

  const products = data.products
    .filter((product) => product.published)
    .map((product) => {
      const brand = data.brands.find((item) => item.id === product.brand);
      const category = data.categories.find((item) => item.id === product.category);
      const searchableText = normalizeText([
        product.name,
        product.summary,
        brand?.name,
        category?.name,
        ...(product.applications || []),
      ].join(" "));
      return {
        product,
        brandName: brand?.name || "",
        searchableText,
      };
    });

  let visibleOptions = [];
  let activeIndex = -1;

  function setExpanded(expanded) {
    input.setAttribute("aria-expanded", String(expanded));
    if (!expanded) {
      input.removeAttribute("aria-activedescendant");
      activeIndex = -1;
    }
  }

  function selectOption(index) {
    if (index < 0 || index >= visibleOptions.length) return;
    const { product } = visibleOptions[index];
    window.location.hash = `#/productos/${encodeURIComponent(product.category)}/${encodeURIComponent(product.slug)}`;
    dialog.close();
  }

  function updateActiveOption(index) {
    if (!visibleOptions.length) return;
    activeIndex = (index + visibleOptions.length) % visibleOptions.length;
    visibleOptions.forEach((option, optionIndex) => {
      const active = optionIndex === activeIndex;
      option.element.setAttribute("aria-selected", String(active));
      if (active) {
        input.setAttribute("aria-activedescendant", option.element.id);
        option.element.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function renderResults() {
    const query = normalizeText(input.value.trim());
    results.replaceChildren();
    visibleOptions = [];
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");
    if (query.length < 2) {
      setExpanded(false);
      status.textContent = "";
      return;
    }

    const matches = products
      .filter((item) => item.searchableText.includes(query))
      .slice(0, 8);

    matches.forEach(({ product, brandName }, index) => {
      const option = document.createElement("button");
      option.id = `product-search-option-${index + 1}`;
      option.className = "product-search-dialog__option";
      option.type = "button";
      option.tabIndex = -1;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      option.append(
        createText("strong", "", product.name),
        createText("span", "", brandName),
      );
      option.addEventListener("click", () => selectOption(index));
      results.append(option);
      visibleOptions.push({ product, element: option });
    });

    setExpanded(matches.length > 0);
    status.textContent = matches.length
      ? data.site.interface.searchProductsCount.replace("[count]", String(matches.length))
      : data.site.interface.searchProductsNoResults;
  }

  input.addEventListener("input", renderResults);
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" && visibleOptions.length) {
      event.preventDefault();
      updateActiveOption(activeIndex + 1);
    } else if (event.key === "ArrowUp" && visibleOptions.length) {
      event.preventDefault();
      updateActiveOption(activeIndex < 0 ? visibleOptions.length - 1 : activeIndex - 1);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectOption(activeIndex);
    } else if (event.key === "Escape" && visibleOptions.length) {
      event.preventDefault();
      results.replaceChildren();
      visibleOptions = [];
      setExpanded(false);
      status.textContent = "";
    }
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    input.value = "";
    results.replaceChildren();
    visibleOptions = [];
    setExpanded(false);
    status.textContent = "";
  });

  return {
    dialog,
    open() {
      dialog.showModal();
      window.requestAnimationFrame(() => input.focus());
    },
  };
}

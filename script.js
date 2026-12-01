import { initializeSite } from "./scripts/app.js";

function initializeProjectFilters() {
  const filters = document.querySelectorAll(".project-filter");
  const cards = document.querySelectorAll(".portfolio-card");
  const emptyMessage = document.querySelector(".filter-empty");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      let visibleCount = 0;
      filters.forEach((filterButton) => {
        const isSelected = filterButton === button;
        filterButton.classList.toggle("is-active", isSelected);
        filterButton.setAttribute("aria-pressed", String(isSelected));
      });
      cards.forEach((card) => {
        const shouldShow = selectedFilter === "todos" || card.dataset.category === selectedFilter;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });
      if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
    });
  });
}

function openLinkedDetails() {
  let linkedId = "";
  try {
    linkedId = decodeURIComponent(window.location.hash.slice(1));
  } catch (error) {
    if (!(error instanceof URIError)) throw error;
  }
  const linkedDetail = document.getElementById(linkedId);
  if (linkedDetail instanceof HTMLDetailsElement) linkedDetail.open = true;
}

function showStartupError(error) {
  console.error("No se pudo iniciar el sistema de navegación y datos del sitio.", error);
  const notice = document.createElement("p");
  notice.className = "site-startup-error";
  notice.setAttribute("role", "alert");
  notice.textContent = `No se pudieron cargar los datos globales. Revisa el servidor local y los archivos JSON. ${error.message}`;
  document.body.prepend(notice);
}

initializeProjectFilters();
openLinkedDetails();
initializeSite().catch(showStartupError);

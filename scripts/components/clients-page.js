function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function createClientCard(client) {
  const card = document.createElement("article");
  card.className = "clients-page__card";
  card.setAttribute("role", "listitem");

  if (client.logo) {
    const image = document.createElement("img");
    image.className = "clients-page__logo";
    image.src = client.logo;
    image.alt = "";
    image.width = 320;
    image.height = 160;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => image.remove(), { once: true });
    card.append(image);
  } else {
    card.classList.add("clients-page__card--text");
  }

  card.append(createText("h2", "", client.name));
  return card;
}

export function createClientsPage(data) {
  const page = document.createElement("section");
  page.className = "phase4-page clients-page";

  const hero = document.createElement("header");
  hero.className = "phase4-page__hero";
  const explore = document.createElement("a");
  explore.className = "button button-red";
  explore.href = "#clients-list";
  explore.textContent = data.site.interface.homeAllClients;
  hero.append(
    createText("p", "eyebrow", data.site.company.industry),
    createText("h1", "", data.site.navigation.clients),
    createText("p", "phase4-page__lead", data.site.interface.clientsPageDescription),
    explore,
  );

  const grid = document.createElement("div");
  grid.className = "clients-page__grid";
  grid.id = "clients-list";
  grid.setAttribute("role", "list");
  grid.setAttribute("aria-label", data.site.navigation.clients);
  data.clients.forEach((client) => grid.append(createClientCard(client)));

  page.append(hero, grid);
  return page;
}

export function createClientPreview(client) {
  const item = document.createElement("span");
  item.className = "client-list__item";
  item.setAttribute("role", "group");

  if (client.logo) {
    const image = document.createElement("img");
    image.src = client.logo;
    image.alt = "";
    image.width = 160;
    image.height = 72;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => image.remove(), { once: true });
    item.append(image);
  }

  const name = document.createElement("strong");
  name.textContent = client.name;
  item.append(name);
  return item;
}

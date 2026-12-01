import { createProductPicture } from "./product-media.js";
import { createClientPreview } from "./clients-page.js";

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function createQuickLinks(site) {
  const section = document.createElement("section");
  section.className = "home-quick-links phase4-content";
  section.append(createText("h2", "", site.interface.homeQuickLinksTitle));

  const grid = document.createElement("div");
  grid.className = "home-quick-links__grid";
  site.interface.homeQuickLinks.forEach((item) => {
    const card = document.createElement("a");
    card.className = "home-quick-link";
    card.href = item.href;
    const media = document.createElement("div");
    media.className = "home-quick-link__media";
    const picture = createProductPicture({
      src: item.image,
      alt: item.title,
      site,
      variant: "brand",
      sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
    });
    media.append(picture);
    card.append(
      media,
      createText("h3", "", item.title),
      createText("p", "", item.description),
      createText("span", "home-quick-link__action", "→"),
    );
    grid.append(card);
  });

  section.append(grid);
  return section;
}

function createBrandCarousel(data) {
  const { site, brands } = data;
  const section = document.createElement("section");
  section.className = "home-brands phase4-content";
  section.append(
    createText("p", "eyebrow", site.interface.homeBrandsEyebrow),
    createText("h2", "", site.interface.homeBrandsTitle),
    createText("p", "home-brands__description", site.interface.homeBrandsDescription),
  );

  const track = document.createElement("div");
  track.className = "home-brands__track";
  track.setAttribute("role", "region");
  track.setAttribute("aria-label", site.interface.homeBrandsTitle);
  track.tabIndex = 0;
  brands.forEach((brand) => {
    const card = document.createElement("a");
    card.className = "home-brands__card";
    card.href = `#/productos/marca/${encodeURIComponent(brand.id)}`;
    const media = document.createElement("div");
    media.className = "home-brands__media";
    media.append(createProductPicture({
      src: brand.logo,
      alt: brand.name,
      site,
      variant: "brand",
      sizes: "(max-width: 640px) 70vw, 240px",
    }));
    card.append(
      media,
      createText("strong", "", brand.name),
    );
    track.append(card);
  });

  section.append(track);
  return section;
}

function createCounters(data) {
  const { site, clients, brands } = data;
  const section = document.createElement("section");
  section.className = "home-stats phase4-content";
  section.setAttribute("aria-label", site.interface.homeQuickLinksTitle);

  const values = [
    [`+${site.company.experienceYears}`, site.interface.homeExperienceLabel],
    [String(clients.length), site.interface.homeClientsCountLabel],
    [String(brands.length), site.interface.homeBrandsCountLabel],
  ];
  values.forEach(([value, label]) => {
    const item = document.createElement("article");
    item.className = "home-stat";
    const counter = createText("strong", "home-stat__value", value);
    counter.dataset.counterValue = value.replace(/\D/g, "");
    counter.dataset.counterPrefix = value.startsWith("+") ? "+" : "";
    item.append(counter, createText("span", "", label));
    section.append(item);
  });
  return section;
}

function updateHomeContact(data) {
  const { site } = data;
  const heading = document.querySelector(".contact-copy h2");
  if (heading) heading.textContent = site.interface.homeContactTitle;
  const description = document.querySelector(".contact-copy > p:not(.eyebrow)");
  if (description) description.textContent = site.interface.homeContactDescription;

  const details = document.querySelector(".contact-details");
  if (!details) return;
  const items = [];
  site.contact.phones.forEach((phone) => {
    const number = phone.replace(/[^\d+]/g, "");
    const whatsappNumber = phone.replace(/\D/g, "");
    [
      [site.interface.call, `tel:${number}`, "☎"],
      [
        site.interface.whatsapp,
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(site.contact.contactMessageTemplate)}`,
        "W",
      ],
    ].forEach(([label, href, icon]) => {
      const link = document.createElement("a");
      link.className = "contact-item";
      link.href = href;
      if (href.startsWith("https:")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      const iconElement = createText("span", "contact-icon", icon);
      iconElement.setAttribute("aria-hidden", "true");
      const copy = document.createElement("span");
      copy.append(createText("small", "", label), createText("strong", "", phone));
      const arrow = createText("span", "contact-arrow", "→");
      arrow.setAttribute("aria-hidden", "true");
      link.append(iconElement, copy, arrow);
      items.push(link);
    });
  });

  if (site.contact.email.trim()) {
    const email = document.createElement("a");
    email.className = "contact-item";
    email.href = `mailto:${site.contact.email.trim()}`;
    email.append(
      createText("span", "contact-icon", "✉"),
      createText("strong", "", site.contact.email.trim()),
      createText("span", "contact-arrow", "→"),
    );
    items.push(email);
  } else {
    items.push(createText("p", "contact-note", site.interface.contactEmailMissing));
  }
  details.replaceChildren(...items);
}

function updateHomeHero(data) {
  const { site } = data;
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const title = hero.querySelector("h1");
  const [first, ...rest] = site.company.name.split(/\s+/);
  if (title && rest.length) {
    const emphasized = document.createElement("span");
    emphasized.textContent = rest.join(" ");
    title.replaceChildren(document.createTextNode(`${first} `), emphasized);
  }

  const eyebrow = hero.querySelector(".eyebrow");
  if (eyebrow) {
    const marker = document.createElement("span");
    marker.setAttribute("aria-hidden", "true");
    eyebrow.replaceChildren(marker, document.createTextNode(site.company.industry));
  }
  const subtitle = hero.querySelector(".hero-subtitle");
  if (subtitle) subtitle.textContent = site.company.slogan;
  const copy = hero.querySelector(".hero-copy");
  if (copy && site.company.presentation[0]) copy.textContent = site.company.presentation[0];

  const primaryAction = hero.querySelector(".hero-actions .button");
  if (primaryAction) {
    primaryAction.href = "#/productos";
    primaryAction.textContent = site.interface.productsExplore;
  }

  const clientPreview = document.querySelector(".client-list");
  if (clientPreview) {
    clientPreview.replaceChildren(...data.clients.slice(0, 4).map(createClientPreview));
    clientPreview.setAttribute("aria-label", site.interface.homeClientsTitle);
    clientPreview.setAttribute("role", "group");
    const allClients = document.createElement("a");
    allClients.className = "client-list__all";
    allClients.href = "#/clientes";
    allClients.textContent = site.interface.homeAllClients;
    clientPreview.append(allClients);
  }
}

export function initializeHomePage(data) {
  if (document.body.dataset.page !== "inicio") return;
  updateHomeHero(data);
  updateHomeContact(data);

  const host = document.querySelector("[data-home-content-host]");
  if (!host) return;
  const sections = [createQuickLinks(data.site)];
  if (data.site.featureFlags.brandCarousel) sections.push(createBrandCarousel(data));
  if (data.site.featureFlags.counters) sections.push(createCounters(data));
  host.replaceChildren(...sections);

  const clientHeading = document.querySelector(".clients-heading h2");
  if (clientHeading) clientHeading.textContent = data.site.interface.homeClientsTitle;
  const clientDescription = document.querySelector(".clients-heading > p:last-child");
  if (clientDescription) clientDescription.textContent = data.site.interface.homeClientsDescription;
}

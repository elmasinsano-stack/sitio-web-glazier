let officeTabSet = 0;

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function createMapsUrl(office, site) {
  const query = [office.address, office.city, office.department, office.country]
    .filter(Boolean)
    .join(", ");
  const url = new URL(site.links.mapsSearchBase);
  url.searchParams.set("api", "1");
  url.searchParams.set("query", query);
  return url.href;
}

function createOfficeTabs(data) {
  const { site } = data;
  const tabsSection = document.createElement("section");
  tabsSection.className = "company-data__offices";
  tabsSection.id = `company-offices-${++officeTabSet}`;
  tabsSection.append(createText("h3", "", site.interface.aboutOffices));

  const tabList = document.createElement("div");
  tabList.className = "company-data__tabs";
  tabList.setAttribute("role", "tablist");
  tabList.setAttribute("aria-label", site.interface.aboutOffices);

  const panels = [];
  const tabs = site.offices.map((office, index) => {
    const tabId = `${tabsSection.id}-tab-${index + 1}`;
    const panelId = `${tabsSection.id}-panel-${index + 1}`;
    const tab = document.createElement("button");
    tab.className = "company-data__tab";
    tab.type = "button";
    tab.id = tabId;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panelId);
    tab.setAttribute("aria-selected", String(index === 0));
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.textContent = office.city;

    const panel = document.createElement("article");
    panel.className = "company-data__office";
    panel.id = panelId;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tabId);
    panel.tabIndex = 0;
    panel.hidden = index !== 0;
    panel.append(
      createText("h4", "", office.name),
      createText("p", "", `${office.city}, ${office.department}, ${office.country}`),
    );

    const addressLink = document.createElement("a");
    addressLink.href = createMapsUrl(office, site);
    addressLink.target = "_blank";
    addressLink.rel = "noopener noreferrer";
    addressLink.textContent = office.address;
    panel.append(addressLink);

    const { latitude, longitude } = office.coordinates;
    if (site.featureFlags.map && latitude && longitude) {
      const map = document.createElement("iframe");
      map.className = "company-data__map";
      const mapUrl = new URL(site.links.mapsEmbedBase);
      mapUrl.searchParams.set("q", `${latitude},${longitude}`);
      mapUrl.searchParams.set("output", "embed");
      map.src = mapUrl.href;
      map.title = `${office.name} — ${site.interface.officeMapSearch}`;
      map.loading = "lazy";
      map.referrerPolicy = "no-referrer-when-downgrade";
      panel.append(map);
    }

    tab.addEventListener("click", () => activateTab(index));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex !== index) {
        event.preventDefault();
        activateTab(nextIndex);
        tabs[nextIndex].focus();
      }
    });

    panels.push(panel);
    return tab;
  });

  function activateTab(activeIndex) {
    tabs.forEach((tab, index) => {
      const active = index === activeIndex;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    });
  }

  tabs.forEach((tab) => tabList.append(tab));
  tabsSection.append(tabList, ...panels);
  return tabsSection;
}

export function createAboutPageContent(data, sectionId = "company-data") {
  const { site } = data;
  const section = document.createElement("section");
  section.className = "company-data section-pad";
  section.id = sectionId;

  const heading = document.createElement("header");
  heading.className = "company-data__heading";
  heading.append(
    createText("p", "eyebrow", site.interface.aboutDataEyebrow),
    createText("h2", "", site.interface.aboutDataTitle),
  );

  const values = document.createElement("div");
  values.className = "company-data__grid";
  [
    [site.interface.aboutMission, site.company.mission],
    [site.interface.aboutVision, site.company.vision],
    [site.interface.aboutQualityPolicy, site.company.qualityPolicy],
  ].forEach(([title, copy]) => {
    const card = document.createElement("article");
    card.className = "company-data__card";
    card.append(createText("h3", "", title), createText("p", "", copy));
    values.append(card);
  });

  const philosophy = document.createElement("article");
  philosophy.className = "company-data__card company-data__philosophy";
  philosophy.append(createText("h3", "", site.interface.aboutPhilosophy));
  const list = document.createElement("ul");
  site.company.philosophy.forEach((value) => list.append(createText("li", "", value)));
  philosophy.append(list);

  section.append(heading, values, philosophy, createOfficeTabs(data));
  return section;
}

export function createAboutPage(data) {
  const page = document.createElement("div");
  page.className = "phase4-page about-page";

  const hero = document.createElement("header");
  hero.className = "phase4-page__hero";
  const explore = document.createElement("a");
  explore.className = "button button-red";
  explore.href = "#company-data-route";
  explore.textContent = data.site.interface.aboutDataTitle;
  hero.append(
    createText("p", "eyebrow", data.site.company.name),
    createText("h1", "", data.site.navigation.about),
    createText("p", "phase4-page__lead", data.site.company.slogan),
    explore,
  );

  page.append(hero, createAboutPageContent(data, "company-data-route"));
  return page;
}

export function initializeAboutPage(data) {
  const host = document.querySelector("[data-company-data-host]");
  if (host) host.replaceChildren(createAboutPageContent(data));
}

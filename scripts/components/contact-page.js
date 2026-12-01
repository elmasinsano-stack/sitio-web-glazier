import { createContactForm } from "./contact-form.js";

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function createMapSearchUrl(office, site) {
  const query = [office.address, office.city, office.department, office.country]
    .filter(Boolean)
    .join(", ");
  const url = new URL(site.links.mapsSearchBase);
  url.searchParams.set("api", "1");
  url.searchParams.set("query", query);
  return url.href;
}

function createContactOptions(data) {
  const { site } = data;
  const options = document.createElement("div");
  options.className = "contact-options";
  options.setAttribute("role", "group");
  options.setAttribute("aria-label", site.interface.contactOptionsLabel);

  site.contact.phones.forEach((phone) => {
    const number = phone.replace(/[^\d+]/g, "");
    const whatsappNumber = phone.replace(/\D/g, "");
    const call = document.createElement("a");
    call.className = "contact-option";
    call.href = `tel:${number}`;
    call.append(
      createText("span", "option-icon", "☎"),
      createText("span", "option-label", site.interface.call),
      createText("strong", "", phone),
      createText("span", "option-description", site.interface.call),
    );

    const whatsapp = document.createElement("a");
    whatsapp.className = "contact-option";
    whatsapp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(site.contact.contactMessageTemplate)}`;
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.append(
      createText("span", "option-icon", "W"),
      createText("span", "option-label", site.interface.whatsapp),
      createText("strong", "", phone),
      createText("span", "option-description", site.interface.contactFormWhatsApp),
    );
    options.append(call, whatsapp);
  });

  if (site.contact.email.trim()) {
    const email = document.createElement("a");
    email.className = "contact-option";
    email.href = `mailto:${site.contact.email.trim()}`;
    email.append(
      createText("span", "option-icon", "✉"),
      createText("span", "option-label", site.interface.contactFormEmail),
      createText("strong", "", site.contact.email.trim()),
      createText("span", "option-description", site.interface.contactFormEmailSubject),
    );
    options.append(email);
  }

  const facebook = document.createElement("a");
  facebook.className = "contact-option";
  facebook.href = site.contact.facebook;
  facebook.target = "_blank";
  facebook.rel = "noopener noreferrer";
  facebook.append(
    createText("span", "option-icon", "f"),
    createText("span", "option-label", site.interface.footerSocial),
    createText("strong", "", site.interface.footerFacebook),
    createText("span", "option-description", site.interface.footerFacebook),
  );
  options.append(facebook);
  return options;
}

function createContactBody(data, formSectionId = "contact-form-static") {
  const { site } = data;
  const content = document.createElement("div");
  content.className = "contact-page-dynamic";

  const formSection = document.createElement("section");
  formSection.className = "contact-form-section";
  formSection.id = formSectionId;
  formSection.append(
    createText("p", "eyebrow", site.navigation.contact),
    createText("h2", "", site.interface.contactFormTitle),
    createText("p", "contact-form-section__description", site.interface.contactFormDescription),
    createContactForm(site),
  );

  const offices = document.createElement("section");
  offices.className = "contact-offices";
  offices.append(createText("h2", "", site.interface.contactOfficesTitle));
  const officeGrid = document.createElement("div");
  officeGrid.className = "contact-offices__grid";
  site.offices.forEach((office) => {
    const card = document.createElement("article");
    card.className = "contact-offices__card";
    card.append(
      createText("h3", "", office.name),
      createText("p", "", `${office.city}, ${office.department}, ${office.country}`),
    );
    const address = document.createElement("a");
    address.href = createMapSearchUrl(office, site);
    address.target = "_blank";
    address.rel = "noopener noreferrer";
    address.textContent = office.address;
    card.append(address);
    officeGrid.append(card);
  });
  offices.append(officeGrid);

  content.append(formSection, offices);
  return content;
}

export function createContactPage(data) {
  const page = document.createElement("div");
  page.className = "phase4-page contact-route-page";

  const hero = document.createElement("header");
  hero.className = "phase4-page__hero";
  const explore = document.createElement("a");
  explore.className = "button button-red";
  explore.href = "#contact-form-route";
  explore.textContent = data.site.interface.contactFormSubmit;
  hero.append(
    createText("p", "eyebrow", data.site.company.name),
    createText("h1", "", data.site.navigation.contact),
    createText("p", "phase4-page__lead", data.site.company.slogan),
    explore,
  );

  const options = createContactOptions(data);
  const content = createContactBody(data, "contact-form-route");
  page.append(hero, options, content);
  return page;
}

export function initializeContactPage(data) {
  const optionsHost = document.querySelector("[data-contact-options]");
  if (optionsHost) optionsHost.replaceWith(createContactOptions(data));

  const contentHost = document.querySelector("[data-contact-page-host]");
  if (contentHost) contentHost.replaceChildren(createContactBody(data));
}

function createTextElement(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function createContactLink(label, href) {
  const link = document.createElement("a");
  link.href = href;
  link.textContent = label;
  return link;
}

function createSection(title, className) {
  const section = document.createElement("section");
  section.className = `footer-section ${className}`;
  const heading = document.createElement("h2");
  heading.textContent = title;
  section.append(heading);
  return section;
}

export function initializeFooter(site) {
  const footer = document.querySelector(".site-footer");
  if (!footer) return;

  const brand = document.createElement("a");
  brand.className = "brand brand-footer";
  brand.href = "index.html";
  brand.setAttribute("aria-label", `${site.company.name}, ${site.navigation.home}`);
  const initials = site.company.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");
  brand.append(createTextElement("span", "brand-mark", initials));
  const brandName = createTextElement("span", "brand-name", "");
  const [first, ...rest] = site.company.name.split(/\s+/);
  brandName.append(document.createTextNode(`${first} `));
  if (rest.length) brandName.append(createTextElement("strong", "", rest.join(" ")));
  brand.append(brandName);

  const identity = document.createElement("div");
  identity.className = "footer-identity";
  identity.append(brand);
  identity.append(createTextElement("p", "", site.company.industry));

  const offices = createSection(site.interface.footerOffices, "footer-offices");
  site.offices.forEach((office) => {
    const officeCard = document.createElement("address");
    officeCard.append(createTextElement("strong", "", office.name));
    officeCard.append(createTextElement("span", "", `${office.city}, ${office.department}, ${office.country}`));
    officeCard.append(createTextElement("span", "", office.address));
    offices.append(officeCard);
  });

  const contact = createSection(site.interface.footerPhones, "footer-contact");
  site.contact.phones.forEach((phone) => {
    const number = phone.replace(/[^\d+]/g, "");
    contact.append(createContactLink(phone, `tel:${number}`));
  });

  const social = createSection(site.interface.footerSocial, "footer-social");
  const facebook = createContactLink(site.interface.footerFacebook, site.contact.facebook);
  facebook.target = "_blank";
  facebook.rel = "noopener noreferrer";
  social.append(facebook);

  const footerBottom = document.createElement("div");
  footerBottom.className = "footer-bottom";
  footerBottom.append(createTextElement("p", "", site.company.name));
  const backTop = createContactLink(`${site.navigation.home} ↑`, "#top");
  backTop.className = "back-top";
  footerBottom.append(backTop);

  footer.replaceChildren(identity, offices, contact, social, footerBottom);
}

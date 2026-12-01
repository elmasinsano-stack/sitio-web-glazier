function createAction(label, href, icon, className) {
  const link = document.createElement("a");
  link.className = `bottom-action ${className}`;
  link.href = href;

  const symbol = document.createElement("span");
  symbol.className = "bottom-action__icon";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = icon;

  const text = document.createElement("span");
  text.textContent = label;
  link.append(symbol, text);
  return link;
}

export function initializeBottomActions(site) {
  const phone = site.contact.phones[0] || "";
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const whatsappNumber = phone.replace(/\D/g, "");
  const message = encodeURIComponent(site.contact.whatsappMessageTemplate);
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${message}`;

  const bar = document.createElement("nav");
  bar.className = "bottom-action-bar";
  bar.setAttribute("aria-label", site.interface.mobileActions);
  bar.append(
    createAction(site.interface.call, phoneHref, "☎", "bottom-action--call"),
    createAction(site.interface.whatsapp, whatsappHref, "W", "bottom-action--whatsapp"),
    createAction(site.interface.quote, "contacto.html", "↗", "bottom-action--quote"),
  );
  document.body.append(bar);

  if (site.featureFlags.floatingWhatsApp) {
    const floating = createAction(site.interface.whatsapp, whatsappHref, "W", "floating-whatsapp");
    floating.setAttribute("aria-label", site.interface.whatsapp);
    document.body.append(floating);
  }
}

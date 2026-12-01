let formInstance = 0;

function createText(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function createField({ id, label, type, autocomplete, inputmode, enterkeyhint, required, maxLength, multiline }) {
  const wrapper = document.createElement("div");
  wrapper.className = `contact-form__field${multiline ? " contact-form__field--full" : ""}`;

  const fieldId = `contact-field-${formInstance}-${id}`;
  const errorId = `${fieldId}-error`;
  const labelElement = document.createElement("label");
  labelElement.htmlFor = fieldId;
  labelElement.textContent = label;

  const field = multiline ? document.createElement("textarea") : document.createElement("input");
  field.id = fieldId;
  field.name = id;
  field.required = required;
  field.maxLength = maxLength;
  field.autocomplete = autocomplete;
  field.setAttribute("enterkeyhint", enterkeyhint);
  if (type) field.type = type;
  if (inputmode) field.setAttribute("inputmode", inputmode);
  if (multiline) field.rows = 5;

  const error = createText("span", "contact-form__error", "");
  error.id = errorId;
  field.setAttribute("aria-describedby", errorId);

  wrapper.append(labelElement, field, error);
  return { wrapper, field, error };
}

function createWhatsAppUrl(phone, message) {
  const number = phone.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function createContactForm(site) {
  formInstance += 1;
  const form = document.createElement("form");
  form.className = "contact-form";
  form.noValidate = true;

  const fields = [
    createField({
      id: "name",
      label: site.interface.contactFormName,
      autocomplete: "name",
      enterkeyhint: "next",
      required: true,
      maxLength: 120,
    }),
    createField({
      id: "email",
      label: site.interface.contactFormEmail,
      type: "email",
      autocomplete: "email",
      inputmode: "email",
      enterkeyhint: "next",
      required: false,
      maxLength: 254,
    }),
    createField({
      id: "phone",
      label: site.interface.contactFormPhone,
      type: "tel",
      autocomplete: "tel",
      inputmode: "tel",
      enterkeyhint: "next",
      required: false,
      maxLength: 30,
    }),
    createField({
      id: "message",
      label: site.interface.contactFormMessage,
      autocomplete: "off",
      enterkeyhint: "send",
      required: true,
      maxLength: 2000,
      multiline: true,
    }),
  ];

  fields.forEach(({ wrapper }) => form.append(wrapper));

  const honeypot = document.createElement("div");
  honeypot.className = "contact-form__honeypot";
  honeypot.setAttribute("aria-hidden", "true");
  const honeypotLabel = document.createElement("label");
  honeypotLabel.htmlFor = `contact-website-${formInstance}`;
  honeypotLabel.textContent = site.interface.contactFormHoneypotLabel;
  const honeypotInput = document.createElement("input");
  honeypotInput.id = honeypotLabel.htmlFor;
  honeypotInput.name = "website";
  honeypotInput.type = "text";
  honeypotInput.tabIndex = -1;
  honeypotInput.autocomplete = "off";
  honeypot.append(honeypotLabel, honeypotInput);

  const status = createText("p", "contact-form__status", "");
  status.hidden = true;
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  status.addEventListener("animationend", (event) => {
    if (event.animationName === "motion-fade-up") status.classList.remove("is-animating");
  });

  const submit = document.createElement("button");
  submit.className = "button button-red contact-form__submit";
  submit.type = "submit";
  submit.textContent = site.interface.contactFormSubmit;

  const whatsapp = document.createElement("a");
  whatsapp.className = "contact-form__whatsapp";
  whatsapp.href = createWhatsAppUrl(site.contact.phones[0] || "", site.contact.contactMessageTemplate);
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener noreferrer";
  whatsapp.textContent = site.interface.contactFormWhatsApp;

  form.append(honeypot, status, submit, whatsapp);

  function fieldError(field) {
    if (field.validity.valueMissing) return site.interface.contactFormRequired;
    if (field.validity.typeMismatch) return site.interface.contactFormInvalidEmail;
    if (field.validity.tooLong) return site.interface.contactFormTooLong;
    return "";
  }

  function updateField({ field, error }) {
    const message = fieldError(field);
    field.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
    return !message;
  }

  function setStatus(kind, message) {
    status.classList.remove("is-sending", "is-success", "is-error", "is-animating");
    status.classList.add(`is-${kind}`);
    status.textContent = message;
    status.hidden = false;
    requestAnimationFrame(() => {
      status.classList.add("is-animating");
    });
  }

  function getMessage() {
    const values = Object.fromEntries(new FormData(form).entries());
    return [
      values.name ? `${site.interface.contactFormNameLabel}: ${values.name}` : "",
      values.email ? `${site.interface.contactFormEmail}: ${values.email}` : "",
      values.phone ? `${site.interface.contactFormPhoneLabel}: ${values.phone}` : "",
      values.message ? `${site.interface.contactFormMessageLabel}:\n${values.message}` : "",
    ].filter(Boolean).join("\n");
  }

  function updateWhatsAppLink() {
    whatsapp.href = createWhatsAppUrl(
      site.contact.phones[0] || "",
      getMessage() || site.contact.contactMessageTemplate,
    );
  }

  let contactMethodWasValidated = false;
  function updateContactMethodErrors() {
    if (!contactMethodWasValidated) return;
    const hasContactMethod = fields[1].field.value.trim() || fields[2].field.value.trim();
    [fields[1], fields[2]].forEach(({ field, error }) => {
      const message = fieldError(field) || (hasContactMethod ? "" : site.interface.contactFormContactRequired);
      field.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
    });
  }

  fields.forEach((item) => {
    const update = () => {
      updateField(item);
      if (item === fields[1] || item === fields[2]) updateContactMethodErrors();
      updateWhatsAppLink();
    };
    item.field.addEventListener("input", update);
    item.field.addEventListener("blur", update);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const valid = fields.map(updateField).every(Boolean);
    if (!valid) {
      setStatus("error", site.interface.contactFormInvalid);
      fields.find(({ field }) => !field.checkValidity())?.field.focus();
      return;
    }

    if (!fields[1].field.value.trim() && !fields[2].field.value.trim()) {
      contactMethodWasValidated = true;
      updateContactMethodErrors();
      setStatus("error", site.interface.contactFormContactRequired);
      fields[1].field.focus();
      return;
    }

    if (honeypotInput.value.trim()) {
      setStatus("error", site.interface.contactFormSpam);
      return;
    }

    submit.disabled = true;
    setStatus("sending", site.interface.contactFormSending);

    updateWhatsAppLink();
    const message = getMessage();

    try {
      if (site.contact.formEndpoint.trim()) {
        const response = await fetch(site.contact.formEndpoint, {
          method: "POST",
          body: new FormData(form),
        });
        if (!response.ok) throw new Error(`El servicio de formularios respondió ${response.status}.`);
        setStatus("success", site.interface.contactFormEndpointSuccess);
      } else if (site.contact.email.trim()) {
        const parameters = new URLSearchParams({
          subject: site.interface.contactFormEmailSubject,
          body: message,
        });
        window.location.href = `mailto:${site.contact.email.trim()}?${parameters.toString()}`;
        setStatus("success", site.interface.contactFormHandoffSuccess);
      } else if (site.contact.phones[0]) {
        whatsapp.href = createWhatsAppUrl(site.contact.phones[0], message);
        whatsapp.click();
        setStatus("success", site.interface.contactFormHandoffSuccess);
      } else {
        throw new Error("No hay destino de correo ni teléfono de WhatsApp configurado.");
      }
    } catch (error) {
      console.error("No se pudo preparar el envío del formulario de contacto.", error);
      setStatus("error", site.interface.contactFormError);
    } finally {
      submit.disabled = false;
    }
  });

  return form;
}

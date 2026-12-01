function getFocusableElements(container) {
  return [...container.querySelectorAll(
    'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
  )].filter((element) => element.getClientRects().length > 0
    && getComputedStyle(element).visibility !== "hidden");
}

export function initializeMobileDrawer({ header, nav, toggle, labels }) {
  const backdrop = document.createElement("button");
  backdrop.className = "drawer-backdrop";
  backdrop.type = "button";
  backdrop.hidden = true;
  backdrop.setAttribute("aria-label", labels.closeNavigation);
  document.body.append(backdrop);

  let previousFocus = null;
  let touchStart = null;

  function setBackgroundInert(isInert) {
    document.querySelectorAll("body > main, body > footer, .bottom-action-bar").forEach((element) => {
      element.inert = isInert;
      if (isInert) element.setAttribute("aria-hidden", "true");
      else element.removeAttribute("aria-hidden");
    });
  }

  function closeDrawer(restoreFocus = true) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", labels.openMenu);
    nav.classList.remove("is-open");
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
    setBackgroundInert(false);
    nav.querySelectorAll(".nav-mega[open]").forEach((menu) => {
      menu.open = false;
    });
    if (restoreFocus) (previousFocus || toggle).focus();
  }

  function openDrawer() {
    previousFocus = document.activeElement;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", labels.closeMenu);
    nav.classList.add("is-open");
    backdrop.hidden = false;
    document.body.classList.add("drawer-open");
    setBackgroundInert(true);
    window.requestAnimationFrame(() => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      const firstItem = getFocusableElements(nav)[0];
      if (firstItem) firstItem.focus();
    });
  }

  toggle.addEventListener("click", () => {
    if (toggle.getAttribute("aria-expanded") === "true") closeDrawer();
    else openDrawer();
  });
  backdrop.addEventListener("click", () => closeDrawer());
  nav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeDrawer(false);
    }
  });
  nav.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = getFocusableElements(nav);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeDrawer();
    }
  });

  nav.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  nav.addEventListener("touchend", (event) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const distanceX = touch.clientX - touchStart.x;
    const distanceY = Math.abs(touch.clientY - touchStart.y);
    if (distanceX < -72 && Math.abs(distanceX) > distanceY) closeDrawer();
    touchStart = null;
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && toggle.getAttribute("aria-expanded") === "true") {
      closeDrawer(false);
    }
  });

  header.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest(".brand")) {
      closeDrawer(false);
    }
  });
}

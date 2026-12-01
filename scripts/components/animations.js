// EDITAR AQUÍ: ajusta estos selectores para incluir nuevas secciones en los efectos compartidos.
const REVEAL_SELECTOR = [
  ".reveal",
  ".hero-content > *",
  ".hero-visual",
  ".page-hero-content",
  ".products-hero__copy > *",
  ".product-catalog-browser__heading",
  ".product-category-card",
  ".product-brand-card",
  ".product-card",
  ".product-detail-section",
  ".product-related",
  ".process-subservice-card",
  ".service-accordion__item",
  ".home-quick-link",
  ".home-stat",
  ".home-brands__card",
  ".clients-page__card",
  ".contact-form",
].join(",");

const IN_VIEW_SELECTOR = [
  ".ring-inner",
  ".machine-cube",
  ".orbit-b",
  ".orbit-orbit",
  ".contact-orbit",
  ".hero-machine",
  ".products-hero__scroll",
  ".image-slot img",
  ".floating-whatsapp",
  ".service-accordion__item",
  ".accordion-content",
  ".contact-form__status",
].join(",");

function findElements(root, selector) {
  const elements = Array.from(root.querySelectorAll(selector));
  if (root instanceof Element && root.matches(selector)) elements.unshift(root);
  return elements;
}

function readDuration(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const amount = Number.parseFloat(value);
  if (!Number.isFinite(amount)) return fallback;
  return value.endsWith("ms") ? amount : amount * 1000;
}

export function initializeAnimations(site) {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const counterStates = new Map();
  const carousels = new Map();
  let revealObserver = null;
  let visibilityObserver = null;
  let revealObserved = new WeakSet();
  let visibilityObserved = new WeakSet();
  let motionEnabled = false;

  function canAnimate() {
    return Boolean(
      site.featureFlags.advancedAnimations
      && !reducedMotion.matches
      && !connection?.saveData,
    );
  }

  function setCounterText(element, value) {
    element.textContent = `${element.dataset.counterPrefix || ""}${Math.round(value)}${element.dataset.counterSuffix || ""}`;
  }

  function finishCounter(element, state) {
    state.complete = true;
    state.visible = false;
    if (state.frameId) cancelAnimationFrame(state.frameId);
    state.frameId = 0;
    setCounterText(element, state.value);
    visibilityObserver?.unobserve(element);
  }

  function pauseCounter(state) {
    state.visible = false;
    if (!state.frameId) return;
    cancelAnimationFrame(state.frameId);
    state.frameId = 0;
    if (state.startedAt !== null) {
      state.elapsed = performance.now() - state.startedAt;
      state.startedAt = null;
    }
  }

  function runCounter(element, state) {
    if (state.complete || state.frameId) return;
    state.visible = true;
    state.startedAt = performance.now() - state.elapsed;

    function tick(now) {
      if (!state.visible || !motionEnabled) {
        state.frameId = 0;
        return;
      }
      const progress = Math.min((now - state.startedAt) / state.duration, 1);
      const eased = 1 - ((1 - progress) ** 3);
      setCounterText(element, state.value * eased);
      if (progress === 1) {
        finishCounter(element, state);
        return;
      }
      state.frameId = requestAnimationFrame(tick);
    }

    state.frameId = requestAnimationFrame(tick);
  }

  function markRevealVisible(element) {
    if (element.classList.contains("is-visible")) return;
    element.classList.add("is-visible", "is-animating");
    const finish = () => element.classList.remove("is-animating");
    const onTransitionEnd = (event) => {
      if (event.target === element && event.propertyName === "opacity") {
        clearTimeout(timeout);
        element.removeEventListener("transitionend", onTransitionEnd);
        finish();
      }
    };
    const timeout = window.setTimeout(() => {
      element.removeEventListener("transitionend", onTransitionEnd);
      finish();
    }, readDuration("--duration-reveal", 360) + 100);
    element.addEventListener("transitionend", onTransitionEnd);
  }

  function createCarousel(track) {
    const originals = Array.from(track.children);
    if (originals.length < 2) return null;

    const clones = originals.map((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("inert", "");
      track.append(clone);
      return clone;
    });

    const state = {
      visible: false,
      hovered: false,
      interacting: false,
      focused: false,
      frameId: 0,
      lastFrame: 0,
      sync() {
        const shouldRun = motionEnabled
          && state.visible
          && !state.hovered
          && !state.interacting
          && !state.focused
          && !document.hidden;
        if (!shouldRun) {
          if (state.frameId) cancelAnimationFrame(state.frameId);
          state.frameId = 0;
          state.lastFrame = 0;
          track.classList.remove("is-autoplaying");
          return;
        }
        if (state.frameId) return;
        track.classList.add("is-autoplaying");
        state.frameId = requestAnimationFrame(tick);
      },
      destroy() {
        if (state.frameId) cancelAnimationFrame(state.frameId);
        track.removeEventListener("pointerenter", pauseOnHover);
        track.removeEventListener("pointerleave", resumeFromHover);
        track.removeEventListener("pointerdown", pauseForInteraction);
        track.removeEventListener("pointerup", resumeFromInteraction);
        track.removeEventListener("pointercancel", resumeFromInteraction);
        track.removeEventListener("focusin", pauseForFocus);
        track.removeEventListener("focusout", resumeFromFocus);
        visibilityObserver?.unobserve(track);
        clones.forEach((clone) => clone.remove());
        track.classList.remove("is-autoplaying");
      },
    };

    function tick(now) {
      state.frameId = 0;
      if (!state.visible || !motionEnabled || document.hidden) {
        state.sync();
        return;
      }
      if (state.lastFrame) {
        const speed = Number.parseFloat(
          getComputedStyle(root).getPropertyValue("--carousel-speed"),
        ) || 18;
        const loopWidth = track.scrollWidth / 2;
        track.scrollLeft += ((now - state.lastFrame) / 1000) * speed;
        if (loopWidth > 0 && track.scrollLeft >= loopWidth) {
          track.scrollLeft -= loopWidth;
        }
      }
      state.lastFrame = now;
      state.frameId = requestAnimationFrame(tick);
    }

    function pauseOnHover() {
      state.hovered = true;
      state.sync();
    }
    function resumeFromHover() {
      state.hovered = false;
      state.sync();
    }
    function pauseForInteraction() {
      state.interacting = true;
      state.sync();
    }
    function resumeFromInteraction() {
      state.interacting = false;
      state.sync();
    }
    function pauseForFocus() {
      state.focused = true;
      state.sync();
    }
    function resumeFromFocus(event) {
      if (!track.contains(event.relatedTarget)) {
        state.focused = false;
        state.sync();
      }
    }

    track.addEventListener("pointerenter", pauseOnHover);
    track.addEventListener("pointerleave", resumeFromHover);
    track.addEventListener("pointerdown", pauseForInteraction);
    track.addEventListener("pointerup", resumeFromInteraction);
    track.addEventListener("pointercancel", resumeFromInteraction);
    track.addEventListener("focusin", pauseForFocus);
    track.addEventListener("focusout", resumeFromFocus);
    track.classList.add("is-looped");
    return state;
  }

  function createObservers() {
    if (!("IntersectionObserver" in window)) return;
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        markRevealVisible(entry.target);
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const { target, isIntersecting } = entry;
        target.classList.toggle("is-in-view", isIntersecting);

        const counter = counterStates.get(target);
        if (counter) {
          if (isIntersecting) runCounter(target, counter);
          else pauseCounter(counter);
        }

        const carousel = carousels.get(target);
        if (carousel) {
          carousel.visible = isIntersecting;
          carousel.sync();
        }
      });
    }, { threshold: 0.05 });
  }

  function refresh(scope = document) {
    root.classList.add("js-ready");
    const revealElements = findElements(scope, REVEAL_SELECTOR);
    revealElements.forEach((element) => {
      element.classList.add("reveal");
      if (!element.dataset.revealOrder) {
        const siblings = Array.from(element.parentElement?.children || [])
          .filter((sibling) => sibling.matches(REVEAL_SELECTOR));
        element.dataset.revealOrder = String(Math.min(siblings.indexOf(element) + 1, 6));
      }

      if (!motionEnabled || !revealObserver) {
        element.classList.add("is-visible");
      } else if (!element.classList.contains("is-visible") && !revealObserved.has(element)) {
        revealObserved.add(element);
        revealObserver.observe(element);
      }
    });

    if (!motionEnabled || !visibilityObserver) {
      findElements(scope, "[data-counter-value]").forEach((element) => {
        setCounterText(element, Number(element.dataset.counterValue) || 0);
      });
      return;
    }

    findElements(scope, "[data-counter-value]").forEach((element) => {
      if (counterStates.has(element)) return;
      const value = Number(element.dataset.counterValue);
      if (!Number.isFinite(value)) return;
      const state = {
        value,
        duration: readDuration("--duration-counter", 900),
        elapsed: 0,
        startedAt: null,
        frameId: 0,
        visible: false,
        complete: false,
      };
      counterStates.set(element, state);
      setCounterText(element, 0);
      visibilityObserver.observe(element);
      visibilityObserved.add(element);
    });

    findElements(scope, ".home-brands__track").forEach((track) => {
      if (!site.featureFlags.brandCarousel || carousels.has(track)) return;
      const carousel = createCarousel(track);
      if (carousel) {
        carousels.set(track, carousel);
        visibilityObserver.observe(track);
        visibilityObserved.add(track);
      }
    });

    findElements(scope, IN_VIEW_SELECTOR).forEach((element) => {
      if (visibilityObserved.has(element)) return;
      visibilityObserved.add(element);
      visibilityObserver.observe(element);
    });
  }

  function updateMotionState() {
    const shouldAnimate = canAnimate();
    if (shouldAnimate === motionEnabled) return;
    motionEnabled = shouldAnimate;
    root.classList.toggle("motion-enabled", motionEnabled);
    root.classList.add("js-ready");

    revealObserver?.disconnect();
    visibilityObserver?.disconnect();
    revealObserver = null;
    visibilityObserver = null;
    revealObserved = new WeakSet();
    visibilityObserved = new WeakSet();

    if (!motionEnabled) {
      counterStates.forEach((state, element) => finishCounter(element, state));
      carousels.forEach((carousel) => carousel.destroy());
      carousels.clear();
      document.querySelectorAll(".is-in-view, .is-animating, .is-autoplaying").forEach((element) => {
        element.classList.remove("is-in-view", "is-animating", "is-autoplaying");
      });
      findElements(document, REVEAL_SELECTOR).forEach((element) => {
        element.classList.add("reveal", "is-visible");
      });
      return;
    }

    createObservers();
    refresh(document);
  }

  function pauseCarouselsWhenHidden() {
    carousels.forEach((carousel) => carousel.sync());
  }

  document.addEventListener("visibilitychange", pauseCarouselsWhenHidden);
  reducedMotion.addEventListener?.("change", updateMotionState);
  connection?.addEventListener?.("change", updateMotionState);
  updateMotionState();

  return {
    refresh,
    destroy() {
      document.removeEventListener("visibilitychange", pauseCarouselsWhenHidden);
      reducedMotion.removeEventListener?.("change", updateMotionState);
      connection?.removeEventListener?.("change", updateMotionState);
      revealObserver?.disconnect();
      visibilityObserver?.disconnect();
      counterStates.forEach((state, element) => finishCounter(element, state));
      carousels.forEach((carousel) => carousel.destroy());
      carousels.clear();
      root.classList.remove("motion-enabled", "js-ready");
    },
  };
}

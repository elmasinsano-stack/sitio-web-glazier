import { loadProjectData } from "./data-loader.js";
import { initializeBottomActions } from "./components/bottom-action-bar.js";
import { initializeBreadcrumbs } from "./components/breadcrumbs.js";
import { initializeAboutPage } from "./components/about-page.js";
import { initializeContactPage } from "./components/contact-page.js";
import { initializeFooter } from "./components/footer.js";
import { initializeHeader } from "./components/header.js";
import { initializeHomePage } from "./components/home-page.js";
import { initializeRouter } from "./router.js";
import { initializeSEO } from "./components/seo.js";

function createAnimationBridge(site) {
  let controller = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection?.saveData === true;
  if (!site.featureFlags.advancedAnimations || reducedMotion || saveData) {
    return { refresh() {} };
  }

  const schedule = window.requestIdleCallback
    ? (callback) => window.requestIdleCallback(callback, { timeout: 1800 })
    : (callback) => window.setTimeout(callback, 400);

  schedule(async () => {
    try {
      const { initializeAnimations } = await import("./components/animations.js");
      controller = initializeAnimations(site);
      controller.refresh(document);
    } catch (error) {
      console.error("No se pudo cargar el módulo de animaciones.", error);
    }
  });

  return {
    refresh(root) {
      controller?.refresh(root);
    },
  };
}

export async function initializeSite() {
  const data = await loadProjectData();
  document.documentElement.lang = data.site.locale;
  const updateSEO = initializeSEO(data);
  const animations = createAnimationBridge(data.site);
  initializeFooter(data.site);
  initializeBottomActions(data.site);
  initializeBreadcrumbs(data.site);
  initializeHomePage(data);
  initializeAboutPage(data);
  initializeContactPage(data);
  initializeRouter(data, animations, updateSEO);
  initializeHeader(data);
  animations.refresh(document);
}

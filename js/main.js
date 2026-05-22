// Main entry point - wires up modules and small page-level scripts.
import { initNavigation } from "./modules/navigation.js";
import { initContactForm } from "./modules/form-handler.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initContactForm();

  // Set current year in footer if the element exists.
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// Mobile navigation toggle.
export function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const list = document.querySelector(".nav-list");
  if (!toggle || !list) return;

  toggle.addEventListener("click", () => {
    list.classList.toggle("is-open");
  });
}

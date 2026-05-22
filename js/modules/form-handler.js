// Contact form submission handler (placeholder).
export function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // TODO: wire up to an actual endpoint or email service.
    const data = Object.fromEntries(new FormData(form).entries());
    console.log("Contact form submitted:", data);
    form.reset();
    alert("Thanks! We'll get back to you shortly.");
  });
}

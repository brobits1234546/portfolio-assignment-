const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const contactForm = document.querySelector(".contact-form");

menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("is-open", open);
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const activeLink = nav.querySelector(".is-active");
    if (activeLink) activeLink.classList.remove("is-active");
    link.classList.add("is-active");
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open menu");
  });
});

document.querySelector("#print-resume").addEventListener("click", () => window.print());
document.querySelector("#current-year").textContent = new Date().getFullYear();

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio message from ${formData.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`,
  );
  window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
});

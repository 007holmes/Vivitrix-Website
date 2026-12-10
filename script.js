const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");
const dialog = document.querySelector("#auditDialog");
const form = document.querySelector("#auditForm");
const success = document.querySelector("#formSuccess");
const stage = document.querySelector("#visualStage");
const sculpture = document.querySelector(".glass-object");

document.querySelector("#year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll("[data-open-audit]").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    if (typeof dialog.showModal === "function") dialog.showModal();
  });
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const business = data.get("business");
  success.textContent = `Thanks${business ? `, ${business}` : ""}. The form is working locally. Next we'll connect it to a secure lead inbox.`;
  form.reset();
});

stage.addEventListener("pointermove", event => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  sculpture.style.animation = "none";
  sculpture.style.transform = `translate(${x * 22}px, ${y * 18}px) rotate(${-18 + x * 12}deg)`;
});
stage.addEventListener("pointerleave", () => {
  sculpture.style.animation = "";
  sculpture.style.transform = "";
});

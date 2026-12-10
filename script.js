/* =====================================================
   VIVITRIX SCRIPT
   Everything you are likely to edit is in CONFIG below.
   ===================================================== */

const CONFIG = {
  /* FORM TO EMAIL (3 minute setup):
     1. Go to formspree.io and make a free account.
     2. Create a new form and enter the email address that should receive requests.
     3. Copy the form URL (looks like https://formspree.io/f/abcdwxyz) and paste it below.
     Until you do, the form falls back to opening the visitor's email app,
     addressed to fallbackEmail. */
  formEndpoint: "",
  fallbackEmail: "hello@vivitrix.com",   // EDIT: your real email address

  /* Messages shown under the form */
  messages: {
    missing: "Please fill in your name, business name and a valid email.",
    sending: "Sending...",
    success: "Thanks. We got your request and will email you soon.",
    error:   "Something went wrong. Please try again or email us directly."
  },

  /* Phrases typed in the hero search box. Add, remove or reword freely. */
  searchPhrases: ["best accountant near me", "emergency plumber open now", "wedding photographer reviews", "your next customer is searching"]
};

/* ---------- Footer year ---------- */
document.querySelector("#year").textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

/* ---------- Hero typing effect ---------- */
const typed = document.querySelector("#typed");
if (!typed) {
  // Service pages have no search box, so nothing to type
} else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = CONFIG.searchPhrases[0];   // no animation for people who prefer less motion
} else {
  let phrase = 0, char = 0, deleting = false;
  (function tick() {
    const text = CONFIG.searchPhrases[phrase];
    typed.textContent = text.slice(0, char);
    if (!deleting && char === text.length) { deleting = true; return setTimeout(tick, 1600); }
    if (deleting && char === 0) { deleting = false; phrase = (phrase + 1) % CONFIG.searchPhrases.length; }
    char += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 30 : 70);
  })();
}

/* ---------- Contact form ---------- */
const form = document.querySelector("#auditForm");
const status = document.querySelector("#formStatus");

form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data.company_site) return;                       // spam trap was filled: ignore silently

  // Check required fields and mark the bad ones
  let valid = true;
  ["name", "business", "email"].forEach(field => {
    const input = form.elements[field];
    const bad = !input.value.trim() || (field === "email" && !input.checkValidity());
    input.setAttribute("aria-invalid", String(bad));
    if (bad) valid = false;
  });
  if (!valid) { status.textContent = CONFIG.messages.missing; return; }

  // No endpoint yet: open the visitor's email app instead
  if (!CONFIG.formEndpoint) {
    const body = `Name: ${data.name}\nBusiness: ${data.business}\nWebsite: ${data.website}\nEmail: ${data.email}`;
    location.href = `mailto:${CONFIG.fallbackEmail}?subject=${encodeURIComponent("Free visibility audit request")}&body=${encodeURIComponent(body)}`;
    return;
  }

  // Send to your email through the form service
  status.textContent = CONFIG.messages.sending;
  try {
    const res = await fetch(CONFIG.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(res.status);
    status.textContent = CONFIG.messages.success;
    form.reset();
  } catch (err) {
    status.textContent = CONFIG.messages.error;
  }
});

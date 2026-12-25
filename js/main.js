// The page works without this file. It adds the mobile menu and in-page form messages.

const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector("#site-nav");

const setMenu = (open) => menuButton.setAttribute("aria-expanded", String(open));

menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
  setMenu(false);
  menuButton.focus();
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const submitButton = form.querySelector("[type=submit]");
const requiredFields = [...form.querySelectorAll("[required]")];

// Each service link opens the form with its own topic already chosen.
document.querySelectorAll("[data-topic]").forEach((link) => {
  link.addEventListener("click", () => {
    form.elements.topic.value = link.dataset.topic;
  });
});

function checkField(field) {
  const valid = field.checkValidity() && field.value.trim() !== "";
  const error = document.getElementById(`${field.id}-error`);
  error.textContent = valid ? "" : error.dataset.message;
  if (valid) field.removeAttribute("aria-invalid");
  else field.setAttribute("aria-invalid", "true");
  return valid;
}

form.noValidate = true;
requiredFields.forEach((field) => {
  field.addEventListener("input", () => {
    if (field.hasAttribute("aria-invalid")) checkField(field);
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.getAttribute("aria-disabled") === "true") return;
  formStatus.textContent = "";

  const invalid = requiredFields.filter((field) => !checkField(field));
  if (invalid.length > 0) {
    invalid[0].focus();
    return;
  }

  if (form.elements.access_key.value === "WEB3FORMS-ACCESS-KEY") {
    formStatus.textContent = "This form is not connected yet, so your message was not sent. Please reach me on LinkedIn.";
    return;
  }

  submitButton.setAttribute("aria-disabled", "true");
  formStatus.textContent = "Sending your message.";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Form service returned ${response.status}`);
    form.reset();
    formStatus.textContent = "Thank you. Your message was sent.";
  } catch {
    formStatus.textContent = "Your message was not sent. Please try again, or reach me on LinkedIn.";
  } finally {
    submitButton.removeAttribute("aria-disabled");
  }
});

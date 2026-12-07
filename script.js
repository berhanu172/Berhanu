/* ===================================================
   Berhanu Portfolio - script.js
   Features:
   1. Contact form validation (mandatory)
   2. Dark / light mode toggle (classList.toggle)
   3. Time-based greeting in the Hero section
   4. Project category filter buttons
   =================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. CONTACT FORM VALIDATION ---------- */
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  // Simple email pattern: text@text.domain
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show a message in the feedback paragraph (type: "error" or "success")
  function showFeedback(text, type) {
    feedback.textContent = text;
    feedback.className = "mt-3 mb-0 " + type;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const nameField = document.getElementById("fullName");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("message");

    // Clear old error styles
    [nameField, emailField, messageField].forEach(function (f) {
      f.classList.remove("is-invalid");
    });

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();

    // Check that no field is empty
    if (name === "" || email === "" || message === "") {
      if (name === "") nameField.classList.add("is-invalid");
      if (email === "") emailField.classList.add("is-invalid");
      if (message === "") messageField.classList.add("is-invalid");
      showFeedback("Please fill in your name, email address, and message.", "error");
      return;
    }

    // Check that the email format is valid
    if (!emailPattern.test(email)) {
      emailField.classList.add("is-invalid");
      showFeedback("Please enter a valid email address, for example name@example.com.", "error");
      return;
    }

    // All good
    showFeedback("Thank you, " + name + ". Your message has been received.", "success");
    form.reset();
  });

  /* ---------- 2. DARK / LIGHT MODE TOGGLE ---------- */
  const themeBtn = document.getElementById("themeToggle");

  // Update button text and accessibility state to match the theme
  function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", String(isDark));
  }

  // Restore the saved theme, if any (storage can fail, so use try/catch)
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark-mode");
    }
  } catch (e) { /* ignore */ }
  updateThemeButton();

  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    try {
      localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
    } catch (e) { /* ignore */ }
    updateThemeButton();
  });

  /* ---------- 3. TIME-BASED GREETING ---------- */
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours();
  let text;
  if (hour < 12) {
    text = "Good morning, and welcome";
  } else if (hour < 18) {
    text = "Good afternoon, and welcome";
  } else {
    text = "Good evening, and welcome";
  }
  greeting.textContent = text;

  /* ---------- 4. PROJECT CATEGORY FILTER ---------- */
  const filterButtons = document.querySelectorAll("#projectFilters button");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");

      // Mark the clicked button as active
      filterButtons.forEach(function (b) {
        b.classList.remove("active", "btn-accent");
        b.classList.add("btn-outline-accent");
      });
      button.classList.add("active", "btn-accent");
      button.classList.remove("btn-outline-accent");

      // Show or hide the cards
      projectItems.forEach(function (item) {
        const categories = item.getAttribute("data-category").split(" ");
        const show = filter === "all" || categories.includes(filter);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- FOOTER YEAR ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});

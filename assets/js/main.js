/**
 * Kudex Software — Lightweight Progressive Enhancement JS
 * All core content and FAQs render natively in semantic HTML without JS.
 */
(function () {
  "use strict";

  // 1. Mobile navigation menu toggle
  var menuBtn = document.querySelector(".mobile-menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });
  }

  // 2. Email validation helper
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  // 3. Waitlist / Notify Me forms (Home spotlight & Products cards)
  var waitlistForms = document.querySelectorAll("[data-waitlist-form]");
  waitlistForms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = form.querySelector("input[type='email']");
      var feedback = form.parentElement.querySelector("[data-form-feedback]");
      var isDark = form.hasAttribute("data-dark-surface");
      var appName = form.getAttribute("data-app-name") || "Kudex Apps";
      var email = input ? input.value.trim() : "";

      if (!feedback) return;
      feedback.classList.remove("is-success", "is-success-dark", "is-error");

      if (!isValidEmail(email)) {
        feedback.textContent = "Please enter a valid email address so we can notify you.";
        feedback.classList.add("is-error", "is-visible");
        if (input) input.focus();
        return;
      }

      feedback.textContent =
        "You're on the list! We'll email " +
        email +
        " as soon as " +
        appName +
        " launches on Google Play.";
      feedback.classList.add(isDark ? "is-success-dark" : "is-success", "is-visible");
      form.reset();
    });
  });

  // 4. Contact inquiry form feedback
  var contactForm = document.getElementById("project-inquiry-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var feedback = document.getElementById("contact-form-feedback");
      var nameInput = document.getElementById("contact-name");
      var emailInput = document.getElementById("contact-email");
      var typeInput = document.getElementById("contact-type");
      var descInput = document.getElementById("contact-description");

      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var projectType = typeInput ? typeInput.value : "General Inquiry";
      var desc = descInput ? descInput.value.trim() : "";

      if (!feedback) return;
      feedback.classList.remove("is-success", "is-error");

      if (!name || !isValidEmail(email) || desc.length < 10) {
        feedback.textContent =
          "Please fill in your name, a valid email address, and a brief project description (at least 10 characters).";
        feedback.classList.add("is-error", "is-visible");
        return;
      }

      var subject = encodeURIComponent("New Inquiry: " + projectType + " — " + name);
      var body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nProject Type: " + projectType + "\n\nProject Details:\n" + desc
      );
      feedback.innerHTML =
        "Thanks, " +
        name.replace(/</g, "&lt;") +
        "! Your inquiry draft is ready. Since this is a static demo form, you can also send it directly via " +
        "<a href=\"mailto:contact@kudexsoftware.com?subject=" +
        subject +
        "&amp;body=" +
        body +
        "\" style=\"color:#047857;text-decoration:underline;font-weight:700;\">your email client</a>.";
      feedback.classList.add("is-success", "is-visible");
      contactForm.reset();
    });
  }
})();

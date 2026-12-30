/**
 * Kudex Software — Lightweight Progressive Enhancement JS
 * All core content and FAQs render natively in semantic HTML without JS.
 * All inquiries and waitlist signups deliver to kudexsoftware@gmail.com.
 */
(function () {
  "use strict";

  var RECIPIENT_EMAIL = "kudexsoftware@gmail.com";
  var FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/" + RECIPIENT_EMAIL;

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

  // 2. Helpers
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setButtonLoading(button, isLoading, loadingText) {
    if (!button) return;
    if (isLoading) {
      button.setAttribute("data-original-text", button.textContent);
      button.disabled = true;
      button.textContent = loadingText || "Sending...";
    } else {
      button.disabled = false;
      var orig = button.getAttribute("data-original-text");
      if (orig) button.textContent = orig;
    }
  }

  function sendToInbox(payload) {
    return fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    }).then(function (response) {
      if (!response.ok) {
        throw new Error("Submission failed with status " + response.status);
      }
      return response.json();
    });
  }

  // 3. Waitlist / Notify Me forms (Home spotlight & Products cards)
  var waitlistForms = document.querySelectorAll("[data-waitlist-form]");
  waitlistForms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = form.querySelector("input[type='email']");
      var submitBtn = form.querySelector("button[type='submit']");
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

      setButtonLoading(submitBtn, true, "Sending...");

      sendToInbox({
        _subject: "Waitlist Signup: " + appName + " — Kudex Software",
        _template: "table",
        type: "App Launch Notification",
        app: appName,
        email: email,
        page: window.location.href,
      })
        .then(function () {
          feedback.textContent =
            "You're on the list! We'll email " +
            email +
            " as soon as " +
            appName +
            " launches on Google Play.";
          feedback.classList.add(isDark ? "is-success-dark" : "is-success", "is-visible");
          form.reset();
        })
        .catch(function () {
          var subject = encodeURIComponent("Notify me: " + appName);
          var body = encodeURIComponent(
            "Please notify me at " + email + " when " + appName + " launches on Google Play."
          );
          var linkColor = isDark ? "#6ee7f9" : "#b91c1c";
          feedback.innerHTML =
            "Couldn't submit automatically right now. Please email us directly at " +
            '<a href="mailto:' +
            RECIPIENT_EMAIL +
            "?subject=" +
            subject +
            "&amp;body=" +
            body +
            '" style="color:' +
            linkColor +
            ';text-decoration:underline;font-weight:700;">' +
            RECIPIENT_EMAIL +
            "</a>.";
          feedback.classList.add("is-error", "is-visible");
        })
        .finally(function () {
          setButtonLoading(submitBtn, false);
        });
    });
  });

  // 4. Contact inquiry form
  var contactForm = document.getElementById("project-inquiry-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var feedback = document.getElementById("contact-form-feedback");
      var submitBtn = contactForm.querySelector("button[type='submit']");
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

      setButtonLoading(submitBtn, true, "Sending inquiry...");

      sendToInbox({
        _subject: "New Inquiry: " + projectType + " — " + name,
        _replyto: email,
        _template: "table",
        name: name,
        email: email,
        project_type: projectType,
        description: desc,
        page: window.location.href,
      })
        .then(function () {
          feedback.textContent =
            "Thanks, " +
            name +
            "! Your inquiry has been sent to our team. We'll reply to " +
            email +
            " shortly.";
          feedback.classList.add("is-success", "is-visible");
          contactForm.reset();
        })
        .catch(function () {
          var subject = encodeURIComponent("New Inquiry: " + projectType + " — " + name);
          var body = encodeURIComponent(
            "Name: " +
              name +
              "\nEmail: " +
              email +
              "\nProject Type: " +
              projectType +
              "\n\nProject Details:\n" +
              desc
          );
          feedback.innerHTML =
            "Couldn't send automatically right now, " +
            escapeHtml(name) +
            ". Please send it directly to " +
            '<a href="mailto:' +
            RECIPIENT_EMAIL +
            "?subject=" +
            subject +
            "&amp;body=" +
            body +
            '" style="color:#b91c1c;text-decoration:underline;font-weight:700;">' +
            RECIPIENT_EMAIL +
            "</a>.";
          feedback.classList.add("is-error", "is-visible");
        })
        .finally(function () {
          setButtonLoading(submitBtn, false);
        });
    });
  }
})();

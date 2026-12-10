/**
 * Simple portfolio script:
 * 1. Highlights the active navigation link
 * 2. Toggles the mobile navigation menu
 * 3. Validates the contact form on contact.html
 */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Highlight active navigation link based on current file name
  var path = window.location.pathname;
  var currentPage = path.substring(path.lastIndexOf("/") + 1) || "index.html";
  var navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  // 2. Mobile navigation menu toggle
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Contact form validation
  var contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameField = document.getElementById("name");
    var emailField = document.getElementById("email");
    var subjectField = document.getElementById("subject");
    var messageField = document.getElementById("message");
    var statusBox = document.getElementById("form-status");

    var nameVal = nameField.value.trim();
    var emailVal = emailField.value.trim();
    var subjectVal = subjectField.value.trim();
    var messageVal = messageField.value.trim();

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var isValid = true;

    // Clear previous errors
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("subject-error").textContent = "";
    document.getElementById("message-error").textContent = "";

    if (nameVal.length < 2) {
      document.getElementById("name-error").textContent = "Please enter your name (at least 2 characters).";
      isValid = false;
    }

    if (!emailPattern.test(emailVal)) {
      document.getElementById("email-error").textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (subjectVal.length < 3) {
      document.getElementById("subject-error").textContent = "Please enter a subject (at least 3 characters).";
      isValid = false;
    }

    if (messageVal.length < 10) {
      document.getElementById("message-error").textContent = "Please enter a message (at least 10 characters).";
      isValid = false;
    }

    if (!isValid) {
      statusBox.className = "form-message error";
      statusBox.textContent = "Please correct the highlighted fields above.";
      return;
    }

    statusBox.className = "form-message success";
    statusBox.textContent =
      "Thank you, " + nameVal + ". Your message passed validation (frontend demonstration only; no backend server connected).";
    contactForm.reset();
  });
});

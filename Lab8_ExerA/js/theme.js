document.addEventListener("DOMContentLoaded", () => {
  // Dynamic Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Close Mobile Menu After Tapping a Nav Link
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navCollapse = document.getElementById("mainNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Highlight Active Nav Link Based on Section in Viewport
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    let currentId = "home";
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });

  // Pre-select Room Type When Clicking "Book" or "Claim Offer"
  const roomSelect = document.getElementById("roomType");
  const specialRequest = document.getElementById("specialRequest");

  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  const claimOfferBtn = document.getElementById("claimOfferBtn");
  if (claimOfferBtn) {
    claimOfferBtn.addEventListener("click", () => {
      if (roomSelect) roomSelect.value = "Sea View Deluxe";
      if (specialRequest && !specialRequest.value.includes("PERMAI15")) {
        specialRequest.value = "Promo code: PERMAI15 (Weekday Sea Breeze Package)";
      }
    });
  }

  // Bootstrap Form Validation & Success Alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!bookingForm.checkValidity()) {
        event.stopPropagation();
        bookingForm.classList.add("was-validated");
      } else {
        bookingForm.classList.remove("was-validated");
        bookingForm.reset();
        if (successAlert) {
          successAlert.classList.remove("d-none");
          successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    });
  }
});
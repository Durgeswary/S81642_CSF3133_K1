document.addEventListener("DOMContentLoaded", () => {
  // Automatic Slideshow Logic
  let slideIndex = 0;
  const slides = document.querySelectorAll(".slide");

  function showSlides() {
    slides.forEach((slide) => {
      slide.style.display = "none";
    });
    slideIndex = (slideIndex % slides.length) + 1;
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3500);
  }

  if (slides.length > 0) {
    showSlides();
  }

  // Progress Bar Animation When Section Enters Viewport
  const progressBars = document.querySelectorAll(".progress-bar");
  const skillsSection = document.getElementById("skills");

  function animateProgressBars() {
    progressBars.forEach((bar) => {
      const rawTarget = Number(bar.getAttribute("data-target"));
      const target = Number.isFinite(rawTarget)
        ? Math.min(100, Math.max(0, rawTarget))
        : 0;
      bar.style.width = `${target}%`;
      bar.textContent = `${target}%`;
    });
  }

  if (skillsSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateProgressBars();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(skillsSection);
  } else {
    animateProgressBars();
  }

  // Collapsible Section (Accordion) Logic
  const collapsibles = document.querySelectorAll(".collapsible");

  function syncOpenAccordions() {
    collapsibles.forEach((button) => {
      const content = button.nextElementSibling;
      if (content && button.classList.contains("active")) {
        content.style.maxHeight = `${content.scrollHeight}px`;
      }
    });
  }

  collapsibles.forEach((button) => {
    button.addEventListener("click", () => {
      const isExpanded = button.classList.toggle("active");
      button.setAttribute("aria-expanded", String(isExpanded));
      const content = button.nextElementSibling;
      if (!content) return;

      if (isExpanded) {
        content.style.maxHeight = `${content.scrollHeight}px`;
      } else {
        content.style.maxHeight = null;
      }
    });
  });

  window.addEventListener("resize", syncOpenAccordions);

  // Interactive Form Submission Feedback
  const loginForm = document.getElementById("loginForm");
  const formMessage = document.getElementById("formMessage");

  if (loginForm && formMessage) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("email");
      const email = emailInput ? emailInput.value.trim() : "";
      formMessage.textContent = `Welcome back, ${email}!`;
      loginForm.reset();
    });
  }
});
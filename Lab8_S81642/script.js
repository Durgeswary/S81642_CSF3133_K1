document.addEventListener("DOMContentLoaded", () => {
    // Dynamic Service Modal Population (Services Page)
    const serviceModal = document.getElementById("serviceModal");
    if (serviceModal) {
        serviceModal.addEventListener("show.bs.modal", (event) => {
            const button = event.relatedTarget;
            const serviceName = button.getAttribute("data-service");
            document.getElementById("modalServiceTitle").textContent = serviceName;
            document.getElementById("modalServiceName").textContent = serviceName;
        });
    }

    // Bootstrap Form Validation & Submission Feedback (Contact Page)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
                const alertBox = document.getElementById("formAlert");
                alertBox.classList.remove("d-none");
                contactForm.reset();
                contactForm.classList.remove("was-validated");
            } else {
                contactForm.classList.add("was-validated");
            }
        });
    }
});
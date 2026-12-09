const formFields = document.querySelectorAll(".form-field");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const readyMsg = document.getElementById("ready-msg");
const membershipForm = document.getElementById("membership-form");

function updateProgress() {
    let filledCount = 0;

    // Count how many of the 4 required fields have non-empty values
    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";

    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Listen for typing and dropdown selection changes
formFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club! We will contact you soon.");
    membershipForm.reset();
    updateProgress();
});

// --- Coach Profile Card Contact Button ---
const contactBtn = document.getElementById("contact-coach");
contactBtn.addEventListener("click", function () {
    alert("Contact Coach Daniel Hakim at: daniel.kampusfit@umt.edu.my");
});

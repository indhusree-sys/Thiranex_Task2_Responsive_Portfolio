
/* =====================================
   THIRANEX TASK 2
   DARK MODE + CONTACT FORM
===================================== */

// 1. DARK MODE FUNCTIONALITY

const themeButton = document.getElementById("theme-toggle");

// Load previously selected theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Theme switching
if (themeButton) {
    themeButton.textContent =
        document.body.classList.contains("dark-mode")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "portfolio-theme",
            isDark ? "dark" : "light"
        );

        themeButton.textContent =
            isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
}


// 2. CONTACT FORM FUNCTIONALITY

const form = document.getElementById("contact-form");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const message =
            document.getElementById("message").value;

        const recipient = "indhusreecse12@gmail.com";

        const subject =
            encodeURIComponent("Portfolio Contact");

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\nMessage: " + message
        );

        const gmailURL =
            "https://mail.google.com/mail/?view=cm&fs=1&to=" +
            recipient +
            "&su=" + subject +
            "&body=" + body;

        document.getElementById("form-status").textContent =
            "Opening Gmail to prepare your message.";

        window.open(gmailURL, "_blank");
    });
}

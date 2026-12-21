// Mobile navigation menu
function toggleMenu() {
    const navbar = document.getElementById("navbar");
    navbar.classList.toggle("active");
}

// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Contact form demonstration
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Thank you! Your message has been received.";

    this.reset();

});
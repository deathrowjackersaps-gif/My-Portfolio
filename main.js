document.addEventListener("DOMContentLoaded", () => {
    if (typeof Typed !== "undefined" && document.querySelector(".text")) {
        new Typed(".text", {
            strings: ["Frontend Developer", "Web Designer", "UI/UX Designer"],
            typeSpeed: 90,
            backSpeed: 70,
            backDelay: 1200,
            loop: true
        });
    }

    const menuIcon = document.querySelector("#menu-icon");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".navbar a");

    if (menuIcon && navbar) {
        menuIcon.addEventListener("click", () => {
            menuIcon.classList.toggle("bx-x");
            navbar.classList.toggle("active");
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                menuIcon.classList.remove("bx-x");
                navbar.classList.remove("active");
            });
        });
    }

    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for your message! I will get back to you soon.");
            contactForm.reset();
        });
    }
});

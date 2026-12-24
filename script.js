
// ==================================
// 1. TYPING ANIMATION
// ==================================

const typingElement = document.querySelector(".typing-text");

const roles = [
    "AI & Data Science Student",
    "Aspiring Full Stack Developer",
    "Python Programmer",
    "Machine Learning Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentText = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentText.substring(0, charIndex);

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        speed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}


// ==================================
// 2. MOBILE NAVIGATION
// ==================================

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuButton.textContent = "☰";

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );
        });

    });
}


// ==================================
// 3. SCROLL REVEAL ANIMATION
// ==================================

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.1
        }
    );

    sections.forEach(function (section) {

        section.classList.add("reveal");

        observer.observe(section);

    });

} else {

    sections.forEach(function (section) {
        section.classList.add("show");
    });

}


// ==================================
// 4. BACK TO TOP BUTTON
// ==================================

const topButton = document.querySelector(".top-button");

if (topButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            topButton.classList.add("visible");

        } else {

            topButton.classList.remove("visible");

        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==================================
// 5. AUTOMATIC FOOTER YEAR
// ==================================

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ==================================
// 6. WEBSITE LOADED MESSAGE
// ==================================

window.addEventListener("load", function () {

    console.log("Welcome to Abarna's Portfolio!");

    console.log("Portfolio website loaded successfully!");

});

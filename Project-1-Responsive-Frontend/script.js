
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
const learnBtn = document.getElementById("learnBtn");

// Mobile Navigation Menu
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Learn More Button
learnBtn.addEventListener("click", function () {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});

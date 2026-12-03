
// MENU RESPONSIVE
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function () {
    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        hamburger.textContent = "✕";
    } else {
        hamburger.textContent = "☰";
    }
});

// MENU OTOMATIS TERTUTUP
document.querySelectorAll(".menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
        hamburger.textContent = "☰";
    });
});

// TAHUN OTOMATIS
document.getElementById("year").textContent =
    new Date().getFullYear();

// ANIMASI SAAT SCROLL
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".about-container, .skill-card, .gallery-item, .video-card"
).forEach(element => {
    observer.observe(element);
});

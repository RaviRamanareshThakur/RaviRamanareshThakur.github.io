/* ================= SCROLL REVEAL ================= */

const reveals = document.querySelectorAll(".reveal");
const cards = document.querySelectorAll(".skill-card, .project-card, .about-card, .contact-card");

function revealOnScroll() {

    let windowHeight = window.innerHeight;

    reveals.forEach(section => {
        let sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });

    /* Stagger cards */
    cards.forEach((card, index) => {
        let cardTop = card.getBoundingClientRect().top;

        if (cardTop < windowHeight - 80) {
            setTimeout(() => {
                card.classList.add("show");
            }, index * 200); // 🔥 stagger delay
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
function openModal() {
    document.getElementById("imageModal").style.display = "block";
}

function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}
// Create floating particles
const container = document.querySelector(".floating-particles");

for (let i = 0; i < 80; i++) {   // 🔥 increased particles

    let particle = document.createElement("span");

    let size = Math.random() * 8 + 4; // 4px to 12px
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "vw";

    // Faster movement
    particle.style.animationDuration = (Math.random() * 4 + 4) + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";

    container.appendChild(particle);
}
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// SCROLL TRACKING
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.skills, .my-skills-block h1, .project, .my-projects-block h1, .my-contacts-text, .my-contacts');

    const observerOptions = {
        root: null,
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });
});

// MODAL WINDOW
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("fullScreenImage");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".project-image").forEach(img => {
    img.style.cursor = "pointer";

    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
    });
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if (e.target !== modalImg) {
        modal.style.display = "none";
    }
});
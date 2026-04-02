// Persist and apply theme preference.
const root = document.documentElement;
const darkModeToggle = document.getElementById("darkModeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    root.classList.add("dark");
}

if (darkModeToggle) {
    darkModeToggle.addEventListener("click", () => {
        root.classList.toggle("dark");
        localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
    });
}

// Scroll reveal animations.
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach((element) => observer.observe(element));

// Mobile tap support for interactive cards.
const interactiveCards = document.querySelectorAll(".interactive-card");
interactiveCards.forEach((card) => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});

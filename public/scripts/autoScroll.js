const carousel = document.getElementById("news-display");
let scrollAmount = 0;
let scrollDirection = 1;
const scrollStep = 1; // pixels per frame
let autoScrollId = null;

function autoScroll() {
    scrollAmount += scrollStep * scrollDirection;
    if (
        scrollAmount >= carousel.scrollWidth - carousel.clientWidth ||
        scrollAmount < 0
    ) {
        scrollDirection *= -1;
    }
    carousel.scrollLeft = scrollAmount;
    if (autoScrollId) {
        cancelAnimationFrame(autoScrollId);
    }
    autoScrollId = requestAnimationFrame(autoScroll);
}

carousel.addEventListener("mouseenter", () =>
    cancelAnimationFrame(autoScrollId)
);
carousel.addEventListener("mouseleave", () => autoScroll());

autoScroll();

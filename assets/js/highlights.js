document.addEventListener("DOMContentLoaded", () => {

    fetch("./section/highlights.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("highlights").innerHTML = data;

            initHighlightSlider(); // initialize AFTER loading

        })
        .catch(error => {

            console.error(
                "highlights loading failed:",
                error
            );

        });

});

function initHighlightSlider() {

    const track = document.querySelector(".highlight-track");
    const cards = document.querySelectorAll(".highlight-card");
    const nextBtn = document.querySelector(".highlight-next");
    const prevBtn = document.querySelector(".highlight-prev");

    if (!track || !cards.length || !nextBtn || !prevBtn) {
        console.error("Highlight slider elements not found");
        return;
    }

    let currentIndex = 0;

    function getVisibleCards() {

        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;

        return 3;
    }

    function updateSlider() {

        const cardWidth = cards[0].offsetWidth;
        const gap = 24;

        track.style.transform =
            `translateX(-${currentIndex * (cardWidth + gap)}px)`;
    }

    nextBtn.addEventListener("click", () => {

        const maxIndex =
            cards.length - getVisibleCards();

        currentIndex =
            currentIndex < maxIndex
                ? currentIndex + 1
                : 0;

        updateSlider();

    });

    prevBtn.addEventListener("click", () => {

        const maxIndex =
            cards.length - getVisibleCards();

        currentIndex =
            currentIndex > 0
                ? currentIndex - 1
                : maxIndex;

        updateSlider();

    });

    window.addEventListener("resize", updateSlider);

    setInterval(() => {

        const maxIndex =
            cards.length - getVisibleCards();

        currentIndex =
            currentIndex < maxIndex
                ? currentIndex + 1
                : 0;

        updateSlider();

    }, 4000);

    updateSlider();
}
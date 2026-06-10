document.addEventListener("DOMContentLoaded", () => {

    fetch("./section/school.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("school").innerHTML = data;

            initSchoolSlider();

        })
        .catch(error => {

            console.error(
                "School section loading failed:",
                error
            );

        });

});

function initSchoolSlider() {

    const track = document.querySelector(".schools-track");
    const cards = document.querySelectorAll(".school-card");
    const dotsContainer = document.querySelector(".school-dots");

    if (!track || !cards.length || !dotsContainer) {
        return;
    }

    let currentIndex = 0;

    function isMobile() {
        return window.innerWidth <= 768;
    }

    function createDots() {

        dotsContainer.innerHTML = "";

        cards.forEach((_, index) => {

            const dot = document.createElement("button");

            dot.classList.add("school-dot");

            if (index === 0) {
                dot.classList.add("active");
            }

            dot.addEventListener("click", () => {

                currentIndex = index;

                updateSlider();

            });

            dotsContainer.appendChild(dot);

        });

    }

    function updateDots() {

        document
            .querySelectorAll(".school-dot")
            .forEach((dot, index) => {

                dot.classList.toggle(
                    "active",
                    index === currentIndex
                );

            });

    }

    function updateSlider() {

        if (!isMobile()) {

            track.style.transform = "none";
            return;

        }

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        updateDots();

    }

    let startX = 0;
    let endX = 0;

    track.addEventListener("touchstart", e => {

        startX =
            e.changedTouches[0].clientX;

    }, { passive: true });

    track.addEventListener("touchend", e => {

        endX =
            e.changedTouches[0].clientX;

        const diff = startX - endX;

        if (diff > 50) {

            currentIndex =
                Math.min(
                    currentIndex + 1,
                    cards.length - 1
                );

        }

        if (diff < -50) {

            currentIndex =
                Math.max(
                    currentIndex - 1,
                    0
                );

        }

        updateSlider();

    }, { passive: true });

    window.addEventListener("resize", updateSlider);

    createDots();
    updateSlider();

}
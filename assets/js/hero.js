document.addEventListener("DOMContentLoaded", () => {

    fetch("./section/hero.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("hero").innerHTML = data;

            initHeroSlider(); // initialize here

        })
        .catch(error => {

            console.error("Hero loading failed:", error);

        });

});

function initHeroSlider() {

    const slides =
        document.querySelector('.hero__slides');

    const slide =
        document.querySelectorAll('.hero__slide');

    const dotsContainer =
        document.querySelector('.hero__dots');

    let current = 0;

    slide.forEach((_, i) => {

        const dot =
            document.createElement('button');

        dot.classList.add('hero__dot');

        if (i === 0) {
            dot.classList.add('active');
        }

        dot.addEventListener('click', () => {
            goToSlide(i);
        });

        dotsContainer.appendChild(dot);

    });

    const dots =
        document.querySelectorAll('.hero__dot');

    function updateDots() {

        dots.forEach(dot =>
            dot.classList.remove('active')
        );

        dots[current].classList.add('active');

    }

    function goToSlide(index) {

        current = index;

        slides.style.transform =
            `translateX(-${current * 100}%)`;

        updateDots();

    }

    document
        .querySelector('.hero-next')
        .addEventListener('click', () => {

            current =
                (current + 1) % slide.length;

            goToSlide(current);

        });

    document
        .querySelector('.hero-prev')
        .addEventListener('click', () => {

            current =
                (current - 1 + slide.length)
                % slide.length;

            goToSlide(current);

        });

    let autoplay = setInterval(() => {

        current =
            (current + 1) % slide.length;

        goToSlide(current);

    }, 5000);

    const hero =
        document.querySelector('.hero');

    hero.addEventListener('mouseenter', () => {

        clearInterval(autoplay);

    });

    hero.addEventListener('mouseleave', () => {

        autoplay = setInterval(() => {

            current =
                (current + 1) % slide.length;

            goToSlide(current);

        }, 5000);

    });

}
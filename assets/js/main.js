

/* HERO SLIDER */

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

    dots.forEach(dot => {
        dot.classList.remove('active');
    });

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

        current++;

        if (current >= slide.length) {
            current = 0;
        }

        goToSlide(current);

    });

document
    .querySelector('.hero-prev')
    .addEventListener('click', () => {

        current--;

        if (current < 0) {
            current = slide.length - 1;
        }

        goToSlide(current);

    });

let autoplay =
    setInterval(() => {

        current++;

        if (current >= slide.length) {
            current = 0;
        }

        goToSlide(current);

    }, 5000);

document
    .querySelector('.hero')
    .addEventListener('mouseenter', () => {

        clearInterval(autoplay);

    });

document
    .querySelector('.hero')
    .addEventListener('mouseleave', () => {

        autoplay = setInterval(() => {

            current++;

            if (current >= slide.length) {
                current = 0;
            }

            goToSlide(current);

        }, 5000);

    });

    


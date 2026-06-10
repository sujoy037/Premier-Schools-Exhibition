document.addEventListener("DOMContentLoaded", () => {

    fetch("./components/header.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("header").innerHTML = data;

            // Initialize header functionality
            initHeader();

        })
        .catch(error => {

            console.error(
                "Header loading failed:",
                error
            );

        });

});

function initHeader() {

    const mobileToggle =
        document.querySelector(".mobile-toggle");

    const headerNav =
        document.querySelector(".header__nav");

    if (!mobileToggle || !headerNav) {
        return;
    }

    mobileToggle.addEventListener("click", () => {

        headerNav.classList.toggle("active");

        const expanded =
            mobileToggle.getAttribute("aria-expanded") === "true";

        mobileToggle.setAttribute(
            "aria-expanded",
            !expanded
        );

        mobileToggle.innerHTML =
            headerNav.classList.contains("active")
                ? "✕"
                : "☰";

    });

}
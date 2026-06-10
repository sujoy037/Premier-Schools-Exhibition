document.addEventListener("DOMContentLoaded", () => {

    fetch("./section/hero.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("hero").innerHTML = data;

        })
        .catch(error => {

            console.error(
                "Hero loading failed:",
                error
            );

        });

});
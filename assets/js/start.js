document.addEventListener("DOMContentLoaded", () => {

    fetch("./section/start.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("start").innerHTML = data;

        })
        .catch(error => {

            console.error(
                "Strat loading failed:",
                error
            );

        });

});
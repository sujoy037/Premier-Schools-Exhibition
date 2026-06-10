document.addEventListener("DOMContentLoaded", () => {

    fetch("./section/logo.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("logo").innerHTML = data;

        })
        .catch(error => {

            console.error(
                "Logo loading failed:",
                error
            );

        });

});
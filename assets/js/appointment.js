document.addEventListener("DOMContentLoaded", () => {

    fetch("./section/appointment.html")
        .then(response => response.text())
        .then(data => {

            document.getElementById("appointment").innerHTML = data;

        })
        .catch(error => {

            console.error(
                "Appointement loading failed:",
                error
            );

        });

});
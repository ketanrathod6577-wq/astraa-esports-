
// ASTRAA ESPORTS WEBSITE

document.addEventListener("DOMContentLoaded", function () {

    console.log("ASTRAA ESPORTS website loaded successfully!");

    // Smooth navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

});

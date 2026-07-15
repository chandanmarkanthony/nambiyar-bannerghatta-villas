document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    if (menuBtn && navMenu) {

        menuBtn.addEventListener("click", () => {

            navMenu.classList.toggle("hidden");

            // Change icon
            if (navMenu.classList.contains("hidden")) {
                menuBtn.innerHTML = "☰";
            } else {
                menuBtn.innerHTML = "✕";
            }

        });

    }

});
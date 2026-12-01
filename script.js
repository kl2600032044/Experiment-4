
// Select Theme Button

const themeToggle = document.getElementById("themeToggle");


// Light Mode and Dark Mode Toggle

themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.body.getAttribute("data-theme");

    if (currentTheme === "dark") {

        document.body.removeAttribute("data-theme");

        themeToggle.textContent = "🌙 Dark Mode";

    }

    else {

        document.body.setAttribute("data-theme", "dark");

        themeToggle.textContent = "☀️ Light Mode";

    }

});

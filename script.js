
// =========================================
// DARK / LIGHT MODE
// =========================================

const themeToggle = document.getElementById("theme-toggle");

// Check previously selected theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "🌙";
} else {
    document.body.classList.remove("light-theme");
    themeToggle.textContent = "☀️";
}


// Toggle Theme
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {

        themeToggle.textContent = "🌙";

        localStorage.setItem("theme", "light");

    } else {

        themeToggle.textContent = "☀️";

        localStorage.setItem("theme", "dark");
    }

}
);

const toggleButton = document.getElementById("menu-toggle");
const infobar = document.getElementById("mobile-menu");

toggleButton.addEventListener("click", () => {
    infobar.classList.toggle("active");
    // Change icon
    if (infobar.classList.contains("active")) {
        toggleButton.innerHTML = '<img src="images/cross menu.png" alt="Close menu">';
    } else {
        toggleButton.innerHTML = '<img src="images/hamburger menu.png" alt="Open menu">';
    }
});

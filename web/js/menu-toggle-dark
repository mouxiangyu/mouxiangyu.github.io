const toggleButton = document.getElementById("menu-toggle");
const infobar = document.getElementById("mobile-menu");
const toggleIcon = toggleButton.querySelector("img");
const openIcon = toggleIcon.getAttribute("src");

toggleButton.addEventListener("click", () => {
    const isOpen = infobar.classList.toggle("active");
    document.body.classList.toggle("menu-open", isOpen);

    if (isOpen) {
        toggleIcon.src = "images/cross menu.png";
        toggleIcon.alt = "Close menu";
    } else {
        toggleIcon.src = openIcon;
        toggleIcon.alt = "Open menu";
    }
});
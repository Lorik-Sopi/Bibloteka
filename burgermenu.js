// BURGER MENU

(function () {
    var header = document.querySelector(".main-header");
    var button = document.querySelector(".burger-btn");

    if (!header || !button) return;

    function setMenu(open) {
        header.classList.toggle("menu-open", open);
        button.setAttribute("aria-expanded", open ? "true" : "false");
        button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    button.addEventListener("click", function () {
        setMenu(!header.classList.contains("menu-open"));
    });

    // Close after choosing a link
    header.querySelectorAll(".main-nav a, .auth-buttons a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    // Close with Escape
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && header.classList.contains("menu-open")) {
            setMenu(false);
            button.focus();
        }
    });

    // Reset when the screen grows back to desktop size
    window.addEventListener("resize", function () {
        if (window.innerWidth > 700) setMenu(false);
    });
})();

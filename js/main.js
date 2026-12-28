document.addEventListener("DOMContentLoaded", () => {
    const currentYear = document.querySelector("#current-year");
    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }

    // Menú móvil
    const menuButton = document.querySelector("#mobile-menu-btn");
    const mobileMenu = document.querySelector("#mobile-menu");
    const menuIcon = menuButton ? menuButton.querySelector("i") : null;

    function setMenuOpen(isOpen) {
        if (!menuButton || !mobileMenu) return;
        mobileMenu.classList.toggle("hidden", !isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Cerrar Menú" : "Abrir Menú");

        if (menuIcon) {
            menuIcon.classList.toggle("fa-bars", !isOpen);
            menuIcon.classList.toggle("fa-xmark", isOpen);
        }
    }

    if (menuButton && mobileMenu) {
        menuButton.addEventListener("click", () => {
            const isOpen = menuButton.getAttribute("aria-expanded") === "true";
            setMenuOpen(!isOpen);
        });

        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMenuOpen(false));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false);
                menuButton.focus();
            }
        });
    }

    // Pausar otros videos cuando se inicia uno
    const videos = document.querySelectorAll("video");
    videos.forEach((video) => {
        video.addEventListener("play", () => {
            videos.forEach((otherVideo) => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });
        });
    });
});

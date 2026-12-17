document.addEventListener("DOMContentLoaded", () => {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const sections = document.querySelectorAll(".page-section");
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    function setMenu(open) {
        if (!menuToggle || !mainNav) return;
        menuToggle.classList.toggle("open", open);
        mainNav.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.classList.toggle("menu-open", open);
    }

    // На телефонах картинки с loading="lazy" внутри скрытых вкладок
    // (display: none) часто остаются незагруженными после переключения.
    // При открытии вкладки принудительно догружаем её изображения.
    function forceLoadImages(section) {
        if (!section) return;
        section.querySelectorAll('img[loading="lazy"]').forEach(img => {
            const src = img.getAttribute("src");
            if (!src) return;
            img.loading = "eager";
            if (img.complete && img.naturalWidth > 0) return;
            if (src.startsWith("data:")) {
                img.src = src;
            } else {
                const sep = src.includes("?") ? "&" : "?";
                img.src = src + sep + "_tabload=" + Date.now();
            }
        });
    }

    function switchTab(targetId) {
        tabBtns.forEach(btn => {
            btn.classList.toggle("active", btn.dataset.target === targetId);
        });
        sections.forEach(sec => {
            sec.classList.toggle("active", sec.id === targetId);
        });
        forceLoadImages(document.getElementById(targetId));
        setMenu(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            switchTab(btn.dataset.target);
        });
    });

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.classList.contains("open");
            setMenu(!isOpen);
        });
    }

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) setMenu(false);
    });

    // Кнопки-переходы внутри страниц
    document.querySelectorAll("[data-goto]").forEach(el => {
        el.addEventListener("click", (e) => {
            const target = el.dataset.goto;
            if (target) {
                e.preventDefault();
                switchTab(target);
            }
        });
    });

    // Фильтрация достопримечательностей
    const filterChips = document.querySelectorAll(".filter-chip");
    const placeCards = document.querySelectorAll(".place-card");

    filterChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const category = chip.dataset.filter;
            filterChips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");

            placeCards.forEach(card => {
                if (category === "all" || card.dataset.category === category) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
            // Карточки, скрытые фильтром, тоже догружаем после показа
            forceLoadImages(document.getElementById("places"));
        });
    });

    // Лайтбокс для фотографий
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");

    document.querySelectorAll(".zoomable").forEach(img => {
        img.addEventListener("click", () => {
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.alt || "";
            lightbox.classList.add("open");
        });
    });

    function closeLightbox() {
        lightbox.classList.remove("open");
    }

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeLightbox();
        }
    });

    // Догружаем картинки уже активной вкладки (например, после перезагрузки)
    forceLoadImages(document.querySelector(".page-section.active"));
});

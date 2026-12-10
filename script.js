document.addEventListener("DOMContentLoaded", () => {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const sections = document.querySelectorAll(".page-section");

    function switchTab(targetId) {
        tabBtns.forEach(btn => {
            btn.classList.toggle("active", btn.dataset.target === targetId);
        });
        sections.forEach(sec => {
            sec.classList.toggle("active", sec.id === targetId);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            switchTab(btn.dataset.target);
        });
    });

    // Кнопки перехода внутри страниц
    document.querySelectorAll("[data-goto]").forEach(el => {
        el.addEventListener("click", () => {
            switchTab(el.dataset.goto);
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
});
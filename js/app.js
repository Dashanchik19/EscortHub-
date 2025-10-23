(() => {
    "use strict";
    document.querySelectorAll(".check").forEach((block => {
        const input = block.querySelector("input[type='checkbox']");
        block.addEventListener("click", (() => {
            input.checked = !input.checked;
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const item = document.querySelector(".parameters__item");
        const search = document.querySelector(".parameters__search");
        item.addEventListener("click", (() => {
            item.classList.add("hidden");
            search.classList.add("active");
            search.querySelector("input").focus();
        }));
        document.addEventListener("click", (e => {
            if (!search.contains(e.target) && !item.contains(e.target)) {
                search.classList.remove("active");
                item.classList.remove("hidden");
            }
        }));
    }));
    document.querySelectorAll(".search-badge__slide").forEach((slide => {
        slide.addEventListener("click", (() => {
            document.querySelectorAll(".search-badge__slide").forEach((s => s.classList.remove("active")));
            slide.classList.add("active");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const toggleBlocks = document.querySelectorAll(".custom-toggle-block");
        toggleBlocks.forEach((block => {
            const items = block.querySelectorAll(".custom-toggle-block__item");
            items.forEach((item => {
                item.addEventListener("click", (() => {
                    item.classList.toggle("active");
                }));
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const link = document.querySelector(".toggle-text");
        const moreText = document.querySelector(".more-text");
        link.addEventListener("click", (e => {
            e.preventDefault();
            if (moreText.style.display === "none" || moreText.style.display === "") {
                moreText.style.display = "inline";
                link.textContent = "Skrýt";
            } else {
                moreText.style.display = "none";
                link.textContent = "Celý text";
            }
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const dropdownItems = document.querySelectorAll(".search-dropdown__item");
        dropdownItems.forEach((item => {
            const toggle = item.querySelector(".search-dropdown__toggle");
            const list = item.querySelector(".search-dropdown__list");
            if (!toggle || !list) return;
            toggle.addEventListener("click", (e => {
                e.stopPropagation();
                const isOpen = item.classList.contains("open");
                dropdownItems.forEach((i => {
                    const iToggle = i.querySelector(".search-dropdown__toggle");
                    const iList = i.querySelector(".search-dropdown__list");
                    if (!iToggle || !iList) return;
                    i.classList.remove("open");
                    iToggle.classList.remove("open");
                    iList.style.height = 0;
                }));
                if (!isOpen) {
                    item.classList.add("open");
                    toggle.classList.add("open");
                    list.style.height = list.scrollHeight + "px";
                }
            }));
        }));
        document.addEventListener("click", (() => {
            dropdownItems.forEach((item => {
                const toggle = item.querySelector(".search-dropdown__toggle");
                const list = item.querySelector(".search-dropdown__list");
                if (!toggle || !list) return;
                item.classList.remove("open");
                toggle.classList.remove("open");
                list.style.height = 0;
            }));
        }));
        window.addEventListener("resize", (() => {
            dropdownItems.forEach((item => {
                const list = item.querySelector(".search-dropdown__list");
                if (item.classList.contains("open") && list) list.style.height = list.scrollHeight + "px";
            }));
        }));
    }));
    new Swiper(".search-badge__slider", {
        slidesPerView: "auto",
        spaceBetween: 8,
        watchOverflow: true,
        freeMode: true,
        speed: 400,
        navigation: {
            nextEl: ".search-badge__next",
            prevEl: ".search-badge__prev"
        },
        pagination: {
            el: ".search-badge__pagination",
            clickable: true
        },
        breakpoints: {}
    });
    document.addEventListener("DOMContentLoaded", (() => {
        const faqItems = document.querySelectorAll(".faq__item");
        if (!faqItems.length) return;
        faqItems.forEach((item => {
            const question = item.querySelector(".faq__question");
            const answer = item.querySelector(".faq__answer");
            if (!question || !answer) return;
            question.addEventListener("click", (() => {
                const isOpen = item.classList.contains("active");
                faqItems.forEach((i => {
                    i.classList.remove("active");
                    const a = i.querySelector(".faq__answer");
                    if (a) a.style.maxHeight = null;
                }));
                if (!isOpen) {
                    item.classList.add("active");
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const burger = document.querySelector(".burger-icon");
        const menu = document.querySelector(".burger-menu");
        const menuItems = document.querySelectorAll(".menu__list li");
        if (burger && menu) {
            burger.addEventListener("click", (() => {
                burger.classList.toggle("active");
                menu.classList.toggle("active");
            }));
            menuItems.forEach((item => {
                item.addEventListener("click", (() => {
                    burger.classList.remove("active");
                    menu.classList.remove("active");
                }));
            }));
            window.addEventListener("resize", (() => {
                if (window.innerWidth > 992) {
                    burger.classList.remove("active");
                    menu.classList.remove("active");
                }
            }));
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const langItem = document.querySelector(".languages__item");
        const selected = langItem.querySelector(".selected-lang");
        const list = langItem.querySelector(".languages__dropdown");
        const options = list.querySelectorAll("p");
        langItem.addEventListener("click", (e => {
            langItem.classList.toggle("open");
        }));
        options.forEach((option => {
            option.addEventListener("click", (e => {
                e.stopPropagation();
                const current = selected.textContent;
                selected.textContent = option.dataset.lang;
                option.textContent = current;
                langItem.classList.remove("open");
            }));
        }));
        document.addEventListener("click", (e => {
            if (!langItem.contains(e.target)) langItem.classList.remove("open");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const menuLinks = document.querySelectorAll(".menu__item a");
        const currentPage = window.location.pathname.split("/").pop();
        menuLinks.forEach((link => {
            const linkPage = link.getAttribute("href").split("/").pop();
            if (linkPage === currentPage && linkPage !== "#!") link.classList.add("active");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const thumbsSwiper = new Swiper(".thumbs-slider", {
            spaceBetween: 10,
            slidesPerView: 5,
            freeMode: true,
            watchSlidesProgress: true
        });
        new Swiper(".model-slider", {
            spaceBetween: 10,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            },
            thumbs: {
                swiper: thumbsSwiper
            },
            on: {
                init: function() {
                    updateThumbFades(this.thumbs.swiper, this.activeIndex);
                },
                slideChange: function() {
                    updateThumbFades(this.thumbs.swiper, this.activeIndex);
                }
            }
        });
        function updateThumbFades(thumbsSwiper, activeIndex) {
            try {
                if (!thumbsSwiper || !thumbsSwiper.slides) return;
                thumbsSwiper.slides.forEach(((slide, index) => {
                    if (index === activeIndex) slide.classList.remove("is-faded"); else slide.classList.add("is-faded");
                }));
            } catch (e) {}
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const sliderEl = document.querySelector(".new-models-slider");
            if (!sliderEl) return;
            new Swiper(".new-models-slider", {
                spaceBetween: 22,
                slidesPerView: 7,
                freeMode: true,
                navigation: {
                    nextEl: ".new-models-next",
                    prevEl: ".new-models-prev"
                },
                pagination: {
                    el: ".new-models-pagination",
                    clickable: true,
                    renderBullet: function(index, className) {
                        if (index < 5) return `<span class="${className}"></span>`;
                        return "";
                    }
                },
                breakpoints: {
                    0: {
                        slidesPerView: "auto"
                    },
                    768: {
                        slidesPerView: 4
                    },
                    1200: {
                        slidesPerView: 6
                    },
                    1440: {
                        slidesPerView: 7
                    }
                },
                on: {
                    init: function() {
                        updateSlideStyles(this);
                    },
                    slideChange: function() {
                        try {
                            const bullets = document.querySelectorAll(".new-models-pagination .swiper-pagination-bullet");
                            const total = bullets.length;
                            const current = this.realIndex % total;
                            bullets.forEach((b => b.classList.remove("swiper-pagination-bullet-active")));
                            if (bullets[current]) bullets[current].classList.add("swiper-pagination-bullet-active");
                            updateSlideStyles(this);
                        } catch (e) {}
                    },
                    resize: function() {
                        try {
                            updateSlideStyles(this);
                        } catch (e) {}
                    }
                }
            });
            function updateSlideStyles(swiper) {
                try {
                    if (!swiper || !swiper.slides) return;
                    if (window.innerWidth <= 768) {
                        swiper.slides.forEach((slide => {
                            slide.classList.remove("is-faded");
                        }));
                        return;
                    }
                    swiper.slides.forEach((slide => {
                        slide.classList.remove("is-faded");
                    }));
                    const firstVisible = swiper.activeIndex;
                    const lastVisible = firstVisible + swiper.params.slidesPerView - 1;
                    swiper.slides.forEach(((slide, index) => {
                        if (index === firstVisible || index === lastVisible) slide.classList.add("is-faded");
                    }));
                } catch (e) {}
            }
        } catch (err) {}
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const sliders = document.querySelectorAll(".podniky-slider");
        sliders.forEach((slider => {
            new Swiper(slider, {
                slidesPerView: 4,
                spaceBetween: 16,
                navigation: {
                    nextEl: ".podniky-slider-next",
                    prevEl: ".podniky-slider-prev"
                },
                pagination: {
                    el: slider.querySelector(".pagination-style"),
                    clickable: true,
                    renderBullet: (index, className) => index < 5 ? `<span class="${className}"></span>` : ""
                },
                on: {
                    slideChange: function() {
                        const bullets = slider.querySelectorAll(".pagination-style .swiper-pagination-bullet");
                        const total = bullets.length;
                        const current = this.realIndex % total;
                        bullets.forEach((b => b.classList.remove("swiper-pagination-bullet-active")));
                        if (bullets[current]) bullets[current].classList.add("swiper-pagination-bullet-active");
                    }
                }
            });
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const step1 = document.querySelector(".step-01");
        const step2 = document.querySelector(".step-02");
        const nextBtn = document.querySelector(".save-btn");
        const createBtn = document.querySelector(".create-profil");
        const backBtn = document.querySelector(".to-step1");
        const loginLink = document.querySelector(".title-block__login");
        step1.style.display = "flex";
        step2.style.display = "none";
        createBtn.style.display = "none";
        backBtn.style.display = "none";
        nextBtn.addEventListener("click", (e => {
            e.preventDefault();
            step1.style.display = "none";
            step2.style.display = "flex";
            nextBtn.style.display = "none";
            createBtn.style.display = "flex";
            backBtn.style.display = "inline-flex";
            loginLink.style.display = "none";
        }));
        backBtn.addEventListener("click", (e => {
            e.preventDefault();
            step2.style.display = "none";
            step1.style.display = "flex";
            nextBtn.style.display = "flex";
            createBtn.style.display = "none";
            backBtn.style.display = "none";
            loginLink.style.display = "inline-block";
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const upButtons = document.querySelectorAll(".up");
        upButtons.forEach((btn => {
            btn.addEventListener("click", (e => {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }));
        }));
    }));
    new Swiper(".agency-questionnaire-slider", {
        spaceBetween: 24,
        slidesPerView: "auto",
        freeMode: true,
        navigation: {
            nextEl: ".agency-questionnaire-next",
            prevEl: ".agency-questionnaire-prev"
        },
        pagination: {
            el: ".new-models-pagination",
            clickable: true,
            renderBullet: function(index, className) {
                if (index < 5) return `<span class="${className}"></span>`;
                return "";
            }
        },
        on: {
            slideChange: function() {
                const bullets = document.querySelectorAll(".new-models-pagination .swiper-pagination-bullet");
                const total = bullets.length;
                const current = this.realIndex % total;
                bullets.forEach((b => b.classList.remove("swiper-pagination-bullet-active")));
                bullets[current].classList.add("swiper-pagination-bullet-active");
            }
        }
    });
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const loginBtn = document.querySelector(".log-in");
            const modal = document.getElementById("modalLogin");
            const closeBtn = modal?.querySelector(".modal-login__close");
            const overlay = modal?.querySelector(".modal-login__overlay");
            if (!loginBtn || !modal || !closeBtn || !overlay) return;
            loginBtn.addEventListener("click", (e => {
                e.preventDefault();
                modal.classList.add("active");
                document.body.style.overflow = "hidden";
            }));
            closeBtn.addEventListener("click", (() => {
                modal.classList.remove("active");
                document.body.style.overflow = "";
            }));
            overlay.addEventListener("click", (() => {
                modal.classList.remove("active");
                document.body.style.overflow = "";
            }));
            document.addEventListener("keydown", (e => {
                if (e.key === "Escape" && modal.classList.contains("active")) {
                    modal.classList.remove("active");
                    document.body.style.overflow = "";
                }
            }));
        } catch (err) {
            console.warn("Modal script error hidden:", err);
        }
    }));
    window["FLS"] = true;
})();
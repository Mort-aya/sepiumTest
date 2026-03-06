$(function () {
    const swiper = new Swiper(".swiper", {
        loop: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
            renderBullet: function (index, className) {
                return '<span class="' + className + '"></span>';
            },
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        autoplay:
            window.innerWidth <= 768
                ? {
                    delay: 3000,
                }
                : false,
    });

    $(".card__zoom").on("click", function (e) {
        e.stopPropagation();
        const $currentSlide = $(this)
            .closest(".card__media")
            .find(".swiper-slide-active a");
        Fancybox.show([{ src: $currentSlide.attr("href"), type: "image" }]);
    });

    $(".card__mod").on("click", function (e) {
        e.stopPropagation();
        $(this).siblings().removeClass("card__mod--active");
        $(this).addClass("card__mod--active");
    });

    $(".card__like").on("click", function (e) {
        e.stopPropagation();
        $(this).toggleClass("card__like--active");
    });

    $(".js-card").on("click", function (e) {
        if (
            $(e.target).closest(
                "button, a, .swiper-button-prev, .swiper-button-next, .swiper-pagination"
            ).length
        ) {
            return;
        }
        window.open("/card", "_blank");
    });
});

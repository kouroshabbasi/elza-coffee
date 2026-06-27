const swiper = new Swiper('.our-story-swiper', {
    slidesPerView: 1,

    direction: 'horizontal',
    loop: true,

    pagination: {
        el: '.swiper-pagination',
    },
});

const recommendedSwiper = new Swiper('.recommended-swiper', {
    slidesPerView: 3,
    spaceBetween: 60,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});
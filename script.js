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
    spaceBetween: 32,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

const ourBlogSwiper = new Swiper('.our-blog-swiper', {
    slidesPerView: 3,
    spaceBetween: 20,

    direction: 'horizontal',

    navigation: {
        nextEl: '.our-blog-swiper .swiper-button-next',
        prevEl: '.our-blog-swiper .swiper-button-prev',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 15,
        },

        768: {
            slidesPerView: 2,
            spaceBetween: 20,
        },

        1024: {
            slidesPerView: 3,
            spaceBetween: 20,
        }
    }
});
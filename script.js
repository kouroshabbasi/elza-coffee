const ourStorySwiper = new Swiper('.our-story-swiper', {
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
    slidesPerView: 'auto',
    spaceBetween: 30,

    navigation: {
        nextEl: '.our-blog-navigation .swiper-button-next',
        prevEl: '.our-blog-navigation .swiper-button-prev',
    },
});

const customerReviewSwiper = new Swiper(".customer-review-swiper", {
    slidesPerView: 3.2,
    spaceBetween: 10,

    centeredSlides: true,
    initialSlide: 2,

    // loop: true,

    speed: 600,

    navigation: {
        nextEl: ".customer-review-swiper .swiper-button-next",
        prevEl: ".customer-review-swiper .swiper-button-prev",
    },

    breakpoints: {
        0: {
            slidesPerView: 1.3,
            spaceBetween: 10,
        },

        768: {
            slidesPerView: 2.3,
            spaceBetween: 10,
        },

        1024: {
            slidesPerView: 3.2,
            spaceBetween: 10,
        }
    }
});
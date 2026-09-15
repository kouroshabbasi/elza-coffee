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
const swiper = new Swiper('.tshirt-swiper', {
    slidesPerView: 2,
    slidesPerGroup: 2,
    navigation: {
        nextEl: '.tshirt-next',
        prevEl: '.tshirt-prev',
    },

    breakpoints: {
        560: {
            slidesPerView: 4,
            slidesPerGroup: 4,
        },
        753: {
            slidesPerView: 6,
            slidesPerGroup: 6,
        },
        982: {
            slidesPerView: 8,
            slidesPerGroup: 8,
        } 
    }
})



let testimonials = document.getElementById('testimonials')
Testimonials_API = "https://69e0c69c29c070e6597c00f2.mockapi.io/bizmax/Testimonial"

// Testimonials fetch start
fetch(Testimonials_API)
  .then(res => res.json())
  .then(testimonial_a => {

    let testimonial = ""

    testimonial_a.forEach(t => {
      testimonial += `
                <div class="swiper-slide">
                    <img src="${t.avatar}" class="project-swiper-img" width="600" height="760">
                </div>
            `
    })

    testimonials.innerHTML = testimonial

    new Swiper('.project-swiper', {
      loop: false,
      speed: 550,
      slidesPerView: 1,
      spaceBetween: 0,
      watchOverflow: true,
      navigation: {
        nextEl: '#projects-next',
        prevEl: '#projects-prev',
      },
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 4,
        },
      },
    });
  })
// End

let slider = document.getElementById('slider')
let Slider_API = 'https://69d27d515043d95be971eeff.mockapi.io/login/slider'

fetch(Slider_API)
    .then(res => res.json())
    .then(products => {

        products.forEach((p, index) => {
            slider.innerHTML += `
                <div class="absolute inset-0 transition-opacity duration-700 slide ${index === 0 ? 'opacity-100' : 'opacity-0'}">
                    <img src="${p.image}" class="absolute inset-0 w-full h-full object-cover">

                    <div class="absolute inset-0 bg-black/60"></div>

                    <div class="absolute left-[120px] top-1/2 -translate-y-1/2 text-white max-w-xl z-20">
                        <span>${p["top-text"]}</span>

                        <h1 class="text-5xl font-bold mb-4">
                            Inventive and interested in innovation
                        </h1>

                        <p>${p["bot-text"]}</p>
                    </div>
                </div>
            `
        })

        startSlider() 
    })


function startSlider() {
    let slides = document.querySelectorAll('#slider .slide')
    let nextBtn = document.querySelector('#hero-slider .next')
    let prevBtn = document.querySelector('#hero-slider .prev')

    let i = 0

    function showSlide(index) {
        slides.forEach(s => {
            s.classList.remove('opacity-100')
            s.classList.add('opacity-0')
        })

        slides[index].classList.remove('opacity-0')
        slides[index].classList.add('opacity-100')
    }


    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            i = (i + 1) % slides.length
            showSlide(i)
        })
    }


    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            i = (i - 1 + slides.length) % slides.length
            showSlide(i)
        })
    }


    setInterval(() => {
        i = (i + 1) % slides.length
        showSlide(i)
    }, 5000)
}
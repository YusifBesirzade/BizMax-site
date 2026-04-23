let services_container = document.getElementById('services_container')
const Service_API = "https://69b9b40db3dcf7e0b4bb0212.mockapi.io/service"
let teams = document.getElementById('teams')
const Teams_API = "https://69e0c69c29c070e6597c00f2.mockapi.io/bizmax/Team"
let blogs_container = document.getElementById('blogs_container')
const Blogs_API = "https://69d27d515043d95be971eeff.mockapi.io/login/Blog"

// Services fetch start
fetch(Service_API)
    .then(res => res.json())
    .then(service_a => {

        let service = ""

        service_a.forEach(s => {
            service += `
                    <div class="bg-white p-4 border-t-4 border-amber-400 flex flex-col w-full rounded-lg">

                        <div class="service-card-head flex items-center gap-6">
                            <div class="bg-black w-12 h-12 flex items-center justify-center rounded-md mb-4">
                                <i class="${s.icon}" style="color: white;"></i>
                            </div>
                            <h3 class="font-bold text-xl mb-2">${s.title}</h3>
                        </div>                        

                        <p class="text-gray-600 text-sm mb-4">
                            ${s.about}
                        </p>

                        <div class="h-40 overflow-hidden rounded-md mt-auto">
                            <img src="${s.image}" class="w-full h-full object-cover">
                        </div>

                    </div>
            `
        })
        
        services_container.innerHTML = service
    })
// End

// Teams fetch start
fetch(Teams_API)
    .then(res => res.json())
    .then(team_a => {

        let team = ""

        team_a.forEach(t => {
            team += `
             <article class="team-card group relative mx-auto w-full max-w-[17.5rem] overflow-hidden rounded-2xl bg-[#1a1a1a] shadow-md shadow-black/10 sm:max-w-xs md:max-w-sm lg:mx-0 lg:max-w-none lg:rounded-[2.5rem] lg:shadow-lg">
                        <div class="team-card__media bg-[#1a1a1a]">
                            <div class="relative isolate">
                                <img
                                    src="${t.avatar}"
                                    alt="Jane Cooper — Creative Designer"
                                    class="team-card__img"
                                    width="600"
                                    height="750"
                                    loading="lazy"
                                    decoding="async">
                                <div class="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden="true"></div>
                                <div class="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3 px-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                                    <a href="#" class="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-white transition-colors hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Facebook"><i class="fa-brands fa-facebook-f text-sm" aria-hidden="true"></i></a>
                                    <a href="#" class="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-white transition-colors hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Twitter"><i class="fa-brands fa-x-twitter text-sm" aria-hidden="true"></i></a>
                                    <a href="#" class="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-white transition-colors hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Web"><i class="fa-solid fa-globe text-sm" aria-hidden="true"></i></a>
                                </div>
                            </div>
                        </div>
                        <div class="team-card__footer bg-[#1a1a1a] px-5 pb-7 pt-2 text-center transition-colors duration-300 group-hover:bg-amber-500 group-focus-within:bg-amber-500 lg:px-6 lg:pb-10">
                            <h3 class="text-base font-bold text-white lg:text-lg">${t.name}</h3>
                            <p class="mt-1.5 text-xs font-normal text-white/80 transition-colors duration-300 group-hover:text-white group-focus-within:text-white lg:text-sm">${t.job}</p>
                        </div>
            </article>
            `
        })

         teams.innerHTML = team
    })
// End

// Blogs fetch start
fetch(Blogs_API)
    .then(res => res.json())
    .then(blog => {

        let blog_c = ""

        blog.forEach(b => {
            blog_c += `
             <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                    <div class="w-full h-full overflow-hidden">
                        <img src="${b.image}" alt="Blog post 1" class="w-full object-cover" />
                    </div>
                    <div class="p-6 flex flex-col">
                        <!-- Meta -->
                        <div class="flex items-center gap-4 text-gray-400 text-xs mb-4">
                        <span class="flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#E8A020]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                            </svg>
                            By admin
                        </span>
                        <span class="flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#E8A020]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 16c0 1.1-.9 2-2 2H5l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v11z"/>
                            </svg>
                            3 comments
                        </span>
                        </div>
                        <!-- Title -->
                        <h3 class="text-gray-900 text-xl font-bold leading-snug mb-3">
                        ${b.title}
                        </h3>
                        <!-- Excerpt -->
                        <p class="text-gray-800 text-sm leading-relaxed flex-1">
                        ${b.about}
                        </p>
                        <!-- Read More -->
                        <div class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                        <span class="text-gray-800 text-sm font-medium">Read More</span>
                        <span class="w-8 h-8 rounded-full bg-[#E8A020] flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
                            </svg>
                        </span>
                        </div>
                    </div>
            </div>
            `
        })

        blogs_container.innerHTML = blog_c
    })
// End


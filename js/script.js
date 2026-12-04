const category4 = document.getElementById('category4')
const fourGrid = document.getElementById('fourGrid')
const tailorsGrid = document.getElementById('tailorsGrid')
const eightGrid = document.getElementById('eightGrid')
const mainSwiper = document.getElementById('mainSwiper')

countHeart('mainFavoriteCount')
countBasket('mainBasketCount')

category4.innerHTML = categoryData.map(cat => `

    <div class="w-full relative cursor-pointer">
        <img class="w-full" src="${cat.image}" alt="img" />
        <div class="absolute bottom-0 right-0 flex items-end justify-center w-full h-full p-[10%]  ">
            <p class="bg-[#702e3f] p-[6px_13px] cursor-pointer text-[14px] font-bold text-center table">${cat.title}</p>
        </div>
    </div>

`).join('')

fourGrid.innerHTML = fourGridData.map(img => `

    <div class="w-full">
        <img class="object-cover object-center" src="${img.image}" alt="img" />
    </div>

`).join('')

tailorsGrid.innerHTML = tailorsGridData.map(d => `

    <div class="cursor-pointer">
        <img src="${d.image}" alt="img" />
        <h5 class="py-1 text-[.8rem]/normal font-bold">${d.title}</h5>
    </div>

`).join('')

eightGrid.innerHTML = eightData.map(d => `

    <div>
        <a href="">
            <div>
                <img src="${d.image}" alt="img" />
            </div>
            <div class="py-1">
                <h6 class="text-[.8rem]/[1.5] text-black font-bold">${d.title}</h6>
            </div>
        </a>
    </div>

`).join('')

fetch('https://peaky-data-omega.vercel.app/api/products')
    .then(response => response.json())
    .then(json => {
        console.log(json)
        mainSwiper.innerHTML = json.products
            .filter(prod => prod.category == 'T-shirts' || prod.category == 'Hoodies & Sweatshirts')
            .map(product => `
            
            <div onclick="location.href='detail.htm?id=${product.id}'" class="swiper-slide">
                <div class="flex flex-col cursor-pointer">
                    <div>
                        <img src="${product.image}" alt="img" />
                    </div>
                    <div class="text-black text-center py-1">
                        <h6 class="pl-2 hover:text-[#253646] text-base/normal font-bold">${product.name}</h6>
                        <p class="whitespace-nowrap font-thin text-base/normal">£${product.price}</p>
                    </div>
                </div>
            </div>

        `).join('')
    })      


const favorieContainer = document.getElementById('favorieContainer')
const favH1 = document.getElementById('favH1')
const cartOpen = document.getElementById('cartOpen')
let allMenProducts = []
countHeart('favFavoriteCount')
countBasket('favBasketCount')
showFavorite()


fetch('https://peaky-data-omega.vercel.app/api/products')
.then(response => response.json())
.then(data => { 
    allMenProducts = data.products
    showFavorite()
})

document.addEventListener('click', function(e) {
    if (!cartOpen.children[0].contains(e.target)) {
        closeCard()
    }
})

function showFavorite() {
    let favorites = JSON.parse(localStorage.getItem('favorite')) || []

    if(favorites.length == 0) favH1.innerHTML = 'Favorite is empty'
    else {
        favH1.innerHTML = 'Favorite'
    }
    
    favorieContainer.innerHTML = favorites.map(fav => {
        const selected = allMenProducts.find(prod => prod.id == fav.id)

        if(!selected) return

        return `
        <div>
            <div onclick="location.href='detail.htm?id=${selected.id}'" class="flex flex-col cursor-pointer">
                <div class="relative pb-[100%]">
                    <img class="absolute top-0 left-0 h-full w-full object-cover object-center" src="${selected.image}" alt="img" />
                    <div onclick="delFav(event, '${selected.id}')" class="absolute right-2 top-2 cursor-pointer">
                        <svg class="h-4.5 text-[#FA3518]" xmlns="http://www.w3.org/2000/svg" fill="currentColor" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" viewBox="0 0 256 256" xml:space="preserve">
                            <g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
                                <path d="M 83.627 13.423 L 83.627 13.423 c -8.498 -8.498 -22.403 -8.498 -30.901 0 L 45 21.148 l -7.725 -7.725 c -8.498 -8.498 -22.403 -8.498 -30.901 0 s -8.498 22.403 0 30.901 l 13.247 13.247 c 0 0 0 0 0 0 L 45 82.951 l 25.379 -25.379 l 13.248 -13.248 C 92.124 35.826 92.124 21.921 83.627 13.423 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
                            </g>
                        </svg>
                    </div>
                    <div onclick="openCart(event, '${selected.id}')" class="absolute right-2 bottom-2">
                        <button class="flex items-center justify-center size-10 rounded-full text-[18px] cursor-pointer bg-white shadow-[0_1px_4px_#00000026]">
                            <svg class="h-[1em]" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                                <path fill="currentColor" d="M432 256C432 264.8 424.8 272 416 272h-176V448c0 8.844-7.156 16.01-16 16.01S208 456.8 208 448V272H32c-8.844 0-16-7.15-16-15.99C16 247.2 23.16 240 32 240h176V64c0-8.844 7.156-15.99 16-15.99S240 55.16 240 64v176H416C424.8 240 432 247.2 432 256z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="py-1">
                    <h5 class="text-base font-bold">${selected.name}</h5>
                    <div class="text-sm hidden">
                        <div class="text-[#ffc107] mr-1 ml-[-.25em] w-auto text-[.75em] cursor-pointer inline-flex">
                            <svg class="h-[1em] ml-1 inline-block" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                <path fill="currentColor" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
                            </svg>
                            <svg class="h-[1em] ml-1 inline-block" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                <path fill="currentColor" d="M288 376.4l.1-.1 26.4 14.1 85.2 45.5-16.5-97.6-4.8-28.7 20.7-20.5 70.1-69.3-96.1-14.2-29.3-4.3-12.9-26.6L288.1 86.9l-.1 .3V376.4zm175.1 98.3c2 12-3 24.2-12.9 31.3s-23 8-33.8 2.3L288.1 439.8 159.8 508.3C149 514 135.9 513.1 126 506s-14.9-19.3-12.9-31.3L137.8 329 33.6 225.9c-8.6-8.5-11.7-21.2-7.9-32.7s13.7-19.9 25.7-21.7L195 150.3 259.4 18c5.4-11 16.5-18 28.8-18s23.4 7 28.8 18l64.3 132.3 143.6 21.2c12 1.8 22 10.2 25.7 21.7s.7 24.2-7.9 32.7L438.5 329l24.6 145.7z"></path>
                            </svg>
                            <svg class="h-[1em] ml-1 inline-block" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                <path fill="currentColor" d="M287.9 0C297.1 0 305.5 5.25 309.5 13.52L378.1 154.8L531.4 177.5C540.4 178.8 547.8 185.1 550.7 193.7C553.5 202.4 551.2 211.9 544.8 218.2L433.6 328.4L459.9 483.9C461.4 492.9 457.7 502.1 450.2 507.4C442.8 512.7 432.1 513.4 424.9 509.1L287.9 435.9L150.1 509.1C142.9 513.4 133.1 512.7 125.6 507.4C118.2 502.1 114.5 492.9 115.1 483.9L142.2 328.4L31.11 218.2C24.65 211.9 22.36 202.4 25.2 193.7C28.03 185.1 35.5 178.8 44.49 177.5L197.7 154.8L266.3 13.52C270.4 5.249 278.7 0 287.9 0L287.9 0zM287.9 78.95L235.4 187.2C231.9 194.3 225.1 199.3 217.3 200.5L98.98 217.9L184.9 303C190.4 308.5 192.9 316.4 191.6 324.1L171.4 443.7L276.6 387.5C283.7 383.7 292.2 383.7 299.2 387.5L404.4 443.7L384.2 324.1C382.9 316.4 385.5 308.5 391 303L476.9 217.9L358.6 200.5C350.7 199.3 343.9 194.3 340.5 187.2L287.9 78.95z"></path>
                            </svg>
                            <svg class="h-[1em] ml-1 inline-block" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                <path fill="currentColor" d="M287.9 0C297.1 0 305.5 5.25 309.5 13.52L378.1 154.8L531.4 177.5C540.4 178.8 547.8 185.1 550.7 193.7C553.5 202.4 551.2 211.9 544.8 218.2L433.6 328.4L459.9 483.9C461.4 492.9 457.7 502.1 450.2 507.4C442.8 512.7 432.1 513.4 424.9 509.1L287.9 435.9L150.1 509.1C142.9 513.4 133.1 512.7 125.6 507.4C118.2 502.1 114.5 492.9 115.1 483.9L142.2 328.4L31.11 218.2C24.65 211.9 22.36 202.4 25.2 193.7C28.03 185.1 35.5 178.8 44.49 177.5L197.7 154.8L266.3 13.52C270.4 5.249 278.7 0 287.9 0L287.9 0zM287.9 78.95L235.4 187.2C231.9 194.3 225.1 199.3 217.3 200.5L98.98 217.9L184.9 303C190.4 308.5 192.9 316.4 191.6 324.1L171.4 443.7L276.6 387.5C283.7 383.7 292.2 383.7 299.2 387.5L404.4 443.7L384.2 324.1C382.9 316.4 385.5 308.5 391 303L476.9 217.9L358.6 200.5C350.7 199.3 343.9 194.3 340.5 187.2L287.9 78.95z"></path>
                            </svg>
                            <svg class="h-[1em] ml-1 inline-block" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                <path fill="currentColor" d="M287.9 0C297.1 0 305.5 5.25 309.5 13.52L378.1 154.8L531.4 177.5C540.4 178.8 547.8 185.1 550.7 193.7C553.5 202.4 551.2 211.9 544.8 218.2L433.6 328.4L459.9 483.9C461.4 492.9 457.7 502.1 450.2 507.4C442.8 512.7 432.1 513.4 424.9 509.1L287.9 435.9L150.1 509.1C142.9 513.4 133.1 512.7 125.6 507.4C118.2 502.1 114.5 492.9 115.1 483.9L142.2 328.4L31.11 218.2C24.65 211.9 22.36 202.4 25.2 193.7C28.03 185.1 35.5 178.8 44.49 177.5L197.7 154.8L266.3 13.52C270.4 5.249 278.7 0 287.9 0L287.9 0zM287.9 78.95L235.4 187.2C231.9 194.3 225.1 199.3 217.3 200.5L98.98 217.9L184.9 303C190.4 308.5 192.9 316.4 191.6 324.1L171.4 443.7L276.6 387.5C283.7 383.7 292.2 383.7 299.2 387.5L404.4 443.7L384.2 324.1C382.9 316.4 385.5 308.5 391 303L476.9 217.9L358.6 200.5C350.7 199.3 343.9 194.3 340.5 187.2L287.9 78.95z"></path>
                            </svg>
                        </div>
                    </div>
                    <h5 class="text-[#253646] text-base font-thin">£${selected.price}</h5>
                </div>
            </div>
            <div class="min-h-8 flex flex-wrap gap-1 max-w-64">
                ${selected.variants.map(variant => `
                    <div class="rounded-xs border border-gray-200 size-4 cursor-pointer overflow-hidden">
                        <div style="background-color: ${variant.colorHex}" class="h-full"></div>
                    </div>
                `).join('')}
            </div>
        </div>
        `
    }).join('')
    // qaqa bu da isleyir sadece mehsullari daxil edilen ardicilliqla vermir 
    // deye istifade elemedim ozunnen mugayet ol sulu yemeyine de fikir ver
    // const d = data.products.filter(prod => favorites.some(p => p.id == prod.id))

}



function delFav(e, id) {
    e.stopPropagation()
    let favorites = JSON.parse(localStorage.getItem('favorite')) || []
    favorites = favorites.filter(fav => fav.id != id)
    localStorage.setItem('favorite', JSON.stringify(favorites))
    showFavorite()
    countHeart('favFavoriteCount')
}

function openCart(e, id) {
    e.stopPropagation()
    const selected = allMenProducts.find(prod => prod.id == id)
    
    if(!selected) return

    cartOpen.style.display = ''
    cartOpen.innerHTML = `
    
        <div class="shadow-[0_6px_17px_#000000b3] rounded-sm max-w-[calc(100vw-2rem)] w-270
            max-h-[calc(100dvh-2rem)] md:max-h-[auto] max-md:overflow-y-auto bg-white h-full 
            md:h-auto flex flex-col relative md:grid md:grid-cols-[7fr_5fr]">
            <div class="relative pb-[100%]">
                <img class="absolute top-0 left-0 object-cover object-center" src="${selected.image}" alt="img" />
            </div>
            <div class="p-4 md:p-[2.75rem_1.5rem_1.5rem] flex flex-col md:overflow-y-auto md:h-0 min-h-full">
                <div class="mb-4 flex justify-between gap-3">
                    <h2 class="text-xl/tight md:text-2xl/tight font-bold">${selected.name}</h2>
                    <p class="text-xl/tight md:text-2xl/tight font-bold">£${selected.price}</p>
                </div>
                <div class="mb-4">
                    <p class="mb-2">Colour: <b id="selColor">${selected.variants[0].color}</b></p>
                    <div class="flex flex-wrap gap-2">
                        ${selected.variants.map(variant => `
                            <div style="background-color: ${variant.colorHex};" data-color="${variant.color}" class="colour rounded-xs cursor-pointer border first-of-type:outline-2 outline-offset-2 min-w-15 h-8"></div>
                        `).join('')}
                    </div>
                </div>
                <div class="mb-4">
                    <div class="flex justify-between items-center mb-1">
                        <p id="selSize">Select size:</p>
                        <div class="flex gap-1 items-center">
                            <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
                                <path fill="currentColor" d="M64 384C28.65 384 0 355.3 0 320V192C0 156.7 28.65 128 64 128H576C611.3 128 640 156.7 640 192V320C640 355.3 611.3 384 576 384H64zM64 352H576C593.7 352 608 337.7 608 320V192C608 174.3 593.7 160 576 160H528V224C528 232.8 520.8 240 512 240C503.2 240 496 232.8 496 224V160H432V224C432 232.8 424.8 240 416 240C407.2 240 400 232.8 400 224V160H336V224C336 232.8 328.8 240 320 240C311.2 240 304 232.8 304 224V160H240V224C240 232.8 232.8 240 224 240C215.2 240 208 232.8 208 224V160H144V224C144 232.8 136.8 240 128 240C119.2 240 112 232.8 112 224V160H64C46.33 160 32 174.3 32 192V320C32 337.7 46.33 352 64 352z"></path>
                            </svg>
                            <span>Size guide</span>
                        </div>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        ${selected.variants[0].sizes.map(s => `
                            <div class="size rounded-xs cursor-pointer border min-w-15 h-8
                                py-1 px-2 flex items-center justify-center">
                                ${s.size.replace(/X{2,}/, match => `${match.length}X`)}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="flex items-center justify-center mt-2  md:sticky md:bottom-0 md:pt-4 md:pb-6 lg:pb-0 bg-white md:mt-auto">
                    <button onclick="addBasket(event, '${selected.id}', 'detailSizeCont', 'selColor', 'favBasketCount')" class="bg-[#253646] p-[.75em_1.25em] w-full text-white font-bold cursor-pointer">Add to Bag</button>
                </div>
            </div>
            <button onclick="closeCard()" class="absolute top-3 right-3 cursor-pointer p-1 flex items-center justify-center">
                <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                    <path fill="currentColor" d="M315.3 411.3c-6.253 6.253-16.37 6.253-22.63 0L160 278.6l-132.7 132.7c-6.253 6.253-16.37 6.253-22.63 0c-6.253-6.253-6.253-16.37 0-22.63L137.4 256L4.69 123.3c-6.253-6.253-6.253-16.37 0-22.63c6.253-6.253 16.37-6.253 22.63 0L160 233.4l132.7-132.7c6.253-6.253 16.37-6.253 22.63 0c6.253 6.253 6.253 16.37 0 22.63L182.6 256l132.7 132.7C321.6 394.9 321.6 405.1 315.3 411.3z"></path>
                </svg>
            </button>
        </div>

    `
    
}

function closeCard() {
    cartOpen.style.display = 'none'
}

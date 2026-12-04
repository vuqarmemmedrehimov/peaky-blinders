const basketContainer = document.getElementById('basketContainer')
const basketH1 = document.getElementById('basketH1')
const totalPrice = document.getElementById('totalPrice')
let data = []
countHeart('cartFavoriteCount')
countBasket('cartBasketCount')


fetch('https://peaky-data-omega.vercel.app/api/products')
.then(response => response.json())
.then(json => {
    data = json.products
    showBasket()
    calcTotalPrice()
})



function showBasket() {
    const baskets = JSON.parse(localStorage.getItem('basket')) || []
    basketH1.innerHTML = baskets.length ? 'Bag' : 'Bag is empty'

    basketContainer.innerHTML = baskets.map(bas => {
        const selected = data.find(prod => prod.id == bas.id)
        
        if(!selected) return

        return `
        <div class="pb-8 flex gap-4">
            <div onclick="location.href='detail.htm?id=${bas.id}'" class="w-30 basis-auto cursor-pointer">
                <div class="pb-[100%] relative cursor-pointer">
                    <img class="absolute top-0 left-0 h-full w-full" src="${selected.image}" alt="img" />
                </div>
            </div>
            <div onclick="location.href='detail.htm?id=${bas.id}'" class="flex-1 max-w-90 min-w-0 cursor-pointer">
                <h5 class="mb-1 text-base font-bold">${selected.name}</h5>
                <p class="text-[14px]">${bas.color} <span>(size ${bas.size})</span></p>
                <p class="flex items-center w-full">
                    <svg class="h-[1em] inline-block" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                        <path fill="currentColor" d="M80 136C80 122.7 90.75 112 104 112C117.3 112 128 122.7 128 136C128 149.3 117.3 160 104 160C90.75 160 80 149.3 80 136zM204.1 32C216.8 32 229.1 37.06 238.1 46.06L410.7 218.7C435.7 243.7 435.7 284.3 410.7 309.3L277.3 442.7C252.3 467.7 211.7 467.7 186.7 442.7L14.06 270.1C5.057 261.1 0 248.8 0 236.1V80C0 53.49 21.49 32 48 32H204.1zM36.69 247.4L209.4 420.1C221.9 432.6 242.1 432.6 254.6 420.1L388.1 286.6C400.6 274.1 400.6 253.9 388.1 241.4L215.4 68.69C212.4 65.69 208.4 64 204.1 64H48C39.16 64 32 71.16 32 80V236.1C32 240.4 33.69 244.4 36.69 247.4V247.4zM308.4 36.95C314.5 30.56 324.7 30.33 331.1 36.43L472.4 171.5C525.1 221.9 525.1 306.1 472.4 356.5L347.8 475.6C341.4 481.7 331.3 481.4 325.2 475.1C319.1 468.7 319.3 458.5 325.7 452.4L450.3 333.4C489.8 295.6 489.8 232.4 450.3 194.6L308.9 59.57C302.6 53.46 302.3 43.34 308.4 36.95V36.95z"></path>
                    </svg>
                    <span class="whitespace-nowrap">&nbsp;£${selected.price?.toFixed(2)}</span>
                </p>
            </div>
            <div class="flex flex-col items-center gap-3">
                <div class="w-18.75 relative quantity-box" data-id="${bas.id}" data-size="${bas.size}" data-color="${bas.color}">
                    <div onclick="" id="${bas.id}" class="quantity-current cursor-pointer border border-[#dfdfdf] bg-white relative flex items-center justify-between">
                        <div class="absolute top-[-7.2px] left-[8.8px] text-[#767676] px-[3.2px] bg-white flex items-center">
                            <label class="text-[12px]/[9px] flex items-center">Quantity</label>
                        </div>
                        <div class="max-w-[90%] flex items-center flex-1">
                            <p class="quantity-value flex items-center p-[12.8px]">${bas.quantity}</p>
                        </div>
                        <div class="px-[12.8px] ">
                            <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                <path fill="currentColor" d="M137.4 374.6c12.5 12.5 32.8 12.5 45.3 0l128-128c9.2-9.2 11.9-22.9 6.9-34.9s-16.6-19.8-29.6-19.8L32 192c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l128 128z"></path>
                            </svg>
                        </div>
                    </div>
                    <div style="display: none;" class="quantity-options max-h-75 rounded-b-sm overflow-y-auto bg-white border border-[#dfdfdf] w-full flex flex-col absolute z-10 top-full">
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">0</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">1</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">2</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">3</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">4</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">5</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">6</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">7</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">8</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">9</div>
                        <div class="quantity-option cursor-pointer flex items-center w-full h-full p-[12.8px]">10</div>
                    </div>
                </div>
                <div onclick="deleteProd(event, '${bas.id}', '${bas.size}', '${bas.color}')" class="text-sm text-[#253646] flex cursor-pointer">
                    <svg class="h-[1em] inline-block mr-1" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                        <path fill="currentColor" d="M144 400C144 408.8 136.8 416 128 416C119.2 416 112 408.8 112 400V176C112 167.2 119.2 160 128 160C136.8 160 144 167.2 144 176V400zM240 400C240 408.8 232.8 416 224 416C215.2 416 208 408.8 208 400V176C208 167.2 215.2 160 224 160C232.8 160 240 167.2 240 176V400zM336 400C336 408.8 328.8 416 320 416C311.2 416 304 408.8 304 400V176C304 167.2 311.2 160 320 160C328.8 160 336 167.2 336 176V400zM310.1 22.56L336.9 64H432C440.8 64 448 71.16 448 80C448 88.84 440.8 96 432 96H416V432C416 476.2 380.2 512 336 512H112C67.82 512 32 476.2 32 432V96H16C7.164 96 0 88.84 0 80C0 71.16 7.164 64 16 64H111.1L137 22.56C145.8 8.526 161.2 0 177.7 0H270.3C286.8 0 302.2 8.526 310.1 22.56V22.56zM148.9 64H299.1L283.8 39.52C280.9 34.84 275.8 32 270.3 32H177.7C172.2 32 167.1 34.84 164.2 39.52L148.9 64zM64 432C64 458.5 85.49 480 112 480H336C362.5 480 384 458.5 384 432V96H64V432z"></path>
                    </svg>
                    <span>Remove</span>
                </div>
            </div>
        </div>
        `
    }).join('')

}

function calcTotalPrice() {
    let baskets = JSON.parse(localStorage.getItem('basket')) || []
    
    let totpr = baskets.reduce((total, prod) => {
        const selected = data.find(p => p.id == prod.id)

        return total + prod.quantity * selected.price
    }, 0)

    totalPrice.innerHTML = `£${totpr.toFixed(2)}`
}

function deleteProd(e, id, size, color) {
    e.stopPropagation()
    let baskets = JSON.parse(localStorage.getItem('basket')) || []

    baskets = baskets.filter(prod => prod.id != id || prod.size != size || prod.color != color)

    localStorage.setItem('basket', JSON.stringify(baskets))
    showBasket()
    countBasket('cartBasketCount')
    calcTotalPrice()
}

function openCount(e, id) {
    e.stopPropagation()

    const cont = document.getElementById(id)

    cont.style.display = ''
}

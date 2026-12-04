const searchInp = document.getElementById('searchInp')
const searchContainer = document.getElementById('searchContainer')
countHeart('searchFavoriteCount')
countBasket('searchBasketCount')

searchInp.addEventListener('keydown', function(e) {
    if(e.key == 'Enter') search()
})

function search() {
    if (!searchInp.value.trim()) return
    fetch(`https://peaky-data-omega.vercel.app/api/products?search=${searchInp.value}`)
    .then(response => response.json())
    .then(data => {

        if(data.products.length == 0) searchContainer.innerHTML = '<h1 class="absolute top-0 left-0 w-full text-2xl">No products found</h1>'
        else {
            searchContainer.innerHTML = data.products.map(prod => `
            
                <div onclick="location.href='detail.htm?id=${prod.id}'" class="flex flex-col cursor-pointer">
                    <div class="relative pb-[100%]">
                        <img class="absolute top-0 min-h-full max-h-full min-w-full object-cover object-center" src="${prod.image}" alt="img" />
                    </div>
                    <div class="py-1">
                        <h4 class="text-[.8rem]/normal font-bold">${prod.name}</h4>
                        <h6 class="text-[#253646] font-thin text-[.8rem]/[1.5]">£${prod.price}</h6>
                    </div>
                </div>
            `).join('')
        }
    })    
}
function addFavorite(e, id) {
    e.stopPropagation()
    let favorites = JSON.parse(localStorage.getItem('favorite')) || []
    const container = document.getElementById(id)
    const check = favorites.some(prod => prod.id == id)
    if(!check) {
        favorites.push({id: id})
        container.innerHTML = hearts.full
    } else {
        favorites = favorites.filter(prod => prod.id != id)
        container.innerHTML = hearts.empty
    }
    
    localStorage.setItem('favorite', JSON.stringify(favorites))
    countHeart('menFavoriteCount')
}

function checkHeart(id) {
    let favorites = JSON.parse(localStorage.getItem('favorite')) || []
    const check = favorites.some(prod => prod.id == id)
    
    if(check) return hearts.full
    else return hearts.empty

}

function countHeart(containerCount) {
    let favorites = JSON.parse(localStorage.getItem('favorite')) || []
    const container = document.getElementById(containerCount)
    if (favorites.length) {
        container.style.display = ''
        container.innerHTML = favorites.length
    }
    else container.style.display = 'none'
}

function addBasket(e, id, sizeCont, colorCont, basketCont = 'detailBasketCount') {
    e.stopPropagation()
    const baskets = JSON.parse(localStorage.getItem('basket')) || []

    const sizeContainer = document.getElementById(sizeCont)
    const colorContainer = document.getElementById(colorCont)

    if (!sizeContainer) {
        document.querySelector('#selSize').innerHTML = `<b class="text-[red]">Choose size</b>`
        return
    }

    const size = sizeContainer.innerText.trim()
    const color = colorContainer.innerText.trim()

    const check = baskets.find(prod => prod.id == id && prod.size == size && prod.color == color)

    if (!check) {
        baskets.push({ id, size, color, quantity: 1 })
    } else {
        check.quantity += 1
    }
    
    localStorage.setItem('basket', JSON.stringify(baskets))
    countBasket(basketCont)
}

function countBasket(containerBasket) {
    let baskets = JSON.parse(localStorage.getItem('basket')) || []
    const container = document.getElementById(containerBasket)
    if (baskets.length) {
        container.style.display = ''
        container.innerHTML = baskets.reduce((total, prod) => prod.quantity + total, 0)
    }
    else container.style.display = 'none'
}

document.addEventListener('scroll', () => {
    const logo = document.querySelector('#headerLogo')
    if(window.innerWidth >= 768) {
        if(!scrollY == 0) {
            logo.style.height = '3rem'
        } else {
            logo.style.height = '4rem'
        }
    }
})

document.querySelector('#burger').addEventListener('click', () => {
    document.querySelector('aside').style.display = 'block'
})

document.querySelector('aside > div').addEventListener('click', function(e) {
    e.stopPropagation()
})

document.querySelector('aside').addEventListener('click', () => {
    document.querySelector('aside').style.display = 'none'
})
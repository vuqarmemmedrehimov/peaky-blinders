$(() => {
   $(document).on('click', '.quantity-current', function() {
        $(this).next('.quantity-options').toggle()
    })


    $(document).on('click', '.quantity-option', function() {
        const value = Number($(this).text())
        const box = $(this).closest('.quantity-box')

        box.find('.quantity-value').text(value)

        let baskets = JSON.parse(localStorage.getItem('basket')) || []

        const id = box.data('id')
        const size = box.data('size')
        const color = box.data('color')

        const product = baskets.find(item =>
            item.id == id &&
            item.size == size &&
            item.color == color
        )

        if (value === 0) {
            baskets = baskets.filter(prod =>
                !(prod.id == id &&
                prod.size == size &&
                prod.color == color)
            )

            localStorage.setItem('basket', JSON.stringify(baskets))

            showBasket()
            countBasket('cartBasketCount')
            calcTotalPrice()

            return
        }

        if (product) {
            product.quantity = value
        }

        localStorage.setItem('basket', JSON.stringify(baskets))

        box.find('.quantity-options').hide()

        
        countBasket('cartBasketCount')
        calcTotalPrice()
    })
})
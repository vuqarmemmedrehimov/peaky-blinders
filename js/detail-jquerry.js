$(() => {
    $(document).on('click', '.size', function() {
        $('.size').removeClass('outline-2 outline-offset-2')
        $(this).addClass('outline-2 outline-offset-2')

        $('#selSize').html('Size:').append(`<b id="detailSizeCont">${$(this).html()}</b>`)
        $('#stock').show()
    })

    $(document).on('click', '.colour', function() {
        $('.colour').removeClass('outline-2 outline-offset-2')
        $(this).addClass('outline-2 outline-offset-2')
        $('#selColor').text($(this).data('color'))
    })
})

$(() => {
    $('#truncateDiv').click(function() {
        $('#truncateP').toggleClass('truncate')
        $(this).children('svg').toggleClass('rotate-180')
    })

    $('.sort').click(function (e) {
        e.stopPropagation()

        const dropDown = $(this).siblings('div')
        const visib = dropDown.is(':visible')

        $('.sort').siblings('div').hide()
        $('.sort').children('div').children().removeClass('rotate-180')

        if (!visib) {
            dropDown.show()
            $(this).children('div').last().children().eq(1).addClass('rotate-180')
        }
    })

    $('.sort').siblings().children().click(function() {
        $(this).parent().siblings().find('p')
            .html($(this).text())
            .css({color: '#000'})
        $(this).parent().siblings().find('svg').eq(0).show()
    })

    $('.sort').each(function () {
        const sort = $(this)

        sort.find('svg').eq(0).click(function (e) {
            e.stopPropagation()

            $(this).hide()

            const p = sort.find('p')
            p.html(p.data('default')).css('color', '')
        })
    })

    $('.sort').each(function () {
        const p = $(this).find('p')
        p.data('default', p.html())
    })

    $(document).click(function() {
        $('.sort').siblings('div').hide()
        $('.sort').children('div').children().removeClass('rotate-180')
    })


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
const params = new URLSearchParams(location.search)
const id = params.get('id')
const detailContaier = document.getElementById('detailContainer')
countHeart('detailFavoriteCount')
countBasket('detailBasketCount')

fetch(`https://peaky-data-omega.vercel.app/api/products` )
    .then(response => response.json())
    .then(data => {
        const product = data.products.find(prod => prod.id == id)

        detailContaier.innerHTML = `
        
            <div class="hidden md:flex py-4 gap-2 overflow-x-auto">
                <div class="flex items-center gap-2 last-of-type:opacity-60">
                    <span class="text-[#253646] cursor-pointer text-sm font-bold whitespace-nowrap">Peaky Blinders | Official Merchandise</span>
                    <svg class="h-[1em] opacity-30 text-xs" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                        <path fill="currentColor" d="M342.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L274.7 256 105.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"></path>
                    </svg>
                </div>
                <div class="flex items-center gap-2 last-of-type:opacity-60">
                    <span class="text-[#253646] cursor-pointer text-sm font-bold whitespace-nowrap">Peaky Blinders ${product.category}</span>
                    <svg class="h-[1em] opacity-30 text-xs" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                        <path fill="currentColor" d="M342.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L274.7 256 105.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"></path>
                    </svg>
                </div>
                <div class="flex items-center gap-2 last-of-type:opacity-60">
                    <span class="text-[#253646] cursor-pointer text-sm font-bold whitespace-nowrap">${product.name}</span>
                </div>
            </div>
            <div class="mb-16 -mx-4 flex flex-wrap">
                <div class="w-full md:max-w-[58.3%] md:px-4">
                    <div class="swiper detail-swiper relative">
                        <div class="swiper-wrapper">
                            <div class="swiper-slide">
                                <div class="relative pb-[100%]">
                                    <img class="object-cover object-center absolute top-0 left-0" src="${product.image}" alt="img" />
                                </div>
                            </div>
                            <div class="swiper-slide">
                                <div class="relative pb-[100%]">
                                    <img class="object-cover object-center absolute top-0 left-0" src="https://images.podos.io/3c3da38ad5d2617963be37a31632dbdd288818117250b4cc.jpeg.webp?w=1080&h=1080&z=1.3&fx=0.502&fy=0.4225&project=peaky-blinders-389204&v=2" alt="img" />
                                </div>
                            </div>
                            <div class="swiper-slide">
                                <div class="relative pb-[100%]">
                                    <img class="object-cover object-center absolute top-0 left-0" src="https://images.podos.io/cdd0d9d736eb495a839441e3147aaaafaebca8a940384b95.jpeg.webp?w=1080&h=1080&project=peaky-blinders-389204&v=2" alt="img" />
                                </div>
                            </div>
                        </div>
                        <button class="detail-btn-prev absolute z-3 top-1/2 left-0 transform -translate-y-1/2 py-2 pr-2
                            rounded-[0_100px_100px_0] shadow-[0_0_2px_#00000040] text-[#211f1c] flex items-center justify-center bg-white
                            size-6 box-content md:left-7.5 md:p-1 md:-translate-x-1/2 md:rounded-full md:scale-[1.25]">
                            <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                <path fill="currentColor" d="M234.8 36.25c3.438 3.141 5.156 7.438 5.156 11.75c0 3.891-1.406 7.781-4.25 10.86L53.77 256l181.1 197.1c6 6.5 5.625 16.64-.9062 22.61c-6.5 6-16.59 5.594-22.59-.8906l-192-208c-5.688-6.156-5.688-15.56 0-21.72l192-208C218.2 30.66 228.3 30.25 234.8 36.25z"></path>
                            </svg>
                        </button>
                        <button class="detail-btn-next absolute z-3 top-1/2 right-0 transform -translate-y-1/2 py-2 pl-2
                            rounded-[100px_0_0_100px] shadow-[0_0_2px_#00000040] text-[#211f1c] flex items-center justify-center bg-white
                            size-6 box-content md:right-7.5 md:p-1 md:translate-x-1/2 md:rounded-full md:scale-[1.25]">
                            <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                <path fill="currentColor" d="M85.14 475.8c-3.438-3.141-5.156-7.438-5.156-11.75c0-3.891 1.406-7.781 4.25-10.86l181.1-197.1L84.23 58.86c-6-6.5-5.625-16.64 .9062-22.61c6.5-6 16.59-5.594 22.59 .8906l192 208c5.688 6.156 5.688 15.56 0 21.72l-192 208C101.7 481.3 91.64 481.8 85.14 475.8z"></path>
                            </svg>
                        </button>
                    </div>
                    <div class="hidden md:grid grid-cols-8 gap-2 lg:gap-4 mt-4">
                        <div class="flex items-center cursor-pointer">
                            <img class="object-cover object-center" src="${product.image}" alt="img" />
                        </div>
                        <div class="flex items-center cursor-pointer">
                            <img class="object-cover object-center" src="https://images.podos.io/3c3da38ad5d2617963be37a31632dbdd288818117250b4cc.jpeg.webp?w=1080&h=1080&z=1.3&fx=0.502&fy=0.4225&project=peaky-blinders-389204&v=2" alt="img" />
                        </div>
                        <div class="flex items-center cursor-pointer">
                            <img class="object-cover object-center" src="https://images.podos.io/cdd0d9d736eb495a839441e3147aaaafaebca8a940384b95.jpeg.webp?w=1080&h=1080&project=peaky-blinders-389204&v=2" alt="img" />
                        </div>
                    </div>
                </div>
                <div class="w-full md:max-w-[41.7%] md:px-4">
                    <div class="pt-5 md:pt-0 px-4">
                        <div class="flex justify-center mb-4">
                            <h1 class="text-[1.2rem]/normal font-bold pr-2 grow">${product.name}</h1>
                            <h5 class="text-[#253646] whitespace-nowrap text-[1.2rem]/normal font-bold">£${product.price}</h5>
                        </div>
                        <div class="mb-4">
                            <div class="mb-2 flex items-center">
                                <p>Colour: <b id="selColor">${product.variants[0].color}</b></p>
                            </div>
                            <div class="relative flex flex-wrap gap-2">
                                ${product.variants.map(variant => `
                                    <div style="background-color: ${variant.colorHex};" data-color="${variant.color}" class="colour rounded-xs cursor-pointer border first-of-type:outline-2 outline-offset-2 min-w-15 h-8"></div>
                                `).join('')}
                            </div>
                            <div class="mt-4 mb-2 flex items-center justify-between">
                                <p id="selSize">Select size:</p>
                                <div class="flex gap-1 items-center">
                                    <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
                                        <path fill="currentColor" d="M64 384C28.65 384 0 355.3 0 320V192C0 156.7 28.65 128 64 128H576C611.3 128 640 156.7 640 192V320C640 355.3 611.3 384 576 384H64zM64 352H576C593.7 352 608 337.7 608 320V192C608 174.3 593.7 160 576 160H528V224C528 232.8 520.8 240 512 240C503.2 240 496 232.8 496 224V160H432V224C432 232.8 424.8 240 416 240C407.2 240 400 232.8 400 224V160H336V224C336 232.8 328.8 240 320 240C311.2 240 304 232.8 304 224V160H240V224C240 232.8 232.8 240 224 240C215.2 240 208 232.8 208 224V160H144V224C144 232.8 136.8 240 128 240C119.2 240 112 232.8 112 224V160H64C46.33 160 32 174.3 32 192V320C32 337.7 46.33 352 64 352z"></path>
                                    </svg>
                                    <span>Size guide</span>
                                </div>
                            </div>
                            <div class="flex flex-wrap gap-2 mb-4">
                                
                                <div class="size rounded-xs cursor-pointer border min-w-15 h-8
                                    py-1 px-2 flex items-center justify-center">
                                    XS
                                </div>
                                <div class="size rounded-xs cursor-pointer border min-w-15 h-8
                                    py-1 px-2 flex items-center justify-center">
                                    S
                                </div>
                                <div class="size rounded-xs cursor-pointer border min-w-15 h-8
                                    py-1 px-2 flex items-center justify-center">
                                    M
                                </div>
                                <div class="size rounded-xs cursor-pointer border min-w-15 h-8
                                    py-1 px-2 flex items-center justify-center">
                                    L
                                </div>
                                <div class="size rounded-xs cursor-pointer border min-w-15 h-8
                                    py-1 px-2 flex items-center justify-center">
                                    XL
                                </div>
                                <div class="size rounded-xs cursor-pointer border min-w-15 h-8
                                    py-1 px-2 flex items-center justify-center">
                                    2Xl
                                </div>
                            </div>
                            <div id="stock" style="display: none;" class="my-4 flex items-center">
                                <svg class="h-4 mr-2" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                    <path fill="currentColor" d="M235.3 331.3C229.1 337.6 218.9 337.6 212.7 331.3L148.7 267.3C142.4 261.1 142.4 250.9 148.7 244.7C154.9 238.4 165.1 238.4 171.3 244.7L224 297.4L340.7 180.7C346.9 174.4 357.1 174.4 363.3 180.7C369.6 186.9 369.6 197.1 363.3 203.3L235.3 331.3zM512 256C512 397.4 397.4 512 256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256zM256 32C132.3 32 32 132.3 32 256C32 379.7 132.3 480 256 480C379.7 480 480 379.7 480 256C480 132.3 379.7 32 256 32z"></path>
                                </svg>
                                <span>In stock now.</span>
                            </div>
                        </div>
                        <div>
                            <button onclick="addBasket(event, '${product.id}', 'detailSizeCont', 'selColor')" class="bg-[#253646] p-[.75em_1.25em] w-full text-white font-bold cursor-pointer">Add to Bag</button>
                        </div>
                        <div class="flex gap-8 my-8">
                            <div class="text-sm flex flex-col justify-center items-center cursor-pointer max-w-12">
                                <div class="relative pb-[100%] w-full">
                                    <div class="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-[#0000000d] rounded-full">
                                        <svg class="size-1/2" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                            <path fill="currentColor" d="M80 96h-64C7.156 96 0 103.2 0 112C0 226.7 93.31 320 208 320H256v144c0 8.836 7.164 16 16 16s16-7.164 16-16v-160C288 189.3 194.7 96 80 96zM208 288C116.3 288 40.83 217.6 32.72 128H80c91.66 0 167.2 70.41 175.3 160H208zM496 32h-64c-66.75 0-129.9 32.41-168.1 86.66C257.9 125.8 259.5 135.8 266.7 141c7.141 5.125 17.16 3.5 22.33-3.656C322.1 91.41 375.5 64 432 64h47.27c-7.734 83.78-75.48 152.4-160.6 159.4c-8.812 .7187-15.36 8.438-14.64 17.25c.7031 8.375 7.688 14.69 15.94 14.69c.4375 0 .8906-.0313 1.328-.0625C428.2 246.5 512 155.4 512 48C512 39.16 504.8 32 496 32z"></path>
                                        </svg>
                                    </div>
                                </div>
                                <p class="text-xs mt-2 font-bold text-center">Organic</p>
                            </div>
                            <div class="text-sm flex flex-col justify-center items-center cursor-pointer max-w-12">
                                <div class="relative pb-[100%] w-full">
                                    <div class="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-[#0000000d] rounded-full">
                                        <svg class="size-1/2" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                            <path fill="currentColor" d="M404.1 395.5l-78.02-163.3C324.2 225.7 324 218.3 326.5 212l64.81-160.7c7.453-19.06-1.875-40.91-20.94-48.72c-16-6.281-34.09-1-44.03 12.97L225.5 156C221.4 161.7 215.4 165.4 208.6 166.5L39.42 193.7C21.14 196.7 7.625 213 8 231.9c.4687 18.75 14.77 34.41 33.27 36.44l167.6 18.41c6.75 .7187 13.14 4.312 17.78 10.19L240 312.9V480h-96C135.2 480 128 487.2 128 496S135.2 512 144 512h224c8.844 0 16-7.156 16-16S376.8 480 368 480h-96v-128.9l69.3 82.74C349.2 443.8 359.1 448 370.3 448c7.234 0 14.22-2.031 19.81-5.531C405.9 432.8 412.3 412.7 404.1 395.5zM373.3 415.3c-.0469-.0313-4 2.406-7.125-1.594L251.5 276.7C241.8 264.5 227.5 256.6 212.3 254.9L44.75 236.5C42.16 236.3 40.06 233.9 40 231.2C39.94 228.3 41.88 225.7 44.5 225.3l169.1-27.16c15.34-2.469 28.8-10.84 37.86-23.53l100.9-140.4c1.016-1.438 2.641-2.219 4.25-2.219c.5938 0 1.188 .125 1.75 .3438c2.859 1.156 4.25 4.469 3.172 7.219l-64.8 160.6c-5.578 14.19-5.281 30.47 1.062 45.28l77.84 162.9C376.6 410.8 375.6 413.8 373.3 415.3zM256 208C247.2 208 239.1 215.2 239.1 224c0 8.836 7.164 16 16 16c8.836 0 15.1-7.164 15.1-16C271.1 215.2 264.8 208 256 208z"></path>
                                        </svg>
                                    </div>
                                </div>
                                <p class="text-xs mt-2 font-bold text-center">Renewable</p>
                            </div>
                            <div class="text-sm flex flex-col justify-center items-center cursor-pointer max-w-12">
                                <div class="relative pb-[100%] w-full">
                                    <div class="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-[#0000000d] rounded-full">
                                        <svg class="size-1/2" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                            <path fill="currentColor" d="M275.2 250.5c6.998 7.377 18.5 7.377 25.5 0l108.1-114.2c31.49-33.13 29.72-88.22-5.65-118.7c-35.37-30.63-81.38-16.91-104.9 7.724L287.1 36.91L276.8 25.28C253.9 1.149 207.6-13.45 171.1 17.56C136.7 48.06 134.7 103.1 166.4 136.3L275.2 250.5zM192.3 41.79C213.2 23.79 240.6 33.17 254.2 47.54l33.74 35.26l33.74-35.26c13.5-14.13 40.99-23.76 61.86-5.752c23.74 20.63 20.12 54.51 3.373 72.14L287.9 217.7L188.1 113.9C172.2 96.56 168.7 62.42 192.3 41.79zM558.2 333.6c-9.5-8.619-22-13.37-35.12-13.37c-12.5 0-24.88 4.248-34.62 12.12l-61.45 49.21c-1.928 1.545-4.324 2.385-6.795 2.385h-41.62c4.625-9.619 6.5-20.74 4.75-32.23C379.4 323.7 353.7 304 325.6 304H181.2c-20.75 0-40.1 6.746-57.5 19.24l-38.5 28.73H16c-8.801 0-16 7.195-16 15.99s7.198 16.04 15.1 16.04l80.01 .0091l46.86-35.29c11.12-8.244 24.62-12.74 38.37-12.74h146.7c13.25 0 24 10.74 24 23.99s-10.75 23.98-24 23.98H239.1c-8.75 0-16 7.246-16 15.99c0 8.746 7.25 15.99 16 15.99h180.2c9.625 0 19-3.248 26.62-9.246l61.62-49.22c4.25-3.373 9.5-5.248 14.62-5.248c5 0 9.875 1.75 13.75 5.248c10.12 9.119 9.375 24.48-.875 32.61l-100.7 80.58c-7.584 6.064-17.01 9.369-26.72 9.369H16c-8.801 0-15.1 7.189-15.1 15.98S7.198 512 15.1 512h392.5c17 0 33.38-5.871 46.62-16.37l100.9-80.7c12.25-9.744 19.5-24.36 19.1-39.98C576.5 359.3 569.1 344.2 558.2 333.6z"></path>
                                        </svg>
                                    </div>
                                </div>
                                <p class="text-xs mt-2 font-bold text-center">Circular</p>
                            </div>
                        </div>
                        <div class="flex flex-col gap-2">
                            <p class="flex items-center gap-4">
                                <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                    <path fill="currentColor" d="M88 192h-48C17.94 192 0 209.9 0 232v208C0 462.1 17.94 480 40 480h48C110.1 480 128 462.1 128 440v-208C128 209.9 110.1 192 88 192zM96 440C96 444.4 92.41 448 88 448h-48C35.59 448 32 444.4 32 440v-208C32 227.6 35.59 224 40 224h48C92.41 224 96 227.6 96 232V440zM512 221.5C512 187.6 484.4 160 450.5 160h-102.5c11.98-27.06 18.83-53.48 18.83-67.33C366.9 62.84 343.6 32 304.9 32c-41.22 0-50.7 29.11-59.12 54.81C218.1 171.1 160 184.8 160 208C160 217.1 167.5 224 176 224C180.1 224 184.2 222.4 187.3 219.3c52.68-53.04 67.02-56.11 88.81-122.5C285.3 68.95 288.2 64 304.9 64c20.66 0 29.94 16.77 29.94 28.67c0 10.09-8.891 43.95-26.62 75.48c-1.366 2.432-2.046 5.131-2.046 7.83C306.2 185.5 314 192 322.2 192h128.3C466.8 192 480 205.2 480 221.5c0 15.33-12.08 28.16-27.48 29.2c-8.462 .5813-14.91 7.649-14.91 15.96c0 12.19 12.06 12.86 12.06 30.63c0 14.14-10.11 26.3-24.03 28.89c-5.778 1.082-13.06 6.417-13.06 15.75c0 8.886 6.765 10.72 6.765 23.56c0 31.02-31.51 22.12-31.51 43.05c0 3.526 1.185 5.13 1.185 10.01C389 434.8 375.8 448 359.5 448H303.9c-82.01 0-108.3-64.02-127.9-64.02c-8.873 0-16 7.193-16 15.96C159.1 416.3 224.6 480 303.9 480h55.63c33.91 0 61.5-27.58 61.5-61.47c18.55-10.86 30.33-31 30.33-53.06c0-4.797-.5938-9.594-1.734-14.27c19.31-10.52 32.06-30.97 32.06-53.94c0-7.219-1.281-14.31-3.75-20.98C498.2 266.2 512 245.3 512 221.5z"></path>
                                </svg>
                                <span>Easy Returns and Exchanges</span>
                            </p>
                            <p class="flex items-center gap-4">
                                <svg class="h-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
                                    <path fill="currentColor" d="M96 64V96H240C248.8 96 256 103.2 256 112C256 120.8 248.8 128 240 128H16C7.164 128 0 120.8 0 112C0 103.2 7.164 96 16 96H64V64C64 28.65 92.65 0 128 0H352C387.3 0 416 28.65 416 64V96H481.3C495.3 96 508.6 102.1 517.7 112.8L596.4 204.6C603.9 213.3 608 224.4 608 235.8V384H624C632.8 384 640 391.2 640 400C640 408.8 632.8 416 624 416H576C576 469 533 512 480 512C426.1 512 384 469 384 416H255.1C255.1 469 213 512 159.1 512C106.1 512 63.1 469 63.1 416V288H95.1V344.4C112.1 329.2 135.4 320 159.1 320C201.8 320 237.4 346.7 250.5 384H384V64C384 46.33 369.7 32 352 32H127.1C110.3 32 95.1 46.33 95.1 64H96zM493.4 133.6C490.4 130 485.1 128 481.3 128H416V224H570.9L493.4 133.6zM416 256V344.4C432.1 329.2 455.4 320 480 320C521.8 320 557.4 346.7 570.5 384H576V256H416zM160 352C124.7 352 96 380.7 96 416C96 451.3 124.7 480 160 480C195.3 480 224 451.3 224 416C224 380.7 195.3 352 160 352zM480 480C515.3 480 544 451.3 544 416C544 380.7 515.3 352 480 352C444.7 352 416 380.7 416 416C416 451.3 444.7 480 480 480zM272 160C280.8 160 288 167.2 288 176C288 184.8 280.8 192 272 192H48C39.16 192 32 184.8 32 176C32 167.2 39.16 160 48 160H272zM240 224C248.8 224 256 231.2 256 240C256 248.8 248.8 256 240 256H16C7.164 256 0 248.8 0 240C0 231.2 7.164 224 16 224H240z"></path>
                                </svg>
                                <span>Next Day Delivery Available</span>
                            </p>
                        </div>
                        <div class="mt-8">
                            <span>
                                Step onto the cobbles with conviction in this Peaky Blinders t-shirt. Featuring the iconic slogan, 
                                The Streets Belong to Us, this premium top captures the grit and heritage of Birmingham. Part of our 
                                exclusive Peaky Blinders clothing range, this tee is designed for fans who value character and loyalty. 
                                Sustainably crafted and built to last, it reflects the unmistakable Shelby swagger. Wear this Peaky 
                                Blinders fan t-shirt with pride, a classic piece of Peaky Blinders clothing for the modern era.
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mb-16 flex flex-wrap -mx-4">
                <div class="px-4">
                    <h4 class="text-[1.2rem]/normal font-bold mb-4">Details</h4>
                    <p>
                        Certified organic cotton t-shirt, midweight 155 gsm. Wash cool, hang dry. GM-free. Not tested 
                        on animals. Does not contain animal-derived products. Made in factories audited for a wide range 
                        of social and sustainability criteria. Available in slate grey, navy blue, black, and chocolate.
                    </p>
                </div>
            </div>
            <div class="mb-16 flex flex-wrap -mx-4">
                <div class="px-4">
                    <h4 class="text-[1.2rem]/normal font-bold mb-4"> Our The Streets Belong to Us T-Shirt hasn't had any reviews yet </h4>
                    <button class="mt-4 w-full md:max-w-75 p-[11px_17.8px] border text-center font-bold">
                        Submit Review 
                    </button>
                </div>
            </div>

        `

        const detailSwiper = new Swiper('.detail-swiper', {
            slidesPerView: 1,
            speed: 0,
            loop: true,  
            navigation: {
                prevEl: '.detail-btn-prev',
                nextEl: '.detail-btn-next',
            },
        })

    })
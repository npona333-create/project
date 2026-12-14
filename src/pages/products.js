
export function products() {
    const items = [
        {
            id: 1,
            name: 'เสื้อยืด',
            price: 150,
            image: '/dri(1).jpg'
        },
        {
            id: 2,
            name: 'กางเกง',
            price: 250,
            image: '/images.jpg'
        },
        {
            id: 3,
            name: 'รองเท้า',
            price: 590,
            image: '/images (2).jpg'
        }
    ]

    document.querySelector('#app').innerHTML = `
        <nav class="bg-gray-900 text-white p-5 flex justify-between">
            <h2 class="text-2xl font-bold">My Shop</h2>
            <div class="flex gap-5">
                <a href="/">หน้าหลัก</a>
                <a href="/products">สินค้า</a>
                <a href="/cart">ตะกร้า</a>
                <a href="/profile">โปรไฟล์</a>
            </div>
        </nav>

        <div class="p-8">
            <h1 class="text-3xl font-bold mb-8">สินค้าทั้งหมด</h1>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${items.map(item => `
                    <div class="bg-white shadow rounded-xl p-4">
                        <img
                            src="${item.image}"
                            alt="${item.name}"
                            class="w-full h-56 object-cover rounded-lg"
                        >

                        <h2 class="text-xl font-bold mt-4">
                            ${item.name}
                        </h2>

                        <p class="text-gray-600 my-3">
                            ราคา ${item.price} บาท
                        </p>

                        <button
                            onclick="addCart(${item.id})"
                            class="bg-blue-600 text-white px-4 py-2 rounded-lg w-full">
                            เพิ่มลงตะกร้า
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>
    `

    window.addCart = (id) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || []
        const product = items.find(item => item.id === id)
        const found = cart.find(item => item.id === id)

        if (found) {
            found.quantity++
        } else {
            cart.push({ ...product, quantity: 1 })
        }

        localStorage.setItem('cart', JSON.stringify(cart))
        alert('เพิ่มสินค้าลงตะกร้าแล้ว')
    }
}


export function cart() {
    const items = JSON.parse(localStorage.getItem('cart')) || []

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    )

    document.querySelector('#app').innerHTML = `
        <nav class="bg-gray-900 text-white p-5 flex justify-between">
            <h2 class="text-2xl font-bold">My Shop</h2>
            <div class="flex gap-6">
                <a href="/">หน้าหลัก</a>
                <a href="/products">สินค้า</a>
                <a href="/cart">ตะกร้า</a>
                <a href="/profile">โปรไฟล์</a>
            </div>
        </nav>

        <div class="p-8">
            <h1 class="text-3xl font-bold mb-6">ตะกร้าสินค้า</h1>

            ${items.length === 0
                ? '<p class="text-gray-500">ไม่มีสินค้าในตะกร้า</p>'
                : items.map(item => `
                    <div class="bg-white shadow p-5 mb-4 rounded-lg">
                        <h2 class="font-bold">${item.name}</h2>
                        <p>ราคา ${item.price} บาท</p>
                        <p>จำนวน ${item.quantity}</p>
                        <p>รวม ${item.price * item.quantity} บาท</p>
                    </div>
                `).join('')
            }

            <h2 class="text-2xl font-bold mt-6">
                ยอดรวม ${total.toLocaleString()} บาท
            </h2>

            <button onclick="clearCart()"
                class="bg-red-600 text-white px-5 py-2 rounded mt-5">
                ล้างตะกร้า
            </button>

            <button onclick="checkout()"
                class="bg-green-600 text-white px-5 py-2 rounded mt-5 ml-2">
                สั่งซื้อสินค้า
            </button>
        </div>
    `

    window.clearCart = () => {
        localStorage.removeItem('cart')
        cart()
    }

    window.checkout = () => {
        if (items.length === 0) {
            alert('กรุณาเลือกสินค้าก่อน')
            return
        }

        alert('สั่งซื้อสินค้าสำเร็จ')
        localStorage.removeItem('cart')
        cart()
    }
}

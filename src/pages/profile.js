
export function profile() {
    const items = [
        { id: 1, name: 'เสื้อยืด', price: 150 },
        { id: 2, name: 'กางเกง', price: 250 },
        { id: 3, name: 'รองเท้า', price: 590 }
    ]

    document.querySelector('#app').innerHTML = `
        <nav class="bg-gray-900 text-white p-5 flex justify-between">
            <h2 class="text-2xl font-bold">My Shop Admin</h2>
            <a href="/" class="hover:text-yellow-400">กลับหน้าร้าน</a>
        </nav>

        <div class="p-8">
            <h1 class="text-3xl font-bold mb-6">จัดการสินค้า</h1>

            <div class="bg-white shadow rounded-lg p-6">
                <h2 class="text-xl font-bold mb-4">
                    สินค้าทั้งหมด ${items.length} รายการ
                </h2>

                ${items.map(item => `
                    <div class="border-b py-4 flex justify-between">
                        <p>${item.name}</p>
                        <p>${item.price} บาท</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `
}

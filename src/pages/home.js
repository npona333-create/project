
export function Homepage() {
    document.querySelector('#app').innerHTML = `
        <nav class="bg-gray-900 text-white p-5 flex justify-between items-center">
            <h2 class="text-2xl font-bold">My Shop</h2>

            <div class="flex gap-6">
                <a href="/" class="hover:text-yellow-400">หน้าหลัก</a>
                <a href="/products" class="hover:text-yellow-400">สินค้า</a>
                <a href="/cart" class="hover:text-yellow-400">ตะกร้า</a>
                <a href="/admin" class="hover:text-yellow-400">แอดมิน</a>
            </div>
        </nav>

        <main class="text-center py-32 bg-gray-100">
            <h1 class="text-4xl font-bold mb-5">
                ยินดีต้อนรับสู่ My Shop
            </h1>

            <p class="text-gray-600 mb-8">
                ร้านค้าออนไลน์ เลือกซื้อสินค้าได้ง่าย ๆ
            </p>

            <a href="/products"
                class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                เลือกซื้อสินค้า
            </a>
        </main>
    `
}

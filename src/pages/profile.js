
export function profile() {
    document.querySelector('#app').innerHTML = `
        <nav class="bg-gray-900 text-white p-5 flex justify-between items-center">
            <h2 class="text-2xl font-bold">My Shop</h2>

            <div class="flex gap-5">
                <a href="/">หน้าหลัก</a>
                <a href="/products">สินค้า</a>
                <a href="/cart">ตะกร้า</a>
                <a href="/profile" class="text-yellow-400">โปรไฟล์</a>
            </div>
        </nav>

        <main class="max-w-2xl mx-auto p-8">
            <h1 class="text-3xl font-bold mb-6">โปรไฟล์ของฉัน</h1>

            <div class="bg-white shadow rounded-xl p-6">
                <div class="flex items-center gap-4 mb-6">
                    <div class="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold">
                        U
                    </div>

                    <div>
                        <h2 class="text-xl font-bold">ผู้ใช้งาน</h2>
                        <p class="text-gray-500">สมาชิก My Shop</p>
                    </div>
                </div>

                <div class="border-t py-4">
                    <p class="text-gray-500">ชื่อผู้ใช้งาน</p>
                    <p class="font-semibold">ผู้ใช้งานทั่วไป</p>
                </div>

                <div class="border-t py-4">
                    <p class="text-gray-500">อีเมล</p>
                    <p class="font-semibold">example@gmail.com</p>
                </div>

                <div class="border-t py-4">
                    <p class="text-gray-500">สถานะ</p>
                    <p class="text-green-600 font-semibold">สมาชิกทั่วไป</p>
                </div>

                <a href="/products"
                    class="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg mt-5 hover:bg-blue-700">
                    เลือกซื้อสินค้า
                </a>
            </div>
        </main>
    `
}

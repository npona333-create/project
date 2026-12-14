
import './style.css'

import { Homepage } from './pages/home.js'
import { products } from './pages/products.js'
import { cart } from './pages/cart.js'
import { profilepage } from './pages/profile.js'

function render() {
    const path = window.location.pathname

    if (path === '/') {
        Homepage()
    } else if (path === '/products') {
        products()
    } else if (path === '/cart') {
        cart()
    } else if (path === '/profile') {
        profilepage()
    } else {
        document.querySelector('#app').innerHTML = `
            <h1 class="text-2xl font-bold p-5">
                ไม่พบหน้า
            </h1>
            <a href="/">กลับหน้าหลัก</a>
        `
    }
}

render()

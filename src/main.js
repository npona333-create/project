
import './style.css'

import { Homepage } from './pages/home'
import { products } from './pages/products'
import { cart } from './pages/cart'
import { admin } from './pages/admin'

function render() {
    const path = window.location.pathname

    if (path === '/') {
        Homepage()
    } else if (path === '/products') {
        products()
    } else if (path === '/cart') {
        cart()
    } else if (path === '/admin') {
        admin()
    } else {
        document.querySelector('#app').innerHTML =
            '<h1 class="text-2xl font-bold p-5">ไม่พบหน้า</h1>'
    }
}

render()

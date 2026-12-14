
import './style.css'

import { Homepage } from './pages/home'
import { products } from './pages/products'
import { cart } from './pages/cart'
import { admin } from './pages/profile'

function render() {
    const path = window.location.pathname

    if (path === '/') {
        Homepage()
    } else if (path === '/products') {
        products()
    } else if (path === '/cart') {
        cart()
    } else if (path === '/profile') {
        admin()
    } else {
        document.querySelector('#app').innerHTML =
            '<h1>ไม่พบหน้า</h1>'
    }
}

render()

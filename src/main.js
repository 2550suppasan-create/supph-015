import './style.css'
import { homepage } from './pages/home'
import { aboutuspage } from './pages/aboutus'
import { contactpage } from './pages/contact'
import { productspage } from './pages/products'
function render() {
const path = window.location.pathname // ลิงก์จริง เช่น "/profile"
console.log(path)
if (path === '/') {
homepage()
} else if (path === '/products') {
productspage()
} else if (path === '/contact') {
contactpage()
} else if (path === '/aboutus') {
aboutuspage()
} else {
document.querySelector('#app').innerHTML = '<h1>ไม่พบหน้า</h1>'
}
}
render()
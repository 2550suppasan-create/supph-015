import './style.css'
import { homepage } from './pages/home.js'
import { aboutuspage } from './pages/aboutus.js'
import { contactpage } from './pages/contact.js' // หรือ './pages/contact' ตามโฟลเดอร์จริง
import { productspage } from './pages/products.js'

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

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]')
  if (!link) return

  const href = link.getAttribute('href')
  if (!href || !href.startsWith('/') || link.target === '_blank') return

  e.preventDefault()
  window.history.pushState({}, '', href)
  render()
})

window.addEventListener('popstate', render)

render()
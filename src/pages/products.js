export function productspage() {
  const menus = [
    {
      name: 'ก๋วยจั๊บน้ำข้น (ธรรมดา)',
      price: '50 บาท',
      desc: 'เส้นเหนียวนุ่ม หมูกรอบ หมูชิ้น ไข่พะโล้ เต้าหู้ เลือด และเครื่องในครบเครื่อง',
      badge: 'ขายดี',
      icon: '🍜'
    },
    {
      name: 'ก๋วยจั๊บน้ำข้น (พิเศษ)',
      price: '60 บาท',
      desc: 'เพิ่มเส้นและเครื่องแน่นๆ เต็มชาม อิ่มจุใจ',
      badge: 'แนะนำ',
      icon: '🥣'
    },
    {
      name: 'ก๋วยจั๊บหมูกรอบล้วน',
      price: '60 บาท',
      desc: 'จัดเต็มหมูกรอบหนังฟูชิ้นโตๆ ราดน้ำซุปพะโล้หอมกรุ่น',
      badge: 'ฮิตมาก',
      icon: '🥓'
    },
    {
      name: 'เกาเหลาก๋วยจั๊บ',
      price: '60 บาท',
      desc: 'ไม่ใส่เส้น เน้นเครื่องในสะอาด หมูกรอบ เต้าหู้ และไข่พะโล้',
      badge: '',
      icon: '🍲'
    },
    {
      name: 'ข้าวหมูกรอบ',
      price: '50 บาท',
      desc: 'ข้าวหอมมะลิร้อนๆ โปะหมูกรอบ ราดน้ำซอสกลมกล่อม',
      badge: '',
      icon: '🍚'
    },
    {
      name: 'ไข่พะโล้ยางมะตูม (เพิ่ม)',
      price: '12 บาท',
      desc: 'ไข่เป็ดต้มยางมะตูมในน้ำพะโล้เข้าเนื้อ',
      badge: '',
      icon: '🥚'
    }
  ]

  document.querySelector('#app').innerHTML = `
    <div class="mx-auto max-w-4xl px-4 py-10">
      <div class="rounded-2xl border border-amber-200/80 bg-[#fffaf4] p-6 shadow-lg shadow-red-950/5 sm:p-8">
        <span class="inline-block rounded-full bg-amber-400/25 px-3 py-1 text-xs font-semibold text-red-900">
          เมนูชามเด็ดประจำร้าน
        </span>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-red-950">เมนูอาหาร</h1>
        <p class="mt-2 text-slate-600">ปรุงสดใหม่ชามต่อชาม พร้อมเสิร์ฟความอร่อยทุกวัน</p>

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          ${menus.map(item => `
            <div class="flex flex-col justify-between rounded-xl border border-amber-200/70 bg-white p-5 shadow-sm transition hover:shadow-md">
              <div>
                <div class="mb-3 flex items-start justify-between">
                  <span class="rounded-lg bg-amber-50 p-2 text-3xl">${item.icon}</span>
                  ${item.badge ? `<span class="rounded-full bg-red-900 px-2.5 py-0.5 text-xs font-semibold text-amber-200">${item.badge}</span>` : ''}
                </div>
                <h2 class="text-lg font-bold text-stone-800">${item.name}</h2>
                <p class="mt-1 text-sm text-stone-600">${item.desc}</p>
              </div>
              <div class="mt-4 flex items-center justify-between border-t border-amber-100 pt-3">
                <span class="text-lg font-bold text-red-900">${item.price}</span>
                <span class="text-xs font-medium text-amber-800">สั่งที่หน้าร้าน</span>
              </div>
            </div>
          `).join('')}
        </div>

        <a
  href="/"
  data-nav="/"
  class="mt-8 inline-block rounded-lg bg-red-900 px-6 py-3 font-semibold text-amber-50 shadow-md transition hover:bg-red-800"
>
  ← กลับหน้าแรก
</a>
      </div>
    </div>
  `
}
export function contactpage() {
  document.querySelector('#app').innerHTML = `
    <div class="mx-auto max-w-4xl px-4 py-12">
      <div class="rounded-2xl border border-amber-200/80 bg-[#fffaf4] p-6 shadow-lg shadow-red-950/5 sm:p-8">
        <span class="inline-block rounded-full bg-red-900/10 px-3 py-1 text-xs font-semibold text-red-900">
          ติดต่อ & พิกัดหน้าวัด
        </span>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-red-950">ติดต่อเรา</h1>
        <p class="mt-2 text-slate-600">
          แวะมาทานก๋วยจั๊บร้อนๆ โทรสั่งล่วงหน้า หรือสอบถามเหมาออกโรงทานได้เลยครับ
        </p>

        <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <!-- ข้อมูลร้าน -->
          <div class="space-y-4 rounded-xl border border-amber-100 bg-white p-6 text-stone-700">
            <div>
              <h2 class="text-sm font-semibold text-red-900">📍 ที่ตั้งร้าน</h2>
              <p class="mt-1">บริเวณหน้าประตูวัด มีที่จอดรถสะดวกสบายริมถนนหน้าร้าน</p>
            </div>
            <div>
              <h2 class="text-sm font-semibold text-red-900">⏰ เวลาเปิด-ปิด</h2>
              <p class="mt-1">เปิดทุกวัน 07:00 - 15:00 น.</p>
              <p class="text-xs text-red-700">*หยุดวันพระใหญ่ หรือวันที่ของหมดก่อนเวลา</p>
            </div>
            <div>
              <h2 class="text-sm font-semibold text-red-900">📞 โทรศัพท์ & อีเมล</h2>
              <p class="mt-1 font-medium text-stone-800">094-256-5148</p>
              <p class="text-sm text-stone-600">2550suppasan@gmail.com</p>
            </div>
          </div>

          <!-- ฟอร์มติดต่อ -->
          <form id="contact-form" class="space-y-4 rounded-xl border border-amber-100 bg-white p-6">
            <div>
              <label class="block text-sm font-medium text-stone-700">ชื่อผู้ติดต่อ</label>
              <input
                type="text"
                required
                placeholder="ระบุชื่อของคุณ"
                class="mt-1 w-full rounded-lg border border-amber-200 px-3.5 py-2 text-sm focus:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-800/20"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-stone-700">เบอร์โทรศัพท์</label>
              <input
                type="tel"
                required
                placeholder="08X-XXX-XXXX"
                class="mt-1 w-full rounded-lg border border-amber-200 px-3.5 py-2 text-sm focus:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-800/20"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-stone-700">รายละเอียด</label>
              <textarea
                rows="3"
                required
                placeholder="เช่น สอบถามเส้นทาง / จองคิว / สั่งทำโรงทาน"
                class="mt-1 w-full rounded-lg border border-amber-200 px-3.5 py-2 text-sm focus:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-800/20"
              ></textarea>
            </div>
            <button
              type="submit"
              class="w-full rounded-lg bg-gradient-to-r from-red-900 to-amber-700 px-6 py-3 text-sm font-semibold text-amber-50 shadow-md transition hover:brightness-110"
            >
              ส่งข้อความถึงร้าน
            </button>
            <p id="contact-status" class="hidden text-sm font-medium text-emerald-700"></p>
          </form>
        </div>

        <a
          href="/"
          class="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-medium text-red-950 underline transition hover:bg-amber-100"
        >
          ← กลับหน้าแรก
        </a>
      </div>
    </div>
  `

  const form = document.querySelector('#contact-form')
  const status = document.querySelector('#contact-status')

  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    if (status) {
      status.textContent = 'ส่งข้อความเรียบร้อยแล้วครับ ทางร้านจะรีบติดต่อกลับ'
      status.classList.remove('hidden')
    }
    form.reset()
  })
}
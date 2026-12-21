export function homepage() {
  document.querySelector('#app').innerHTML = `
    <div class="mx-auto max-w-2xl px-4 py-12">
      <div class="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-red-950 via-red-900 to-amber-900 p-8 text-amber-50 shadow-xl">
        <span class="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-300/40">
          🍜 น้ำซุปพะโล้หอมกรุ่น • หมูกรอบสดใหม่
        </span>
        <h1 class="mt-4 text-3xl font-bold tracking-tight text-white">หน้าแรก</h1>
        <p class="mt-2 text-slate-600 text-amber-100/90">ยินดีต้อนรับ</p>
        <a href="/"
          class="mt-6 inline-block rounded-lg bg-sky-700 bg-amber-400 px-6 py-3 font-semibold text-red-950 shadow-md transition hover:bg-amber-300">
          ไปหน้าโปรไฟล์
        </a>
      </div>
    </div>
  `
}
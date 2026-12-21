export function aboutuspage() {
  document.querySelector('#app').innerHTML = `
    <div class="mx-auto max-w-2xl px-4 py-12">
      <div class="rounded-2xl border border-amber-200/80 bg-[#fffaf4] p-8 shadow-lg shadow-red-950/5">
        <span class="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-red-900">
          ก๋วยจั๊บหน้าวัด • สูตรโบราณ
        </span>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-red-950">โปรไฟล์</h1>
        <div class="mt-5 space-y-2 rounded-xl border border-amber-100 bg-white p-5 text-stone-700">
          <p class="mt-2"><span class="font-semibold text-red-900">ชื่อ:</span> ศุภสัณห์ อาษาศรี</p>
          <p><span class="font-semibold text-red-900">สาขา:</span> เทคโนโลยีสารสนเทศ</p>
        </div>
        <a href="/" class="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-medium text-red-950 underline transition hover:bg-amber-100">
          ← กลับหน้าแรก
        </a>
      </div>
    </div>
  `
}
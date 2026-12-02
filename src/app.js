const $ = s => document.querySelector(s);
const fa = n => n.toLocaleString('fa-IR');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// ---------- Theme & mobile menu ----------
$('#theme').onclick = () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch (e) {}
};
$('#menu').onclick = () => $('#mobile').classList.toggle('hidden');
$('#mobile').onclick = e => e.target.closest('a') && $('#mobile').classList.add('hidden');

// ---------- Data ----------
const cat = {
  p: { chip: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300', rule: 'border-indigo-600' },
  e: { chip: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300', rule: 'border-amber-500' },
  b: { chip: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300', rule: 'border-emerald-600' },
};

const programs = [
  { k: 'p', i: '</>', t: 'برنامه‌نویسی', d: 'مسیر کامل Full-Stack، از مبانی وب تا ساخت اپلیکیشن واقعی.',
    g: [['Front-end', ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Git & GitHub', 'React', 'Next.js']],
        ['Back-end', ['Python', 'SQL & MySQL', 'Django']]] },
  { k: 'e', i: 'Aa', t: 'زبان انگلیسی', d: 'از حرف اول تا آمادگی کامل برای آزمون‌های بین‌المللی.',
    g: [['سطح‌ها', ['مبتدی A1–A2', 'متوسط B1–B2', 'پیشرفته C1']],
        ['آمادگی آزمون', ['TOEFL', 'IELTS']]] },
  { k: 'b', i: '↗', t: 'کارآفرینی', d: 'تبدیل ایده به کسب‌وکار، از طرح اولیه تا بازار.',
    g: [['مسیر کسب‌وکار', ['ایده‌پردازی', 'طرح کسب‌وکار', 'بازاریابی', 'مدیریت مالی']]] },
];

const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'];
const times = ['08:00 – 10:00', '10:00 – 12:00', '14:00 – 16:00', '16:00 – 18:00'];
const grid = [
  [['p', 'HTML & CSS'], ['e', 'English A1'], ['p', 'JavaScript'], ['e', 'IELTS'], ['p', 'Python'], ['b', 'کارآفرینی']],
  [['p', 'React'], ['p', 'Git & GitHub'], ['e', 'TOEFL'], ['p', 'Tailwind CSS'], ['p', 'Django'], null],
  [['e', 'English B1'], ['p', 'Next.js'], ['b', 'طرح کسب‌وکار'], ['p', 'SQL & MySQL'], ['e', 'English B2'], null],
  [null, ['e', 'Speaking Club'], ['p', 'Python'], ['b', 'بازاریابی'], null, null],
];

const data = {
  t: [
    { n: 'احمد کریمی', c: 'React & Next.js', v: 48 },
    { n: 'مریم رحیمی', c: 'Python & Django', v: 36 },
    { n: 'سارا نوری', c: 'IELTS & TOEFL', v: 52 },
    { n: 'یوسف احمدی', c: 'کارآفرینی', v: 30 },
  ],
  s: [
    { n: 'علی سلطانی', c: 'Front-end', v: 72 },
    { n: 'نرگس حیدری', c: 'English B1', v: 55 },
    { n: 'فرهاد امینی', c: 'Back-end', v: 38 },
    { n: 'زهرا صدیقی', c: 'IELTS', v: 84 },
    { n: 'بلال رضایی', c: 'کارآفرینی', v: 20 },
  ],
};

// ---------- Stats ----------
function renderStats() {
  const topics = programs.reduce((a, p) => a + p.g.reduce((b, g) => b + g[1].length, 0), 0);
  const s = [[data.t.length, 'استاد'], [data.s.length, 'شاگرد'], [topics, 'موضوع آموزشی'], [programs.length, 'بخش آموزشی']];
  $('#stats').innerHTML = s.map(([n, l]) => `
    <div class="px-2 first:ps-0 md:border-s md:border-slate-200 md:first:border-s-0 md:dark:border-slate-800">
      <p class="text-3xl font-extrabold text-slate-900 dark:text-white">${fa(n)}</p>
      <p class="mt-1 text-sm text-slate-500">${l}</p>
    </div>`).join('');
}

// ---------- Programs ----------
$('#programs-grid').innerHTML = programs.map(p => `
  <article class="border-t-4 ${cat[p.k].rule} pt-6">
    <div class="flex items-center gap-3">
      <span dir="ltr" class="grid size-11 place-items-center rounded-lg text-sm font-extrabold ${cat[p.k].chip}">${p.i}</span>
      <h3 class="text-xl font-extrabold text-slate-900 dark:text-white">${p.t}</h3>
    </div>
    <p class="mt-3 text-sm leading-7">${p.d}</p>
    ${p.g.map(g => `
      <h4 class="mt-6 mb-2 text-sm font-bold text-slate-900 dark:text-white">${g[0]}</h4>
      <ul class="flex flex-wrap gap-2">${g[1].map(x => `<li dir="auto" class="rounded-md border border-slate-200 bg-white px-3 py-1 text-sm dark:border-slate-700 dark:bg-slate-900">${x}</li>`).join('')}</ul>`).join('')}
  </article>`).join('');

// ---------- Schedule ----------
$('#legend').innerHTML = programs.map(p => `<span class="rounded-full px-3 py-1 ${cat[p.k].chip}">${p.t}</span>`).join('');
$('#sched').innerHTML = `
  <thead class="bg-slate-50 text-slate-500 dark:bg-slate-800/50"><tr>
    <th class="px-3 py-3 text-start font-medium">ساعت</th>${days.map(d => `<th class="px-3 py-3 font-medium">${d}</th>`).join('')}
  </tr></thead>
  <tbody class="divide-y divide-slate-200 dark:divide-slate-800">${grid.map((row, i) => `
    <tr><td dir="ltr" class="px-3 py-2 text-end text-xs text-slate-500">${times[i]}</td>
    ${row.map(c => `<td class="p-1.5">${c ? `<div dir="auto" class="rounded-lg px-2 py-2.5 text-center text-xs font-bold ${cat[c[0]].chip}">${c[1]}</div>` : '<div class="text-center text-slate-300 dark:text-slate-700">—</div>'}</td>`).join('')}
    </tr>`).join('')}</tbody>`;

// ---------- Management ----------
let tab = 't', query = '';
const heads = { t: ['استاد', 'تخصص', 'تعداد شاگرد'], s: ['شاگرد', 'کورس', 'پیشرفت'] };
const labels = { t: ['استاد جدید', 'تخصص'], s: ['شاگرد جدید', 'کورس'] };

function renderManage() {
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
  $('#add').textContent = '+ ' + labels[tab][0];
  $('#thead').innerHTML = heads[tab].map(h => `<th class="px-4 py-3 text-start font-medium">${h}</th>`).join('') + '<th></th>';
  const rows = data[tab].map((r, i) => ({ ...r, i })).filter(r => (r.n + ' ' + r.c).toLowerCase().includes(query));
  $('#tbody').innerHTML = rows.map(r => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
      <td class="px-4 py-3"><div class="flex items-center gap-3">
        <span class="grid size-9 shrink-0 place-items-center rounded-full font-bold ${cat[tab === 't' ? 'p' : 'e'].chip}">${esc(r.n[0])}</span>
        <span class="font-medium text-slate-900 dark:text-white">${esc(r.n)}</span></div></td>
      <td class="px-4 py-3">${esc(r.c)}</td>
      <td class="px-4 py-3">${tab === 't' ? fa(r.v) + ' نفر' : `
        <div class="flex items-center gap-2">
          <div class="h-2 w-24 rounded-full bg-slate-200 dark:bg-slate-700"><div class="h-2 rounded-full bg-indigo-600" style="width:${r.v}%"></div></div>
          <span class="text-xs">${fa(r.v)}٪</span></div>`}</td>
      <td class="px-4 py-3 text-end"><button data-del="${r.i}" class="text-xs font-bold text-rose-600 hover:underline dark:text-rose-400">حذف</button></td>
    </tr>`).join('') || '<tr><td colspan="4" class="p-8 text-center text-slate-500">موردی پیدا نشد. عبارت دیگری جستجو کنید.</td></tr>';
  renderStats();
}

document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; renderManage(); });
$('#q').oninput = e => { query = e.target.value.trim().toLowerCase(); renderManage(); };
$('#tbody').onclick = e => {
  const b = e.target.closest('[data-del]');
  if (b) { data[tab].splice(+b.dataset.del, 1); renderManage(); }
};
$('#add').onclick = () => {
  $('#dlg-title').textContent = labels[tab][0] + ' اضافه کنید';
  $('#dlg-c').placeholder = labels[tab][1];
  $('#dlg').showModal();
};
$('#cancel').onclick = () => $('#dlg').close();
$('#form').onsubmit = e => {
  const f = new FormData(e.target);
  data[tab].push({ n: f.get('n').trim(), c: f.get('c').trim(), v: 0 });
  e.target.reset();
  renderManage();
};

renderManage();

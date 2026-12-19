// ===== ตั้งค่า Supabase (ใส่ค่าของโปรเจกต์ตัวเอง) =====
const SUPABASE_URL = 'https://qfehghocwlctrtnzbtjb.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmZWhnaG9jd2xjdHJ0bnpidGpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1OTg2NDEsImV4cCI6MjExMzE3NDY0MX0.ojTmZkUM7V63938OEdFY-4zhGow0aygMi34VnSOfbO4';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const $ = s => document.querySelector(s);
const wheel = x => `<g class="wh"><circle cx="${x}" cy="94" r="9" fill="#1f2735"/><circle cx="${x}" cy="94" r="6" fill="none" stroke="#F6C453" stroke-width="1.2"/><line x1="${x - 6}" y1="94" x2="${x + 6}" y2="94" stroke="#F6C453" stroke-width="1.4"/><line x1="${x}" y1="88" x2="${x}" y2="100" stroke="#F6C453" stroke-width="1.4"/><circle cx="${x}" cy="94" r="2" fill="#F6C453"/></g>`;
const TRAIN = () => `<svg viewBox="0 0 460 108" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
${[0, 1, 2, 3].map(i => `<circle class="smoke" cx="345" cy="12" r="7" style="animation-delay:${i * .6}s"/>`).join('')}
<!-- ตู้โดยสาร -->
<rect x="0" y="30" width="150" height="56" rx="6" fill="#6B2748"/><rect x="0" y="26" width="150" height="7" rx="3" fill="#4d1c35"/>
<rect x="0" y="62" width="150" height="6" fill="#F6C453"/><rect x="0" y="70" width="150" height="3" fill="#3FA9A3"/>
${[0, 1, 2, 3, 4].map(i => `<rect x="${10 + i * 28}" y="38" width="20" height="16" rx="3" fill="#8FD3CC"/><path d="M${10 + i * 28} 54l8-16h5l-8 16z" fill="#fff" opacity=".35"/>`).join('')}
<rect x="148" y="74" width="14" height="5" fill="#1f2735"/>
<!-- หัวรถจักร -->
<rect x="160" y="34" width="272" height="52" rx="6" fill="#F29A2E"/>
<rect x="170" y="24" width="196" height="14" rx="5" fill="#E08A1E"/>
${[0, 1, 2].map(i => `<rect x="${190 + i * 50}" y="19" width="30" height="6" rx="2" fill="#1f2735"/>`).join('')}
${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${196 + i * 24}" y="40" width="14" height="14" rx="2" fill="#D9821C"/>`).join('')}
<rect x="160" y="56" width="272" height="5" fill="#3FA9A3"/><rect x="160" y="62" width="272" height="3" fill="#F6C453"/>
<text x="190" y="80" font-size="14" letter-spacing="3" fill="#1f2735" font-family="Special Elite">IT SPTC</text>
<rect x="338" y="12" width="14" height="13" rx="2" fill="#5a6478"/><rect x="335" y="9" width="20" height="5" rx="2" fill="#8c96aa"/>
<!-- ห้องคนขับ -->
<rect x="364" y="14" width="72" height="10" rx="4" fill="#E08A1E"/><rect x="368" y="22" width="64" height="64" rx="8" fill="#F29A2E"/>
<rect x="374" y="30" width="18" height="22" rx="3" fill="#222A3A"/><rect x="398" y="30" width="28" height="22" rx="4" fill="#222A3A"/>
<path d="M402 52l8-22h6l-8 22z" fill="#fff" opacity=".25"/>
<rect x="368" y="56" width="64" height="5" fill="#3FA9A3"/><rect x="368" y="62" width="64" height="3" fill="#F6C453"/>
<!-- ปะทะหน้า -->
<rect x="402" y="66" width="38" height="20" rx="3" fill="#D94A45"/>
${[0, 1, 2, 3].map(i => `<rect x="${408 + i * 8}" y="70" width="3" height="12" fill="#8f2824"/>`).join('')}
<rect x="398" y="84" width="46" height="6" rx="2" fill="#C23B37"/>
<circle cx="436" cy="40" r="9" fill="#FFF3C4" opacity=".3"/><circle cx="436" cy="40" r="5" fill="#FFF3C4"/>
<!-- ช่วงล่าง -->
<rect x="12" y="84" width="428" height="8" rx="2" fill="#1f2735"/><rect x="220" y="90" width="90" height="8" rx="4" fill="#2d3646"/>
${[34, 116, 190, 226, 262, 340, 376, 412].map(wheel).join('')}</svg>`;
let user = JSON.parse(localStorage.getItem('lib_user') || 'null');
let tab = 'books', books = [], q = '', flt = 'all', mode = 'login', role = 'member';

const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = d => d ? new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';
const today = () => new Date().toISOString().slice(0, 10);
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

function toggleTheme() {
  const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('lib_theme', t); } catch (e) {}
}
const themeBtn = () => `<button onclick="toggleTheme()" class="theme" aria-label="สลับธีมมืด/สว่าง" title="สลับธีม"><span class="knob"></span><span class="tl tl-d">มืด</span><span class="tl tl-l">สว่าง</span></button>`;
// หน้าโหลดหลังเข้าสู่ระบบ: รถไฟแล่นผ่านจอ พร้อมแถบโหลด
// ปรับเวลาที่เลขนี้ (หน่วยวินาที) ยิ่งน้อยยิ่งเร็ว
const LOAD_SEC = 4;
function trainGo() {
  const g = document.createElement('div');
  g.id = 'go';
  g.style.setProperty('--T', LOAD_SEC + 's');
  g.innerHTML = `<div class="go-bg"><div class="go-rail"></div><p class="go-txt">กำลังโหลดห้องสมุด <b id="pct">0%</b></p><div class="go-bar"><i></i></div></div><div class="go-train">${TRAIN()}</div>`;
  document.body.appendChild(g);
  const t0 = Date.now() + 300, pct = g.querySelector('#pct');
  const tick = setInterval(() => { pct.textContent = Math.round(Math.max(0, Math.min(1, (Date.now() - t0) / (LOAD_SEC * 1000))) * 100) + '%'; }, 100);
  setTimeout(render, 350);
  setTimeout(() => { clearInterval(tick); g.remove(); }, LOAD_SEC * 1000 + 700);
}
function toast(m, err) {
  const t = $('#toast');
  t.textContent = m; t.className = `fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-lg px-4 py-2 text-sm font-semibold text-white ${err ? 'bg-pink !text-ink border-2 border-ink' : 'bg-ink'}`;
  setTimeout(() => t.classList.add('hidden'), 2500);
}
function showModal(h) { const m = $('#modal'); m.innerHTML = `<div class="card w-full max-w-md p-6">${h}</div>`; m.classList.replace('hidden', 'flex'); }
function closeModal() { $('#modal').classList.replace('flex', 'hidden'); }

// ===== เข้าสู่ระบบ / สมัครสมาชิก =====
function authView() {
  const reg = mode === 'register';
  $('#app').innerHTML = `
  <div class="flex min-h-screen flex-col items-center justify-center gap-6 p-4 pb-44">
    <div class="fixed right-4 top-4 z-20">${themeBtn()}</div>
    <div class="w-full max-w-2xl"><div class="arrive w-[26rem] max-w-[92%]">${TRAIN()}</div><div class="rail-line -mt-1 h-[3px]"></div></div>
    <form onsubmit="submitAuth(event)" class="ticket auth w-full max-w-2xl bg-paper">
      <div class="flex-1 space-y-3 p-6">
        <span class="sign inline-block">ห้องสมุดออนไลน์</span>
        <h2 class="pt-1 text-lg font-bold">${reg ? 'ออกตั๋วสมาชิกใหม่' : 'แสดงตั๋วเพื่อเข้าระบบ'}</h2>
        ${reg ? '<div><label class="lbl">ชื่อ-นามสกุล</label><input name="full_name" class="inp" required></div>' : ''}
        <div><label class="lbl">ชื่อผู้ใช้</label><input name="username" class="inp" required minlength="3"></div>
        <div><label class="lbl">รหัสผ่าน</label><input name="password" type="password" class="inp" required minlength="6"></div>
        <button class="btn-p w-full">${reg ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}</button>
        <p class="text-center text-sm">${reg ? 'มีบัญชีแล้ว?' : 'ยังไม่มีบัญชี?'} <a href="#" class="font-bold underline" onclick="mode='${reg ? 'login' : 'register'}';render();return false">${reg ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}</a></p>
      </div>
      <div class="tk-stub hidden sm:flex"><span class="stamp ok mt-3">ยืมได้ 14 วัน</span><div class="bars"></div></div>
    </form>
  </div>`;
}
async function submitAuth(e) {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const hash = await sha(f.password);
  try {
    if (mode === 'register') {
      const { error } = await db.from('members').insert({ username: f.username.trim(), password_hash: hash, full_name: f.full_name.trim() });
      if (error) return toast(error.code === '23505' ? 'ชื่อผู้ใช้นี้ถูกใช้แล้ว' : error.message, true);
      toast('สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบ'); mode = 'login'; return render();
    }
    const a = await db.from('admins').select('*').eq('username', f.username.trim()).maybeSingle();
    if (a.error) return toast(a.error.message, true);
    let data = a.data, who = 'admin';
    if (!data) {
      const m = await db.from('members').select('*').eq('username', f.username.trim()).maybeSingle();
      if (m.error) return toast(m.error.message, true);
      data = m.data; who = 'member';
    }
    if (!data || data.password_hash !== hash) return toast('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', true);
    user = { id: data.id, name: data.full_name || 'ผู้ดูแลระบบ', role: who }; tab = 'books';
    localStorage.setItem('lib_user', JSON.stringify(user)); trainGo();
  } catch (err) { toast(err.message, true); }
}
function logout() { localStorage.removeItem('lib_user'); user = null; mode = 'login'; render(); }

// ===== โครงหน้าหลัก =====
function render() {
  if (!user) return authView();
  const admin = user.role === 'admin';
  const tabs = admin ? [['books', 'จัดการหนังสือ'], ['loans', 'หนังสือที่ถูกยืม'], ['members', 'สมาชิก']] : [['books', 'รายการหนังสือ'], ['return', 'คืนหนังสือ'], ['history', 'ประวัติการยืม']];
  if (!tabs.some(t => t[0] === tab)) tab = 'books';
  $('#app').innerHTML = `
  <header class="hdr text-paper">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <span class="sign">ห้องสมุดออนไลน์</span>
      <div class="flex items-center gap-3 text-sm"><span class="hidden sm:inline">${esc(user.name)}${admin ? ' (ผู้ดูแล)' : ''}</span>
      ${themeBtn()}<button onclick="logout()" class="btn-o text-ink">ออกจากระบบ</button></div>
    </div>
  </header>
  <nav class="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 pt-4">
    ${tabs.map(([k, t]) => `<button onclick="tab='${k}';render()" class="tabb whitespace-nowrap rounded border-2 px-4 py-1.5 text-sm font-bold ${tab === k ? 'on' : ''}">${t}</button>`).join('')}
  </nav>
  <main id="content" class="mx-auto max-w-5xl p-4 pb-44"></main>`;
  view();
}
async function view() {
  const c = $('#content');
  c.innerHTML = '<p class="py-10 text-center muted">กำลังโหลด...</p>';
  try { c.innerHTML = await views[tab](); if (tab === 'books') drawBooks(); }
  catch (e) { c.innerHTML = `<p class="rounded bg-red-50 p-4 text-red-700">${esc(e.message)}</p>`; }
}
const empty = t => `<p class="card py-12 text-center text-ink/60">${t}</p>`;
const th = h => `<thead class="border-b-2 border-ink bg-sun text-left"><tr>${h.map(x => `<th class="px-4 py-2 font-medium">${x}</th>`).join('')}</tr></thead>`;
const table = (h, rows) => `<div class="card overflow-x-auto"><table class="w-full text-sm">${th(h)}<tbody class="divide-y divide-ink/15">${rows}</tbody></table></div>`;
const dueTag = (d, ret) => !ret && d < today() ? '<span class="tag ml-1 bg-pink">เกินกำหนด</span>' : '';

// ===== แต่ละหน้า =====
const views = {
  async books() {
    const { data, error } = await db.from('books').select('*').order('id');
    if (error) throw error; books = data;
    const admin = user.role === 'admin';
    return `<div class="mb-4 flex flex-wrap gap-2">
      <input id="q" oninput="q=this.value;drawBooks()" value="${esc(q)}" placeholder="ค้นหาชื่อหนังสือ ผู้แต่ง หรือหมวดหมู่" class="inp flex-1" style="min-width:12rem">
      <select onchange="flt=this.value;drawBooks()" class="inp w-auto">
        ${[['all', 'ทุกสถานะ'], ['available', 'ว่าง'], ['borrowed', 'ถูกยืมแล้ว']].map(([v, t]) => `<option value="${v}" ${flt === v ? 'selected' : ''}>${t}</option>`).join('')}
      </select>
      ${admin ? '<button class="btn-p" onclick="bookForm()">เพิ่มหนังสือ</button>' : ''}
    </div><div id="list" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"></div>`;
  },
  async return() {
    const { data, error } = await db.from('borrows').select('*, books(title,author)').eq('member_id', user.id).is('return_date', null).order('due_date');
    if (error) throw error;
    if (!data.length) return empty('ตอนนี้ไม่มีเล่มที่ต้องคืน ว่างเลย');
    return `<div class="grid gap-3 sm:grid-cols-2">${data.map(r => `
      <div class="card p-4 ${r.due_date < today() ? 'bg-pink/30' : ''}">
        <h3 class="font-bold">${esc(r.books.title)}</h3><p class="text-sm text-ink/60">${esc(r.books.author)}</p>
        <p class="mt-2 text-sm">ยืมเมื่อ ${fmt(r.borrow_date)}<br>กำหนดคืน ${fmt(r.due_date)}${dueTag(r.due_date)}</p>
        <button class="btn-p mt-3 w-full" onclick="returnBook(${r.id},${r.book_id})">คืนหนังสือเล่มนี้</button>
      </div>`).join('')}</div>`;
  },
  async history() {
    const { data, error } = await db.from('borrows').select('*, books(title)').eq('member_id', user.id).order('id', { ascending: false });
    if (error) throw error;
    if (!data.length) return empty('ยังไม่มีประวัติการยืม');
    return table(['หนังสือ', 'วันที่ยืม', 'กำหนดคืน', 'วันที่คืน'], data.map(r => `<tr><td class="px-4 py-2">${esc(r.books?.title)}</td><td class="px-4 py-2">${fmt(r.borrow_date)}</td><td class="px-4 py-2">${fmt(r.due_date)}</td>
      <td class="px-4 py-2">${r.return_date ? fmt(r.return_date) : '<span class="tag bg-sun">ยังไม่คืน</span>' + dueTag(r.due_date)}</td></tr>`).join(''));
  },
  async loans() {
    const { data, error } = await db.from('borrows').select('*, books(title), members(full_name,username)').is('return_date', null).order('due_date');
    if (error) throw error;
    if (!data.length) return empty('ไม่มีหนังสือที่ถูกยืมอยู่ในขณะนี้');
    return table(['หนังสือ', 'ผู้ยืม', 'วันที่ยืม', 'กำหนดคืน'], data.map(r => `<tr><td class="px-4 py-2">${esc(r.books?.title)}</td><td class="px-4 py-2">${esc(r.members?.full_name)} (${esc(r.members?.username)})</td><td class="px-4 py-2">${fmt(r.borrow_date)}</td><td class="px-4 py-2">${fmt(r.due_date)}${dueTag(r.due_date)}</td></tr>`).join(''));
  },
  async members() {
    const { data, error } = await db.from('members').select('id,username,full_name,created_at').order('id');
    if (error) throw error;
    if (!data.length) return empty('ยังไม่มีสมาชิก');
    return table(['รหัส', 'ชื่อ-นามสกุล', 'ชื่อผู้ใช้', 'สมัครเมื่อ'], data.map(m => `<tr><td class="px-4 py-2">${m.id}</td><td class="px-4 py-2">${esc(m.full_name)}</td><td class="px-4 py-2">${esc(m.username)}</td><td class="px-4 py-2">${fmt(m.created_at)}</td></tr>`).join(''));
  }
};

// ===== รายการหนังสือ / ยืม =====
const COV = ['bg-pop text-white', 'bg-pink', 'bg-sun', 'bg-mint', 'bg-lilac'];
const TK = ['#FAF3E3', '#C6E6E2', '#F8DDB0', '#EBCAD6'];
function drawBooks() {
  const admin = user.role === 'admin', k = q.trim().toLowerCase();
  const list = books.filter(b => (flt === 'all' || b.status === flt) && (!k || [b.title, b.author, b.category].some(x => (x || '').toLowerCase().includes(k))));
  $('#list').innerHTML = list.length ? list.map((b, i) => {
    const ok = b.status === 'available';
    const img = b.cover_url ? `<img src="${esc(b.cover_url)}" alt="" class="h-24 w-[4.2rem] shrink-0 border-2 border-ink object-cover">`
      : `<div class="flex h-24 w-[4.2rem] shrink-0 items-center justify-center border-2 border-ink bg-white/50 text-2xl font-bold">${esc([...b.title][0])}</div>`;
    return `<div class="ticket rise" style="background:${TK[b.id % 4]};animation-delay:${i * 40}ms">
      <div class="flex min-w-0 flex-1 gap-3 p-4">${img}
        <div class="min-w-0"><p class="text-[11px] text-ink/60">NO.${String(b.id).padStart(4, '0')}</p>
        <h3 class="line-clamp-2 font-bold leading-snug">${esc(b.title)}</h3><p class="text-sm">${esc(b.author)}</p><p class="text-xs text-ink/60">หมวด: ${esc(b.category)}</p></div>
      </div>
      <div class="tk-stub"><span class="stamp ${ok ? 'ok' : 'no'}">${ok ? 'ว่าง' : 'ถูกยืม'}</span>
        <div class="flex w-full flex-col gap-1.5">${admin
          ? `<button class="btn-o !px-2 !py-1" onclick="bookForm(${b.id})">แก้ไข</button><button class="btn-d !px-2 !py-1" onclick="delBook(${b.id})">ลบ</button>`
          : `<button class="btn-p !px-2" ${ok ? '' : 'disabled'} onclick="borrowForm(${b.id})">${ok ? 'ยืมเล่มนี้' : 'ไม่ว่าง'}</button>`}</div>
      </div></div>`;
  }).join('') : '<p class="col-span-full py-10 text-center muted">ไม่เจอเล่มที่ค้นหา ลองพิมพ์คำอื่นดู</p>';
}
function borrowForm(id) {
  const b = books.find(x => x.id === id);
  showModal(`<h3 class="mb-1 text-lg font-bold">ยืมหนังสือ</h3><p class="font-medium">${esc(b.title)}</p><p class="mb-4 text-sm text-ink/60">${esc(b.author)}</p>
   <label class="lbl">วันที่ครบกำหนดคืน (ยืมได้ไม่เกิน 14 วัน)</label><input id="due" type="date" class="inp" value="${addDays(7)}" min="${addDays(1)}" max="${addDays(14)}">
   <div class="mt-5 flex justify-end gap-2"><button class="btn-o" onclick="closeModal()">ยกเลิก</button><button class="btn-p" onclick="borrowBook(${id})">ยืนยันการยืม</button></div>`);
}
async function borrowBook(id) {
  const due = $('#due').value;
  if (!due || due > addDays(14) || due <= today()) return toast('วันครบกำหนดไม่ถูกต้อง', true);
  // อัปเดตสถานะแบบมีเงื่อนไข กันกรณีมีคนยืมตัดหน้า
  const { data, error } = await db.from('books').update({ status: 'borrowed' }).eq('id', id).eq('status', 'available').select();
  if (error) return toast(error.message, true);
  if (!data.length) { closeModal(); toast('หนังสือเล่มนี้ถูกยืมไปแล้ว', true); return view(); }
  const r = await db.from('borrows').insert({ member_id: user.id, book_id: id, due_date: due });
  if (r.error) { await db.from('books').update({ status: 'available' }).eq('id', id); return toast(r.error.message, true); }
  closeModal(); toast('ยืมหนังสือเรียบร้อย'); view();
}
async function returnBook(borrowId, bookId) {
  const a = await db.from('borrows').update({ return_date: today() }).eq('id', borrowId);
  if (a.error) return toast(a.error.message, true);
  await db.from('books').update({ status: 'available' }).eq('id', bookId);
  toast('คืนหนังสือเรียบร้อย'); view();
}

// ===== ผู้ดูแล: เพิ่ม/แก้ไข/ลบหนังสือ (CRUD) =====
let coverData = null;
function bookForm(id) {
  const b = books.find(x => x.id === id) || {};
  coverData = b.cover_url || null;
  showModal(`<h3 class="mb-4 text-lg font-bold">${id ? 'แก้ไขหนังสือ' : 'เพิ่มหนังสือ'}</h3>
  <form onsubmit="saveBook(event,${id || 0})" class="space-y-3">
    <div><label class="lbl">ชื่อหนังสือ</label><input name="title" class="inp" required value="${esc(b.title)}"></div>
    <div><label class="lbl">ผู้แต่ง</label><input name="author" class="inp" required value="${esc(b.author)}"></div>
    <div><label class="lbl">หมวดหมู่</label><input name="category" class="inp" value="${esc(b.category || 'ทั่วไป')}"></div>
    <div><label class="lbl">รูปปก</label>
      <div class="flex items-center gap-3"><img id="prev" src="${esc(coverData || '')}" alt="" class="h-20 w-14 border-2 border-ink object-cover ${coverData ? '' : 'hidden'}">
      <div class="space-y-1"><input type="file" accept="image/*" onchange="pickCover(this)" class="text-xs">
      <button type="button" class="text-xs underline" onclick="coverData=null;$('#prev').classList.add('hidden')">ลบรูป</button></div></div></div>
    <div class="flex justify-end gap-2 pt-2"><button type="button" class="btn-o" onclick="closeModal()">ยกเลิก</button><button class="btn-p">บันทึก</button></div>
  </form>`);
}
function pickCover(inp) {
  const f = inp.files[0]; if (!f) return;
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 320 / img.width), c = document.createElement('canvas');
    c.width = img.width * k; c.height = img.height * k;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    coverData = c.toDataURL('image/jpeg', .7);
    $('#prev').src = coverData; $('#prev').classList.remove('hidden'); URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(f);
}
async function saveBook(e, id) {
  e.preventDefault();
  const f = { ...Object.fromEntries(new FormData(e.target)), cover_url: coverData };
  const { error } = id ? await db.from('books').update(f).eq('id', id) : await db.from('books').insert(f);
  if (error) return toast(error.message, true);
  closeModal(); toast(id ? 'แก้ไขข้อมูลแล้ว' : 'เพิ่มหนังสือแล้ว'); view();
}
function delBook(id) {
  const b = books.find(x => x.id === id);
  if (b.status === 'borrowed') return toast('เล่มนี้ถูกยืมอยู่ ลบไม่ได้', true);
  showModal(`<h3 class="mb-2 text-lg font-bold">ลบหนังสือ</h3><p class="mb-5 text-sm">ต้องการลบ "${esc(b.title)}" ใช่หรือไม่ ประวัติการยืมของเล่มนี้จะหายไปด้วย</p>
  <div class="flex justify-end gap-2"><button class="btn-o" onclick="closeModal()">ยกเลิก</button><button class="btn-d" onclick="doDel(${id})">ลบเลย</button></div>`);
}
async function doDel(id) {
  const { error } = await db.from('books').delete().eq('id', id);
  if (error) return toast(error.message, true);
  closeModal(); toast('ลบหนังสือแล้ว'); view();
}

$('#track').innerHTML = TRAIN();
render();

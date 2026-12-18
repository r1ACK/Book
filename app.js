// ===== ตั้งค่า Supabase (ใส่ค่าของโปรเจกต์ตัวเอง) =====
const SUPABASE_URL = 'https://qfehghocwlctrtnzbtjb.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmZWhnaG9jd2xjdHJ0bnpidGpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1OTg2NDEsImV4cCI6MjExMzE3NDY0MX0.ojTmZkUM7V63938OEdFY-4zhGow0aygMi34VnSOfbO4';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const $ = s => document.querySelector(s);
let user = JSON.parse(localStorage.getItem('lib_user') || 'null');
let tab = 'books', books = [], q = '', flt = 'all', mode = 'login', role = 'member';

const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = d => d ? new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';
const today = () => new Date().toISOString().slice(0, 10);
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

function toast(m, err) {
  const t = $('#toast');
  t.textContent = m; t.className = `fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg px-4 py-2 text-sm font-semibold text-white ${err ? 'bg-pink !text-ink border-2 border-ink' : 'bg-ink'}`;
  setTimeout(() => t.classList.add('hidden'), 2500);
}
function showModal(h) { const m = $('#modal'); m.innerHTML = `<div class="card w-full max-w-md p-6">${h}</div>`; m.classList.replace('hidden', 'flex'); }
function closeModal() { $('#modal').classList.replace('flex', 'hidden'); }

// ===== เข้าสู่ระบบ / สมัครสมาชิก =====
function authView() {
  const reg = mode === 'register';
  const seg = (v, t) => `<button type="button" onclick="role='${v}';mode='login';render()" class="flex-1 rounded-lg border-2 border-ink py-1.5 text-sm font-semibold ${role === v ? 'bg-ink text-white' : 'bg-white'}">${t}</button>`;
  $('#app').innerHTML = `
  <div class="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-10 p-5 md:flex-row">
    <div class="md:w-1/2">
      <h1 class="text-6xl font-extrabold leading-[1.1] sm:text-7xl">ยืมเลย<br>คืนด้วย<br>นะ</h1>
      <p class="mt-5 max-w-xs text-ink/70">หาหนังสือ กดยืม แล้วเช็กประวัติของตัวเองได้ในที่เดียว</p>
      <div class="card mt-6 inline-block -rotate-3 bg-sun px-4 py-2 text-sm font-semibold">ยืมได้ครั้งละ 14 วัน</div>
    </div>
    <form onsubmit="submitAuth(event)" class="card w-full space-y-4 p-6 md:w-1/2">
      <div class="flex gap-2">${seg('member', 'สมาชิก')}${seg('admin', 'ผู้ดูแลระบบ')}</div>
      <h2 class="text-xl font-extrabold">${reg ? 'สมัครสมาชิกใหม่' : 'เข้าห้องสมุด'}</h2>
      ${reg ? '<div><label class="lbl">ชื่อ-นามสกุล</label><input name="full_name" class="inp" required></div>' : ''}
      <div><label class="lbl">ชื่อผู้ใช้</label><input name="username" class="inp" required minlength="3"></div>
      <div><label class="lbl">รหัสผ่าน</label><input name="password" type="password" class="inp" required minlength="6"></div>
      <button class="btn-p w-full">${reg ? 'สมัครเลย' : 'เข้าสู่ระบบ'}</button>
      ${role === 'member' ? `<p class="text-center text-sm">${reg ? 'มีบัญชีแล้ว?' : 'ยังไม่มีบัญชี?'} <a href="#" class="font-bold underline decoration-pink decoration-4 underline-offset-2" onclick="mode='${reg ? 'login' : 'register'}';render();return false">${reg ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}</a></p>` : ''}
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
    const { data, error } = await db.from(role === 'admin' ? 'admins' : 'members').select('*').eq('username', f.username.trim()).maybeSingle();
    if (error) return toast(error.message, true);
    if (!data || data.password_hash !== hash) return toast('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', true);
    user = { id: data.id, name: data.full_name || 'ผู้ดูแลระบบ', role }; tab = 'books';
    localStorage.setItem('lib_user', JSON.stringify(user)); render();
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
  <header class="border-b-2 border-ink bg-white">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <span class="-rotate-1 border-2 border-ink bg-pop px-3 py-1 text-lg font-extrabold text-white" style="box-shadow:3px 3px 0 #18181F">ห้องสมุดออนไลน์</span>
      <div class="flex items-center gap-3 text-sm"><span class="hidden font-semibold sm:inline">${esc(user.name)}${admin ? ' (ผู้ดูแล)' : ''}</span>
      <button onclick="logout()" class="btn-o">ออกจากระบบ</button></div>
    </div>
  </header>
  <nav class="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 pt-4">
    ${tabs.map(([k, t]) => `<button onclick="tab='${k}';render()" class="whitespace-nowrap rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold ${tab === k ? 'bg-ink text-white' : 'bg-white hover:bg-sun'}">${t}</button>`).join('')}
  </nav>
  <main id="content" class="mx-auto max-w-5xl p-4"></main>`;
  view();
}
async function view() {
  const c = $('#content');
  c.innerHTML = '<p class="py-10 text-center text-ink/60">กำลังโหลด...</p>';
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
function drawBooks() {
  const admin = user.role === 'admin', k = q.trim().toLowerCase();
  const list = books.filter(b => (flt === 'all' || b.status === flt) && (!k || [b.title, b.author, b.category].some(x => (x || '').toLowerCase().includes(k))));
  $('#list').innerHTML = list.length ? list.map(b => {
    const ok = b.status === 'available';
    return `<div class="card flex flex-col overflow-hidden">
      <div class="${COV[b.id % 5]} flex h-32 flex-col justify-between border-b-2 border-ink p-4">
        <span class="tag self-start bg-white text-ink">${esc(b.category)}</span>
        <h3 class="line-clamp-2 text-lg font-extrabold leading-snug">${esc(b.title)}</h3>
      </div>
      <div class="flex flex-1 flex-col justify-between gap-3 p-4">
        <div class="flex items-center justify-between gap-2"><p class="text-sm text-ink/70">${esc(b.author)}</p><span class="tag shrink-0 ${ok ? 'bg-mint' : 'bg-pink'}">${ok ? 'ว่าง' : 'ถูกยืมแล้ว'}</span></div>
        <div class="flex gap-2">${admin
          ? `<button class="btn-o flex-1" onclick="bookForm(${b.id})">แก้ไข</button><button class="btn-d" onclick="delBook(${b.id})">ลบ</button>`
          : `<button class="btn-p w-full" ${ok ? '' : 'disabled'} onclick="borrowForm(${b.id})">${ok ? 'ยืมเล่มนี้' : 'ยังไม่ว่าง'}</button>`}</div>
      </div></div>`;
  }).join('') : '<p class="col-span-full py-10 text-center text-ink/60">ไม่เจอเล่มที่ค้นหา ลองพิมพ์คำอื่นดู</p>';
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

// ===== ผู้ดูแล: เพิ่ม/แก้ไข/ลบหนังสือ =====
function bookForm(id) {
  const b = books.find(x => x.id === id) || {};
  showModal(`<h3 class="mb-4 text-lg font-bold">${id ? 'แก้ไขหนังสือ' : 'เพิ่มหนังสือ'}</h3>
  <form onsubmit="saveBook(event,${id || 0})" class="space-y-3">
    <div><label class="lbl">ชื่อหนังสือ</label><input name="title" class="inp" required value="${esc(b.title)}"></div>
    <div><label class="lbl">ผู้แต่ง</label><input name="author" class="inp" required value="${esc(b.author)}"></div>
    <div><label class="lbl">หมวดหมู่</label><input name="category" class="inp" value="${esc(b.category || 'ทั่วไป')}"></div>
    <div class="flex justify-end gap-2 pt-2"><button type="button" class="btn-o" onclick="closeModal()">ยกเลิก</button><button class="btn-p">บันทึก</button></div>
  </form>`);
}
async function saveBook(e, id) {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const { error } = id ? await db.from('books').update(f).eq('id', id) : await db.from('books').insert(f);
  if (error) return toast(error.message, true);
  closeModal(); toast(id ? 'แก้ไขข้อมูลแล้ว' : 'เพิ่มหนังสือแล้ว'); view();
}
async function delBook(id) {
  if (!confirm('ต้องการลบหนังสือเล่มนี้ใช่หรือไม่? ประวัติการยืมของเล่มนี้จะถูกลบด้วย')) return;
  const { error } = await db.from('books').delete().eq('id', id);
  if (error) return toast(error.message, true);
  toast('ลบหนังสือแล้ว'); view();
}

render();

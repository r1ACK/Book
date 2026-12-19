create table members (
  id bigint generated always as identity primary key,
  username text unique not null,
  password_hash text not null,
  full_name text not null,
  created_at timestamptz default now()
);
create table admins (
  id bigint generated always as identity primary key,
  username text unique not null,
  password_hash text not null
);
create table books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  category text default 'ทั่วไป',
  cover_url text,
  status text not null default 'available' check (status in ('available','borrowed')),
  created_at timestamptz default now()
);
create table borrows (
  id bigint generated always as identity primary key,
  member_id bigint references members(id) on delete cascade,
  book_id bigint references books(id) on delete cascade,
  borrow_date date not null default current_date,
  due_date date not null,
  return_date date
);

alter table members enable row level security;
alter table admins enable row level security;
alter table books enable row level security;
alter table borrows enable row level security;
create policy "all" on members for all using (true) with check (true);
create policy "all" on admins for all using (true) with check (true);
create policy "all" on books for all using (true) with check (true);
create policy "all" on borrows for all using (true) with check (true);

-- ผู้ดูแลระบบเริ่มต้น: admin / admin1234
insert into admins (username, password_hash) values ('admin', 'ac9689e2272427085e35b9d3e3e8bed88cb3434828b43b86fc0596cad4c6e270');

insert into books (title, author, category) values
('การเขียนโปรแกรมด้วย Python','สมชาย ใจดี','คอมพิวเตอร์'),
('ฐานข้อมูลเบื้องต้น','วิภา ศรีสุข','คอมพิวเตอร์'),
('คณิตศาสตร์ดิสครีต','ประเสริฐ มั่นคง','คณิตศาสตร์'),
('ประวัติศาสตร์ไทย','นภา รัตนกุล','ประวัติศาสตร์'),
('เศรษฐศาสตร์พอเพียง','ธีระ วงศ์ทอง','เศรษฐศาสตร์'),
('ภาษาอังกฤษเพื่อการสื่อสาร','Jane Smith','ภาษา');

-- สิทธิ์ให้เว็บ (anon key) เข้าถึงตารางได้ ถ้าขาดจะขึ้น "permission denied for table ..."
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

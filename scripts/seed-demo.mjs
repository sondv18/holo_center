// SPDX-License-Identifier: GPL-3.0-or-later
// Dữ liệu mẫu để thử phần mềm, tạo qua API như người dùng thật (không ghi thẳng vào DB).
//   node scripts/seed-demo.mjs http://127.0.0.1:48010 [tệp-tài-khoản]
// Máy chủ chưa thiết lập: script tạo tài khoản chủ với mật khẩu ngẫu nhiên.
// Đã thiết lập: đặt CE_SEED_USER và CE_SEED_PASS là tài khoản chủ.
// Mật khẩu các tài khoản mẫu chỉ ghi vào tệp (mặc định .devdata/tai-khoan-mau.txt), không in ra màn hình.
// CHỈ DÙNG ĐỂ THỬ: đừng chạy trên dữ liệu thật của trung tâm.
import { randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const base = (process.argv[2] || 'http://127.0.0.1:48010').replace(/\/$/, '');
const outFile = resolve(process.argv[3] || '.devdata/tai-khoan-mau.txt');
const API = `${base}/api/v1`;
const pw = () => randomBytes(9).toString('base64url');

let cookie = '';
let csrf = '';
async function call(method, path, body) {
  const res = await fetch(API + path, {
    method,
    headers: { 'content-type': 'application/json', cookie, 'x-csrf-token': csrf, origin: base },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status} ${text}`);
  const sc = res.headers.get('set-cookie');
  if (sc) cookie = sc.split(';')[0];
  return data;
}
const get = (p) => call('GET', p);
const post = (p, b) => call('POST', p, b ?? {});
const put = (p, b) => call('PUT', p, b ?? {});
const key = () => randomBytes(12).toString('hex');

const accounts = [];
const status = await get('/setup/status');
let ownerUser = process.env.CE_SEED_USER;
let ownerPass = process.env.CE_SEED_PASS;
if (!status.setup) {
  ownerUser = 'chutrungtam';
  ownerPass = pw();
  await post('/setup', { fullName: 'Chủ trung tâm (mẫu)', username: ownerUser, password: ownerPass, setupToken: process.env.CE_SETUP_TOKEN });
  accounts.push(['Chủ trung tâm', ownerUser, ownerPass]);
} else if (!ownerUser || !ownerPass) {
  console.error('Máy chủ đã thiết lập: đặt CE_SEED_USER và CE_SEED_PASS (tài khoản chủ) rồi chạy lại.');
  process.exit(1);
}
const me = await post('/auth/login', { username: ownerUser, password: ownerPass });
csrf = me.csrfToken;
const { day: today } = await get('/today');
const addDays = (d, n) => {
  const x = new Date(`${d}T00:00:00Z`);
  x.setUTCDate(x.getUTCDate() + n);
  return x.toISOString().slice(0, 10);
};

// ---------- trung tâm, chi nhánh, phòng
await put('/shop', { ...(await get('/shop')), name: 'Trung tâm Ngoại ngữ HOLO (mẫu)', address: '12 Nguyễn Trãi, Thanh Xuân, Hà Nội', phone: '0243 555 0101' });
const [branch] = await get('/branches');
const rooms = {};
for (const [name, capacity] of [
  ['P101', 16],
  ['P102', 12],
  ['P201', 20],
])
  rooms[name] = (await post('/rooms', { branchId: branch.id, name, capacity, active: true })).id;

// ---------- khóa học
const course = async (code, name, level, totalSessions, sessionMinutes, feeMode, fee) =>
  (await post('/courses', { code, name, level, totalSessions, sessionMinutes, feeMode, fee, description: '', active: true })).id;
const cIelts = await course('IELTS-F', 'IELTS Foundation', '4.0 → 5.5', 24, 90, 'course', 6_000_000);
const cComm = await course('GT', 'Tiếng Anh giao tiếp', 'A2-B1', 48, 90, 'month', 1_200_000);
const cKids = await course('KID-S', 'Tiếng Anh thiếu nhi Starters', 'Starters', 36, 60, 'course', 4_500_000);
const cThpt = await course('THPT', 'Luyện thi THPT môn Anh', 'Lớp 12', 30, 120, 'session', 150_000);

// ---------- nhân sự + tài khoản
const user = async (username, fullName, role) => {
  const password = pw();
  const u = await post('/users', { username, fullName, role, branchId: null, password, active: true });
  accounts.push([fullName, username, password]);
  return u.id;
};
const teacher = async (name, phone, payKind, payRate, userId = null) => (await post('/staff', { name, phone, userId, isTeacher: true, payKind, payRate, sort: 0, active: true })).id;
const tLan = await teacher('Cô Nguyễn Thu Lan', '0912000111', 'session', 350_000, await user('colan', 'Cô Nguyễn Thu Lan', 'teacher'));
const tJohn = await teacher('Thầy John Smith', '0912000222', 'hour', 400_000);
const tHa = await teacher('Cô Trần Minh Hà', '0912000333', 'session', 250_000);
await post('/staff', { name: 'Phạm Thu Trang', phone: '0912000444', userId: await user('giaovu', 'Phạm Thu Trang', 'academic'), isTeacher: false, payKind: 'session', payRate: 0, sort: 0, active: true });
await post('/staff', { name: 'Lê Văn Nam', phone: '0912000555', userId: await user('thungan', 'Lê Văn Nam', 'cashier'), isTeacher: false, payKind: 'session', payRate: 0, sort: 0, active: true });

// ---------- lớp: khai giảng 4 tuần trước để có buổi đã dạy
const start = addDays(today, -28);
const cls = async (code, name, courseId, roomId, teacherId, capacity, totalSessions, sessionMinutes, feeMode, fee, pattern, startDay = start) => {
  const c = await post('/classes', { code, name, courseId, branchId: branch.id, roomId, teacherId, capacity, startDay, totalSessions, sessionMinutes, feeMode, fee, teacherRate: null, pattern, status: startDay > today ? 'planned' : 'open', note: '' });
  await post(`/classes/${c.id}/generate`, { replace: false });
  return c.id;
};
const kF01 = await cls('IELTS-F01', 'IELTS Foundation tối 2-4', cIelts, rooms.P101, tLan, 14, 24, 90, 'course', 6_000_000, [
  { weekday: 1, start: '18:00' },
  { weekday: 3, start: '18:00' },
]);
const kF02 = await cls('IELTS-F02', 'IELTS Foundation tối 3-5', cIelts, rooms.P101, tLan, 14, 24, 90, 'course', 6_000_000, [
  { weekday: 2, start: '18:00' },
  { weekday: 4, start: '18:00' },
]);
const kGT = await cls('GT-01', 'Giao tiếp cuối tuần', cComm, rooms.P201, tJohn, 18, 48, 90, 'month', 1_200_000, [
  { weekday: 6, start: '09:00' },
  { weekday: 7, start: '09:00' },
]);
const kKid = await cls('KID-S01', 'Starters chiều thứ 7', cKids, rooms.P102, tHa, 10, 36, 60, 'course', 4_500_000, [{ weekday: 6, start: '15:00' }]);
const kThpt = await cls('THPT-01', 'Luyện thi THPT tối 6', cThpt, rooms.P102, tHa, 20, 30, 120, 'session', 150_000, [{ weekday: 5, start: '19:00' }]);
// Một lớp sắp khai giảng
await cls('IELTS-F03', 'IELTS Foundation khóa sau', cIelts, rooms.P201, tJohn, 14, 24, 90, 'course', 6_000_000, [
  { weekday: 2, start: '19:45' },
  { weekday: 4, start: '19:45' },
], addDays(today, 14));

// ---------- học viên
const people = [
  ['Nguyễn Minh Anh', '2008-03-12', 'Hoàng Thị Mai', 'Mẹ', '0903111001'],
  ['Trần Đức Huy', '2007-11-02', 'Trần Văn Hùng', 'Bố', '0903111002'],
  ['Lê Phương Linh', '2008-07-21', 'Nguyễn Thu Hà', 'Mẹ', '0903111003'],
  ['Phạm Gia Bảo', '2015-05-30', 'Phạm Quang Vinh', 'Bố', '0903111004'],
  ['Đỗ Khánh Vy', '2016-01-14', 'Đỗ Thị Hương', 'Mẹ', '0903111005'],
  ['Vũ Hoàng Long', '1998-09-09', '', '', ''],
  ['Bùi Thanh Tâm', '1995-12-01', '', '', ''],
  ['Ngô Bảo Ngọc', '2006-04-18', 'Ngô Văn Thành', 'Bố', '0903111008'],
  ['Hoàng Nhật Minh', '2007-08-25', 'Hoàng Thu Thủy', 'Mẹ', '0903111009'],
  ['Đặng Thùy Dung', '2015-10-10', 'Đặng Văn Tú', 'Bố', '0903111010'],
  ['Phan Quốc Khánh', '2000-02-02', '', '', ''],
  ['Mai Hải Yến', '2007-06-06', 'Mai Thị Lan', 'Mẹ', '0903111012'],
  ['Trịnh Công Sơn', '2006-12-24', 'Trịnh Văn Bình', 'Bố', '0903111013'],
  ['Lý Thu Trang', '1999-03-03', '', '', ''],
  ['Cao Minh Quân', '2016-07-07', 'Cao Thị Nga', 'Mẹ', '0903111015'],
  ['Tạ Ngọc Hân', '2008-09-15', 'Tạ Văn Phúc', 'Bố', '0903111016'],
];
const S = [];
for (const [i, [name, birthDay, parentName, parentRelation, parentPhone]] of people.entries()) {
  const s = await post('/students', {
    name,
    birthDay,
    phone: parentName ? '' : `09881110${String(i).padStart(2, '0')}`,
    email: '',
    school: parentName ? (birthDay > '2012' ? 'Tiểu học Kim Đồng' : 'THPT Nguyễn Trãi') : '',
    parentName,
    parentRelation,
    parentPhone,
    branchId: branch.id,
    source: ['Facebook', 'Người quen giới thiệu', 'Đi ngang qua', 'Google'][i % 4],
    level: '',
    status: 'lead',
    note: '',
  });
  S.push(s.id);
}
// Hai học viên tiềm năng chưa ghi danh
for (const name of ['Kiều Anh Thư', 'Lương Văn Đạt'])
  await post('/students', { name, phone: '0977000' + (name.length * 37).toString().slice(0, 3), status: 'lead', source: 'Facebook', branchId: branch.id });

const enroll = (studentId, classId, extra = {}) => post('/enrollments', { clientKey: key(), studentId, classId, startDay: start, ...extra });
const E = {};
for (const i of [0, 1, 2, 7, 8]) E[i] = await enroll(S[i], kF01);
E[11] = await enroll(S[11], kF02);
E[12] = await enroll(S[12], kF02, { discount: 600_000, discountReason: 'Anh chị em học cùng trung tâm' });
E[15] = await enroll(S[15], kF02);
for (const i of [5, 6, 10, 13]) E[i] = await enroll(S[i], kGT);
for (const i of [3, 4, 9, 14]) E[i] = await enroll(S[i], kKid);
for (const i of [1, 8, 12]) await enroll(S[i], kThpt, { sessions: 10 });

// ---------- học phí tháng + thu tiền
const thisMonth = today.slice(0, 7);
const prevMonth = addDays(`${thisMonth}-01`, -1).slice(0, 7);
await post('/fees/monthly', { period: prevMonth, classId: null });
await post('/fees/monthly', { period: thisMonth, classId: null });
const pay = async (i, amount, method = 'cash') => post('/fees/receipts', { clientKey: key(), studentId: S[i], enrollmentId: null, amount, method, note: '' });
await pay(0, 6_000_000, 'transfer');
await pay(1, 6_000_000);
await pay(2, 3_000_000);
await pay(7, 6_000_000, 'transfer');
await pay(11, 6_000_000, 'card');
await pay(12, 5_400_000);
await pay(3, 4_500_000, 'transfer');
await pay(4, 2_000_000);
await pay(5, 2_400_000);
await pay(6, 1_200_000, 'transfer');
await pay(13, 2_400_000);
await pay(8, 1_500_000);

// ---------- điểm danh các buổi đã qua
const pick = (seed) => (seed % 17 === 0 ? 'excused' : seed % 23 === 0 ? 'absent' : seed % 11 === 0 ? 'late' : 'present');
let seed = 1;
let excused = null;
for (const classId of [kF01, kF02, kGT, kKid, kThpt]) {
  const ss = await get(`/sessions?from=${start}&to=${addDays(today, -1)}&classId=${classId}`);
  for (const s of ss) {
    const d = await get(`/sessions/${s.id}`);
    const items = d.roster.map((r) => ({ studentId: r.studentId, status: pick(seed++), note: '' }));
    const res = await put(`/sessions/${s.id}/attendance`, { items, content: `Unit ${s.seq}: từ vựng và ngữ pháp`, homework: `Bài tập Unit ${s.seq}` });
    if (classId === kF01 && !excused) excused = res.roster.find((r) => r.status === 'excused')?.attendanceId ?? null;
  }
}
// Học bù: một buổi vắng có phép lớp F01 xếp vào buổi sắp tới của lớp F02 (cùng khóa)
if (excused) {
  const next = (await get(`/sessions?from=${today}&to=${addDays(today, 30)}&classId=${kF02}`))[0];
  if (next) await post(`/sessions/${next.id}/makeup`, { attendanceId: excused });
}

// ---------- bảo lưu, chuyển lớp, kiểm tra đầu vào
await post(`/enrollments/${E[9].id}/reserve`, { from: today, until: addDays(today, 21), reason: 'Đi du lịch cùng gia đình' });
await post(`/enrollments/${E[15].id}/transfer`, { clientKey: key(), toClassId: kF01, day: today, reason: 'Đổi lịch học thêm ở trường' });
for (const i of [0, 1, 2, 7, 8, 11, 12, 15])
  await post(`/students/${S[i]}/tests`, { day: addDays(start, -3), kind: 'placement', classId: null, score: 4 + ((i * 7) % 15) / 10, maxScore: 9, resultLevel: 'IELTS 4.0-4.5', comment: 'Ngữ pháp khá, cần luyện nghe' });

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(
  outFile,
  `Tài khoản mẫu HOLO Center (${base}) — CHỈ ĐỂ THỬ, xóa tệp này sau khi dùng.\n\n` + accounts.map(([n, u, p]) => `${n}\n  tên đăng nhập: ${u}\n  mật khẩu: ${p}\n`).join('\n'),
  { mode: 0o600 },
);
console.log(`Đã tạo dữ liệu mẫu: 6 lớp, ${S.length + 2} học viên, điểm danh, học phí.`);
console.log(`Tài khoản và mật khẩu ghi ở: ${outFile}`);

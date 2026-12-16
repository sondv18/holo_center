# HOLO Center — ghi chú cho Claude

- Phần mềm quản lý **trung tâm ngoại ngữ, đào tạo**; là **khuôn nhóm giáo dục** (Gym, Tutor, Music, Preschool,
  Daycare sao chép từ đây). Nghiệp vụ và mã quy tắc `BR-xx` ở `docs/02-dac-ta.md`; test đặt tên theo mã.
- 4 khối lõi: **lớp & buổi** (`classes`, `class_sessions`, chống trùng phòng / giáo viên — `app/schedule.ts`),
  **ghi danh** (`enrollments`: bảo lưu, chuyển lớp, thôi học — `app/enrollments.ts`), **điểm danh**
  (`attendance`, trừ buổi, học bù — `app/attendance.ts`), **học phí** (`fee_charges` phải thu, `fee_payments`
  thu / hoàn; công nợ = phải thu − thu + hoàn — `app/fees.ts`).
- Lịch học lưu `day` (YYYY-MM-DD theo múi giờ trung tâm) + `start_min`/`end_min`; mốc thời gian khác lưu ms UTC.
- Dựng từ khuôn HOLO Salon (`D:/ai_code/salon_holoai`) → khuôn gốc `D:/ai_code/content_holoai/docs/KHUON-DU-AN.md`.
  Monorepo pnpm: `apps/server` (Fastify 5 + node:sqlite), `apps/web` (React 19 + Vite + Tailwind 4),
  `packages/shared` (`@center/shared`).
- Tên kỹ thuật `CenterHoloAI`; tiền tố biến `CE_`; cổng 48010; localStorage `ce.`; repo `sondv18/holo_center`.
- Node 26 portable trên máy dev: `export PATH="/d/ai_code/pos_local/.tools/node:$PATH"`.
- Trước khi commit: `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.
- Giao diện tiếng Việt qua `t()`; câu mới phải có bản tiếng Anh: `node scripts/i18n.mjs missing thieu.json` rồi
  `node scripts/i18n.mjs merge thieu.json "Nhóm"`. Không bọc tiếng Việt trong dấu nháy kép trang trí; không
  font-weight 800 (dùng 700).
- Mọi route API trong `apps/server/src/http/routes.ts`; kiểm quyền `requirePerm` (`app/perm.ts`) theo
  `packages/shared/src/roles.ts`; phạm vi chi nhánh qua `app/scope.ts`.
- Tiền số nguyên đồng. Migration chỉ thêm mới. Máy chủ đọc `index.html` một lần lúc khởi động.
- Giấy phép & miễn trừ bắt buộc (MIEN-TRU-TRACH-NHIEM / DIEU-KHOAN-BO-SUNG / SECURITY + ô đồng ý ở Thiết lập
  lần đầu). Không nhúng khóa / mật khẩu mặc định vào mã.
- Dữ liệu mẫu để thử: `node scripts/seed-demo.mjs <địa-chỉ>` (tạo qua API, tài khoản do người chạy đặt).

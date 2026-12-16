# 03 · Kế hoạch xây dựng — HOLO Center

Nguyên tắc:
- **Dựng từ khuôn HOLO Salon** (`D:/ai_code/salon_holoai`): giữ đăng nhập, phân quyền, i18n, sáng / tối & màu,
  launcher Windows, bộ cài, Docker, CI, **nhân sự, lương cứng, thưởng / phạt / tạm ứng, chốt kỳ, thu chi, kiểm
  két**; bỏ xoay tua, phiếu dịch vụ, màn TV; thêm lõi giáo dục.
- Quy tắc nghiệp vụ theo mã `BR-xx` trong `02-dac-ta.md`; test đặt tên theo mã.
- Giấy phép & miễn trừ bắt buộc theo mục 9 khuôn: `MIEN-TRU-TRACH-NHIEM.md`, `DIEU-KHOAN-BO-SUNG.md`,
  `SECURITY.md`, ô đồng ý ở Thiết lập lần đầu.

## Tên

| | Giá trị |
|---|---|
| Tên hiển thị | HOLO Center |
| Tên kỹ thuật (exe, thư mục dữ liệu, registry, mutex) | `CenterHoloAI` |
| Repo | `sondv18/holo_center` (thư mục máy `D:/ai_code/holo_center`) — chưa tạo |
| Thư mục dữ liệu Windows | `%LOCALAPPDATA%\CenterHoloAI\data`, file `center.db` |
| Tiền tố biến môi trường | `CE_` (`CE_DATA_DIR`, `CE_WEB_DIR`, `CE_PORT`, `CE_MODE`, `CE_ALLOW_LAN`, `CE_PUBLIC_HOSTS`…) |
| Khóa localStorage | `ce.` (`ce.lang`, `ce.mode`, `ce.accent`, `ce.menu`, `ce.nav`) |
| Gói | `@center/shared`, `@center/web`, `@center/server` |
| Cổng mặc định | 48010 |
| Ảnh Docker | `ghcr.io/sondv18/holo_center` |

> Đã phát hành thì **không đổi tên kỹ thuật**. Chỉ đổi tên hiển thị.

## Giai đoạn 0 — Dựng khung ✅
- Sao chép salon → đổi tên theo bảng; bỏ xoay tua, phiếu, bảng TV, bảng giá dịch vụ, hoa hồng.
- Menu: Tổng quan, Lịch học, Lớp học, Học viên, Học phí, Danh mục (khóa, phòng, chi nhánh), Nhân sự, Thu chi,
  Tiền công, Nhật ký, Cài đặt.
- Vai trò owner / manager / academic / cashier / teacher; bảng quyền mục 9.

**Xong khi:** typecheck, lint, test, build qua; chạy được; đăng nhập được.

## Giai đoạn 1 — MVP lõi giáo dục → bản 0.1 ✅
| STT | Phần | Quy tắc |
|---|---|---|
| 1 | Chi nhánh, phòng, khóa học, giáo viên (đơn giá dạy) | |
| 2 | Lớp: mẫu lịch tuần, sinh lịch, chống trùng phòng / giáo viên | BR-01..03 |
| 3 | Lịch học theo tuần, đổi lịch, hủy buổi, buổi bù cuối khóa, hủy lớp | BR-04..06 |
| 4 | Học viên + phụ huynh, tìm kiếm không dấu, kiểm tra đầu vào / kết quả | BR-11 |
| 5 | Ghi danh chống trùng / đầy lớp / gửi trùng, học phí khóa có tỷ lệ | BR-07..10, BR-21 |
| 6 | Điểm danh, trừ buổi, học bù, gói buổi vượt | BR-12..16 |
| 7 | Bảo lưu, chuyển lớp, thôi học + hoàn phí | BR-17..20 |
| 8 | Học phí tháng, giảm giá có mức, phiếu thu / hoàn, công nợ, hủy có lý do | BR-21..26 |
| 9 | Tiền dạy theo buổi / giờ, chốt kỳ (giữ khuôn salon) | BR-27..29 |
| 10 | Phân quyền vai trò + chi nhánh, nhật ký | BR-30..32 |
| 11 | Thu chi, kiểm két, báo cáo, xuất Excel, sao lưu ngay | BR-33 |

**Xong khi:** một tháng của trung tâm chạy trọn trên dữ liệu mẫu: mở lớp, ghi danh, thu phí, điểm danh, học bù,
bảo lưu, chuyển lớp, thôi học, lương giáo viên, kiểm két; test theo mã BR qua.

## Giai đoạn 2 — Mở rộng → bản 0.2
1. Thông báo phụ huynh (mẫu tin Zalo / SMS / email; lịch sử gửi), nhắc học phí, nhắc lịch học bù.
2. Bảng điểm theo lớp, nhận xét định kỳ, in giấy chứng nhận / phiếu kết quả.
3. Phiếu thu in khổ K80 / A5 có VietQR; hợp đồng / cam kết ghi danh in được.
4. Lịch học dạng lưới tuần theo phòng / giáo viên, kéo thả đổi lịch.
5. Học thử, danh sách chờ lớp đầy, tư vấn (pipeline học viên tiềm năng).
6. Gói học nhiều khóa, combo, mã ưu đãi; chính sách hoàn phí theo mốc thời gian.

## Giai đoạn 3 — Hoàn thiện & phát hành → 1.0
- Cổng phụ huynh / học viên xem lịch, điểm danh, học phí (bản VPS); nhiều chi nhánh đồng bộ.
- Hướng dẫn nhanh, dữ liệu mẫu + nút xóa; kiểm thử ở trung tâm thật; phát hành `v1.0.0`.

## Ghi chú cho các phần mềm nhân bản từ khuôn này
- **Gym**: `courses` → gói tập (ngày / tháng / lượt), `attendance` → check-in (không cần buổi), lịch PT dùng
  BR-01/02 với "phòng" = khu tập.
- **Tutor**: giữ nguyên, ẩn chi nhánh; học phí buổi / tháng (BR-16, BR-22).
- **Music**: lớp 1 học viên, gói buổi, phòng tập = `rooms`.
- **Preschool / Daycare**: buổi = ngày học; điểm danh vào / ra + người đón; học phí tháng + tiền ăn.
- **Mọi bản nhân bản**: đổi tên cookie phiên (`SESSION_COOKIE` trong `apps/server/src/http/app.ts`, ở đây là `cesid`)
  thành tên riêng của sản phẩm. Cookie không phân biệt cổng: hai sản phẩm HOLO cùng chạy trên `127.0.0.1` mà trùng
  tên cookie sẽ đăng xuất lẫn nhau.

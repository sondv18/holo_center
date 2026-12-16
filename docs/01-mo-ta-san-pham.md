# 01 · Mô tả sản phẩm — HOLO Center

**HOLO Center** — phần mềm quản lý **trung tâm ngoại ngữ, trung tâm đào tạo**: từ tiếp nhận học viên,
kiểm tra đầu vào, ghi danh vào lớp, xếp lịch học không trùng phòng / giáo viên, điểm danh từng buổi,
học bù, bảo lưu, chuyển lớp, thu học phí và theo dõi công nợ, đến tính lương giáo viên theo buổi và báo cáo
tuyển sinh, sĩ số, chuyên cần, doanh thu khóa.

Thuộc bộ sản phẩm HOLO (dựng từ khuôn HOLO Salon → khuôn gốc HOLO Content): chạy **offline trên một máy
Windows** (máy khác trong trung tâm vào qua Wi‑Fi) hoặc **trên VPS** gắn tên miền; giao diện Việt / Anh,
sáng / tối; mã nguồn mở GPL‑3.0‑or‑later.

HOLO Center là **khuôn của nhóm giáo dục**: HOLO Gym, HOLO Tutor, HOLO Music, HOLO Preschool, HOLO Daycare
sao chép lõi khóa – lớp – lịch – điểm danh – học phí từ đây. Vì vậy lõi phải tách rõ, quy tắc có mã, test đủ.

## Vấn đề
- Lịch học ghi trên giấy / Excel: hai lớp xếp trùng một phòng, một giáo viên bị xếp hai lớp cùng giờ.
- Điểm danh rời rạc, không biết học viên còn bao nhiêu buổi, ai được học bù, ai đang bảo lưu.
- Học phí nhiều kiểu (trọn khóa, theo tháng, theo buổi), thu nhiều lần, chuyển lớp / hoàn phí tính tay
  dễ sai, khó biết ai còn nợ.
- Lương giáo viên tính theo buổi dạy thực tế, buổi hủy, dạy thay — cuối tháng đếm lại rất mất công.

## Giải pháp — năm lõi nghiệp vụ
1. **Danh mục đào tạo** — chi nhánh, phòng học (sức chứa), khóa học (số buổi, thời lượng, kiểu học phí,
   đơn giá), giáo viên (đơn giá theo buổi hoặc theo giờ).
2. **Lớp & lịch học** — lớp mở theo khóa, mẫu lịch tuần, sinh buổi học tự động đến đủ số buổi, **chặn trùng
   phòng và giáo viên**, đổi lịch, hủy buổi có lý do, buổi bù cuối khóa.
3. **Học viên & ghi danh** — hồ sơ học viên + phụ huynh, kiểm tra đầu vào / kết quả, ghi danh (chống trùng),
   bảo lưu, chuyển lớp, thôi học.
4. **Điểm danh & học bù** — điểm danh từng buổi (có mặt / muộn / vắng có phép / vắng không phép), nội dung
   bài, bài tập, nhận xét; trừ buổi theo chính sách; xếp học bù cho buổi vắng có phép.
5. **Học phí & tiền công** — khoản phải thu theo khóa / tháng / buổi, giảm giá có lý do, phiếu thu chống gửi
   trùng, công nợ, hoàn phí bằng chứng từ liên kết; lương giáo viên theo buổi dạy thực tế, chốt kỳ.

Cộng phần **kiểm soát chung** của bộ HOLO: phân quyền theo vai trò và chi nhánh, nhật ký người / thời điểm /
lý do sửa hủy giảm giá, chứng từ đã chốt chỉ điều chỉnh bằng chứng từ liên kết, chống gửi trùng khi mất
mạng, tìm kiếm lọc, xuất Excel, sao lưu, kiểm két cuối ngày.

## Người dùng
| Vai trò | Việc chính |
|---|---|
| Chủ trung tâm | Toàn quyền, cài đặt chính sách, chốt lương, xem báo cáo |
| Quản lý | Lớp, lịch, học viên, học phí, giảm giá lớn, hoàn phí, báo cáo (theo chi nhánh nếu được gán) |
| Giáo vụ / tư vấn | Tiếp nhận, kiểm tra đầu vào, ghi danh, xếp lớp, lịch, điểm danh, học bù, bảo lưu |
| Kế toán / thu ngân | Thu học phí, công nợ, thu chi, kiểm két |
| Giáo viên | Xem lịch dạy của mình, điểm danh, ghi nội dung / bài tập / nhận xét, xem tiền công của mình |

## Ngoài phạm vi bản 0.1
- Gửi thông báo tự động cho phụ huynh (Zalo / SMS / email) — GĐ2 (bản 0.1 có mẫu tin để sao chép gửi tay).
- Cổng phụ huynh / học viên tự xem lịch, điểm, học phí — GĐ3.
- Hóa đơn điện tử, kết nối ngân hàng tự xác nhận chuyển khoản — để sau.
- Học trực tuyến (lớp online, bài tập online) — ngoài phạm vi.

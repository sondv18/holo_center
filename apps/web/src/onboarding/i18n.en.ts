// SPDX-License-Identifier: GPL-3.0-or-later
// Bản dịch tiếng Anh của module Hướng dẫn. Khóa = câu tiếng Việt gốc (như packages/shared/src/i18n/en).
// Để riêng trong module để chép sang app HOLO khác chỉ cần chép cả thư mục onboarding/.
const en: Record<string, string> = {
  // Giao diện chung
  'Hướng dẫn': 'Guide',
  'Hướng dẫn màn này': 'Guide for this screen',
  'Tiếp': 'Next',
  'Trước': 'Back',
  'Xong': 'Done',
  'Đóng': 'Close',
  'Bước {current}/{total}': 'Step {current}/{total}',
  'Xem': 'Start',
  'Xem lại': 'Replay',
  'Đã xem': 'Viewed',
  'Có cập nhật': 'Updated',
  'Mới': 'New',
  'Tất cả hướng dẫn': 'All guides',
  'Hướng dẫn từng bước': 'Step-by-step guides',
  'Bấm "Xem" để được chỉ từng bước ngay trên màn hình. Chỉ liệt kê các màn tài khoản của bạn được dùng.':
    'Click "Start" for an on-screen walkthrough. Only screens your account can use are listed.',
  'Hiện lại hướng dẫn cho người mới': 'Show beginner guides again',
  'Đã bật lại hướng dẫn cho người mới.': 'Beginner guides are back on.',
  'Bật hướng dẫn và mẹo trên màn hình': 'Show on-screen guides and tips',
  'Tắt thì không tự hiện hướng dẫn, ẩn nút ❓ và danh sách việc cần làm. Lưu riêng trên máy này cho tài khoản của bạn.':
    'When off, guides no longer start on their own and the ❓ button and to-do list are hidden. Saved on this device for your account.',
  'Hướng dẫn đang tắt. Bật lại để dùng nút ❓ và danh sách việc cần làm.': 'Guides are turned off. Turn them on to use the ❓ button and the to-do list.',
  'Hướng dẫn đã bị tắt khi đóng gói phần mềm.': 'Guides were disabled when this build was made.',
  'Hướng dẫn nhanh (văn bản)': 'Quick guide (text)',
  'Bản hướng dẫn dạng chữ hiện có bằng tiếng Việt.': 'The text guide is currently available in Vietnamese only.',
  'Không mở được hướng dẫn trên màn này.': 'Could not open the guide on this screen.',
  'Màn này chưa có hướng dẫn từng bước. Xem tất cả hướng dẫn?': 'This screen has no walkthrough yet. See all guides?',
  // Checklist
  'Việc cần làm để bắt đầu': 'Getting started',
  'Bấm một việc để được hướng dẫn từng bước.': 'Click a task for a step-by-step walkthrough.',
  '{done}/{total} việc': '{done}/{total} tasks',
  'Thu gọn': 'Collapse',
  'Mở rộng': 'Expand',
  'Ẩn': 'Hide',
  'Hiện danh sách việc cần làm': 'Show the to-do list',
  'Đã ẩn danh sách việc cần làm. Mở lại ở trang Hướng dẫn.': 'To-do list hidden. Reopen it from the Guide page.',
  'Tuyệt vời! Bạn đã hoàn thành các bước bắt đầu.': 'Great! You have finished getting started.',
  'Điền thông tin trung tâm': 'Fill in center details',
  'Tạo khóa học đầu tiên': 'Create your first course',
  'Mở lớp đầu tiên': 'Open your first class',
  'Ghi danh học viên vào lớp': 'Enroll a student in a class',
  'Điểm danh buổi học đầu tiên': 'Take attendance for the first session',
  'Thu học phí đầu tiên': 'Collect the first tuition payment',
  // Tour: Chào mừng
  'Chào mừng đến HOLO Center': 'Welcome to HOLO Center',
  'Làm quen menu, ngôn ngữ và danh sách việc cần làm.': 'Get to know the menu, languages and the to-do list.',
  'Hướng dẫn sẽ đi lần lượt qua các màn chính của trung tâm. Bấm "Tiếp" để xem, "Bỏ qua" để dừng; mở lại và tiếp tục bất cứ lúc nào ở mục Hướng dẫn.':
    'This guide walks through the main screens of your center. Click "Next" to continue, "Skip" to stop; reopen and continue anytime from Guide.',
  'Menu chính': 'Main menu',
  'Lịch học, lớp, học viên, học phí, tiền công... Bạn chỉ thấy các màn mà tài khoản được phép dùng; giáo viên chỉ thấy lịch dạy và tiền công của mình.':
    'Schedule, classes, students, tuition, teacher pay... You only see the screens your account may use; teachers see only their own schedule and pay.',
  'Tiếng Việt / English': 'Vietnamese / English',
  'Đổi ngôn ngữ giao diện ngay tại đây. Lưu riêng trên từng máy.': 'Switch the interface language here. Saved separately on each device.',
  'Danh sách 6 việc tự đánh dấu khi bạn làm xong (tính từ dữ liệu của trung tâm). Bấm một việc để được hướng dẫn từng bước.':
    'Six tasks that tick themselves off when done (based on your center data). Click a task for a step-by-step walkthrough.',
  'Cần trợ giúp?': 'Need help?',
  'Nút ❓ ở góc màn hình mở hướng dẫn từ màn đang xem đến hết, hoặc chỉ màn đó. Trang Hướng dẫn trong menu cho xem lại toàn bộ hoặc tiếp tục từ chỗ dừng.':
    'The ❓ button in the corner runs the guide from the current screen to the end, or just this screen. The Guide page in the menu replays everything or continues where you left off.',
  // Tour: Cài đặt trung tâm
  'Thông tin trung tâm': 'Center details',
  'Cài đặt trung tâm': 'Center settings',
  'Tên, địa chỉ, số điện thoại, chính sách học phí, tài khoản nhận chuyển khoản.': 'Name, address, phone, tuition policy, bank account for transfers.',
  'Điền tên, địa chỉ, số điện thoại. Các thông tin này hiện trên giao diện và in trên phiếu thu.':
    'Fill in the name, address and phone number. They appear in the app and on printed receipts.',
  'Chính sách học phí và điểm danh': 'Tuition and attendance policy',
  'Vắng không phép có trừ buổi không, tỷ lệ hoàn khi thôi học, mức giảm giá tối đa của giáo vụ / thu ngân và các ngày nghỉ lễ khi sinh lịch.':
    'Whether unexcused absences use up a session, the refund rate on withdrawal, the maximum discount for academic staff / cashiers, and holidays skipped when generating schedules.',
  'Tài khoản nhận chuyển khoản': 'Bank account for transfers',
  'Chọn ngân hàng và số tài khoản để phiếu thu hiện mã VietQR: phụ huynh quét là chuyển đúng số tiền.':
    'Choose the bank and account number so receipts show a VietQR code: parents scan it and transfer the exact amount.',
  'Lưu thay đổi': 'Save changes',
  'Bấm "Lưu thay đổi" sau khi sửa. Việc này trong danh sách tự đánh dấu xong khi đã có số điện thoại hoặc địa chỉ.':
    'Click "Save changes" after editing. This task ticks itself off once a phone number or address is set.',
  // Tour: Khóa học và phòng
  'Khóa học và phòng': 'Courses and rooms',
  'Khóa học & phòng': 'Courses & rooms',
  'Khai báo khóa học (số buổi, học phí), phòng học và chi nhánh.': 'Set up courses (sessions, tuition), classrooms and branches.',
  'Khóa học, phòng học, chi nhánh': 'Courses, rooms, branches',
  'Ba thẻ để khai báo khóa học (số buổi, thời lượng, học phí trọn khóa / theo tháng / theo buổi), phòng học (sức chứa) và chi nhánh.':
    'Three tabs to set up courses (sessions, length, tuition per course / month / session), classrooms (capacity) and branches.',
  'Thêm mới': 'Add new',
  'Bấm "+ Thêm" để tạo khóa học, phòng hoặc chi nhánh theo thẻ đang mở. Giáo viên thêm ở mục Nhân sự.':
    'Click "+ Add" to create a course, room or branch for the open tab. Teachers are added under Staff.',
  'Danh sách': 'List',
  'Bấm vào một dòng để sửa. Khóa học ngừng dùng thì tắt thay vì xóa, lịch sử lớp cũ vẫn giữ nguyên.':
    'Click a row to edit. Turn off a course you no longer run instead of deleting it; past classes stay intact.',
  // Tour: Lớp học
  'Lớp học': 'Classes',
  'Mở lớp, sinh lịch theo tuần, ghi danh học viên vào lớp.': 'Open classes, generate weekly schedules, enroll students.',
  'Mở lớp mới': 'Open a new class',
  'Chọn khóa học, phòng, giáo viên, ngày khai giảng và các buổi trong tuần. Phần mềm sinh lịch cả khóa, bỏ qua ngày lễ và chặn trùng phòng, trùng giáo viên.':
    'Choose the course, room, teacher, start date and weekly slots. The app generates the whole schedule, skips holidays and blocks room or teacher clashes.',
  'Tìm và lọc lớp': 'Find and filter classes',
  'Tìm theo mã lớp, tên, giáo viên; lọc theo trạng thái và khóa học.': 'Search by class code, name or teacher; filter by status and course.',
  'Chi tiết lớp': 'Class details',
  'Bấm vào một lớp để ghi danh học viên, xem buổi học, đổi lịch, thêm buổi, bảo lưu, chuyển lớp hoặc thôi học.':
    'Click a class to enroll students, view sessions, reschedule, add sessions, pause, transfer or withdraw students.',
  // Tour: Học viên
  'Học viên': 'Students',
  'Hồ sơ học viên và phụ huynh, ghi danh, thu tiền.': 'Student and parent records, enrollment, payments.',
  'Thêm học viên': 'Add a student',
  'Thêm học viên tiềm năng ngay khi phụ huynh hỏi thông tin: tên, phụ huynh, số điện thoại, nguồn biết đến.':
    'Add a prospective student as soon as a parent enquires: name, parent, phone, how they heard of you.',
  'Tìm học viên': 'Find a student',
  'Tìm theo tên, mã hoặc số điện thoại; lọc theo trạng thái (tiềm năng, đang học, ngừng học).':
    'Search by name, code or phone; filter by status (prospect, studying, stopped).',
  'Hồ sơ học viên': 'Student record',
  'Bấm vào một học viên để ghi danh vào lớp, thu tiền (có mã VietQR), xem điểm danh, kết quả kiểm tra và công nợ.':
    'Click a student to enroll them in a class, collect payment (with VietQR), and see attendance, test results and balance.',
  // Tour: Lịch học và điểm danh
  'Lịch học và điểm danh': 'Schedule and attendance',
  'Lịch học & điểm danh': 'Schedule & attendance',
  'Xem buổi học trong tuần, điểm danh, ghi nội dung bài, xếp học bù.': 'See the week\'s sessions, take attendance, log lessons, arrange make-ups.',
  'Chọn tuần': 'Pick a week',
  'Xem tuần trước, tuần sau hoặc quay về tuần này. Ngày hôm nay có viền màu.': 'Go to the previous or next week, or back to this week. Today has a colored border.',
  'Lọc theo giáo viên, phòng': 'Filter by teacher or room',
  'Xem lịch của một giáo viên hoặc một phòng; bật "Hiện buổi đã hủy" khi cần.': 'See one teacher\'s or one room\'s schedule; tick "Show cancelled sessions" when needed.',
  'Điểm danh một buổi': 'Take attendance',
  'Bấm vào buổi học: chọn có mặt, muộn, vắng có phép, vắng không phép cho từng học viên, ghi nội dung bài và bài tập rồi "Lưu điểm danh". Số buổi còn lại tự trừ.':
    'Click a session: mark each student present, late, excused or unexcused, log the lesson and homework, then "Save attendance". Remaining sessions update automatically.',
  'Lịch trong tuần': 'This week\'s schedule',
  'Buổi xanh lá đã điểm danh, buổi màu chủ đạo chưa dạy, buổi đỏ đã hủy. Học viên vắng có phép được xếp học bù vào buổi của lớp khác cùng khóa.':
    'Green sessions are done, accent-colored ones are upcoming, red ones are cancelled. Students with an excused absence can make it up in another class of the same course.',
  // Tour: Học phí
  'Học phí và công nợ': 'Tuition and balances',
  'Học phí': 'Tuition',
  'Công nợ từng học viên, phiếu thu / phiếu chi, lập học phí tháng.': 'Each student\'s balance, receipts / refunds, monthly tuition.',
  'Công nợ, phiếu thu, học phí tháng': 'Balances, receipts, monthly tuition',
  'Công nợ: ai còn nợ bao nhiêu. Phiếu thu, phiếu chi: in lại, hủy có lý do. Lập học phí tháng: tạo khoản phải thu cho các lớp học theo tháng.':
    'Balances: who owes how much. Receipts and refunds: reprint, void with a reason. Monthly tuition: create charges for monthly-billed classes.',
  'Ai còn nợ': 'Who still owes',
  'Tìm học viên, xem tổng nợ. Thu tiền ở hồ sơ học viên (nút "Thu tiền"): tiền mặt, chuyển khoản VietQR hoặc thẻ, in phiếu 58/80 mm.':
    'Find a student and see the total owed. Collect payment from the student record ("Collect" button): cash, VietQR transfer or card, with 58/80 mm receipts.',
  'Xuất Excel': 'Export to Excel',
  'Tải danh sách công nợ về máy để gọi nhắc phụ huynh hoặc gửi kế toán.': 'Download the balance list to remind parents or send to your accountant.',
  // Tour: Nhân sự
  'Nhân sự': 'Staff',
  'Giáo viên và đơn giá dạy, lương cứng, tài khoản đăng nhập theo vai trò.': 'Teachers and teaching rates, base salaries, role-based sign-in accounts.',
  'Thêm nhân sự': 'Add staff',
  'Thêm giáo viên kèm đơn giá dạy theo buổi hoặc theo giờ để mở lớp và tính tiền công. Quản lý, giáo vụ, thu ngân cũng khai ở đây để lưu số điện thoại, lương cứng.':
    'Add teachers with a per-session or hourly rate so you can assign classes and calculate pay. Managers, academic staff and cashiers are added here too, to keep their phone numbers and base salaries.',
  'Danh sách nhân sự': 'Staff list',
  'Bấm vào một người để sửa đơn giá, lương cứng (chọn ngày áp dụng khi đổi mức) hoặc tạo tài khoản đăng nhập. Chỉ tạo tài khoản khi người đó cần dùng phần mềm; giáo viên đăng nhập để xem lịch dạy, điểm danh và tiền công của mình.':
    'Click a person to change their rate, base salary (pick an effective date when it changes) or create a sign-in account. Only create an account if they need the software; teachers sign in to see their schedule, take attendance and check their own pay.',
  'Người nghỉ việc': 'Staff who leave',
  'Người nghỉ việc thì bỏ chọn Đang làm thay vì xóa: lịch sử lớp, điểm danh và tiền công vẫn giữ, tài khoản tự khóa đăng nhập.':
    'When someone leaves, untick Working instead of deleting them: class, attendance and pay history are kept and their account can no longer sign in.',
  // Tour: Thu chi
  'Thu chi và kiểm két': 'Cash book and till count',
  'Thu chi': 'Cash book',
  'Sổ quỹ tiền mặt theo ngày, phiếu thu chi khác, kiểm két cuối ngày.': 'Daily cash book, other income and expenses, end-of-day till count.',
  'Sổ quỹ tiền mặt': 'Cash book',
  'Tiền mặt của phiếu thu học phí và phiếu chi hoàn phí tự vào sổ. Tồn đầu lấy từ lần kiểm két trước, cộng thu, trừ chi ra tồn cuối dự kiến. Dòng dưới cùng là tiền chuyển khoản, thẻ trong ngày để đối chiếu sao kê.':
    'Cash from tuition receipts and refunds is recorded automatically. Opening balance comes from the last till count; add income, subtract expenses to get the expected closing balance. The bottom line shows the day\'s transfers and card payments to match against your bank statement.',
  'Chọn ngày': 'Pick a day',
  'Mặc định là hôm nay. Chọn ngày khác để xem lại sổ quỹ và phiếu thu chi của ngày đó.': 'Today by default. Pick another day to review its cash book and entries.',
  'Phiếu thu, phiếu chi khác': 'Other income and expenses',
  'Ghi các khoản ngoài học phí: bán giáo trình, tiền điện nước, văn phòng phẩm, thuê mặt bằng, ứng lương bằng tiền mặt. Chọn nhóm có sẵn hoặc gõ nhóm khác.':
    'Record anything besides tuition: textbook sales, utilities, stationery, rent, cash salary advances. Pick a preset group or type your own.',
  'Kiểm két cuối ngày': 'End-of-day till count',
  'Đếm tiền mặt thật trong két và nhập vào, phần mềm báo khớp, thừa hay thiếu so với sổ. Số đếm được là tồn đầu của ngày hôm sau.':
    'Count the actual cash in the till and enter it; the software shows whether it matches, is over or short against the book. The counted amount becomes the next day\'s opening balance.',
  'Phiếu thu chi trong ngày': 'Today\'s entries',
  'Các phiếu đã ghi trong ngày, có người ghi và cách trả. Ghi nhầm thì xóa và ghi lại.': 'Entries recorded for the day, with who recorded them and the payment method. Delete and re-enter a mistake.',
  // Tour: Tiền công
  'Tiền công': 'Teacher pay',
  'Tiền dạy theo buổi đã điểm danh, lương cứng, thưởng, phạt, tạm ứng, chốt kỳ.': 'Teaching pay from attended sessions, base salary, bonuses, penalties, advances, closing a period.',
  'Chọn kỳ': 'Pick a period',
  'Chọn tháng này, tháng trước hoặc khoảng ngày tùy ý để xem tiền công.': 'Choose this month, last month or any date range to see pay.',
  'Tiền công từng người': 'Pay per person',
  'Còn nhận = tiền dạy + lương cứng + thưởng − phạt − tạm ứng. Tiền dạy tính theo buổi đã điểm danh với đơn giá lúc dạy; lương cứng chia theo số ngày của kỳ. Giáo viên chỉ thấy dòng của mình.':
    'Net pay = teaching pay + base salary + bonuses − penalties − advances. Teaching pay counts attended sessions at the rate in effect when taught; base salary is prorated by the days in the period. Teachers only see their own row.',
  'Điều chỉnh, in, xuất Excel': 'Adjust, print, export',
  'Quản lý ghi thưởng, phạt, tạm ứng cho từng người. In bảng hoặc tải Excel để trả lương. Cuối kỳ chủ trung tâm bấm Chốt kỳ: điểm danh, lịch học và các khoản trong kỳ không sửa được nữa, muốn sửa phải mở chốt có lý do.':
    'Managers record bonuses, penalties and advances per person. Print the table or download Excel to pay staff. At period end the owner clicks Close period: attendance, schedules and items in the period are locked; reopening requires a reason.',
  'Khoản điều chỉnh trong kỳ': 'Adjustments this period',
  'Danh sách thưởng, phạt, tạm ứng đã ghi, có ngày và người ghi. Xóa được khi kỳ chưa chốt.': 'Bonuses, penalties and advances recorded, with date and who recorded them. Can be deleted while the period is open.',
  // Tour: Báo cáo
  'Báo cáo': 'Reports',
  'Thực thu, ghi danh mới, chuyên cần, công nợ; in và xuất Excel.': 'Collections, new enrollments, attendance, balances; print and export to Excel.',
  'Chọn kỳ báo cáo': 'Pick a period',
  'Hôm nay, tuần này, tháng này, tháng trước hoặc khoảng ngày tùy ý.': 'Today, this week, this month, last month or any date range.',
  'Số liệu chính': 'Key figures',
  'Đã thu, ghi danh mới, chuyên cần, công nợ hiện tại. Bên dưới là thực thu theo ngày, sĩ số theo lớp và số buổi dạy của giáo viên.':
    'Collected, new enrollments, attendance, current balances. Below: daily collections, class sizes and teachers\' sessions.',
  'In và xuất Excel': 'Print and export',
  'In báo cáo hoặc tải file Excel để lưu trữ, gửi kế toán.': 'Print the report or download an Excel file to keep or send to your accountant.',
  'Có gì mới': "What's new",
  // Hành trình
  'Hướng dẫn đầy đủ': 'Complete walkthrough',
  'Đi lần lượt qua các màn chính, từ chuẩn bị trung tâm, mở lớp, ghi danh tới điểm danh, thu học phí và xem báo cáo.':
    'Goes through the main screens in order: setting up your center, opening classes, enrolling, taking attendance, collecting tuition and reading reports.',
  'Tổng quan': 'Overview',
  'Tiếp: {screen} →': 'Next: {screen} →',
  'Màn {screen}/{screens} · Bước {current}/{total}': 'Screen {screen}/{screens} · Step {current}/{total}',
  'Bỏ qua': 'Skip',
  'Dừng hướng dẫn': 'Stop the guide',
  'Xem toàn bộ từ đầu': 'Start from the beginning',
  'Tiếp tục từ chỗ dừng': 'Continue where you left off',
  'Đang dừng ở: {screen}': 'Stopped at: {screen}',
  'Từ màn này đến hết': 'From this screen to the end',
  'Chỉ màn này': 'This screen only',
  'Hướng dẫn theo từng màn': 'Guides by screen',
  'Xem lại một màn riêng lẻ.': 'Replay a single screen.',
  'Chạy liền mạch qua {n} màn; màn tài khoản của bạn không dùng sẽ tự bỏ qua.': 'Runs through {n} screens in one go; screens your account cannot use are skipped.',
};

export default en;

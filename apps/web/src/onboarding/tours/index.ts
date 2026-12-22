// SPDX-License-Identifier: GPL-3.0-or-later
// Nội dung các tour của HOLO Center. Chỉ là dữ liệu: câu tiếng Việt gốc (dịch ở ../i18n.ts) + tên data-tour.
// Thêm tour mới: viết một TourDef, thêm vào TOURS, gắn data-tour="..." vào JSX của màn tương ứng,
// thêm bản dịch tiếng Anh vào ../i18n.en.ts. onboarding.test.ts tự kiểm tra selector có trong mã nguồn.
// Quyền (perms) lấy theo menu ở components/Layout.tsx và ROLE_PERMISSIONS ở packages/shared/src/roles.ts.
import type { ChecklistItemDef, JourneyDef, TourDef } from '../types.ts';

const welcome: TourDef = {
  id: 'welcome',
  title: 'Chào mừng đến HOLO Center',
  screen: 'Tổng quan',
  summary: 'Làm quen menu, ngôn ngữ và danh sách việc cần làm.',
  routes: ['/dashboard'],
  steps: [
    {
      route: '/dashboard',
      title: 'Chào mừng đến HOLO Center',
      body: 'Hướng dẫn sẽ đi lần lượt qua các màn chính của trung tâm. Bấm "Tiếp" để xem, "Bỏ qua" để dừng; mở lại và tiếp tục bất cứ lúc nào ở mục Hướng dẫn.',
    },
    {
      target: ['nav-main', 'nav-mobile-menu'],
      title: 'Menu chính',
      body: 'Lịch học, lớp, học viên, học phí, tiền công... Bạn chỉ thấy các màn mà tài khoản được phép dùng; giáo viên chỉ thấy lịch dạy và tiền công của mình.',
      side: 'right',
    },
    {
      target: 'lang-switch',
      optional: true,
      title: 'Tiếng Việt / English',
      body: 'Đổi ngôn ngữ giao diện ngay tại đây. Lưu riêng trên từng máy.',
      side: 'top',
    },
    {
      target: 'onb-checklist',
      route: '/dashboard',
      optional: true,
      title: 'Việc cần làm để bắt đầu',
      body: 'Danh sách 6 việc tự đánh dấu khi bạn làm xong (tính từ dữ liệu của trung tâm). Bấm một việc để được hướng dẫn từng bước.',
      side: 'bottom',
    },
    {
      target: 'onb-help',
      title: 'Cần trợ giúp?',
      body: 'Nút ❓ ở góc màn hình mở hướng dẫn từ màn đang xem đến hết, hoặc chỉ màn đó. Trang Hướng dẫn trong menu cho xem lại toàn bộ hoặc tiếp tục từ chỗ dừng.',
      side: 'left',
    },
  ],
};

const centerInfo: TourDef = {
  id: 'center-info',
  title: 'Thông tin trung tâm',
  screen: 'Cài đặt trung tâm',
  summary: 'Tên, địa chỉ, số điện thoại, chính sách học phí, tài khoản nhận chuyển khoản.',
  routes: ['/settings'],
  perms: ['settings.manage'],
  steps: [
    {
      target: 'settings-shop',
      route: '/settings',
      title: 'Thông tin trung tâm',
      body: 'Điền tên, địa chỉ, số điện thoại. Các thông tin này hiện trên giao diện và in trên phiếu thu.',
      side: 'bottom',
    },
    {
      target: 'settings-policy',
      optional: true,
      title: 'Chính sách học phí và điểm danh',
      body: 'Vắng không phép có trừ buổi không, tỷ lệ hoàn khi thôi học, mức giảm giá tối đa của giáo vụ / thu ngân và các ngày nghỉ lễ khi sinh lịch.',
      side: 'top',
    },
    {
      target: 'settings-bank',
      optional: true,
      title: 'Tài khoản nhận chuyển khoản',
      body: 'Chọn ngân hàng và số tài khoản để phiếu thu hiện mã VietQR: phụ huynh quét là chuyển đúng số tiền.',
      side: 'top',
    },
    {
      target: 'settings-save',
      title: 'Lưu thay đổi',
      body: 'Bấm "Lưu thay đổi" sau khi sửa. Việc này trong danh sách tự đánh dấu xong khi đã có số điện thoại hoặc địa chỉ.',
      side: 'bottom',
    },
  ],
};

const catalog: TourDef = {
  id: 'catalog',
  title: 'Khóa học và phòng',
  screen: 'Khóa học & phòng',
  summary: 'Khai báo khóa học (số buổi, học phí), phòng học và chi nhánh.',
  routes: ['/catalog'],
  perms: ['catalog.manage'],
  steps: [
    {
      target: 'catalog-tabs',
      route: '/catalog',
      title: 'Khóa học, phòng học, chi nhánh',
      body: 'Ba thẻ để khai báo khóa học (số buổi, thời lượng, học phí trọn khóa / theo tháng / theo buổi), phòng học (sức chứa) và chi nhánh.',
      side: 'bottom',
    },
    {
      target: 'catalog-add',
      title: 'Thêm mới',
      body: 'Bấm "+ Thêm" để tạo khóa học, phòng hoặc chi nhánh theo thẻ đang mở. Giáo viên thêm ở mục Nhân sự.',
      side: 'bottom',
    },
    {
      target: 'catalog-list',
      optional: true,
      title: 'Danh sách',
      body: 'Bấm vào một dòng để sửa. Khóa học ngừng dùng thì tắt thay vì xóa, lịch sử lớp cũ vẫn giữ nguyên.',
      side: 'top',
    },
  ],
};

const staff: TourDef = {
  id: 'staff',
  title: 'Nhân sự',
  screen: 'Nhân sự',
  summary: 'Giáo viên và đơn giá dạy, lương cứng, tài khoản đăng nhập theo vai trò.',
  routes: ['/staff'],
  perms: ['catalog.manage'],
  steps: [
    {
      target: 'staff-add',
      route: '/staff',
      title: 'Thêm nhân sự',
      body: 'Thêm giáo viên kèm đơn giá dạy theo buổi hoặc theo giờ để mở lớp và tính tiền công. Quản lý, giáo vụ, thu ngân cũng khai ở đây để lưu số điện thoại, lương cứng.',
      side: 'left',
    },
    {
      target: 'staff-list',
      title: 'Danh sách nhân sự',
      body: 'Bấm vào một người để sửa đơn giá, lương cứng (chọn ngày áp dụng khi đổi mức) hoặc tạo tài khoản đăng nhập. Chỉ tạo tài khoản khi người đó cần dùng phần mềm; giáo viên đăng nhập để xem lịch dạy, điểm danh và tiền công của mình.',
      side: 'top',
    },
    {
      target: 'staff-list',
      title: 'Người nghỉ việc',
      body: 'Người nghỉ việc thì bỏ chọn Đang làm thay vì xóa: lịch sử lớp, điểm danh và tiền công vẫn giữ, tài khoản tự khóa đăng nhập.',
      side: 'top',
    },
  ],
};

const classes: TourDef = {
  id: 'classes',
  title: 'Lớp học',
  screen: 'Lớp học',
  summary: 'Mở lớp, sinh lịch theo tuần, ghi danh học viên vào lớp.',
  routes: ['/classes'],
  perms: ['class.manage'],
  steps: [
    {
      target: 'classes-new',
      route: '/classes',
      title: 'Mở lớp mới',
      body: 'Chọn khóa học, phòng, giáo viên, ngày khai giảng và các buổi trong tuần. Phần mềm sinh lịch cả khóa, bỏ qua ngày lễ và chặn trùng phòng, trùng giáo viên.',
      side: 'bottom',
    },
    {
      target: 'classes-filter',
      title: 'Tìm và lọc lớp',
      body: 'Tìm theo mã lớp, tên, giáo viên; lọc theo trạng thái và khóa học.',
      side: 'bottom',
    },
    {
      target: 'classes-list',
      optional: true,
      title: 'Chi tiết lớp',
      body: 'Bấm vào một lớp để ghi danh học viên, xem buổi học, đổi lịch, thêm buổi, bảo lưu, chuyển lớp hoặc thôi học.',
      side: 'top',
    },
  ],
};

const students: TourDef = {
  id: 'students',
  title: 'Học viên',
  screen: 'Học viên',
  summary: 'Hồ sơ học viên và phụ huynh, ghi danh, thu tiền.',
  routes: ['/students'],
  perms: ['student.view'],
  steps: [
    {
      target: 'students-add',
      route: '/students',
      optional: true,
      title: 'Thêm học viên',
      body: 'Thêm học viên tiềm năng ngay khi phụ huynh hỏi thông tin: tên, phụ huynh, số điện thoại, nguồn biết đến.',
      side: 'bottom',
    },
    {
      target: 'students-filter',
      route: '/students',
      title: 'Tìm học viên',
      body: 'Tìm theo tên, mã hoặc số điện thoại; lọc theo trạng thái (tiềm năng, đang học, ngừng học).',
      side: 'bottom',
    },
    {
      target: 'students-list',
      optional: true,
      title: 'Hồ sơ học viên',
      body: 'Bấm vào một học viên để ghi danh vào lớp, thu tiền (có mã VietQR), xem điểm danh, kết quả kiểm tra và công nợ.',
      side: 'top',
    },
  ],
};

const schedule: TourDef = {
  id: 'schedule',
  title: 'Lịch học và điểm danh',
  screen: 'Lịch học & điểm danh',
  summary: 'Xem buổi học trong tuần, điểm danh, ghi nội dung bài, xếp học bù.',
  routes: ['/schedule'],
  perms: ['class.view'],
  steps: [
    {
      target: 'schedule-week',
      route: '/schedule',
      title: 'Chọn tuần',
      body: 'Xem tuần trước, tuần sau hoặc quay về tuần này. Ngày hôm nay có viền màu.',
      side: 'bottom',
    },
    {
      target: 'schedule-filter',
      optional: true,
      title: 'Lọc theo giáo viên, phòng',
      body: 'Xem lịch của một giáo viên hoặc một phòng; bật "Hiện buổi đã hủy" khi cần.',
      side: 'bottom',
    },
    {
      target: 'schedule-session',
      optional: true,
      title: 'Điểm danh một buổi',
      body: 'Bấm vào buổi học: chọn có mặt, muộn, vắng có phép, vắng không phép cho từng học viên, ghi nội dung bài và bài tập rồi "Lưu điểm danh". Số buổi còn lại tự trừ.',
      side: 'right',
    },
    {
      target: 'schedule-grid',
      title: 'Lịch trong tuần',
      body: 'Buổi xanh lá đã điểm danh, buổi màu chủ đạo chưa dạy, buổi đỏ đã hủy. Học viên vắng có phép được xếp học bù vào buổi của lớp khác cùng khóa.',
      side: 'top',
    },
  ],
};

const fees: TourDef = {
  id: 'fees',
  title: 'Học phí và công nợ',
  screen: 'Học phí',
  summary: 'Công nợ từng học viên, phiếu thu / phiếu chi, lập học phí tháng.',
  routes: ['/fees'],
  perms: ['fee.view'],
  steps: [
    {
      target: 'fees-tabs',
      route: '/fees',
      title: 'Công nợ, phiếu thu, học phí tháng',
      body: 'Công nợ: ai còn nợ bao nhiêu. Phiếu thu, phiếu chi: in lại, hủy có lý do. Lập học phí tháng: tạo khoản phải thu cho các lớp học theo tháng.',
      side: 'bottom',
    },
    {
      target: 'fees-debts',
      title: 'Ai còn nợ',
      body: 'Tìm học viên, xem tổng nợ. Thu tiền ở hồ sơ học viên (nút "Thu tiền"): tiền mặt, chuyển khoản VietQR hoặc thẻ, in phiếu 58/80 mm.',
      side: 'bottom',
    },
    {
      target: 'fees-export',
      title: 'Xuất Excel',
      body: 'Tải danh sách công nợ về máy để gọi nhắc phụ huynh hoặc gửi kế toán.',
      side: 'left',
    },
  ],
};

const cash: TourDef = {
  id: 'cash',
  title: 'Thu chi và kiểm két',
  screen: 'Thu chi',
  summary: 'Sổ quỹ tiền mặt theo ngày, phiếu thu chi khác, kiểm két cuối ngày.',
  routes: ['/cash'],
  perms: ['cash.manage'],
  steps: [
    {
      target: 'cash-book',
      route: '/cash',
      title: 'Sổ quỹ tiền mặt',
      body: 'Tiền mặt của phiếu thu học phí và phiếu chi hoàn phí tự vào sổ. Tồn đầu lấy từ lần kiểm két trước, cộng thu, trừ chi ra tồn cuối dự kiến. Dòng dưới cùng là tiền chuyển khoản, thẻ trong ngày để đối chiếu sao kê.',
      side: 'right',
    },
    {
      target: 'cash-day',
      title: 'Chọn ngày',
      body: 'Mặc định là hôm nay. Chọn ngày khác để xem lại sổ quỹ và phiếu thu chi của ngày đó.',
      side: 'bottom',
    },
    {
      target: 'cash-entry',
      title: 'Phiếu thu, phiếu chi khác',
      body: 'Ghi các khoản ngoài học phí: bán giáo trình, tiền điện nước, văn phòng phẩm, thuê mặt bằng, ứng lương bằng tiền mặt. Chọn nhóm có sẵn hoặc gõ nhóm khác.',
      side: 'bottom',
    },
    {
      target: 'cash-count',
      title: 'Kiểm két cuối ngày',
      body: 'Đếm tiền mặt thật trong két và nhập vào, phần mềm báo khớp, thừa hay thiếu so với sổ. Số đếm được là tồn đầu của ngày hôm sau.',
      side: 'bottom',
    },
    {
      target: 'cash-entries',
      title: 'Phiếu thu chi trong ngày',
      body: 'Các phiếu đã ghi trong ngày, có người ghi và cách trả. Ghi nhầm thì xóa và ghi lại.',
      side: 'top',
    },
  ],
};

const payroll: TourDef = {
  id: 'payroll',
  title: 'Tiền công',
  screen: 'Tiền công',
  summary: 'Tiền dạy theo buổi đã điểm danh, lương cứng, thưởng, phạt, tạm ứng, chốt kỳ.',
  routes: ['/payroll'],
  steps: [
    {
      target: 'payroll-period',
      route: '/payroll',
      title: 'Chọn kỳ',
      body: 'Chọn tháng này, tháng trước hoặc khoảng ngày tùy ý để xem tiền công.',
      side: 'bottom',
    },
    {
      target: 'payroll-table',
      optional: true,
      title: 'Tiền công từng người',
      body: 'Còn nhận = tiền dạy + lương cứng + thưởng − phạt − tạm ứng. Tiền dạy tính theo buổi đã điểm danh với đơn giá lúc dạy; lương cứng chia theo số ngày của kỳ. Giáo viên chỉ thấy dòng của mình.',
      side: 'top',
    },
    {
      target: 'payroll-actions',
      title: 'Điều chỉnh, in, xuất Excel',
      body: 'Quản lý ghi thưởng, phạt, tạm ứng cho từng người. In bảng hoặc tải Excel để trả lương. Cuối kỳ chủ trung tâm bấm Chốt kỳ: điểm danh, lịch học và các khoản trong kỳ không sửa được nữa, muốn sửa phải mở chốt có lý do.',
      side: 'bottom',
    },
    {
      target: 'payroll-items',
      optional: true,
      title: 'Khoản điều chỉnh trong kỳ',
      body: 'Danh sách thưởng, phạt, tạm ứng đã ghi, có ngày và người ghi. Xóa được khi kỳ chưa chốt.',
      side: 'top',
    },
  ],
};

const reports: TourDef = {
  id: 'reports',
  title: 'Báo cáo',
  screen: 'Báo cáo',
  summary: 'Thực thu, ghi danh mới, chuyên cần, công nợ; in và xuất Excel.',
  routes: ['/dashboard'],
  perms: ['report.view'],
  steps: [
    {
      target: 'reports-filter',
      route: '/dashboard',
      title: 'Chọn kỳ báo cáo',
      body: 'Hôm nay, tuần này, tháng này, tháng trước hoặc khoảng ngày tùy ý.',
      side: 'bottom',
    },
    {
      target: 'reports-stats',
      optional: true,
      title: 'Số liệu chính',
      body: 'Đã thu, ghi danh mới, chuyên cần, công nợ hiện tại. Bên dưới là thực thu theo ngày, sĩ số theo lớp và số buổi dạy của giáo viên.',
      side: 'bottom',
    },
    {
      target: 'reports-export',
      title: 'In và xuất Excel',
      body: 'In báo cáo hoặc tải file Excel để lưu trữ, gửi kế toán.',
      side: 'left',
    },
  ],
};

export const TOURS: TourDef[] = [welcome, centerInfo, catalog, staff, classes, students, schedule, fees, cash, payroll, reports];

/**
 * Hành trình đầy đủ theo thứ tự nghiệp vụ trung tâm: chuẩn bị (thông tin, khóa học, phòng, nhân sự) → mở lớp → học viên, ghi danh
 * → lịch học, điểm danh → học phí → thu chi → tiền công → báo cáo. Màn người dùng không có quyền thì tự bỏ qua (giáo viên: Tổng quan → Lịch học → Tiền công).
 */
export const FULL_JOURNEY: JourneyDef = {
  id: 'journey-full',
  title: 'Hướng dẫn đầy đủ',
  summary: 'Đi lần lượt qua các màn chính, từ chuẩn bị trung tâm, mở lớp, ghi danh tới điểm danh, thu học phí và xem báo cáo.',
  tourIds: ['welcome', 'center-info', 'catalog', 'staff', 'classes', 'students', 'schedule', 'fees', 'cash', 'payroll', 'reports'],
  autoStartRoles: ['owner'],
};
export const JOURNEYS: JourneyDef[] = [FULL_JOURNEY];

/** Checklist người mới (chỉ hiện cho chủ trung tâm, xem CHECKLIST_PERM). Mọi việc tính từ dữ liệu thật (facts.ts). */
export const CHECKLIST: ChecklistItemDef[] = [
  { id: 'center-info', title: 'Điền thông tin trung tâm', tourId: 'center-info', fact: 'centerInfo' },
  { id: 'first-course', title: 'Tạo khóa học đầu tiên', tourId: 'catalog', fact: 'hasCourse' },
  { id: 'first-class', title: 'Mở lớp đầu tiên', tourId: 'classes', fact: 'hasClass' },
  { id: 'first-enroll', title: 'Ghi danh học viên vào lớp', tourId: 'students', fact: 'hasEnrollment' },
  { id: 'attendance', title: 'Điểm danh buổi học đầu tiên', tourId: 'schedule', fact: 'hasAttendance' },
  { id: 'first-payment', title: 'Thu học phí đầu tiên', tourId: 'fees', fact: 'hasPayment' },
];

/** Quyền cần có để thấy checklist người mới (chủ trung tâm). */
export const CHECKLIST_PERM = 'settings.manage';

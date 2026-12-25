// Khung dùng chung cho trang chủ và sách hướng dẫn: 6 mốc, 33 đầu việc, 8 vị trí.
// Hạn là số ngày so với ngày khám (âm: trước khám, dương: sau khám). Đây là hạn mặc định, mỗi đơn vị chỉnh theo quy trình riêng.
const MOC = ['Chốt hợp đồng, danh sách', 'Đủ nhân sự, lịch khám', 'Đủ vật tư, sẵn sàng', 'Ngày khám', 'Trả kết quả, báo cáo', 'Nghiệm thu, thu tiền'];
const MOC_KHI = ['Trước khám 5 đến 7 ngày', 'Trước khám 3 đến 4 ngày', 'Trước khám 1 đến 2 ngày', 'Ngày khám', 'Sau khám 4 đến 10 ngày', 'Sau khám 12 đến 50 ngày'];
// [mã, đầu việc, vị trí phụ trách, mốc (0 đến 5), hạn, việc quan trọng]
const KHUNG = [
  ['V28', 'Duyệt hợp đồng và chính sách giá của đoàn', 'Giám đốc', 0, -7, 1],
  ['V01', 'Soạn và trình ký hợp đồng', 'Sale Admin', 0, -7, 1],
  ['V02', 'Gửi đề nghị tạm ứng', 'Sale Admin', 0, -5, 0],
  ['V03', 'Gửi danh sách người khám theo mẫu chuẩn', 'Kinh doanh', 0, -5, 1],
  ['V29', 'Khảo sát địa điểm, lập sơ đồ bàn khám', 'Điều dưỡng Setup', 1, -4, 0],
  ['V04', 'Kiểm tra định danh, nhập danh sách vào phần mềm khám bệnh', 'Điều dưỡng hồ sơ', 1, -3, 0],
  ['V05', 'Kiểm tra công suất, xếp lịch khám', 'Sale Admin', 1, -3, 1],
  ['V06', 'Xác nhận nhân lực bác sĩ, kỹ thuật viên', 'Hành chính', 1, -3, 1],
  ['V07', 'Xác nhận lịch, địa điểm, lưu ý của đoàn với đầu mối', 'Kinh doanh', 1, -3, 0],
  ['V08', 'Gửi hướng dẫn trước khám cho đầu mối', 'Kinh doanh', 2, -2, 0],
  ['V31', 'Bố trí xe, hậu cần cho đoàn khám', 'Hành chính', 2, -2, 0],
  ['V09', 'Chuẩn bị vật tư, phiếu, ống mẫu', 'Điều dưỡng Setup', 2, -1, 1],
  ['V30', 'Kiểm tra máy móc, thiết bị mang theo đoàn', 'Điều dưỡng Setup', 2, -1, 1],
  ['V32', 'Nhắn nhắc lịch và hướng dẫn trước khám cho người đi khám', 'Chăm sóc khách hàng', 2, -1, 0],
  ['V10', 'Đi cùng đoàn, bàn giao lưu ý cho bác sĩ và điều dưỡng', 'Kinh doanh', 3, 0, 0],
  ['V11', 'Đối soát đăng ký với thực hiện trước khi đoàn về', 'Điều dưỡng Setup', 3, 0, 1],
  ['V12', 'Bàn giao chỉ định phát sinh ngoài gói cho Xét nghiệm', 'Điều dưỡng Setup', 3, 0, 0],
  ['V13', 'Đôn đốc bác sĩ kết luận hồ sơ cá nhân', 'Điều dưỡng hồ sơ', 4, 4, 0],
  ['V14', 'Đóng hồ sơ trên phần mềm khám bệnh', 'Điều dưỡng hồ sơ', 4, 5, 0],
  ['V15', 'Trả kết quả cá nhân', 'Điều dưỡng hồ sơ', 4, 5, 1],
  ['V33', 'Tiếp nhận, xử lý phản hồi của người đi khám', 'Chăm sóc khách hàng', 4, 7, 0],
  ['V16', 'Hoàn thiện báo cáo tổng hợp của đoàn', 'Điều dưỡng hồ sơ', 4, 9, 0],
  ['V17', 'Duyệt báo cáo tổng hợp', 'Giám đốc', 4, 9, 0],
  ['V18', 'Gửi báo cáo tổng hợp cho đầu mối', 'Kinh doanh', 4, 10, 0],
  ['V19', 'Đẩy dữ liệu lên cổng khám sức khỏe', 'Điều dưỡng hồ sơ', 4, 10, 0],
  ['V20', 'Gọi nhắc người có bất thường đến khám chuyên khoa', 'Chăm sóc khách hàng', 5, 12, 0],
  ['V21', 'Gọi cảm ơn, khảo sát hài lòng đầu mối', 'Kinh doanh', 5, 12, 0],
  ['V22', 'Đối soát dịch vụ phát sinh ngoài gói', 'Kế toán', 5, 15, 0],
  ['V23', 'Lập và ký biên bản nghiệm thu', 'Sale Admin', 5, 17, 1],
  ['V24', 'Xuất hóa đơn', 'Kế toán', 5, 20, 1],
  ['V25', 'Gửi hồ sơ đề nghị thanh toán', 'Sale Admin', 5, 20, 0],
  ['V27', 'Mời đào tạo sơ cấp cứu hoặc hội thảo sức khỏe', 'Kinh doanh', 5, 30, 0],
  ['V26', 'Thu đủ tiền', 'Kế toán', 5, 50, 1]];
// tien: có thấy số tiền; pham: phạm vi đoàn nhìn thấy; menu: các mục được vào; mt: mục đích vị trí
const ROLE = [
  { ten: 'Giám đốc (admin)', bp: 'Giám đốc', tien: 1, pham: 'all', menu: ['Bảng điều hành', 'Bảng việc', 'Đoàn khám', 'Nhập liệu', 'Tra cứu, tổng hợp', 'Tài khoản, phân quyền'], mo: 'Thấy toàn bộ: doanh thu, công nợ, tiến độ mọi đoàn, hiệu quả từng nhân viên. Là người duy nhất duyệt tài khoản và phân quyền.', mt: 'Chịu trách nhiệm cuối cùng về hợp đồng, chất lượng báo cáo và kết quả kinh doanh khám đoàn; quản trị tài khoản và phân quyền.' },
  { ten: 'Kinh doanh', bp: 'Kinh doanh', tien: 1, pham: 'nv', menu: ['Bảng việc', 'Đoàn khám', 'Nhập liệu', 'Hiệu quả của tôi'], mo: 'Thấy các đoàn gắn mã nhân viên của mình, chỉ tiêu và kết quả cá nhân, việc phải làm với từng đoàn.', mt: 'Đầu mối duy nhất với doanh nghiệp: từ danh sách người khám, lịch, lưu ý của đoàn đến gửi báo cáo và chăm sóc sau khám.' },
  { ten: 'Sale Admin', bp: 'Sale Admin', tien: 1, pham: 'all', menu: ['Bảng việc', 'Đoàn khám', 'Xuất hồ sơ', 'Nhập liệu', 'Công nợ'], mo: 'Điều phối mọi đoàn: hợp đồng, lịch khám, nghiệm thu; phân công việc cho các bộ phận.', mt: 'Điều phối hồ sơ của mọi đoàn: hợp đồng, tạm ứng, lịch khám theo công suất, nghiệm thu và hồ sơ thanh toán.' },
  { ten: 'Kế toán', bp: 'Kế toán', tien: 1, pham: 'all', menu: ['Bảng việc', 'Doanh thu', 'Công nợ', 'Hóa đơn'], mo: 'Thấy doanh thu, công nợ, hóa đơn cần xuất và tiền về của mọi đoàn.', mt: 'Bảo đảm tiền về đủ và đúng: đối soát phát sinh, xuất hóa đơn, theo dõi công nợ từng đoàn.' },
  { ten: 'Chăm sóc khách hàng', bp: 'Chăm sóc khách hàng', tien: 0, pham: 'all', menu: ['Bảng việc', 'Đoàn sắp khám'], mo: 'Thấy lịch đoàn và việc chăm sóc trước, sau khám. Không thấy số tiền.', mt: 'Chăm sóc từng người đi khám: nhắc lịch, hướng dẫn trước khám, xử lý phản hồi, nhắc tái khám khi có bất thường.' },
  { ten: 'Điều dưỡng Setup', bp: 'Điều dưỡng Setup', tien: 0, pham: 'all', menu: ['Bảng việc', 'Đoàn sắp khám', 'Công suất'], mo: 'Thấy đoàn sắp khám, công suất và việc chuẩn bị vật tư, địa điểm. Không thấy số tiền.', mt: 'Bảo đảm ngày khám diễn ra trọn vẹn: khảo sát địa điểm, vật tư, thiết bị, đối soát thực hiện trước khi đoàn về.' },
  { ten: 'Điều dưỡng hồ sơ', bp: 'Điều dưỡng hồ sơ', tien: 0, pham: 'all', menu: ['Bảng việc', 'Đoàn sắp khám'], mo: 'Thấy việc hồ sơ, trả kết quả, báo cáo của từng đoàn. Không thấy số tiền.', mt: 'Bảo đảm hồ sơ đúng người, đúng hạn: nhập danh sách, đôn đốc kết luận, trả kết quả, hoàn thiện báo cáo tổng hợp.' },
  { ten: 'Hành chính', bp: 'Hành chính', tien: 0, pham: 'all', menu: ['Bảng việc', 'Đoàn sắp khám', 'Công suất'], mo: 'Thấy việc nhân sự, xe, hậu cần cho đoàn. Không thấy số tiền.', mt: 'Bảo đảm nguồn lực cho đoàn: bác sĩ, kỹ thuật viên, xe và hậu cần.' }];

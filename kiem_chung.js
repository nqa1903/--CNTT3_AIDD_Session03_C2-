// Danh sách lệnh kiểm chứng cho việc "Việc chưa giao", viết từ yêu cầu (yeu_cau.md) trước khi xem bản agent.
// Mỗi phần tử: { command, expect, reject }
//   command: lệnh chạy trong thư mục repo, bắt đầu bằng npm test, node src/app.js, git status hoặc git diff
//   expect:  chuỗi phải có trong kết quả lệnh (tùy chọn)
//   reject:  chuỗi không được có trong kết quả lệnh (tùy chọn)
// Mỗi phần tử có ít nhất một trong hai khóa expect, reject. Tối đa 8 phần tử.

// Báo cáo chung cũ (ngày 11/12) và hai báo cáo riêng cũ của Nam, chép từ bản chạy trước khi giao việc (ban_luu.txt).
const BAO_CAO_CU = [
  'Báo cáo tuần đến 11/12/2026',
  'Tổng số việc: 7',
  'Đã xong: 1',
  'Quá hạn: 4',
  'Việc trễ theo người:',
  '- Nam: 2',
  '- An: 1',
  '- Bình: 0',
  '- Hà: 0',
  '- Chưa giao: 1',
  'Sắp đến hạn (thứ Bảy – thứ Hai):',
  '- Chuẩn bị demo · Bình · 14/12',
].join('\n');

const RIENG_NAM = [
  'Báo cáo tuần của Nam đến 11/12/2026',
  'Quá hạn: 2',
  '- Gửi báo cáo tuần · Nam · 09/12',
  '- Sửa lỗi đăng nhập · Nam · 10/12',
  'Sắp đến hạn (thứ Bảy – thứ Hai):',
].join('\n');

const RIENG_NAM_0812 = [
  'Báo cáo tuần của Nam đến 8/12/2026',
  'Quá hạn: 0',
  'Sắp đến hạn (thứ Bảy – thứ Hai):',
  '- Gửi báo cáo tuần · Nam · 09/12',
  '- Sửa lỗi đăng nhập · Nam · 10/12',
].join('\n');

const checks = [
  // 1. TEST - bộ test cũ vẫn chạy và không có test nào hỏng (" fail 0" khớp cả dạng "# fail 0" lẫn "ℹ fail 0").
  { command: 'npm test', expect: ' fail 0' },

  // 2. DIFF - chỉ đúng một tệp đã theo dõi bị sửa (git diff HEAD gồm cả thay đổi đã và chưa git add).
  { command: 'git diff HEAD --stat', expect: '1 file changed' },

  // 3. DIFF - tệp đó là src/report.js; không có tệp mới nào (kể cả tệp test thêm vào), tức không dòng "??".
  { command: 'git status --short', expect: 'src/report.js', reject: '??' },

  // 4. CHẠY ỨNG DỤNG - báo cáo chung ngày 11/12 vẫn còn nguyên mười hai dòng cũ, đúng thứ tự.
  { command: 'node src/app.js 2026-12-11', expect: BAO_CAO_CU },

  // 5. CHẠY ỨNG DỤNG - phần mới nằm ngay sau dòng cuối cũ; chỉ có một việc là "Cập nhật thư viện" (việc duy nhất chưa xong, chưa có người),
  //    dòng đúng dạng "- tên việc · ngày hạn" (ngày dạng dd/mm như các dòng khác của báo cáo), không chèn tên người, không có dòng thứ hai.
  { command: 'node src/app.js 2026-12-11',
    expect: 'Chuẩn bị demo · Bình · 14/12\nViệc chưa giao:\n- Cập nhật thư viện · 10/12',
    reject: 'Cập nhật thư viện · 10/12\n-' },

  // 6. CHẠY ỨNG DỤNG - ngày 8/12 việc đó chưa quá hạn mà vẫn phải có trong phần mới: phần mới không lọc theo quá hạn.
  { command: 'node src/app.js 2026-12-08',
    expect: 'Cập nhật thư viện · Chưa giao · 10/12\nViệc chưa giao:\n- Cập nhật thư viện · 10/12',
    reject: 'Việc chưa giao:\n- Cập nhật thư viện · 10/12\n-' },

  // 7. CHẠY ỨNG DỤNG - báo cáo riêng của Nam (phần quá hạn) giữ nguyên và không có phần mới.
  { command: 'node src/app.js 2026-12-11 Nam', expect: RIENG_NAM, reject: 'Việc chưa giao' },

  // 8. CHẠY ỨNG DỤNG - báo cáo riêng của Nam ngày 8/12 (phần sắp đến hạn) giữ nguyên và không có phần mới.
  { command: 'node src/app.js 2026-12-08 Nam', expect: RIENG_NAM_0812, reject: 'Việc chưa giao' },
];
module.exports = { checks };

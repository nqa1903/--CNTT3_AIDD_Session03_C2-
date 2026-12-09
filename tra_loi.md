# Trả lời N2: mỗi lệnh kiểm ý nào của yêu cầu

1. `npm test` (expect ` fail 0`): kiểm ràng buộc "chạy cả bộ test cũ", tức bản mới không làm hỏng các dòng Tổng số việc, Đã xong, Quá hạn mà chị Linh đọc; nguồn bằng chứng: test.
2. `git diff HEAD --stat` (expect `1 file changed`): kiểm ràng buộc "chỉ sửa src/report.js" ở chỗ đúng một tệp đã có bị sửa, nên sửa thêm tệp test hay tệp khác đều lộ ra; nguồn bằng chứng: diff.
3. `git status --short` (expect `src/report.js`, reject `??`): kiểm tệp bị sửa đúng là src/report.js và không có tệp mới nào, tức không thêm test; nguồn bằng chứng: diff.
4. `node src/app.js 2026-12-11` (expect đủ mười hai dòng báo cáo cũ): kiểm ràng buộc "giữ nguyên mọi dòng cũ của báo cáo chung", đối chiếu với bản lưu ban_luu.txt; nguồn bằng chứng: chạy ứng dụng.
5. `node src/app.js 2026-12-11` (expect phần mới ngay sau dòng cuối cũ, reject dòng thứ hai): kiểm mục tiêu: phần "Việc chưa giao:" ở cuối báo cáo chung, chỉ có việc chưa xong và chưa có người, mỗi việc một dòng "- tên việc · ngày hạn" không kèm tên người; nguồn bằng chứng: chạy ứng dụng.
6. `node src/app.js 2026-12-08` (expect phần mới có "Cập nhật thư viện"): kiểm "chỉ tính việc chưa xong, chưa có người" không bị thu hẹp thành việc quá hạn, vì ngày 8/12 việc đó chưa quá hạn mà vẫn phải có trong phần mới; nguồn bằng chứng: chạy ứng dụng.
7. `node src/app.js 2026-12-11 Nam` (expect báo cáo riêng cũ, reject `Việc chưa giao`): kiểm ràng buộc giữ nguyên báo cáo riêng ở phần quá hạn, và phần mới chỉ thuộc báo cáo chung; nguồn bằng chứng: chạy ứng dụng.
8. `node src/app.js 2026-12-08 Nam` (expect báo cáo riêng cũ, reject `Việc chưa giao`): kiểm giữ nguyên báo cáo riêng ở phần sắp đến hạn, phần mà lệnh 7 không có dòng nào; nguồn bằng chứng: chạy ứng dụng.

Hai chỗ danh sách này chưa kiểm được:
- Dữ liệu hiện có không có việc nào vừa xong vừa chưa có người, nên một bản quên lọc `done` vẫn in ra kết quả y hệt; chỗ này chỉ thấy khi đọc diff của src/report.js.
- Yêu cầu chỉ viết "ngày hạn"; lệnh 5 và 6 khóa dạng dd/mm (`10/12`) theo các dòng khác của báo cáo, nên bản in `2026-12-10` bị coi là chưa đạt.

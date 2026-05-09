# Chương 3 - Phân tích và thiết kế

## 3.1. Phân tích yêu cầu hệ thống

### 3.1.1. Yêu cầu chức năng

Dựa trên phân tích nhu cầu thực tế của người dùng và các đối tượng tham gia vào quá trình học tập trực tuyến, hệ thống cần triển khai các nhóm chức năng chính sau:

**Nhóm chức năng Quản lý người dùng:**
- Đăng ký tài khoản mới cho sinh viên và giảng viên
- Xác thực và đăng nhập người dùng
- Quản lý hồ sơ cá nhân (thông tin cơ bản, ảnh đại diện, liên hệ)
- Phân quyền và quản lý vai trò (sinh viên, giảng viên, quản trị viên)
- Xác thực danh tính giảng viên (khi đăng ký làm giảng viên)

**Nhóm chức năng Quản lý khóa học:**
- Tạo khóa học mới (giảng viên)
- Chỉnh sửa thông tin khóa học (tiêu đề, mô tả, hình ảnh)
- Quản lý trạng thái khóa học (nháp, chờ duyệt, đã xuất bản, đã lưu trữ)
- Xem danh sách khóa học (công khai, theo giảng viên, đã đăng ký)
- Tìm kiếm và lọc khóa học theo các tiêu chí

**Nhóm chức năng Quản lý nội dung học tập:**
- Tạo và quản lý các bài học trong khóa học
- Tổ chức nội dung theo cấu trúc chương/bài học
- Tải lên và quản lý tài liệu học tập (PDF, video, hình ảnh)
- Tạo các bài kiểm tra và bài tập
- Quản lý thứ tự và điều kiện hiển thị nội dung

**Nhóm chức năng Theo dõi tiến độ học tập:**
- Đăng ký tham gia khóa học
- Theo dõi tiến độ hoàn thành các bài học
- Ghi nhận thời gian học tập
- Đánh dấu hoàn thành bài học
- Xem báo cáo tiến độ tổng quan

**Nhóm chức năng Đánh giá và kiểm tra:**
- Tạo các loại câu hỏi (trắc nghiệm, tự luận)
- Thiết lập thời gian và điều kiện làm bài
- Chấm điểm tự động (trắc nghiệm) và thủ công (tự luận)
- Hiển thị kết quả và phản hồi
- Quản lý điểm số và thống kê

**Nhóm chức năng Tương tác và giao tiếp:**
- Hệ thống thông báo cho người dùng
- Thông báo khóa học mới và cập nhật
- Thông báo bài tập và hạn chót
- Hệ thống đánh giá và nhận xét khóa học
- Diễn đàn thảo luận cơ bản

### 3.1.2. Phân hệ người dùng và Use Case

Hệ thống được phân chia thành 3 phân hệ chính với các use case tương ứng:

#### 3.1.2.1. Phân hệ Student (Sinh viên)

**UC-ST-01: Đăng ký tài khoản**
- Mô tả: Người dùng tạo tài khoản mới để truy cập hệ thống
- Precondition: Chưa có tài khoản trong hệ thống
- Postcondition: Tài khoản được tạo và gửi email xác thực

**Luồng chính:**
1. Người dùng truy cập trang đăng ký
2. Người dùng nhập thông tin cá nhân (email, mật khẩu, họ tên)
3. Hệ thống kiểm tra định dạng thông tin
4. Hệ thống kiểm tra email đã tồn tại chưa
5. Hệ thống tạo tài khoản mới
6. Hệ thống gửi email xác thực
7. Hệ thống hiển thị thông báo đăng ký thành công

**Luồng thay thế:**
a. Người dùng nhập sai định dạng email
a.1. Hệ thống hiển thị lỗi "Email không hợp lệ"
a.2. Quay lại bước 3.

b. Người dùng nhập email đã tồn tại
b.1. Hệ thống hiển thị lỗi "Email đã được sử dụng"
b.2. Quay lại bước 3.

c. Người dùng nhập mật khẩu yếu
c.1. Hệ thống hiển thị lỗi "Mật khẩu không đủ mạnh"
c.2. Quay lại bước 3.

d. Hệ thống gửi email thất bại
d.1. Hệ thống hiển thị lỗi "Không thể gửi email xác thực"
d.2. Quay lại bước 3.

**UC-ST-02: Đăng nhập hệ thống**
- Mô tả: Người dùng xác thực để truy cập các chức năng
- Precondition: Đã có tài khoản đã xác thực
- Postcondition: Đăng nhập thành công, nhận session/token

**Luồng chính:**
1. Người dùng truy cập trang đăng nhập
2. Người dùng nhập email và mật khẩu
3. Hệ thống kiểm tra thông tin đăng nhập
4. Hệ thống xác thực thành công
5. Hệ thống tạo session/token
6. Hệ thống chuyển hướng đến trang chủ

**Luồng thay thế:**
a. Người dùng nhập sai email
a.1. Hệ thống hiển thị lỗi "Email không tồn tại"
a.2. Quay lại bước 3.

b. Người dùng nhập sai mật khẩu
b.1. Hệ thống hiển thị lỗi "Mật khẩu không đúng"
b.2. Quay lại bước 3.

c. Người dùng nhập sai quá 5 lần
c.1. Hệ thống khóa tạm thời tài khoản
c.2. Kết thúc luồng.

d. Tài khoản chưa được xác thực
d.1. Hệ thống hiển thị lỗi "Tài khoản chưa được xác thực"
d.2. Kết thúc luồng.

**UC-ST-03: Quản lý hồ sơ cá nhân**
- Mô tả: Người dùng cập nhật thông tin cá nhân, ảnh đại diện, liên hệ
- Precondition: Đã đăng nhập
- Postcondition: Thông tin được cập nhật thành công

**Luồng chính:**
1. Người dùng truy cập trang hồ sơ cá nhân
2. Người dùng nhấn nút "Chỉnh sửa hồ sơ"
3. Người dùng cập nhật thông tin cần thay đổi
4. Người dùng tải lên ảnh đại diện mới (nếu có)
5. Người dùng nhấn nút "Lưu thay đổi"
6. Hệ thống kiểm tra và xác thực thông tin
7. Hệ thống cập nhật cơ sở dữ liệu
8. Hệ thống hiển thị thông báo cập nhật thành công

**Luồng thay thế:**
a. Người dùng tải lên ảnh không hợp lệ
a.1. Hệ thống hiển thị lỗi "Định dạng ảnh không hỗ trợ"
a.2. Quay lại bước 4.

b. Người dùng nhập số điện thoại sai định dạng
b.1. Hệ thống hiển thị lỗi "Số điện thoại không hợp lệ"
b.2. Quay lại bước 3.

c. Hệ thống cập nhật thất bại
c.1. Hệ thống hiển thị lỗi "Không thể cập nhật hồ sơ"
c.2. Quay lại bước 5.

**UC-ST-04: Tìm kiếm khóa học**
- Mô tả: Người dùng tìm kiếm, lọc và xem danh sách khóa học
- Precondition: Đã đăng nhập
- Postcondition: Hiển thị danh sách khóa học phù hợp

**Luồng chính:**
1. Người dùng truy cập trang danh sách khóa học
2. Người dùng nhập từ khóa tìm kiếm
3. Người dùng chọn bộ lọc (danh mục, mức độ, giá)
4. Người dùng nhấn nút "Tìm kiếm"
5. Hệ thống xử lý tìm kiếm và lọc
6. Hệ thống hiển thị danh sách kết quả
7. Người dùng xem thông tin cơ bản của từng khóa học

**Luồng thay thế:**
a. Người dùng không nhập từ khóa tìm kiếm
a.1. Hệ thống hiển thị tất cả khóa học
a.2. Tiếp tục bước 6.

b. Không tìm thấy kết quả nào
b.1. Hệ thống hiển thị "Không tìm thấy khóa học phù hợp"
b.2. Kết thúc luồng.

c. Hệ thống xử lý tìm kiếm lỗi
c.1. Hệ thống hiển thị lỗi "Lỗi tìm kiếm, vui lòng thử lại"
c.2. Quay lại bước 4.

**UC-ST-05: Xem chi tiết khóa học**
- Mô tả: Người dùng xem thông tin chi tiết, nội dung, đánh giá khóa học
- Precondition: Đã đăng nhập
- Postcondition: Hiển thị thông tin đầy đủ về khóa học

**Luồng chính:**
1. Người dùng nhấn vào khóa học từ danh sách
2. Hệ thống chuyển hướng đến trang chi tiết khóa học
3. Hệ thống hiển thị thông tin đầy đủ (mô tả, yêu cầu, nội dung)
4. Hệ thống hiển thị thông tin giảng viên
5. Hệ thống hiển thị đánh giá từ sinh viên khác
6. Hệ thống hiển thị các bài học trong khóa học

**Luồng thay thế:**
a. Khóa học không tồn tại
a.1. Hệ thống hiển thị lỗi "Khóa học không tồn tại"
a.2. Kết thúc luồng.

b. Khóa học đã bị ẩn
b.1. Hệ thống hiển thị lỗi "Khóa học không khả dụng"
b.2. Kết thúc luồng.

c. Hệ thống tải thông tin lỗi
c.1. Hệ thống hiển thị lỗi "Không thể tải thông tin khóa học"
c.2. Quay lại bước 1.

**UC-ST-06: Đăng ký khóa học**
- Mô tả: Người dùng đăng ký tham gia khóa học miễn phí hoặc trả phí
- Precondition: Đã đăng nhập, khóa học có sẵn
- Postcondition: Được thêm vào danh sách sinh viên của khóa học

**Luồng chính:**
1. Người dùng xem chi tiết khóa học
2. Người dùng nhấn nút "Đăng ký khóa học"
3. Hệ thống kiểm tra điều kiện đăng ký
4. Nếu khóa học miễn phí, hệ thống đăng ký ngay
5. Nếu khóa học trả phí, hệ thống chuyển đến trang thanh toán
6. Người dùng hoàn tất thanh toán
7. Hệ thống tạo đăng ký mới
8. Hệ thống gửi email xác nhận đăng ký
9. Hệ thống hiển thị thông báo đăng ký thành công

**Luồng thay thế:**
a. Người dùng đã đăng ký khóa học này
a.1. Hệ thống hiển thị thông báo "Bạn đã đăng ký khóa học này"
a.2. Kết thúc luồng.

b. Khóa học đã đầy sinh viên
b.1. Hệ thống hiển thị lỗi "Khóa học đã đầy"
b.2. Kết thúc luồng.

c. Thanh toán thất bại
c.1. Hệ thống hiển thị lỗi "Thanh toán không thành công"
c.2. Quay lại bước 5.

d. Hệ thống tạo đăng ký lỗi
d.1. Hệ thống hiển thị lỗi "Không thể đăng ký khóa học"
d.2. Quay lại bước 3.

**UC-ST-07: Học bài học**
- Mô tả: Người dùng truy cập và học các bài học trong khóa học đã đăng ký
- Precondition: Đã đăng ký khóa học
- Postcondition: Tiến độ học tập được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang khóa học của mình
2. Người dùng chọn bài học muốn học
3. Hệ thống tải nội dung bài học
4. Người dùng xem video/đọc tài liệu
5. Hệ thống ghi nhận thời gian học tập
6. Người dùng hoàn thành bài học
7. Người dùng nhấn nút "Đánh dấu hoàn thành"
8. Hệ thống cập nhật tiến độ học tập
9. Hệ thống mở bài học tiếp theo (nếu có)

**Luồng thay thế:**
a. Bài học chưa mở khóa
a.1. Hệ thống hiển thị thông báo "Bài học chưa khả dụng"
a.2. Kết thúc luồng.

b. Nội dung bài học lỗi
b.1. Hệ thống hiển thị lỗi "Không thể tải nội dung"
b.2. Quay lại bước 3.

c. Hệ thống ghi nhận thời gian lỗi
c.1. Hệ thống không cập nhật được tiến độ
c.2. Tiếp tục bước 7.

d. Hệ thống hiển thị lỗi "Lỗi cập nhật tiến độ"
d.1. Hệ thống hiển thị thông báo lỗi
d.2. Quay lại bước 8.

**UC-ST-08: Làm bài kiểm tra**
- Mô tả: Người dùng thực hiện các bài kiểm tra, bài tập trong khóa học
- Precondition: Đã học bài học liên quan
- Postcondition: Kết quả được lưu và tính điểm

**Luồng chính:**
1. Người dùng truy cập bài kiểm tra
2. Hệ thống hiển thị hướng dẫn làm bài
3. Người dùng nhấn nút "Bắt đầu làm bài"
4. Hệ thống hiển thị câu hỏi và các lựa chọn
5. Người dùng trả lời từng câu hỏi
6. Người dùng nhấn nút "Nộp bài"
7. Hệ thống chấm điểm tự động
8. Hệ thống hiển thị kết quả
9. Hệ thống lưu điểm vào cơ sở dữ liệu

**Luồng thay thế:**
a. Người dùng chưa học đủ bài học cần thiết
a.1. Hệ thống hiển thị lỗi "Chưa đủ điều kiện làm bài"
a.2. Kết thúc luồng.

b. Hết thời gian làm bài
b.1. Hệ thống tự động nộp bài
b.2. Tiếp tục bước 7.

c. Hệ thống chấm điểm lỗi
c.1. Hệ thống hiển thị lỗi "Lỗi chấm điểm"
c.2. Quay lại bước 7.

d. Hệ thống lưu điểm lỗi
d.1. Hệ thống hiển thị lỗi "Không thể lưu kết quả"
d.2. Quay lại bước 9.

**UC-ST-09: Theo dõi tiến độ**
- Mô tả: Người dùng xem báo cáo tiến độ học tập, điểm số, thành tích
- Precondition: Đã đăng ký ít nhất một khóa học
- Postcondition: Hiển thị thống kê chi tiết

**Luồng chính:**
1. Người dùng truy cập trang tiến độ học tập
2. Hệ thống tải danh sách khóa học đã đăng ký
3. Hệ thống tính toán tiến độ cho từng khóa học
4. Hệ thống hiển thị tiến độ tổng quan
5. Người dùng xem chi tiết từng khóa học
6. Hệ thống hiển thị thời gian học tập
7. Hệ thống hiển thị điểm số các bài kiểm tra
8. Hệ thống hiển thị thành tích và huy hiệu

**Luồng thay thế:**
a. Người dùng chưa đăng ký khóa học nào
a.1. Hệ thống hiển thị thông báo "Bạn chưa đăng ký khóa học nào"
a.2. Kết thúc luồng.

b. Hệ thống tính toán tiến độ lỗi
b.1. Hệ thống hiển thị lỗi "Không thể tải tiến độ học tập"
b.2. Quay lại bước 2.

c. Hệ thống không có dữ liệu
c.1. Hệ thống hiển thị "Chưa có dữ liệu học tập"
c.2. Kết thúc luồng.

**UC-ST-10: Đánh giá khóa học**
- Mô tả: Người dùng đánh giá và nhận xét về khóa học đã hoàn thành
- Precondition: Đã hoàn thành khóa học
- Postcondition: Đánh giá được lưu và hiển thị

**Luồng chính:**
1. Người dùng hoàn thành khóa học
2. Hệ thống hiển thị thông báo mời đánh giá
3. Người dùng nhấn vào liên kết đánh giá
4. Người dùng chọn số sao đánh giá
5. Người dùng viết nhận xét chi tiết
6. Người dùng nhấn nút "Gửi đánh giá"
7. Hệ thống kiểm tra và xác thực đánh giá
8. Hệ thống lưu đánh giá vào cơ sở dữ liệu
9. Hệ thống cập nhật điểm trung bình của khóa học

**Luồng thay thế:**
a. Người dùng chưa hoàn thành khóa học
a.1. Hệ thống hiển thị lỗi "Chưa hoàn thành khóa học"
a.2. Kết thúc luồng.

b. Người dùng đã đánh giá khóa học này
b.1. Hệ thống hiển thị thông báo "Bạn đã đánh giá khóa học này"
b.2. Kết thúc luồng.

c. Người dùng không chọn số sao
c.1. Hệ thống hiển thị lỗi "Vui lòng chọn số sao đánh giá"
c.2. Quay lại bước 4.

d. Hệ thống lưu đánh giá lỗi
d.1. Hệ thống hiển thị lỗi "Không thể lưu đánh giá"
d.2. Quay lại bước 7.

**UC-ST-11: Tham gia thảo luận**
- Mô tả: Người dùng đặt câu hỏi, trả lời trong diễn đàn khóa học
- Precondition: Đã đăng ký khóa học
- Postcondition: Thảo luận được lưu và thông báo

**Luồng chính:**
1. Người dùng truy cập diễn đàn khóa học
2. Người dùng xem các chủ đề thảo luận
3. Người dùng nhấn nút "Đặt câu hỏi mới"
4. Người dùng nhập tiêu đề và nội dung câu hỏi
5. Người dùng nhấn nút "Gửi câu hỏi"
6. Hệ thống kiểm tra và xác thực nội dung
7. Hệ thống lưu câu hỏi vào cơ sở dữ liệu
8. Hệ thống gửi thông báo cho giảng viên và sinh viên khác
9. Hệ thống hiển thị câu hỏi trong danh sách

**Luồng thay thế:**
a. Người dùng chưa đăng ký khóa học
a.1. Hệ thống hiển thị lỗi "Chưa đăng ký khóa học"
a.2. Kết thúc luồng.

b. Người dùng không nhập tiêu đề
b.1. Hệ thống hiển thị lỗi "Vui lòng nhập tiêu đề"
b.2. Quay lại bước 4.

c. Người dùng không nhập nội dung
c.1. Hệ thống hiển thị lỗi "Vui lòng nhập nội dung câu hỏi"
c.2. Quay lại bước 4.

d. Hệ thống lưu câu hỏi lỗi
d.1. Hệ thống hiển thị lỗi "Không thể gửi câu hỏi"
d.2. Quay lại bước 6.

**UC-ST-12: Quản lý thông báo**
- Mô tả: Người dùng xem và quản lý các thông báo từ hệ thống
- Precondition: Đã đăng nhập
- Postcondition: Thông báo được đọc/đánh dấu

**Luồng chính:**
1. Người dùng truy cập trang thông báo
2. Hệ thống tải danh sách thông báo của người dùng
3. Hệ thống hiển thị thông báo chưa đọc nổi bật
4. Người dùng nhấn vào thông báo để xem chi tiết
5. Hệ thống đánh dấu thông báo là đã đọc
6. Người dùng có thể xóa thông báo
7. Hệ thống xóa thông báo khỏi danh sách
8. Hệ thống cập nhật số lượng thông báo chưa đọc

**Luồng thay thế:**
a. Người dùng không có thông báo nào
a.1. Hệ thống hiển thị "Không có thông báo mới"
a.2. Kết thúc luồng.

b. Hệ thống tải thông báo lỗi
b.1. Hệ thống hiển thị lỗi "Không thể tải thông báo"
b.2. Quay lại bước 2.

c. Hệ thống đánh dấu đã đọc lỗi
c.1. Hệ thống không cập nhật được số lượng thông báo
c.2. Tiếp tục bước 6.

d. Hệ thống xóa thông báo lỗi
d.1. Hệ thống hiển thị lỗi "Không thể xóa thông báo"
d.2. Quay lại bước 7.

**UC-ST-13: Học thử khóa học**
- Mô tả: Người dùng học thử các khóa học cho phép học thử
- Precondition: Đã đăng nhập, khóa học cho phép học thử
- Postcondition: Truy cập được một số bài học giới hạn

**Luồng chính:**
1. Người dùng xem danh sách khóa học
2. Người dùng nhấn vào khóa học có tính năng học thử
3. Hệ thống hiển thị thông tin cơ bản về khóa học
4. Hệ thống hiển thị nút "Học thử"
5. Người dùng nhấn nút "Học thử"
6. Hệ thống kiểm tra điều kiện học thử
7. Hệ thống tạo phiên học thử cho người dùng
8. Hệ thống mở khóa một số bài học giới hạn
9. Hệ thống hiển thị nội dung bài học học thử
10. Hệ thống ghi nhận thời gian học thử
11. Hệ thống hiển thị thông báo "Đang trong chế độ học thử"

**Luồng thay thế:**
a. Người dùng chưa đăng nhập
a.1. Hệ thống chuyển hướng đến trang đăng nhập
a.2. Kết thúc luồng.

b. Khóa học không cho phép học thử
b.1. Hệ thống hiển thị lỗi "Khóa học này không hỗ trợ học thử"
b.2. Kết thúc luồng.

c. Người dùng đã học thử khóa học này
c.1. Hệ thống hiển thị thông báo "Bạn đã học thử khóa học này"
c.2. Kết thúc luồng.

d. Hết thời gian học thử
d.1. Hệ thống hiển thị lỗi "Thời gian học thử đã hết"
d.2. Kết thúc luồng.

e. Hệ thống tạo phiên học thử lỗi
e.1. Hệ thống hiển thị lỗi "Không thể tạo phiên học thử"
e.2. Quay lại bước 6.

f. Nội dung bài học học thử lỗi
f.1. Hệ thống hiển thị lỗi "Không thể tải nội dung học thử"
f.2. Quay lại bước 9.

#### 3.1.2.2. Phân hệ Instructor (Giảng viên)

**UC-IN-01: Đăng ký tài khoản giảng viên**
- Mô tả: Người dùng tạo tài khoản và đăng ký làm giảng viên
- Precondition: Chưa có tài khoản giảng viên
- Postcondition: Tài khoản được tạo, chờ xác thực

**Luồng chính:**
1. Người dùng truy cập trang đăng ký giảng viên
2. Người dùng nhập thông tin cá nhân cơ bản
3. Người dùng chọn vai trò "Giảng viên"
4. Người dùng nhấn nút "Đăng ký"
5. Hệ thống kiểm tra thông tin cơ bản
6. Hệ thống tạo tài khoản mới với vai trò giảng viên
7. Hệ thống gửi email xác thực
8. Hệ thống hiển thị thông báo đăng ký thành công

**Luồng thay thế:**
a. Người dùng nhập sai định dạng email
a.1. Hệ thống hiển thị lỗi "Email không hợp lệ"
a.2. Quay lại bước 5.

b. Người dùng nhập mật khẩu yếu
b.1. Hệ thống hiển thị lỗi "Mật khẩu không đủ mạnh"
b.2. Quay lại bước 5.

c. Email đã tồn tại trong hệ thống
c.1. Hệ thống hiển thị lỗi "Email đã được sử dụng"
c.2. Quay lại bước 5.

d. Hệ thống gửi email thất bại
d.1. Hệ thống hiển thị lỗi "Không thể gửi email xác thực"
d.2. Quay lại bước 7.

**UC-IN-02: Xác thực danh tính giảng viên**
- Mô tả: Người dùng nộp hồ sơ xác thực để trở thành giảng viên chính thức
- Precondition: Đã có tài khoản
- Postcondition: Hồ sơ được gửi cho admin duyệt

**Luồng chính:**
1. Người dùng đăng nhập vào tài khoản
2. Người dùng truy cập trang xác thực giảng viên
3. Người dùng điền thông tin chuyên môn
4. Người dùng tải lên bằng cấp và chứng chỉ
5. Người dùng nhập thông tin kinh nghiệm giảng dạy
6. Người dùng nhấn nút "Gửi hồ sơ"
7. Hệ thống kiểm tra định dạng file
8. Hệ thống lưu hồ sơ vào cơ sở dữ liệu
9. Hệ thống gửi thông báo cho admin
10. Hệ thống hiển thị thông báo "Hồ sơ đã được gửi đi duyệt"

**Luồng thay thế:**
a. Người dùng chưa đăng nhập
a.1. Hệ thống chuyển hướng đến trang đăng nhập
a.2. Kết thúc luồng.

b. Người dùng tải lên file không hợp lệ
b.1. Hệ thống hiển thị lỗi "Định dạng file không hỗ trợ"
b.2. Quay lại bước 4.

c. Người dùng không điền đầy đủ thông tin
c.1. Hệ thống hiển thị lỗi "Vui lòng điền đầy đủ thông tin"
c.2. Quay lại bước 3.

d. File tải lên quá lớn
d.1. Hệ thống hiển thị lỗi "File quá dung lượng cho phép"
d.2. Quay lại bước 4.

e. Hệ thống lưu hồ sơ lỗi
e.1. Hệ thống hiển thị lỗi "Không thể lưu hồ sơ"
e.2. Quay lại bước 8.

**UC-IN-03: Quản lý hồ sơ giảng viên**
- Mô tả: Người dùng cập nhật thông tin chuyên môn, kinh nghiệm, bằng cấp
- Precondition: Đã được xác thực làm giảng viên
- Postcondition: Hồ sơ được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang hồ sơ giảng viên
2. Người dùng nhấn nút "Chỉnh sửa hồ sơ"
3. Người dùng cập nhật thông tin chuyên môn
4. Người dùng cập nhật kinh nghiệm làm việc
5. Người dùng tải lên thêm bằng cấp (nếu có)
6. Người dùng cập nhật thông tin liên hệ
7. Người dùng nhấn nút "Lưu thay đổi"
8. Hệ thống kiểm tra và xác thực thông tin
9. Hệ thống cập nhật cơ sở dữ liệu
10. Hệ thống hiển thị thông báo cập nhật thành công

**Luồng thay thế:**
a. Người dùng chưa được xác thực làm giảng viên
a.1. Hệ thống hiển thị lỗi "Tài khoản chưa được xác thực"
a.2. Kết thúc luồng.

b. Người dùng tải lên file không hợp lệ
b.1. Hệ thống hiển thị lỗi "Định dạng file không hỗ trợ"
b.2. Quay lại bước 5.

c. Người dùng không điền thông tin bắt buộc
c.1. Hệ thống hiển thị lỗi "Vui lòng điền đầy đủ thông tin"
c.2. Quay lại bước 3.

d. Hệ thống cập nhật thất bại
d.1. Hệ thống hiển thị lỗi "Không thể cập nhật hồ sơ"
d.2. Quay lại bước 9.

**UC-IN-04: Tạo khóa học mới**
- Mô tả: Người dùng tạo khóa học với thông tin cơ bản, mô tả, yêu cầu
- Precondition: Đã được xác thực giảng viên
- Postcondition: Khóa học được tạo với trạng thái nháp

**UC-IN-05: Quản lý nội dung khóa học**
- Mô tả: Người dùng thêm/sửa/xóa các bài học, tài liệu, video
- Precondition: Đã tạo khóa học
- Postcondition: Nội dung được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang quản lý nội dung
2. Người dùng chọn khóa học muốn quản lý
3. Người dùng nhấn nút "Quản lý bài học"
4. Người dùng chọn hành động (thêm/sửa/xóa)
5. Người dùng nhập/cập nhật nội dung bài học
6. Người dùng tải lên tài liệu hoặc video
7. Người dùng thiết lập thứ tự bài học
8. Người dùng nhấn nút "Lưu thay đổi"
9. Hệ thống kiểm tra và xác thực nội dung
10. Hệ thống cập nhật cơ sở dữ liệu
11. Hệ thống hiển thị thông báo thành công

**Luồng thay thế:**
a. Người dùng không có quyền quản lý khóa học
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền quản lý khóa học này"
a.2. Kết thúc luồng.

b. Người dùng không chọn hành động
b.1. Hệ thống hiển thị lỗi "Vui lòng chọn hành động"
b.2. Quay lại bước 4.

c. File tải lên không hợp lệ
c.1. Hệ thống hiển thị lỗi "Định dạng file không hỗ trợ"
c.2. Quay lại bước 6.

d. Hệ thống cập nhật thất bại
d.1. Hệ thống hiển thị lỗi "Không thể cập nhật nội dung"
d.2. Quay lại bước 9.

**UC-IN-07: Gửi khóa học duyệt**
- Mô tả: Người dùng nộp khóa học để admin duyệt trước khi xuất bản
- Precondition: Khóa học đã hoàn thiện
- Postcondition: Trạng thái chuyển thành chờ duyệt

**Luồng chính:**
1. Người dùng truy cập trang quản lý khóa học
2. Người dùng chọn khóa học muốn xuất bản
3. Người dùng kiểm tra lại nội dung khóa học
4. Người dùng nhấn nút "Gửi duyệt"
5. Hệ thống kiểm tra điều kiện xuất bản
6. Hệ thống xác nhận với người dùng
7. Người dùng xác nhận gửi duyệt
8. Hệ thống cập nhật trạng thái thành "chờ duyệt"
9. Hệ thống gửi thông báo cho admin
10. Hệ thống hiển thị thông báo thành công

**Luồng thay thế:**
a. Người dùng không có quyền quản lý khóa học
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền quản lý khóa học này"
a.2. Kết thúc luồng.

b. Khóa học chưa hoàn thiện
b.1. Hệ thống hiển thị lỗi "Khóa học chưa hoàn thiện"
b.2. Kết thúc luồng.

c. Khóa học đang chờ duyệt
c.1. Hệ thống hiển thị thông báo "Khóa học đang chờ duyệt"
c.2. Kết thúc luồng.

d. Hệ thống cập nhật trạng thái lỗi
d.1. Hệ thống hiển thị lỗi "Không thể cập nhật trạng thái"
d.2. Quay lại bước 8.

**UC-IN-08: Quản lý sinh viên**
- Mô tả: Người dùng xem danh sách sinh viên, tiến độ, điểm số
- Precondition: Có khóa học đã xuất bản
- Postcondition: Hiển thị thông tin sinh viên

**Luồng chính:**
1. Người dùng truy cập trang quản lý khóa học
2. Người dùng chọn khóa học muốn xem
3. Người dùng nhấn nút "Quản lý sinh viên"
4. Hệ thống tải danh sách sinh viên đã đăng ký
5. Hệ thống hiển thị thông tin cơ bản của sinh viên
6. Người dùng xem tiến độ học tập của từng sinh viên
7. Người dùng xem điểm số các bài kiểm tra
8. Người dùng có thể lọc sinh viên theo tiến độ
9. Người dùng có thể xuất danh sách sinh viên

**Luồng thay thế:**
a. Người dùng không có quyền quản lý sinh viên
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền quản lý sinh viên"
a.2. Kết thúc luồng.

b. Khóa học chưa có sinh viên
b.1. Hệ thống hiển thị thông báo "Chưa có sinh viên đăng ký"
b.2. Kết thúc luồng.

c. Hệ thống tải danh sách lỗi
c.1. Hệ thống hiển thị lỗi "Không thể tải danh sách sinh viên"
c.2. Quay lại bước 4.

**UC-IN-9: Tạo thông báo**
- Mô tả: Người dùng gửi thông báo đến sinh viên trong khóa học
- Precondition: Có sinh viên trong khóa học
- Postcondition: Thông báo được gửi

**Luồng chính:**
1. Người dùng truy cập trang quản lý khóa học
2. Người dùng chọn khóa học muốn gửi thông báo
3. Người dùng nhấn nút "Tạo thông báo"
4. Người dùng nhập tiêu đề thông báo
5. Người dùng viết nội dung thông báo
6. Người dùng chọn đối tượng nhận thông báo
7. Người dùng có thể đính kèm file
8. Người dùng nhấn nút "Gửi thông báo"
9. Hệ thống kiểm tra nội dung thông báo
10. Hệ thống gửi thông báo đến sinh viên
11. Hệ thống lưu thông báo vào cơ sở dữ liệu
12. Hệ thống hiển thị thông báo gửi thành công

**Luồng thay thế:**
a. Người dùng không có quyền gửi thông báo
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền gửi thông báo"
a.2. Kết thúc luồng.

b. Khóa học chưa có sinh viên
b.1. Hệ thống hiển thị lỗi "Khóa học chưa có sinh viên"
b.2. Kết thúc luồng.

c. Người dùng không nhập tiêu đề
c.1. Hệ thống hiển thị lỗi "Vui lòng nhập tiêu đề thông báo"
c.2. Quay lại bước 4.

d. Hệ thống gửi thông báo lỗi
d.1. Hệ thống hiển thị lỗi "Không thể gửi thông báo"
d.2. Quay lại bước 10.

**UC-IN-10: Trả lời câu hỏi**
- Mô tả: Người dùng trả lời các câu hỏi của sinh viên trong diễn đàn
- Precondition: Có câu hỏi từ sinh viên
- Postcondition: Câu trả lời được lưu và thông báo

**Luồng chính:**
1. Người dùng truy cập diễn đàn khóa học
2. Người dùng xem danh sách câu hỏi chưa trả lời
3. Người dùng nhấn vào câu hỏi muốn trả lời
4. Người dùng đọc nội dung câu hỏi
5. Người dùng viết câu trả lời chi tiết
6. Người dùng có thể đính kèm file hoặc hình ảnh
7. Người dùng nhấn nút "Gửi trả lời"
8. Hệ thống kiểm tra nội dung trả lời
9. Hệ thống lưu câu trả lời vào cơ sở dữ liệu
10. Hệ thống gửi thông báo cho sinh viên đặt câu hỏi
11. Hệ thống hiển thị thông báo trả lời thành công

**Luồng thay thế:**
a. Người dùng không có quyền trả lời câu hỏi
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền trả lời câu hỏi này"
a.2. Kết thúc luồng.

b. Câu hỏi đã được trả lời
b.1. Hệ thống hiển thị thông báo "Câu hỏi đã được trả lời"
b.2. Kết thúc luồng.

c. Người dùng không viết nội dung trả lời
c.1. Hệ thống hiển thị lỗi "Vui lòng nhập nội dung trả lời"
c.2. Quay lại bước 5.

d. Hệ thống lưu trả lời lỗi
d.1. Hệ thống hiển thị lỗi "Không thể gửi trả lời"
d.2. Quay lại bước 9.

**UC-IN-11: Xem thống kê khóa học**
- Mô tả: Người dùng xem thống kê về sinh viên, doanh thu, đánh giá
- Precondition: Có khóa học hoạt động
- Postcondition: Hiển thị báo cáo chi tiết

**Luồng chính:**
1. Người dùng truy cập trang báo cáo
2. Người dùng chọn khóa học muốn xem báo cáo
3. Người dùng chọn loại báo cáo (theo ngày, tháng, năm)
4. Hệ thống tải dữ liệu thống kê
5. Hệ thống hiển thị số lượng sinh viên
6. Hệ thống hiển thị doanh thu khóa học
7. Hệ thống hiển thị đánh giá trung bình
8. Hệ thống hiển thị tỷ lệ hoàn thành khóa học
9. Người dùng có thể xuất báo cáo ra file
10. Người dùng có thể xem biểu đồ trực quan

**Luồng thay thế:**
a. Người dùng không có quyền xem báo cáo
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền xem báo cáo này"
a.2. Kết thúc luồng.

b. Không có dữ liệu trong khoảng thời gian
b.1. Hệ thống hiển thị thông báo "Không có dữ liệu trong khoảng thời gian đã chọn"
b.2. Kết thúc luồng.

c. Hệ thống tải dữ liệu lỗi
c.1. Hệ thống hiển thị lỗi "Không thể tải dữ liệu báo cáo"
c.2. Quay lại bước 4.

#### 3.1.2.3. Phân hệ Admin (Quản trị viên)

**UC-AD-01: Đăng nhập quản trị**
- Mô tả: Người dùng đăng nhập vào trang quản trị với quyền admin
- Precondition: Có tài khoản admin
- Postcondition: Truy cập được các chức năng quản trị

**Luồng chính:**
1. Người dùng truy cập trang đăng nhập admin
2. Người dùng nhập email và mật khẩu admin
3. Hệ thống kiểm tra thông tin đăng nhập
4. Hệ thống xác thực quyền admin
5. Hệ thống tạo session admin
6. Hệ thống chuyển hướng đến trang quản trị
7. Hệ thống hiển thị dashboard admin

**Luồng thay thế:**
a. Người dùng nhập sai email admin
a.1. Hệ thống hiển thị lỗi "Email không tồn tại"
a.2. Quay lại bước 3.

b. Người dùng nhập sai mật khẩu
b.1. Hệ thống hiển thị lỗi "Mật khẩu không đúng"
b.2. Quay lại bước 3.

c. Người dùng nhập sai quá 5 lần
c.1. Hệ thống khóa tạm thời tài khoản
c.2. Kết thúc luồng.

d. Tài khoản không có quyền admin
d.1. Hệ thống hiển thị lỗi "Tài khoản không có quyền quản trị"
d.2. Kết thúc luồng.

**UC-AD-02: Quản lý người dùng**
- Mô tả: Người dùng xem, sửa, xóa, khóa/mở tài khoản người dùng
- Precondition: Đã đăng nhập admin
- Postcondition: Thông tin người dùng được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang quản lý người dùng
2. Hệ thống tải danh sách tất cả người dùng
3. Hệ thống hiển thị thông tin cơ bản của người dùng
4. Người dùng tìm kiếm người dùng cụ thể
5. Người dùng chọn người dùng muốn quản lý
6. Người dùng chọn hành động (sửa/xóa/khóa/mở)
7. Hệ thống xác nhận hành động với người dùng
8. Người dùng xác nhận thực hiện hành động
9. Hệ thống thực hiện hành động trên người dùng
10. Hệ thống cập nhật cơ sở dữ liệu
11. Hệ thống hiển thị thông báo thành công

**Luồng thay thế:**
a. Người dùng chưa đăng nhập admin
a.1. Hệ thống chuyển hướng đến trang đăng nhập
a.2. Kết thúc luồng.

b. Người dùng không có quyền quản lý người dùng
b.1. Hệ thống hiển thị lỗi "Bạn không có quyền quản lý người dùng"
b.2. Kết thúc luồng.

c. Người dùng không chọn người dùng
c.1. Hệ thống hiển thị lỗi "Vui lòng chọn người dùng"
c.2. Quay lại bước 5.

d. Hệ thống thực hiện hành động lỗi
d.1. Hệ thống hiển thị lỗi "Không thể thực hiện hành động"
d.2. Quay lại bước 9.

**UC-AD-03: Duyệt giảng viên**
- Mô tả: Người dùng xem hồ sơ và duyệt/từ chối đăng ký giảng viên
- Precondition: Có hồ sơ giảng viên chờ duyệt
- Postcondition: Trạng thái giảng viên được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang duyệt giảng viên
2. Hệ thống tải danh sách giảng viên chờ duyệt
3. Hệ thống hiển thị thông tin cơ bản của giảng viên
4. Người dùng chọn giảng viên muốn xem chi tiết
5. Hệ thống hiển thị hồ sơ đầy đủ của giảng viên
6. Người dùng xem bằng cấp và chứng chỉ
7. Người dùng xem thông tin kinh nghiệm
8. Người dùng chọn hành động (duyệt/từ chối)
9. Người dùng nhập lý do (nếu từ chối)
10. Người dùng nhấn nút xác nhận
11. Hệ thống cập nhật trạng thái giảng viên
12. Hệ thống gửi email thông báo cho giảng viên
13. Hệ thống hiển thị thông báo thành công

**Luồng thay thế:**
a. Người dùng không có quyền duyệt giảng viên
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền duyệt giảng viên"
a.2. Kết thúc luồng.

b. Không có giảng viên nào chờ duyệt
b.1. Hệ thống hiển thị thông báo "Không có giảng viên nào chờ duyệt"
b.2. Kết thúc luồng.

c. Người dùng không chọn hành động
c.1. Hệ thống hiển thị lỗi "Vui lòng chọn hành động"
c.2. Quay lại bước 8.

d. Hệ thống cập nhật trạng thái lỗi
d.1. Hệ thống hiển thị lỗi "Không thể cập nhật trạng thái giảng viên"
d.2. Quay lại bước 11.

**UC-AD-04: Quản lý danh mục**
- Mô tả: Người dùng thêm/sửa/xóa các danh mục khóa học
- Precondition: Đã đăng nhập admin
- Postcondition: Danh mục được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang quản lý danh mục
2. Hệ thống tải danh sách tất cả danh mục
3. Hệ thống hiển thị thông tin danh mục
4. Người dùng chọn hành động (thêm/sửa/xóa)
5. Người dùng nhập thông tin danh mục
6. Người dùng tải lên icon danh mục (nếu có)
7. Người dùng nhấn nút "Lưu thay đổi"
8. Hệ thống kiểm tra thông tin danh mục
9. Hệ thống cập nhật cơ sở dữ liệu
10. Hệ thống hiển thị thông báo thành công

**Luồng thay thế:**
a. Người dùng không có quyền quản lý danh mục
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền quản lý danh mục"
a.2. Kết thúc luồng.

b. Người dùng không nhập tên danh mục
b.1. Hệ thống hiển thị lỗi "Vui lòng nhập tên danh mục"
b.2. Quay lại bước 5.

c. Tên danh mục đã tồn tại
c.1. Hệ thống hiển thị lỗi "Tên danh mục đã tồn tại"
c.2. Quay lại bước 5.

d. Hệ thống cập nhật danh mục lỗi
d.1. Hệ thống hiển thị lỗi "Không thể cập nhật danh mục"
d.2. Quay lại bước 9.

**UC-AD-05: Duyệt khóa học**
- Mô tả: Người dùng xem và duyệt/từ chối các khóa học chờ xuất bản
- Precondition: Có khóa học chờ duyệt
- Postcondition: Trạng thái khóa học được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang duyệt khóa học
2. Hệ thống tải danh sách khóa học chờ duyệt
3. Hệ thống hiển thị thông tin cơ bản của khóa học
4. Người dùng chọn khóa học muốn xem chi tiết
5. Hệ thống hiển thị nội dung đầy đủ của khóa học
6. Người dùng xem thông tin giảng viên
7. Người dùng xem nội dung các bài học
8. Người dùng chọn hành động (duyệt/từ chối)
9. Người dùng nhập lý do (nếu từ chối)
10. Người dùng nhấn nút xác nhận
11. Hệ thống cập nhật trạng thái khóa học
12. Hệ thống gửi email thông báo cho giảng viên
13. Hệ thống hiển thị thông báo thành công

**Luồng thay thế:**
a. Người dùng không có quyền duyệt khóa học
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền duyệt khóa học"
a.2. Kết thúc luồng.

b. Không có khóa học nào chờ duyệt
b.1. Hệ thống hiển thị thông báo "Không có khóa học nào chờ duyệt"
b.2. Kết thúc luồng.

c. Người dùng không chọn hành động
c.1. Hệ thống hiển thị lỗi "Vui lòng chọn hành động"
c.2. Quay lại bước 8.

d. Hệ thống cập nhật trạng thái lỗi
d.1. Hệ thống hiển thị lỗi "Không thể cập nhật trạng thái khóa học"
d.2. Quay lại bước 11.

**UC-AD-06: Quản lý nội dung**
- Mô tả: Người dùng kiểm tra và quản lý nội dung vi phạm
- Precondition: Có báo cáo về nội dung
- Postcondition: Nội dung được xử lý

**Luồng chính:**
1. Người dùng truy cập trang quản lý nội dung
2. Người dùng xem nội dung bị báo cáo
3. Người dùng xem lý do báo cáo
4. Người dùng chọn hành động (giữ/xóa/ẩn)
5. Người dùng nhập ghi chú (nếu cần)
6. Người dùng nhấn nút xác nhận
7. Hệ thống thực hiện hành động trên nội dung
8. Hệ thống cập nhật cơ sở dữ liệu
9. Hệ thống gửi thông báo cho người liên quan
10. Hệ thống hiển thị thông báo thành công

**Luồng thay thế:**
a. Người dùng không có quyền quản lý nội dung
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền quản lý nội dung"
a.2. Kết thúc luồng.

b. Không có nội dung nào bị báo cáo
b.1. Hệ thống hiển thị thông báo "Không có nội dung nào bị báo cáo"
b.2. Kết thúc luồng.

c. Người dùng không chọn hành động
c.1. Hệ thống hiển thị lỗi "Vui lòng chọn hành động"
c.2. Quay lại bước 6.

d. Hệ thống xử lý nội dung lỗi
d.1. Hệ thống hiển thị lỗi "Không thể xử lý nội dung"
d.2. Quay lại bước 9.

**UC-AD-07: Xem báo cáo hệ thống**
- Mô tả: Người dùng xem thống kê về người dùng, khóa học, doanh thu
- Precondition: Đã đăng nhập admin
- Postcondition: Hiển thị báo cáo tổng quan

**Luồng chính:**
1. Người dùng truy cập trang báo cáo hệ thống
2. Người dùng chọn loại báo cáo muốn xem
3. Người dùng chọn khoảng thời gian
4. Hệ thống tải dữ liệu thống kê
5. Hệ thống hiển thị số lượng người dùng
6. Hệ thống hiển thị số lượng khóa học
7. Hệ thống hiển thị doanh thu tổng
8. Hệ thống hiển thị các biểu đồ trực quan
9. Người dùng có thể xuất báo cáo ra file
10. Người dùng có thể xem chi tiết từng mục

**Luồng thay thế:**
a. Người dùng không có quyền xem báo cáo
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền xem báo cáo"
a.2. Kết thúc luồng.

b. Không có dữ liệu trong khoảng thời gian
b.1. Hệ thống hiển thị thông báo "Không có dữ liệu trong khoảng thời gian đã chọn"
b.2. Kết thúc luồng.

c. Hệ thống tải dữ liệu lỗi
c.1. Hệ thống hiển thị lỗi "Không thể tải dữ liệu báo cáo"
c.2. Quay lại bước 4.

**UC-AD-08: Quản lý thanh toán**
- Mô tả: Người dùng xem và xử lý các giao dịch thanh toán
- Precondition: Có giao dịch cần xử lý
- Postcondition: Giao dịch được cập nhật

**Luồng chính:**
1. Người dùng truy cập trang quản lý thanh toán
2. Hệ thống tải danh sách các giao dịch
3. Hệ thống hiển thị thông tin giao dịch
4. Người dùng lọc giao dịch theo trạng thái
5. Người dùng chọn giao dịch muốn xử lý
6. Người dùng xem chi tiết giao dịch

**Luồng thay thế:**
a. Người dùng không có quyền quản lý thanh toán
a.1. Hệ thống hiển thị lỗi "Bạn không có quyền quản lý thanh toán"
a.2. Kết thúc luồng.

b. Không có giao dịch nào cần xử lý
b.1. Hệ thống hiển thị thông báo "Không có giao dịch nào cần xử lý"
b.2. Kết thúc luồng.

c. Người dùng không chọn hành động
c.1. Hệ thống hiển thị lỗi "Vui lòng chọn hành động"
c.2. Quay lại bước 7.

d. Hệ thống cập nhật giao dịch lỗi
d.1. Hệ thống hiển thị lỗi "Không thể cập nhật giao dịch"
d.2. Quay lại bước 10.


### 3.1.3. Yêu cầu phi chức năng

**Yêu cầu về hiệu suất:**
- Thời gian phản hồi của hệ thống không vượt quá 3 giây cho các thao tác cơ bản
- Hệ thống có khả năng phục vụ đồng thời 1000 người dùng
- Tối ưu hóa việc tải trang và tài nguyên học tập

**Yêu cầu về bảo mật:**
- Mật khẩu người dùng phải được mã hóa bằng các thuật toán hiện đại
- Triển khai xác thực đa yếu tố cho các tài khoản quan trọng
- Bảo vệ chống lại các tấn công web phổ biến (XSS, CSRF, SQL Injection)
- Quản lý phân quyền và kiểm soát truy cập chặt chẽ

**Yêu cầu về tính khả dụng:**
- Giao diện thân thiện và trực quan cho người dùng
- Tương thích với các trình duyệt web phổ biến
- Hỗ trợ responsive design cho các thiết bị di động
- Cung cấp tài liệu hướng dẫn sử dụng chi tiết

**Yêu cầu về độ tin cậy:**
- Hệ thống hoạt động ổn định 99.5% thời gian
- Cơ chế backup và phục hồi dữ liệu tự động
- Logging và monitoring các hoạt động hệ thống
- Xử lý lỗi và thông báo người dùng một cách rõ ràng

## 3.2. Thiết kế kiến trúc hệ thống

### 3.2.1. Kiến trúc tổng thể

Hệ thống được thiết kế theo kiến trúc client-server với sự phân chia rõ ràng giữa frontend và backend:

**Frontend Architecture:**
- Sử dụng React với TypeScript để xây dựng Single Page Application (SPA)
- Áp dụng kiến trúc component-based với các reusable components
- State management được thực hiện thông qua Context API và custom hooks
- Routing được quản lý bởi React Router để điều hướng giữa các trang
- UI framework sử dụng Tailwind CSS để đảm bảo tính nhất quán và responsive

**Backend Architecture:**
- Node.js với Express.js framework để xây dựng RESTful APIs
- Áp dụng kiến trúc layered với các tầng: Controller, Service, Repository
- Business logic được tách biệt khỏi data access logic
- Middleware cho authentication, authorization, error handling
- Database access thông qua Prisma ORM

**Database Architecture:**
- MySQL làm hệ quản trị cơ sở dữ liệu chính
- Thiết kế schema theo quan hệ với các bảng liên kết phù hợp
- Indexing được tối ưu cho các truy vấn thường xuyên
- Migration được quản lý thông qua Prisma

### 3.2.2. Thiết kế database

**Các bảng dữ liệu chính:**

**Bảng User:**
Lưu trữ thông tin cơ bản của người dùng hệ thống
- id (Primary Key)
- email (Unique)
- password_hash
- full_name
- avatar_url
- role (STUDENT, INSTRUCTOR, ADMIN)
- status
- username
- email_verified
- last_login_at
- created_at
- deleted_at

**Bảng UserProfile:**
Lưu trữ thông tin chi tiết về hồ sơ người dùng
- id (Primary Key)
- user_id (Foreign Key to User)
- bio
- phone
- gender
- country
- language
- address
- city
- date_of_birth
- timezone

**Bảng Course:**
Lưu trữ thông tin về các khóa học
- id (Primary Key)
- title
- description
- thumbnail_url
- instructor_id (Foreign Key to User)
- status (DRAFT, PENDING, PUBLISHED, REJECTED, ARCHIVED)
- price
- category_id (Foreign Key to Category)
- level
- language
- requirements
- what_you_learn
- target_audience
- estimated_hours
- created_at
- updated_at
- published_at

**Bảng Lesson:**
Lưu trữ thông tin các bài học trong khóa học
- id (Primary Key)
- course_id (Foreign Key to Course)
- title
- content
- content_type (TEXT, VIDEO, PDF, QUIZ)
- order_index
- is_published
- is_free
- duration_minutes
- created_at
- updated_at

**Bảng Enrollment:**
Lưu trữ thông tin đăng ký khóa học của sinh viên
- id (Primary Key)
- user_id (Foreign Key to User)
- course_id (Foreign Key to Course)
- enrolled_at
- completed_at
- progress_percentage
- last_accessed_at

**Bảng Progress:**
Lưu trữ tiến độ học tập chi tiết
- id (Primary Key)
- user_id (Foreign Key to User)
- lesson_id (Foreign Key to Lesson)
- completed
- completion_time
- time_spent_minutes
- last_accessed_at

**Bảng Quiz:**
Lưu trữ thông tin các bài kiểm tra
- id (Primary Key)
- lesson_id (Foreign Key to Lesson)
- title
- description
- time_limit_minutes
- passing_score
- max_attempts
- shuffle_questions
- show_correct_answers

**Bảng Question:**
Lưu trữ các câu hỏi trong bài kiểm tra
- id (Primary Key)
- quiz_id (Foreign Key to Quiz)
- question_text
- question_type (MULTIPLE_CHOICE, TRUE_FALSE, SHORT_ANSWER)
- order_index
- points

**Bảng QuizAttempt:**
Lưu trữ các lần làm bài kiểm tra
- id (Primary Key)
- user_id (Foreign Key to User)
- quiz_id (Foreign Key to Quiz)
- score
- total_points
- started_at
- completed_at
- time_taken_minutes

**Bảng Category:**
Lưu trữ danh mục khóa học
- id (Primary Key)
- name
- description
- parent_id (Foreign Key to Category)
- icon_url
- is_active

**Bảng Review:**
Lưu trữ đánh giá của sinh viên về khóa học
- id (Primary Key)
- user_id (Foreign Key to User)
- course_id (Foreign Key to Course)
- rating (1-5)
- comment
- created_at
- updated_at

### 3.2.3. Thiết kế lớp đối tượng

Dựa trên thiết kế database, hệ thống được triển khai với các lớp đối tượng chính sau:

**Lớp User:**
Quản lý thông tin và xác thực người dùng
- Thuộc tính: id, email, password_hash, full_name, avatar_url, role, status
- Phương thức: authenticate(), updateProfile(), changePassword()
- Mối quan hệ: 1-1 với UserProfile, 1-n với Course (với vai trò instructor), 1-n với Enrollment

**Lớp UserProfile:**
Quản lý thông tin chi tiết người dùng
- Thuộc tính: user_id, bio, phone, gender, country, language, address, date_of_birth
- Phương thức: updateProfile(), getDemographics()
- Mối quan hệ: 1-1 với User

**Lớp Course:**
Quản lý thông tin và nội dung khóa học
- Thuộc tính: id, title, description, instructor_id, status, price, category_id
- Phương thức: publish(), archive(), addLesson(), removeLesson(), getProgress()
- Mối quan hệ: n-1 với User (instructor), 1-n với Lesson, 1-n với Enrollment

**Lớp Lesson:**
Quản lý nội dung bài học
- Thuộc tính: course_id, title, content, content_type, order_index, duration_minutes
- Phương thức: publish(), unpublish(), updateContent(), getProgress()
- Mối quan hệ: n-1 với Course, 1-n với Progress, 1-n với Quiz

**Lớp Enrollment:**
Quản lý đăng ký và tiến độ khóa học
- Thuộc tính: user_id, course_id, enrolled_at, progress_percentage
- Phương thức: updateProgress(), markCompleted(), getTimeSpent()
- Mối quan hệ: n-1 với User, n-1 với Course

**Lớp Progress:**
Theo dõi tiến độ học tập chi tiết
- Thuộc tính: user_id, lesson_id, completed, completion_time, time_spent_minutes
- Phương thức: markCompleted(), updateTimeSpent(), calculateCompletionRate()
- Mối quan hệ: n-1 với User, n-1 với Lesson

**Lớp Quiz:**
Quản lý bài kiểm tra
- Thuộc tính: lesson_id, title, time_limit_minutes, passing_score, max_attempts
- Phương thức: createAttempt(), validateAttempt(), calculateScore()
- Mối quan hệ: n-1 với Lesson, 1-n với Question, 1-n với QuizAttempt

**Lớp Question:**
Quản lý câu hỏi kiểm tra
- Thuộc tính: quiz_id, question_text, question_type, order_index, points
- Phương thức: validateAnswer(), getOptions(), shuffleOptions()
- Mối quan hệ: n-1 với Quiz

**Lớp QuizAttempt:**
Quản lý lần làm bài kiểm tra
- Thuộc tính: user_id, quiz_id, score, total_points, started_at, completed_at
- Phương thức: submit(), calculateTimeTaken(), isPassed()
- Mối quan hệ: n-1 với User, n-1 với Quiz

**Lớp Category:**
Quản lý danh mục khóa học
- Thuộc tính: name, description, parent_id, icon_url
- Phương thức: getCourses(), getSubcategories(), getActiveCourses()
- Mối quan hệ: 1-n với Course, self-referential với parent_id

**Lớp Review:**
Quản lý đánh giá khóa học
- Thuộc tính: user_id, course_id, rating, comment
- Phương thức: validateRating(), calculateAverageRating()
- Mối quan hệ: n-1 với User, n-1 với Course

## 3.3. Thiết kế giao diện người dùng

### 3.3.1. Nguyên tắc thiết kế

Giao diện người dùng được thiết kế dựa trên các nguyên tắc sau:

**Tính đơn giản và rõ ràng:**
- Sử dụng layout sạch sẽ, không rối mắt
- Các chức năng chính được đặt ở vị trí dễ thấy
- Sử dụng màu sắc và typography nhất quán

**Tính tương tác và phản hồi:**
- Cung cấp phản hồi tức thì cho các thao tác người dùng
- Sử dụng animations và transitions mượt mà
- Hiển thị trạng thái loading và error rõ ràng

**Tính responsive:**
- Giao diện hoạt động tốt trên các kích thước màn hình khác nhau
- Tối ưu cho cả desktop và mobile devices
- Sử dụng flexible layouts và adaptive components

### 3.3.2. Thiết kế các trang chính

**Trang Dashboard (Sinh viên):**
- Hiển thị tổng quan về khóa học đang học
- Tiến độ học tập và thời gian học gần đây
- Các thông báo quan trọng
- Truy cập nhanh đến các khóa học gần đây

**Trang Dashboard (Giảng viên):**
- Thống kê về khóa học và sinh viên
- Doanh thu và hiệu suất khóa học
- Các tác vụ nhanh (tạo khóa học, xem báo cáo)
- Thông báo và yêu cầu cần xử lý

**Trang danh sách khóa học:**
- Grid layout hiển thị các khóa học với thumbnail
- Bộ lọc và tìm kiếm nâng cao
- Phân trang và sorting options
- Hiển thị thông tin cơ bản (giá, đánh giá, số sinh viên)

**Trang chi tiết khóa học:**
- Hiển thị đầy đủ thông tin khóa học
- Curriculum với các bài học và tiến độ
- Nút đăng ký và các hành động liên quan
- Đánh giá và nhận xét từ sinh viên khác

**Trang học tập:**
- Video player hoặc content viewer
- Navigation giữa các bài học
- Progress tracking
- Notes và bookmarks

**Trang quản lý khóa học (Giảng viên):**
- Form tạo/sửa khóa học
- Quản lý nội dung (bài học, tài liệu)
- Thống kê sinh viên và tiến độ
- Quản lý đánh giá và nhận xét

## 3.4. Thiết kế API

### 3.4.1. Các API endpoints chính

**Authentication APIs:**
- POST /api/auth/register - Đăng ký tài khoản mới
- POST /api/auth/login - Đăng nhập
- POST /api/auth/logout - Đăng xuất
- POST /api/auth/refresh - Làm mới token
- POST /api/auth/forgot-password - Quên mật khẩu

**User APIs:**
- GET /api/users/profile - Lấy thông tin hồ sơ
- PUT /api/users/profile - Cập nhật hồ sơ
- POST /api/users/upload-avatar - Tải ảnh đại diện
- GET /api/users/courses - Lấy danh sách khóa học

**Course APIs:**
- GET /api/courses - Lấy danh sách khóa học
- GET /api/courses/:id - Lấy chi tiết khóa học
- POST /api/courses - Tạo khóa học mới
- PUT /api/courses/:id - Cập nhật khóa học
- DELETE /api/courses/:id - Xóa khóa học
- POST /api/courses/:id/enroll - Đăng ký khóa học

**Lesson APIs:**
- GET /api/courses/:id/lessons - Lấy danh sách bài học
- GET /api/lessons/:id - Lấy chi tiết bài học
- POST /api/lessons - Tạo bài học mới
- PUT /api/lessons/:id - Cập nhật bài học
- DELETE /api/lessons/:id - Xóa bài học

**Progress APIs:**
- GET /api/progress/courses/:id - Lấy tiến độ khóa học
- POST /api/progress/lessons/:id/complete - Đánh dấu hoàn thành bài học
- GET /api/progress/stats - Lấy thống kê học tập

**Quiz APIs:**
- GET /api/quizzes/:id - Lấy thông tin bài kiểm tra
- POST /api/quizzes/:id/attempt - Nộp bài kiểm tra
- GET /api/quizzes/:id/results - Lấy kết quả bài kiểm tra

### 3.4.2. Thiết kế request/response format

**Request Format:**
- Sử dụng JSON cho tất cả API requests
- Authentication thông qua Bearer token trong Authorization header
- Validation errors trả về với status code 400
- Pagination sử dụng query parameters (page, limit)

**Response Format:**
```json
{
  "success": true,
  "data": {},
  "message": "Operation successful",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

**Error Response Format:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": []
  }
}
```

## 3.5. Thiết kế bảo mật

### 3.5.1. Authentication và Authorization

**Authentication:**
- Sử dụng JWT tokens cho stateless authentication
- Token expiration và refresh token mechanism
- Password hashing với bcrypt
- Rate limiting cho login attempts

**Authorization:**
- Role-based access control (RBAC)
- Resource-level permissions checking
- API endpoint protection middleware
- Session management và logout

### 3.5.2. Data Protection

**Input Validation:**
- Server-side validation cho tất cả inputs
- Sanitization để prevent XSS attacks
- Parameterized queries để prevent SQL injection
- File upload validation và scanning

**Data Encryption:**
- HTTPS cho tất cả communications
- Sensitive data encryption trong database
- Environment variables cho configuration secrets
- Regular security audits và updates

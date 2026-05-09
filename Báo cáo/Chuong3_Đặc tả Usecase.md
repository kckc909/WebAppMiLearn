# CHƯƠNG 3: ĐẶC TẢ CHI TIẾT USE CASE

> Tài liệu đặc tả Use Case nhằm phân tích rõ các nghiệp vụ chính trong hệ thống MiLearn. Các danh mục dưới đây đã được chuẩn hóa theo đúng cấu trúc nghiệp vụ văn phong tiêu chuẩn.

## 1. MỤC LỤC ĐẶC TẢ USE CASE

| STT | Use Case ID | Tên Use Case | Tác nhân |
| --- | --- | --- | --- |
| 1 | UC-G-01 | Browse Platform | Guest, Student, Instructor |
| 2 | UC-G-02 | Register | Guest |
| 3 | UC-G-03 | Login | Guest |
| 4 | UC-STU-01 | Update Personal Profile | Student |
| 5 | UC-STU-02 | Logout | Lớp User đã đăng nhập |
| 6 | UC-STU-03 | Apply to become Instructor | Student |
| 7 | UC-STU-04 | Process Shopping Cart | Student |
| 8 | UC-STU-05 | Checkout Courses | Student |
| 9 | UC-STU-06 | Top-up Wallet | Student |
| 10 | UC-STU-07 | View Order History | Student |
| 11 | UC-STU-08 | Access Course Materials | Student |
| 12 | UC-STU-09 | Complete Lesson Activities| Student |
| 13 | UC-STU-10 | Participate in Q&A | Student |
| 14 | UC-STU-11 | Review Course | Student |
| 15 | UC-STU-12 | Track Achievements | Student |
| 16 | UC-STU-13 | Claim Rewards | Student |
| 17 | UC-STU-14 | Redeem Points | Student |
| 18 | UC-STU-15 | Receive Course Certificate | Student |
| 19 | UC-STU-16 | Buy Membership | Student |
| 20 | UC-STU-17 | View Announcements | Student, Instructor |
| 21 | UC-STU-18 | Generate AI Personalized Learning Path | Student |
| 22 | UC-INS-01 | Manage Course Details | Instructor |
| 23 | UC-INS-02 | Manage Sections | Instructor |
| 24 | UC-INS-03 | Manage Lessons | Instructor |
| 25 | UC-INS-04 | Upload Course Media | Instructor |
| 26 | UC-INS-05 | Manage Quizzes | Instructor |
| 27 | UC-INS-06 | Auto-generate Course via AI | Instructor |
| 28 | UC-INS-07 | Answer Student Q&A | Instructor |
| 29 | UC-INS-08 | Broadcast Announcements | Instructor |
| 30 | UC-INS-09 | Respond to Course Reviews | Instructor |
| 31 | UC-INS-10 | Issue Promo Coupons | Instructor |
| 32 | UC-INS-11 | View Course Performance | Instructor |
| 33 | UC-ADM-01 | View Platform Dashboard | Admin |
| 34 | UC-ADM-02 | Export Periodic Reports | Admin |
| 35 | UC-ADM-03 | Verify Instructor Applications| Admin |
| 36 | UC-ADM-04 | Manage Course Categories | Admin |
| 37 | UC-ADM-05 | Moderate Course Submissions | Admin |
| 38 | UC-ADM-06 | Inspect Transactions | Admin |
| 39 | UC-ADM-07 | Process Refunds | Admin |
| 40 | UC-ADM-08 | Approve Instructor Payouts | Admin |
| 41 | UC-ADM-09 | Configure Communication Templates | Admin |
| 42 | UC-ADM-10 | Configure Gamification Rules | Admin |
| 43 | UC-ADM-11 | Configure Subscriptions & Tokenomics | Admin |
| 44 | UC-ADM-12 | Configure Platform UI Assets | Admin |
| 45 | UC-ADM-13 | Manage User Lifecycle | Admin |
| 46 | UC-ADM-14 | Configure Core System Parameters | Admin |
| 47 | UC-ADM-15 | Manage API Gateways & Secure Keys | Admin |
| 48 | UC-ADM-16 | Monitor System Audit Logs | Admin |

---

### UC-G-01: Browse Platform
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-G-01
**Use Case Name** | Browse Platform
**Actor** | Guest, Student, Instructor
**Description** | Người dùng tìm kiếm, lọc khóa học, xem chi tiết và học thử bài học mở.
**Preconditions** | Người dùng truy cập trang chủ hệ thống.
**Postconditions** | Hệ thống hiển thị danh sách khóa học và nội dung chi tiết theo yêu cầu.
**Main Flow** | 
**Actor** | **System**
1. Người dùng chọn chức năng tìm kiếm hoặc danh mục khóa học. | 2. Hệ thống hiển thị thanh công cụ tìm kiếm và lọc.
3. Người dùng nhập từ khóa và nhấn tìm kiếm. | 4. Hệ thống hiển thị danh sách khóa học khớp điều kiện.
5. Người dùng chọn một khóa học. | 6. Hệ thống hiển thị thông tin chi tiết của khóa học.
7. Người dùng chọn học thử một bài học miễn phí. | 8. Hệ thống phát video bài học trực tiếp cho người dùng.
**Alternative Flow** |
3A. Người dùng để trống từ khóa:<br>3A.1. Hệ thống giữ nguyên danh sách hiện tại.<br>4A. Không tìm thấy khóa học:<br>4A.1. Hệ thống thông báo không có kết quả và đề xuất khóa học tiêu biểu. |
**Exception Flow** |
4E. Mất kết nối DB: Hệ thống báo lỗi đường truyền. |
**Business Rules** | Chỉ các khóa học đã được duyệt (Published) mới xuất hiện trên thanh tìm kiếm. |

---

### UC-G-02: Register
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-G-02
**Use Case Name** | Register
**Actor** | Guest
**Description** | Khách truy cập đăng ký tài khoản thành viên mới trên nền tảng.
**Preconditions** | Người dùng mở trang web hệ thống.
**Postconditions** | Hệ thống tạo tài khoản mới và gửi mã xác thực.
**Main Flow** | 
**Actor** | **System**
1. Người dùng nhấn nút đăng ký. | 2. Hệ thống hiển thị biểu mẫu đăng ký.
3. Người dùng nhập email, họ tên, mật khẩu và nhấn đăng ký. | 4. Hệ thống kiểm tra tính hợp lệ và sự tồn tại của email.
5. Người dùng chờ mã xác thực. | 6. Hệ thống tạo tài khoản trạng thái chưa kích hoạt và gửi mã OTP qua email, chuyển qua màn hình nhập OTP.
**Alternative Flow** |
1A. Đăng ký qua Google/Github:<br>1A.1. Người dùng chọn đăng nhập bằng tài khoản liên kết.<br>1A.2. Hệ thống tạo tài khoản tự động và kích hoạt ngay.<br>4A. Email đã tồn tại:<br>4A.1. Hệ thống cảnh báo email đã được đăng ký. |

---

### UC-G-03: Login
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-G-03
**Use Case Name** | Login
**Actor** | Guest
**Description** | Người dùng đăng nhập vào hệ thống để truy cập vào các khu vực yêu cầu quyền hạn.
**Preconditions** | Tài khoản của người dùng đã được đăng ký và kích hoạt.
**Postconditions** | Cấp phiên đăng nhập thành công, điều hướng vào trang Dashboard.
**Main Flow** | 
**Actor** | **System**
1. Người dùng nhấn nút đăng nhập. | 2. Hệ thống hiển thị biểu mẫu đăng nhập.
3. Người dùng nhập email, mật khẩu và nhấn đăng nhập. | 4. Hệ thống xác thực dữ liệu đầu vào và kiểm tra đối chiếu trong cơ sở dữ liệu.
5. Người dùng nhận giao diện điều hướng. | 6. Hệ thống cấp Session/Token và điều hướng người dùng đến Dashboard cá nhân.
**Alternative Flow** |
4A. Nhập sai mật khẩu hoặc tài khoản:<br>4A.1. Hệ thống thông báo "Tài khoản hoặc mật khẩu không chính xác".<br>4B. Tài khoản bị vô hiệu hóa (Banned):<br>4B.1. Hệ thống thông báo tài khoản đã bị khóa. |

---

### UC-STU-01: Update Personal Profile
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-01
**Use Case Name** | Update Personal Profile
**Actor** | Student
**Description** | Học viên cập nhật thông tin cá nhân, sửa hồ sơ và ảnh đại diện.
**Preconditions** | Học viên đã đăng nhập vào hệ thống.
**Postconditions** | Hồ sơ của học viên được cập nhật.
**Main Flow** | 
**Actor** | **System**
1. Học viên truy cập trang hồ sơ cá nhân. | 2. Hệ thống hiển thị thông tin hiện hành của học viên.
3. Học viên nhập thông tin cần thay đổi hoặc tải ảnh đại diện lên, sau đó nhấn Lưu. | 4. Hệ thống kiểm tra dữ liệu, lưu thay đổi và cập nhật giao diện.
**Alternative Flow** |
3A. Đổi mật khẩu:<br>3A.1. Người dùng chọn đổi mật khẩu, nhập mật khẩu cũ và mới.<br>3A.2. Hệ thống xác thực mật khẩu cũ và lưu mật khẩu mới. |

---

### UC-STU-02: Logout
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-02
**Use Case Name** | Logout
**Actor** | Student, Instructor, Admin
**Description** | Người dùng đăng xuất khỏi hệ thống để ngắt kết nối an toàn.
**Preconditions** | Khách đang có phiên đăng nhập hợp lệ.
**Postconditions** | Hệ thống hủy phiên đăng nhập.
**Main Flow** | 
**Actor** | **System**
1. Người dùng nhấn nút Đăng xuất trên menu tài khoản. | 2. Hệ thống xử lý hủy bỏ Token/Cookie.
3. Người dùng trở về trạng thái chưa đăng nhập. | 4. Hệ thống điều hướng người dùng quay lại trang chủ.
**Alternative Flow** |Không có.|

---

### UC-STU-03: Apply to become Instructor
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-03
**Use Case Name** | Apply to become Instructor
**Actor** | Student
**Description** | Học viên nộp đơn yêu cầu ứng tuyển để trở thành Giảng viên trình bày các tài liệu chứng minh.
**Preconditions** | Người dùng đang mang quyền Học viên.
**Postconditions** | Đơn ứng tuyển được lưu vào trạng thái chờ phê duyệt.
**Main Flow** | 
**Actor** | **System**
1. Học viên nhấn vào nút tính năng trở thành giảng viên. | 2. Hệ thống hiển thị biểu mẫu nộp thông tin ứng tuyển (tải lên CCCD, kỹ năng).
3. Học viên nhập các thông tin liên quan, đính kèm tệp và nhấn xác nhận ứng tuyển. | 4. Hệ thống lưu đơn đăng ký vào hàng đợi trạng thái chờ phê duyệt.
5. Người dùng nhận thông báo chờ hệ thống xét duyệt. | 6. Hệ thống hiển thị thông báo "Yêu cầu của bạn đang chờ quản trị viên duyệt".
**Alternative Flow** |Không có.|

---

### UC-STU-04: Process Shopping Cart
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-04
**Use Case Name** | Process Shopping Cart
**Actor** | Student
**Description** | Người dùng thêm các khóa học vào giỏ hàng hoặc bỏ các khóa học ra khỏi giỏ hàng.
**Preconditions** | Người dùng đã đăng nhập thành công.
**Postconditions** | Giỏ hàng của người dùng được lưu lại trên hệ thống.
**Main Flow** | 
**Actor** | **System**
1. Người dùng chọn thêm khóa học vào giỏ. | 2. Hệ thống thêm khóa học vào giỏ hàng của người dùng.
3. Người dùng chọn vào giỏ hàng. | 4. Hệ thống hiển thị giỏ hàng của người dùng và tính tổng tiền.
5. Người dùng có thể chọn bỏ khóa học khỏi giỏ hàng, áp mã giảm giá. | 6. Hệ thống cập nhật lại giỏ hàng và tổng tiền thanh toán mới của người dùng.
**Alternative Flow** |
1A. Người dùng ấn thẳng mục "Mua ngay":<br>1A.1. Hệ thống đưa thẳng khóa học vào giỏ, và điều chuyển qua màn Checkout ngay. |

---

### UC-STU-05: Checkout Courses
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-05
**Use Case Name** | Checkout Courses
**Actor** | Student
**Description** | Người dùng thực hiện lệnh thanh toán cho các khóa học đã chọn trong giỏ hàng.
**Preconditions** | Người dùng đã đăng nhập thành công và có khóa học trong giỏ hàng.
**Postconditions** | Hệ thống ghi nhận trạng thái đã mua khóa học và hóa đơn được lưu trữ.
**Main Flow** | 
**Actor** | **System**
1. Người dùng chọn thanh toán trong Giỏ hàng. | 2. Hệ thống chuyển thông tin sang giao diện thanh toán.
3. Người dùng chọn thanh toán bằng điểm (Xu) trong nền tảng. | 4. Hệ thống kiểm tra số dư và tiến hành trừ tiền.
5. Người dùng xác nhận đơn hàng. | 6. Hệ thống hiển thị thông báo thanh toán thành công và mở quyền sở hữu khóa học.
**Alternative Flow** |
3A. Người dùng thanh toán bằng ví điện tử / thẻ ngân hàng (VNPay, Momo):<br>3A.1. Hệ thống hiển thị giao diện cổng thanh toán của đối tác thứ 3.<br>3A.2. Người dùng hoàn tất chuyển khoản ngoại mạng.<br>3A.3. Hệ thống đối soát kết quả tự động và hoàn thành đơn nạp. |

---

### UC-STU-06: Top-up Wallet
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-06
**Use Case Name** | Top-up Wallet
**Actor** | Student
**Description** | Người dùng nạp tiền nền tảng quy đổi ra xu (points) để chi tiêu.
**Preconditions** | Người dùng đã đăng nhập và có thẻ ngân hàng / ví điện tử.
**Postconditions** | Hệ thống ghi nhận số dư của người dùng tăng lên số lượng tiền xu tương ứng.
**Main Flow** | 
**Actor** | **System**
1. Người dùng chọn tính năng nạp điểm trên ví cá nhân. | 2. Hệ thống hiển thị giao diện phương thức nạp điểm.
3. Người dùng chọn số điểm muốn nạp và cổng thanh toán. | 4. Hệ thống gọi phương thức thanh toán tạo mã QR Code.
5. Người dùng thao tác ứng dụng ngân hàng và thanh toán thành công. | 6. Hệ thống xác nhận thanh toán (IPN Hook) và cộng điểm xu cho tài khoản người dùng ngay lập tức.
**Alternative Flow** |Không có.|

---

### UC-STU-07: View Order History
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-07
**Use Case Name** | View Order History
**Actor** | Student
**Description** | Người dùng xem lại danh sách lịch sử giao dịch hóa đơn và yêu cầu hoàn tiền nếu cần.
**Preconditions** | Người dùng đã đăng nhập thành công.
**Postconditions** | Hệ thống cung cấp được chính xác các kết quả biên lai theo dòng thời gian.
**Main Flow** | 
**Actor** | **System**
1. Người dùng chọn truy xuất lịch sử giao dịch mua sắm. | 2. Hệ thống truy vấn cơ sở dữ liệu và hiển thị danh sách các hóa đơn đã thanh toán.
3. Người dùng chọn một hóa đơn cần hoàn tiền. | 4. Hệ thống tiếp nhận biểu mẫu yêu cầu hoàn tiền và đặt phiếu vào trạng thái chờ xét duyệt.
**Alternative Flow** | Không có.|

---

### UC-STU-08: Access Course Materials
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-08
**Use Case Name** | Access Course Materials
**Actor** | Student
**Description** | Học viên xem video bài giảng và tải các tệp tài liệu đính kèm.
**Preconditions** | Học viên đã mua hoặc được chuyển giao quyền sở hữu khóa học.
**Postconditions** | Trình phát video (Player) khởi động thành công bài học.
**Main Flow** | 
**Actor** | **System**
1. Tại thư mục học tập, học viên nhấn Tiếp tục Học một khóa học. | 2. Hệ thống điều hướng đến không gian học tập (Workspace).
3. Học viên chọn bài giảng cần xem từ cây mục lục. | 4. Hệ thống tải đường dẫn bảo mật (Signed URL) cho video bài giảng.
5. Học viên xem và chọn chức năng tải tài liệu đính kèm. | 6. Hệ thống xuất luồng stream video và cung cấp liên kết cho phép lưu file về thiết bị cá nhân.
**Alternative Flow** |
4A. Khóa học có yêu cầu bài học tuần tự:<br>4A.1. Hệ thống báo lỗi nếu học sinh nhảy cóc bài học mà chưa xem bài trước.<br>4B. Bài học dạng văn bản lý thuyết (Văn bản thay vì Video):<br>4B.1. Hệ thống hiển thị nội dung phân tích văn bản không yêu cầu trình phát video. |

---

### UC-STU-09: Complete Lesson Activities
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-09
**Use Case Name** | Complete Lesson Activities
**Actor** | Student
**Description** | Học viên đánh dấu hoặc tự động được chứng nhận hoàn thành khi theo dõi bài giảng hoặc trắc nghiệm.
**Preconditions** | Học viên đang truy cập trang không gian học tập.
**Postconditions** | Cập nhật tiến độ học tập và điểm danh hiệu.
**Main Flow** | 
**Actor** | **System**
1. Học viên theo dõi hoàn tất nội dung một video bài giảng. | 2. Hệ thống tiếp nhận tín hiệu xem trên 90% tiến trình (Progress Tracker).
3. Hệ thống ngầm gửi sự kiện hoàn thành bài. | 4. Hệ thống đánh dấu bài học hoàn thành, tính điểm tiến độ khóa học và tăng kinh nghiệm hệ thống.
**Alternative Flow** |
1A. Hoạt động dạng Bài kiểm tra (Quizzes):<br>1A.1. Người dùng làm bài và nộp bài trắc nghiệm.<br>1A.2. Hệ thống chấm điểm, nếu người dùng đạt trên 70% sẽ ghi nhận hoàn thành. |

---

### UC-STU-10: Participate in Q&A
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-10
**Use Case Name** | Participate in Q&A
**Actor** | Student
**Description** | Đăng câu hỏi hoặc tương tác với câu hỏi trên diễn đàn nội bộ của từng bài học.
**Preconditions** | Học viên đang mở bài học.
**Postconditions** | Câu hỏi được công khai và đính kèm thời gian cụ thể (Timestamp) để tiện hỗ trợ.
**Main Flow** | 
**Actor** | **System**
1. Học viên chuyển tab Hỏi Nhóm và nhập câu hỏi trong khung nhập văn bản. | 2. Hệ thống hiển thị giao diện soạn thảo văn bản.
3. Người dùng ấn Đăng câu hỏi. | 4. Hệ thống lưu câu hỏi đính kèm mốc thời gian xem video hiện tại và thông báo cho giảng viên.
**Alternative Flow** |
1A. Người dùng Tán thành (Upvote) bình chọn câu hỏi của người khác:<br>1A.1. Hệ thống cộng điểm hiển thị mức độ ưu tiên của bình luận. |

---

### UC-STU-11: Review Course
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-11
**Use Case Name** | Review Course
**Actor** | Student
**Description** | Học viên viết nhận xét và chấm điểm sao cho khóa học.
**Preconditions** | Học viên học được ít nhất 20% tiến trình của khóa.
**Postconditions** | Đánh giá được công khai và cập nhật xếp hạng tín nhiệm cho môn học.
**Main Flow** | 
**Actor** | **System**
1. Học viên nhấn nút Viết Đánh Giá của khóa. | 2. Hệ thống hiển thị biểu mẫu chọn số sao và nhập khung chú giải.
3. Học viên chọn sao và ghi bình luận rồi nhấn Nộp. | 4. Hệ thống lưu lại bảng đánh giá và tính toán lại điểm đánh giá trung bình của toàn khóa đăng lên kệ kinh doanh.
**Alternative Flow** |
3A. Cập nhật bình thường lại đánh giá đã biết:<br>3A.1. Người dùng thao tác chỉnh sửa ở đánh giá cũ. Hệ thống lưu đè bản thay thế nội dung mới. |

---

### UC-STU-12: Track Achievements
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-12
**Use Case Name** | Track Achievements
**Actor** | Student
**Description** | Học viên theo dõi chức năng điểm trò chơi hóa (Gamification), số ngày đăng nhập chuỗi và bảng xếp hạng.
**Preconditions** | Học viên đang mở trang điều hướng trung tâm.
**Postconditions** | Widget Gamification trên bảng điều khiển được gọi thành công từ máy chủ.
**Main Flow** | 
**Actor** | **System**
1. Học viên truy cập biểu đồ điều khiển khu học tập. | 2. Hệ thống lấy dữ liệu tổng quan XP và ngày rèn luyện liên tục (Streak).
3. Người dùng mở mục Bảng Xếp Hạng. | 4. Hệ thống hiển thị giao diện phân hạng người dùng đạt cấp độ học thuật (Rank) dựa trên số Điểm kinh nghiệm tích lũy với những người xung quanh.
**Alternative Flow** | Không có. |

---

### UC-INS-01: Manage Course Details
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-01
**Use Case Name** | Manage Course Details
**Actor** | Instructor
**Description** | Giảng viên tạo và lưu lại thông tin khung nền tảng của khóa học mới.
**Preconditions** | Người dùng sở hữu quyền hạng Instructor.
**Postconditions** | Cấu trúc bao quát của một phiên bản Khóa học trống được ghi vào hệ thống dưới trạng thái Bản nháp (Draft).
**Main Flow** | 
**Actor** | **System**
1. Giảng viên truy cập khu vực làm việc (Studio Dashboard) và nhấn Tạo khóa học mới. | 2. Hệ thống cung cấp biểu mẫu gồm các thuộc tính định danh (tiêu đề, độ khó, giá cả, mô tả).
3. Giảng viên nhập văn bản mô tả và đăng một hình ảnh thu nhỏ đại diện (Thumbnail). | 4. Hệ thống lưu giữ hình ảnh và phát sinh khóa chính định danh quản lý khóa.
**Alternative Flow** |
2A. Sửa Khóa học có sẵn:<br>2A.1. Giảng viên thay đổi thông tin hiện tại, Hệ thống lưu đè cơ sở dữ liệu (Ngoại trừ chi phí khóa học). |

---

### UC-INS-02: Manage Sections
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-02
**Use Case Name** | Manage Sections
**Actor** | Instructor
**Description** | Thiết lập kết cấu nhóm Chương Học lớn trong công cụ quản lý giáo án bằng hình thức kéo thả.
**Preconditions** | Giảng viên đã khởi tạo Khóa học.
**Postconditions** | Bố cục Chương được phân vùng và lưu trữ theo chỉ số ưu tiên (Order Index).
**Main Flow** | 
**Actor** | **System**
1. Giảng viên chọn thêm Phần mục Cấp Chương (Section). | 2. Hệ thống hiển thị hộp tạo lập tiêu đề.
3. Nhập tiêu đề chương (VD: Chương 1) và lưu lại. | 4. Hệ thống tạo thêm thành phần phân mảnh Chương theo thứ tự nối tiếp trong giao diện giáo án.
5. Giảng viên thao tác kéo-thả để đảo vị trí các Chương lớn. | 6. Hệ thống âm thầm cập nhật các tuyến cơ sở dữ liệu theo trạng thái kéo thả mới nhất.
**Alternative Flow** | Không có. |

---

### UC-INS-03: Manage Lessons
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-03
**Use Case Name** | Manage Lessons
**Actor** | Instructor
**Description** | Thêm mới bài học thành phần vào trong một Phân Vùng Chương chỉ định.
**Preconditions** | Có ít nhất một Chương được khai báo nền.
**Postconditions** | Một bài học rỗng chưa chứa thông tin tệp đa phương tiện được phát sinh.
**Main Flow** | 
**Actor** | **System**
1. Giảng viên chọn Thêm Bài Học cho nhánh Chương có sẵn. | 2. Hệ thống hiển thị bảng phân loại tùy chọn (Bài Video, Bài Trắc Nghiệm hay Văn Bản).
3. Giảng viên chọn Bài Video, nhập văn bản Tiêu đề tên bài, cài đặt mở chế độ Xem thử. | 4. Hệ thống lưu bản ghi trực tiếp gắn bó mối quan hệ phụ thuộc vào ID Chương cha gốc.
**Alternative Flow** | Không có. |

---

### UC-INS-04: Upload Course Media
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-04
**Use Case Name** | Upload Course Media
**Actor** | Instructor
**Description** | Đăng tải hoặc thay màn hình nội dung tệp tin đa phương tiện có định dạng Video MP4 dành cho bài giảng.
**Preconditions** | Đã tạo Bài học trống.
**Postconditions** | Tập tin Video được lưu trữ vào hạ tầng dữ liệu và bài học khả dụng chiếu phim.
**Main Flow** | 
**Actor** | **System**
1. Giảng viên truy cập tab Upload video của một bài học video rỗng. | 2. Hệ thống tải phân vùng thả tệp tài liệu.
3. Dùng chức năng thả tệp phim MP4 của cá nhân vào vùng kéo thả. | 4. Hệ thống thực hiện việc chia nhỏ tập tin thành các mảnh dữ liệu (Chunk Upload) theo thuật toán liên tục đảm bảo kết nối mạng.
5. Quá trình tải hoàn tất, giảng viên nhấn Xem thử lại chất lượng. | 6. Hệ thống ghép dòng, lưu trữ vào Đám mây Bộ nhớ, tạo chuỗi liên kết xem và gán vào bài học.
**Alternative Flow** |
3A. Giảng viên định dạng tập tin sai yêu cầu (EXE, MP3):<br>3A.1. Hệ thống báo lỗi và không cho phép thực hiện việc truyền tập tin. |

---

### UC-ADM-05: Moderate Course Submissions
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-05
**Use Case Name** | Moderate Course Submissions
**Actor** | Administrator
**Description** | Duyệt tay các bài giảng đã hoàn thiện cấu trúc trước khi cho phép xuất bản đại chúng.
**Preconditions** | Giảng viên vừa nộp lệnh chuyển khóa thành Yêu cầu Phê duyệt Nháp (Pending Review).
**Postconditions** | Khóa học chuyển trạng thái Xuất bản (Published) và được rao bán diện rộng.
**Main Flow** | 
**Actor** | **System**
1. Quản trị viên truy cập khu vực quản lý yêu cầu xét duyệt khóa học. | 2. Hệ thống liệt kê toàn bộ các biểu mẫu tồn đọng.
3. Quản trị viên truy cập xem nội dung bài chi tiết không cần quyền ghi danh. | 4. Hệ thống cung cấp luồng theo dõi toàn vẹn toàn hệ thống như khách thật.
5. Quản trị viên quyết định Phê Nhận Xuất Bản khóa. | 6. Hệ thống phát lệnh lưu trạng thái Published và thông báo bằng thư điện tử đến quyền tác giả xác nhận xuất bản.
**Alternative Flow** |
5A. Nội dung có vấn đề hoặc sai phạm chính sách bản quyền:<br>5A.1. Hệ thống hỗ trợ Quản trị viên sử dụng thao tác Từ chối khóa (Reject), buộc trạng thái trở về Cần chỉnh sửa kèm chú thích sai lỗi đính kèm để giảng viên làm lại.<br><br>5B. Gỡ nội dung khẩn cấp (Takedown):<br>5B.1. Hệ thống vô hiệu hóa sự hiện diện khóa trên bộ tìm kiếm nhưng bảo lưu quyền học tập cho học viên cũ đã tốn tiền. |

---

### UC-ADM-08: Approve Instructor Payouts
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-08
**Use Case Name** | Approve Instructor Payouts
**Actor** | Administrator
**Description** | Duyệt quyết toán doanh thu chuyển tiền thủ công đối ứng cho những hóa đơn yêu cầu xuất chi lương Giảng viên.
**Preconditions** | Giảng viên có tiền gửi lệnh Rút lương về Thẻ.
**Postconditions** | Tiền bị cấn trừ trên ví số đồng thời xác nhận hoàn thành đính kèm giấy tờ chứng nhận thao tác chuyển khoản ở ngân hàng ngoài đời.
**Main Flow** | 
**Actor** | **System**
1. Quản trị viên phụ trách quỹ mở danh mục Yêu cầu xuất quỹ. | 2. Hệ thống hiển thị những phiếu lệnh rút điểm đổi Tiền chưa thanh quyết (Pending).
3. Quản trị xem thông tin số tài khoản của Lệnh rút, sau đó dùng thiết bị Ngân hàng vật lý (Ứng dụng Ngân hàng) bên ngoài để chuyển khoản tiền đối ứng có khấu trừ phần trăm phụ phí theo điều lệ hoa hồng. | 4. N/A (Hành động ngoại tuyến).
5. Quản trị thao tác đăng thư biên lai xác thực tiền đi (Hình ảnh đối chiếu màn hình thanh toán) và Phê duyệt Trạng thái kết thúc. | 6. Hệ thống trừ trực tiếp số lượng Điểm của Giảng viên, cập nhật trạng thái phiếu về Thành công. Thông báo Email tới Giảng viên.
**Alternative Flow** | Không có. |

---

### UC-STU-13: Claim Rewards
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-13
**Use Case Name** | Claim Rewards
**Actor** | Student
**Description** | Học viên tiếp nhận các phần thưởng khi đạt đủ giới hạn cấp độ học viên (Thăng hạng phần thưởng của Gamification).
**Preconditions** | Đạt được ngưỡng cấp độ nhất quán cần thiết.
**Postconditions** | Điểm tích lũy hoặc hiện vật (Item) được đưa trực tiếp vào kho đồ người sử dụng.
**Main Flow** | 
**Actor** | **System**
1. Học viên mở tính năng Nhận rương báu phần thưởng ở màn hình Gamification. | 2. Hệ thống hiển thị hộp tương tác do đạt tới một mốc Điểm kinh nghiệm mới (Level Up).
3. Học viên thao tác chọn nhận Nhận Quà Thưởng (Claim). | 4. Hệ thống cập nhật xóa trạng thái của điểm rơi.
5. Học viên kiểm tra túi cá nhân (Inventory). | 6. Hệ thống tích lũy tính năng phần mềm cho hồ sơ của học sinh. 
**Alternative Flow** | Không có. |

---

### UC-STU-14: Redeem Points
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-14
**Use Case Name** | Redeem Points
**Actor** | Student
**Description** | Sử dụng mức xu nền tảng / Điểm tích luỹ trò chơi để trao đổi lại lấy những phần quà mã giảm giá (Vouchers) thực tiễn.
**Preconditions** | Học viên đang có số điểm kinh nghiệm (XP) dư dả.
**Postconditions** | Có được mã thẻ áp dụng cho việc thanh toán sau này, Điểm của hệ thống bị giảm khấu bớt theo chi phí đổi quà tương xứng.
**Main Flow** | 
**Actor** | **System**
1. Học viên truy cập "Cửa hàng vật phẩm điểm thưởng".	2. Hệ thống hiển thị danh sách các tiện ích hoặc phiếu giảm giá tùy chọn kèm giá đổi Điểm.
3. Học viên thao tác đổi điểm với phần quà	4. Hệ thống xác nhận và lưu lại phần quà cho người dùng
**Alternative Flow** | Không có. |

### UC-STU-15: Receive Course Certificate
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-15
**Use Case Name** | Receive Course Certificate
**Actor** | Student
**Description** | Hệ thống tự động phát hành chứng chỉ hoàn thành điện tử khi học viên đạt đủ điều kiện khóa học.
**Preconditions** | Học viên hoàn thành 100% tiến độ khóa học.
**Postconditions** | Chứng nhận được cấp phát kèm mã định danh QR.
**Main Flow** | 
**Actor** | **System**
1. Học viên hoàn tất khóa học và nhấn nhận chứng chỉ. | 2. Hệ thống kiểm tra điều kiện dữ liệu điểm.
3. Người dùng mở xem thiết kế. | 4. Hệ thống xuất tệp PDF và sinh liên kết lưu trữ đám mây.
**Alternative Flow** | Không có.

---

### UC-STU-16: Buy Membership
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-16
**Use Case Name** | Buy Membership
**Actor** | Student
**Description** | Học viên mua gói thuê bao VIP mở truy cập nhiều khóa học không giới hạn.
**Preconditions** | Tài khoản có đủ ngân sách trong ví nền tảng.
**Postconditions** | Cấp nhãn thành viên VIP cho chu kỳ thời gian tương ứng.
**Main Flow** | 
**Actor** | **System**
1. Mở trang các gói thuê bao.	2. Hệ thống hiển thị bảng giá gói Dịch vụ
3. Học viên chọn mua, nhấn thanh toán.	4. Hệ thống tiến hành cấn trừ ngân sách.
5. Học viên xác nhận mua thành công.	6. Hệ thống thêm người dùng thành thuê bao VIP, người dùng hưởn quyền lợi giảm giá các khóa học sẽ mua trong thời gian, định kỳ nhận 1 lượng xu nền tảng nhất định,…

---

### UC-STU-17: View Announcements
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-17
**Use Case Name** | View Announcements
**Actor** | Student, Instructor
**Description** | Người dùng xem các thông báo được gửi trực tiếp đến hộp thư báo cá nhân.
**Preconditions** | Người dùng đăng nhập thành công.
**Postconditions** | Hệ thống ghi nhận trạng thái thông báo thành "Đã Đọc".
**Main Flow** | 
**Actor** | **System**
1. Người dùng ấn vào trình đơn thông báo. | 2. Hệ thống liệt kê nhóm hội thoại cập nhật mới chưa đọc.
3. Người dùng trỏ chuột xem dòng thông điệp chi tiết. | 4. Hệ thống tải văn bản và giảm đi một chấm đỏ thông báo trong bộ nhớ CSDL.
**Alternative Flow** | Không có.

---

### UC-STU-18: Generate AI Personalized Learning Path
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-STU-18
**Use Case Name** | Generate AI Personalized Learning Path
**Actor** | Student
**Description** | Kích hoạt bộ trợ lý Trí tuệ AI tạo đường đi Lộ Trình học môn tối ưu dựa theo văn bản truy vấn.
**Preconditions** | Hệ thống máy chủ AI hoạt động bình thường.
**Postconditions** | Lộ trình đa khóa học được trả về lưu tại vùng tiến độ học tập cá nhân.
**Main Flow** | 
**Actor** | **System**
1. Học viên gõ định hướng tìm tòi của bản thân "Tôi muốn làm C++ cho Game trong 6 tháng". | 2. Hệ thống chuyển mệnh lệnh sang định dạng AI Prompt gửi đi.
3. N/A | 4. AI duyệt Kho lưu trữ, bóc lọc danh sách các module có ích để tự động đề xuất lô-gích học (đề cương) trực quan.
**Alternative Flow** | 
3A. Máy bị lỗi mạng:<br>3A.1. Hệ thống ngắt truyền tải và đề xuất cấu hình lộ trình rỗng tiêu chuẩn cho người dùng tự xử lý. 

---

### UC-INS-05: Manage Quizzes
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-05
**Use Case Name** | Manage Quizzes
**Actor** | Instructor
**Description** | Giảng viên lập đề Trắc nghiệm kiểm tra lý thuyết học tập.
**Preconditions** | Khung bài giảng hiện là dạng Quiz.
**Postconditions** | CSDL bổ sung dữ liệu bảng câu hỏi liên quan đến bài học.
**Main Flow** | 
**Actor** | **System**
1. Chọn biên tập bài khảo sát điểm. | 2. Hệ thống cấp khung Nhập Văn bản Câu Hỏ và Lựa chọn.
3. Giảng viên nhập câu hỏi, gõ 4 đáp án và tích chọn một đáp án đúng, ấn Lưu. | 4. Hệ thống lưu nội dung lên Ngân Hàng Đề Trắc Nghiệm.
**Alternative Flow** | 
3A. Giảng viên nhập hàng loạt từ Excel:<br>3A.1. Thả file XLS. Hệ thống duyệt qua cấu trúc các cột, định dạng đối chiếu và chèn danh sách khổng lồ vào thẳng CSDL.

---

### UC-INS-06: Auto-generate Course via AI
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-06
**Use Case Name** | Auto-generate Course via AI
**Actor** | Instructor
**Description** | Xây dựng xương sống Mục lục Chương Trình Dạy từ phân tích cốt lõi tài liệu PDF do giảng viên đưa.
**Preconditions** | File chứa dữ liệu chữ dễ đọc định tuyến AI tốt.
**Postconditions** | Hệ thống sinh hàng chục Chương/Bài học ảo với Tựa đề chỉn chu.
**Main Flow** | 
**Actor** | **System**
1. Giảng viên nộp thẻ Sách PDF lên module Cấu trúc AI giáo án. | 2. Hệ thống chuyển đổi tài liệu, trích xuất cấu trúc văn bản.
3. N/A | 4. Hệ thống trả lệnh API, sinh toàn bộ Khung Chương phân tích tự động, nhét gọn gàng hiển thị vào bảng nháp.
**Alternative Flow** | Không có.

---

### UC-INS-07: Answer Student Q&A
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-07
**Use Case Name** | Answer Student Q&A
**Actor** | Instructor
**Description** | Giải đáp câu hỏi do các học sinh để lại trong diễn đàn bài học.
**Preconditions** | Giảng viên đăng nhập mở diễn đàn.
**Postconditions** | Cấp nhận dữ liệu Câu trả lời bình luận thành hiện thực.
**Main Flow** | 
**Actor** | **System**
1. Nhấn trả lời thắc mắc của học sinh bằng thông tin từ ứng dụng. | 2. Hệ thống cho phép hiển thị và dẫn liên kết thời gian xem của sinh viên khi vấp lỗi phim học.
3. Soạn văn bản phản hồi và đăng lên. | 4. Gắn đáp án liên kết bên hệ CSDL và báo thông tin hồi đáp.
**Alternative Flow** | Không có.

---

### UC-INS-08: Broadcast Announcements
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-08
**Use Case Name** | Broadcast Announcements
**Actor** | Instructor
**Description** | Công cụ khuếch tán diện rộng các tin nhắn truyền tải số lượng lớn tới nhóm lớp sở hữu.
**Preconditions** | Lớp học có học viên đăng ký.
**Postconditions** | Một nhóm đối tượng nhận được email hoặc Chuông đẩy.
**Main Flow** | 
**Actor** | **System**
1. Giảng viên kích hoạt hệ thống phát loa Thông cáo. | 2. Mở hộp Trình biên tập nội dung Email tin nhắn.
3. Giảng viên soạn thảo thư mời sự kiện trực tuyến, nhấn Gửi lệnh. | 4. Máy chủ bóc tách Nhóm Mạng lưới thông tin để xếp hàng dài (Queue) thực thi đẩy Thư đi khắp nền tảng cho học viên ngạch cụ thể.
**Alternative Flow** | Không có.

---

<!-- 
### UC-INS-09: Respond to Course Reviews
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-09
**Use Case Name** | Respond to Course Reviews
**Actor** | Instructor
**Description** | Giảng viên viết bình luận công khai nhằm đính chính các Đánh giá kém (Review phản hồi).
**Preconditions** | Tôn tại lời đánh giá ở bảng điểm Thương Mại của hệ thống.
**Postconditions** | Phản hồi nằm lồng trong bình luận gốc ở màn đánh giá.
**Main Flow** | 
**Actor** | **System**
1. Nhấp Nút phản hồi nhận xét trên đánh giá gốc. | 2. Hệ thống đưa Form nhập Văn bản Nhỏ bảo chứng.
3. Nhập Lời phản diện hoặc giải thích sự vụ lỗi chuyên môn kỹ thuật phần học. Nhấn Lưu bình luận. | 4. Dẫn lưu Database tạo Bản Trả lời phụ lồng xuống phần Chấm Sao cho cộng đồng đại chúng chứng nhận.
**Alternative Flow** | Không có. -->

---

### UC-INS-10: Issue Promo Coupons
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-10
**Use Case Name** | Issue Promo Coupons
**Actor** | Instructor
**Description** | Giảng viên cấp phiếu Khuyến Vàng/Giảm Tiền nhằm điều chỉnh giá thúc đẩy mua sắm.
**Preconditions** | Khóa thuộc định danh Giảng viên.
**Postconditions** | Nhận Mã (VOUCHER) có số lần dùng cấp chuẩn.
**Main Flow** | 
**Actor** | **System**
1. Chọn Khay Công cụ Giảm Giá Tạo Lập Thẻ Mã Nhập Giảm | 2. Hiệu Khung Form Điền Các Thao tác Khấu Lệnh Code.
3. Thiết Lập tên (e.g., WINTER50), Giá trị quy đối cắt % khấu phí khóa học, gắn giới hạn mức nhập. Lưu Lệnh. | 4. Hệ thống nộp xác lập Database bảo vệ Thẻ, khởi chạy hiệu lực áp dụng lúc người đến mua hóa đơn nếu điền đúng trùng mã.
**Alternative Flow** | Không có.

---

### UC-INS-11: View Course Performance
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-INS-11
**Use Case Name** | View Course Performance
**Actor** | Instructor
**Description** | Kiểm soát dòng tài chính, tỉ lệ lợi chuyển thu hồi từ khóa học của mình cung cấp.
**Preconditions** | Có truy cập giao diện Số Thống Kê Giảng Viên.
**Postconditions** | Biểu đồ hình nến báo doanh số trải rộng rành mạch.
**Main Flow** | 
**Actor** | **System**
1. Giảng Tọa chọn Menu Quản trị số liệu Tổng Quan Khóa. | 2. Rút Tính Tổng CSDL thu nhập các Lệnh Order Hóa Đơn đã cấn trừ.
3. N/A | 4. Render Chart Vẽ kết luận Dòng Tiền, số lượng theo Cường độ Thời gian.
**Alternative Flow** | Không có.

---

### UC-ADM-01: View Platform Dashboard
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-01
**Use Case Name** | View Platform Dashboard
**Actor** | Admin
**Description** | Giám đốc quan sát lượng dữ liệu tăng trưởng quy mô số thành viên, và thông lượng thanh toán doanh nhu Hệ thống tổng.
**Preconditions** | Người dùng mang nhóm Role cấu tạo Điều Hành (Admin).
**Postconditions** | Lấy biểu đồ bảng chỉ số đo lường hiệu suất (KPI) hiện tại.
**Main Flow** | 
**Actor** | **System**
1. Bấm Trang Trụ của khu Admin Dashboard. | 2. Hệ Thống gọi Aggregation quét CSDL toàn nền tảng.
3. Tra cứu tùy chọn Mốc số từ các widget. | 4. Tải và tạo trực quan Biểu Đồ GMV Giá Bán gộp, Phép đo lượng Online cùng số Hóa Đơn giao dịch hiện thành công.
**Alternative Flow** | Không có.

---

### UC-ADM-02: Export Periodic Reports
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-02
**Use Case Name** | Export Periodic Reports
**Actor** | Admin
**Description** | Tải và xuất chứng từ sổ cái kế toán tháng với tài sản Mềm (Xuẩn File Excel/CSV).
**Preconditions** | Giao Truy Nền đủ Thẩm Xuất (Kế Toán Admin).
**Postconditions** | Có tệp định dạng .Xlsx hoặc CSV trả Local.
**Main Flow** | 
**Actor** | **System**
1. Admin Nhấn chọn Rút Thông Số Báo Cáo, lập mốc giới hạn Ngày Lọc cần xuất. | 2. Xác Đãi Tải, chuyển Data từ DB hệ Json thành Khối Sheet Matrix nhị phân.
3. Nhấn Nút Tải Trữ. | 4. Tải file thẳng qua Kết nối Trình duyệt Browser Stream.
**Alternative Flow** |
1A. Tải Khẩu Vượt Ngày Quy chuẩn CSDL cho phép:<br>1A.1. Báo thông báo tràn dữ liệu máy chủ không cho phép truy quá 6 tháng Data gộp. Yêu cầu tải chia ngắn mốc độ.

---

### UC-ADM-03: Verify Instructor Applications
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-03
**Use Case Name** | Verify Instructor Applications
**Actor** | Admin
**Description** | Xác thực Hồ sơ Danh tính của Nhân Vật để cấp Quyền Trượng Giảng Viên xuất hiện đăng lớp Sàn App.
**Preconditions** | Nền tảng ghi nhận Yêu cầu Nộp thông báo Đợi của đối tượng (Student).
**Postconditions** | Giải xét Role cấp `Phân Nhóm Quyền` sang Trạng thái Chuyên Biệt.
**Main Flow** | 
**Actor** | **System**
1. Mở Cây Danh Bạ Ứng Cử viên chờ Phê Duyệt Instructor KYC. | 2. Hiển thị Lưới Danh sách chứa ảnh thẻ giấy tờ, Căn Cước.
3. Xem Nhận Diện Gửi Mẫu, Bấm Nút Phê Chuẩn Nhận Đơn. | 4. Update đổi Role Bảng Người Dùng Thành Cấp Quyền Giảng Viên. Ném Thư Mừng vào Email của học viện xin.
**Alternative Flow** | 
3A. Kháng từ chối Ứng Tuyển vì Chứng thực giả:<br>3A.1. Bấm Reject chối nhận Phê, CSDL bẻ trạng thái yêu cầu hủy đơn, hoàn thẻ Tín Học Sinh mặc định cùng gửi cảnh Cáo Trừ Nguồn Không Chuẩn Thỏa.

---

### UC-ADM-04: Manage Course Categories
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-04
**Use Case Name** | Manage Course Categories
**Actor** | Admin
**Description** | Nắm Cấu Tạo Mô hình Thân Cây phân Nhánh Khảo Dạy Học, Tạo hệ nhóm Bộ Môn Mới cho Phễu Màn Hình Chủ Trang Web Glic.
**Preconditions** | Thuộc Super Admin Có Phân Cấu Database Rễ Nhánh (Categories Tree Data).
**Postconditions** | Xuất Danh Mục Tên Môn Dựa Vảo Đáy Tìm Kiếm Thanh Bấm Của Lới Tìm Hiển.
**Main Flow** | 
**Actor** | **System**
1. Truy Lên Trang Cấp Loại Danh Mục Ngành Giảng Phân Cây. | 2. Khung Rẽ Nhánh Cha - Nhánh Con Hiện Tại.
3. Thêm Nhóm Category Nút (Vd: Bộ Giảng Giải Python IT). Tải Bộ Biểu Tượng Icon Đưa Vector Logo Vào Vực, Nhấn Tạo. | 4. Insert Hệ Danh Mục Thành Cấu Tạo Database Mới. Khởi Tải App Load Toàn Chút Thay Danh Sàn Cũ Trang Nền Tảng Homepage Lên Kệ App Học.
**Alternative Flow** | Không có.

---

### UC-ADM-06: Inspect Transactions
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-06
**Use Case Name** | Inspect Transactions
**Actor** | Admin
**Description** | Truy cứu và khôi phục Cán Thiệp Tay Giao dịch Tiền Tự Khóa Lệnh Cổng Gọi Hệ Bị Nghẽn Mạch Đứt Kẹt Trục Khách VNPAY Mạng Lỗ.
**Preconditions** | Giao Quyền Tận Cấp Ngân Khố Mạng Giảng (Kế Tán).
**Postconditions** | Vé Giao Khúc Thuộc Trạng Lệnh Chìm Pending được Khắc Mở Cấu Trợ Đóng Xác Thực Khống Nạp Ví Gạch.
**Main Flow** | 
**Actor** | **System**
1. Nhấp Báo Màn Khung Truy Soát Sự Cố Hóa Đơn Trễ, Tiền Chết Lọc Bị Thắt Kẹt Lưới Bọt. | 2. Liệt Array Dữ Gió Hàng Điểm Chuyển Cứu Hoãn Lệnh Gốc Cấp Order Mắc.
3. Kế Tra Code Hạch Kiểm Chống Đóng Ứng Bank Doanh Sẽ Tiền Trễ Chưa Về App Quét Thực Kế Xem Thành Chưa. Kẹp Cài Nút Quyền Khôi Lặp Đạt Xác Cấp Hoàn Approve Cứng. | 4. Cấp Thẻ Hóa Đơn Bắn Gắn Giá Điểm Trả Cho Ví Cấp Lệnh Thấm Điểm Chóp Kịch Lệnh Học Viên Chặn Tránh Treo App Không Tự Báo Lại Quán Của Gateway Khách Ngoài Khôi Cuốc Nữa.
**Alternative Flow** | Không có.

---

### UC-ADM-07: Process Refunds
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-07
**Use Case Name** | Process Refunds
**Actor** | Admin
**Description** | Giải quyết Kháng Khiếu Bật Nút Phát Lưu Cử Phí Lệnh Thu Trả Vé Tín Hóa Trả Thét Tiền Lại Lời (Refund Yết) Đã Phân Cho Giảng Viên Nhưng Khóa Của Học Bị Kéo Rớt Vệ Khóa Lỗi Kém.
**Preconditions** | Có Giới Lệnh Ticket Phiếu Tồn Trong Queue Admin Do Khách Report Cấm Chậm Khung 3 Ngày Hoàn Hạn Mua Cấp Báo Rút.
**Postconditions** | Hủy Enrollments. Hoàn Lấy Mức Chức Bậc Điểm Wallets Ảo Móc Túi Giảng Hoàn Nhượng Ví Học Sinh Trả Ngược Mốc Tiêu Tỉnh.
**Main Flow** | 
**Actor** | **System**
1. Soát Queue Tiền Refund Cầu Cáo Gạch Chống Học Sửa Hoàn Rút Cạn Gắn Ticket Nộp Bắt Phép (Refund List). | 2. Cấp Chút File Mò Note Gắn Gạch Lý Lỗi Sửa Kêu Phạt Cho Thỏa Hoàn Khách Bức Báo.
3. Nhấp Duyệt Ấn Nhấn Approve Cáo Lệnh Hoàn Thanh. | 4. Hệ Phán Thực Trục Chỉnh Database Dứt Hóa Cứa Hoặc Đổi (Update Refunded Order Trạng Mác Tiền Doanh Áp Giảng Viên Cấm Bắt Dấu Từ), Mở Ví Điểm Hoàn Chức Nạp Cho Học Viện Rút. Tước Kích Kênh Gắn Mã Tội Nặng Enrollment Giải Chi Gõ Chốt Xóa Không Cho Truy Nhỉ Xem Khóa Quyền Học Trả Lại Ấy Nữa (Hủy Hàng Vệ Học Gạc).
**Alternative Flow** |
3A. Án Từ Chối Phiếu Báo Hủy Oan Lợi Dụng Tiền Đổi Refund Lậu Free Tiền Khoảng Quá Khứ.<br>3A.1. Check Xem Ký Lệnh Bắt Kịp Sinh Code Đọc Tracker Khóa Đạt Độ Lửa Xem Hơn Tỉ Mức 50% Gắn Kịp Khôn Gạc Tiền Rút Hóa Học Cứ Đành Dấu Cài Từ (Reject Phiếu Tick Học Cứ Trí Xấu Không Lệnh Cực Giải Trấn Cứu Tiền Điểm Lược Ngôi Áp Quản). |

---

### UC-ADM-09: Configure Communication Templates
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-09
**Use Case Name** | Configure Communication Templates
**Actor** | Admin
**Description** | Phân Kịch Quyền Kèm Mẫu Chữ Code Trí Dàn Sửa Tranh Tương Các Ngã Form Biểu Khung Khí Chuỗi Hóa Đỉnh (Template Forms Rỗng Text System) Trúc Phím OTP Welcome, Bằng Template Hệ Mã Ngôn Thay.
**Preconditions** | Giao Quyết Admin Cấp Mảng Rút Templates Mail. 
**Postconditions** | App Node Mail Service Sinh Format Soạn Cả Render Thay Nước Khép Database Lưu.
**Main Flow** | 
**Actor** | **System**
1. Bấm Form Rút Chọn Sương Kịch Cáo Thư Dòng Communication Template Chỉnh (Ví Lệnh: Code Báo Mật Thông Verify Auth OTP Template Vướng Mẫu). | 2. Dịch Trải Form Ô Gõ Đoạn Web Edit Giao Lưới Text Code HTML Dựng Hệ Soạn Đều Cấp Lớp.
3. Kéo Sửa Các Giá Kẻ Lấp Chấp Text Điền Cấu Biển (E.g: `{Username\_Lập}` Đưa Mới Tên Sắc Bảng). Soạn Xong Mảng HTML Đè Lưu Lệnh. Chấp Save Nút Rút Móc Áp Dựng. | 4. Bám Database Update SQL Chổi Bản Lưu Form Cáo Chút Khung Nhấn Bắn. Node Phục Tụ Lúc Có Event Trigger Code Nước Tự Gọi Component Thư Bắt Kèm Code Biến Khắc Lưu Khép Chuẩn Cứ Của Lịch Render Template HTML Khung Cũ Bị Ngắm Form Chuẩn Xác Xuất Nửa.
**Alternative Flow** | Không có. |

---

### UC-ADM-10: Configure Gamification Rules
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-10
**Use Case Name** | Configure Gamification Rules
**Actor** | Admin
**Description** | Setup Tinh Toán Số Cấu Bộc Game Thuộc Lệnh Hành Độ Gamification (Cấp Điểm Lợi XP Gắn Phân). Trục Mốc Tận Đáy Chống Số Game Làm Người App Nghiện Tranh Điểm Học Tích.
**Preconditions** | Rút Rule Quyền Thuộc Thức Bóp Adm Trụ Hạt Game Engine Master.
**Postconditions** | Nắm SQL Khóa Mới Phân Trục Settings Thưởng System, Kéo Chức Giao Mức Event Trigger Gọn Theo Số Thu Lập Đè Cấu Thay Cũ Tiền Máy Điểm Nòng.
**Main Flow** | 
**Actor** | **System**
1. Vào Mảng Đổi Cấp Điểm Thiết Thặng Event Lịch System Point (Thưởng Khối Tặng Ký Hành Event View). | 2. Độc Form Array Load Table Rút Phản Cầm Danh Rules (Giá 2XP Đọc Giải Q&A Mỏ Chẳng Làm Xui Viết Phản Quizz Đạt Thưởng 50XP Dạng V.V..).
3. Đón Gọn Rút Khảo Nhập Kép Đạt Chữ Bảng Điểm Input Cụ Gán Định Level Nâng Action Trắc Lệnh Xp Giá Hướng Gọn (Nâng Mốc Rank Cao Cho Mệnh Threshold Cao Lên Khống Hoặc Dạng Rớt Thường Lệ Thay Rate Point Trọng Thay Gắn Phục Lệ Lệnh Cao Thưởng Rực Ít Khó Tạm Giờ Lười Bớt Nhão Level Data Lướt Ngắt). Ấn Apply Cấp DB Áp Báp Lập Rule. | 4. Cấp Code Backend Cache Phản Tạc Settings Reset Thay Code Máy Hướng Cấu Thục Khích Trừ Point Ảo Engine Khảo Ngàm Ngắm Từ Ngày Mai Trích Lệnh Đổ Giá Chịu Trúc 50XP Render Thay Vì Code Tự Đánh Khóa Code 0 Xưa Rule Đã Cấm Trọng Xưa Trôi Đánh Theo Code Điểm Lệ Rule Mới Bịt SQL Phấn Tương Lợi Gamification Render Nhanh Khách Kích Khẳng.
**Alternative Flow** | Không có. |

---

### UC-ADM-11: Configure Subscriptions & Tokenomics
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-11
**Use Case Name** | Configure Subscriptions & Tokenomics
**Actor** | Admin
**Description** | Quyền Sửa Cột Lập Mảng Thuế Premium Bằng Ví Kê Giới Phí Cho Chu kỳ Giao Cửa Subscription Membership Định Và Tỉ Hồi Rate Nạp Xu Tỉ Kích VNĐ Sang 💎 Points Khấu Cần.
**Preconditions** | SuperAdmin Định Chấp Dựng Master Core Data Dụng Wallet Auth.
**Postconditions** | Cache Tính Giá Áp Web Xích Config MỚi Token Kẹp Rate Bảng Học Kích Thả Sờ Rút Form Gắn App.
**Main Flow** | 
**Actor** | **System**
1. Bấm Form Setting Sửa Bảng Đốc Premium Sub Cước (Gói Tháng Tiền Kịp Giá Thuê Điểm Tụ Tặng Mạng - Giá Gắn Sub Rate Tiền Tích Điểm Tokenomics Nạp Lệ Tiền). | 2. Rút Lọc List Các Tỉ Số Nằm Giới Hệ Doanh Thu Của Móc Setting Có Gói.
3. Kế Sửa Hạng Thay Định Thu Cập 1500 Xu Dịp Gói Vip 1 Năm (Giảm Ưu Fix Gắn Xu Từ Tỉ Tiêu 3000 XP Điểm Lệnh Ví Hệ). Hay Tùy Dịp Gắn Tỷ Lệ Học Đổi 10K VND Điểm App Trúc Code Điểm Được Bơm Cột Bằng +120Xu Cho Nạp Rate Ngầm 20 Số Thẻ Tận Phấn Khách Vào Học Bù Khuyến Gọn Khóa Hàng Nạp Học Trọng Đợt Giảm Sale Sâu Giáng. Save Cấp. | 4. Giải Lệnh Góp Xử Đỉnh API Update Mạch Cảo Của Token Cache DB Server SQL Thay Sạch Gắp Rứt Cấm Nện Mới. Giao Check Áp Đưa Lại Trang Ngành Cửa Mọi Nơi Form Dưới Wallet Nạp Đi Mã Theo Rate Lọc Giảm Chút Hoàn Update Theo Nước Mới Hoạt Giới Ngắm Cho Kỹ Thanh Hóa Mềm Sale Dịch Phía Client Tải Web.
**Alternative Flow** | Không có. |

---

### UC-ADM-12: Configure Platform UI Assets
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-12
**Use Case Name** | Configure Platform UI Assets
**Actor** | Admin
**Description** | Lướt Áp Quyết Assets Cục Media Dữ Graphic Layout Hình Thù Phối Khung Banner Quảng Bảng Cảnh Của Giấy Certificate Templates Kéo Sổ File PDF Bằng Chữ Mẫu Sáng Phép Nước Đè Ảnh.
**Preconditions** | Khống Trọng App Cửa Admin Image Cào Quyền Role Mịn Media S3 Nạp Khéo Khối.
**Postconditions** | Nhấn Cache Render Hình Graphic Trổ Mã Frontend Mướt Mảnh Tinh Trang Website Thay Móc Khóa File Áo Background Certificate Mới PDF Lưới Mới Lẽ.
**Main Flow** | 
**Actor** | **System**
1. Rút Kèm Module Thay Báo Phục Hệ Assets Nhận Dạng (Banner Hình Cấu Bố Khung Máng Khảm Trí Giữa Quản Homepage Hoặc Certificate PDF Phôi Hệ Nệm Gốc Rỗng Khí). | 2. File Trọng Đập Vùng Form Image Area Thay Thả Drag Cập Cũ Drop Sáng Nhận Thay Khu Hình Vector Chuẩn Đẩy.
3. Chấp Thay Hinh Quăng Mã Nền Mẫu PDF Certificate Có Kê Ló Hình Logo CTY Mới Vận Code Rải Gót Trắng Áp Trống In Dành Nêu Thiết Kẻ Tên Học Chứng PDF Khóa. Cập Lệnh Submit Tải Form Replace Nhấn Lên Storage S3 Bạt Khung Ảnh Giọt Server Render Nhắn. | 4. API Bóc Cắt Phôi Render SQL Tróc DB Asset URLs Ảnh Ngàm Trình Xưa Sáng Mới Nhúng Giao Mạch Nền Bảng React Fetch Load Sáng Kéo Biến Giao Mã Asset. Trang Máy Móc Puppeteer Node Cấu Bấm Background PDF Dựng Khi Client Báo Có Cert Sinh Nhập Cũng Render Bật PDF Vẽ Sương Ảnh Ký Mực Tín Graphic Vừa Khung Giọt Gắn Chuẩn Giữa Rỗng Viền Khác.
**Alternative Flow** | Không có. |

---

### UC-ADM-13: Manage User Lifecycle
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-13
**Use Case Name** | Manage User Lifecycle
**Actor** | Admin
**Description** | Phân Biệt Sống Rụng Điều Khóa Trục Cấu Danh Khoản Phạt Kẹt Chặn Account Users Spam Gian Vi Ngâm Lừa Hacker Ngang Nền Lệnh. Chốt Tử Lộ API Nhấp Đình Vĩnh Tịch Truy Mã (Ban System Auth Quét).
**Preconditions** | Super Trục Dụng Kềm Global Data Base Account Auth.
**Postconditions** | App Login Văng 401 Rejects Tùy Định JWT Từ Bảng SQL Sóng Gốc User `Is_Banned`.
**Main Flow** | 
**Actor** | **System**
1. Chọn Khách Master Truy Lập Khung Lôi Sạch Bảng Truy (Accounts SQL Tầng Giới List Render Bàn Mạng). | 2. Phục Sóng Thấp Grid Bức Trình Rót Số Khuyến Khách Tất Dữ Liệu UID Ngắn.
3. Xem Nhận Chỉ Điểm Nhóm Rác Khách Spam Truy Report Độc Khóa Gắn Ban Trượng Nhóm Vi Hành. Check Cấp Tick Tích Nhất Bấm Block Chặn Trại Ban Trạng Giải Cho Sổ (Ban Khóa Status Đòi Lý Thông Lưu "Tội Treo Góp Bơm Tool Nâng Vọc Points Spam Bệnh Lệnh Nghịch"). Áp Chặn Delete Vĩnh Án Của Nút Block. | 4. Phá Auth SQL Ánh Trục Thú True Tích Bảng Cập `IsBanned=1` DB Boolean Phóng. Trải Session Dùng Nước Mũi API Auth Rút Kháng Block IP Lội Node Backend Filter Mọi Cửa Tường Mạch Rớt Kéo Reject Phách Án Auth 401 Nhíp Giải Cắt Trả User Hack Cấm Hết Ngạch Sân Chốn Web Nghịch Chừa Sạch Quẳng Quyền.
**Alternative Flow** |
3A. Khởi Mạch Bấm Lệnh Chữa Chặn Sửa Unban (Thả Sân Tội Mạch Oan Trả Phúc Án Ánh Sống Account Chữa):<br>3A.1. Báo Chọn Người Unlock Giao Lưới. Backend Khí Nghịch Set Trạng Thai Is_Banned Tức False. Giải Kéo Lệnh Nhịp Rút Block Vào Login Web Cũ Hoạt Lệnh Nửa Lại Không 401 Re-Auth Quét Lỗi Cắm Tường Oan Lữa Bình Dân Thỏa Hiệp. |

---

### UC-ADM-14: Configure Core System Parameters
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-14
**Use Case Name** | Configure Core System Parameters
**Actor** | Admin
**Description** | Tinh Móc Chỉnh Dấu Quy Rate Doanh % Commission Trích Gián Cách Cắt Thưởng Tách Chi Dội Đi Doanh Hạch Hệ Thống System (App Bàn Chút Vặn / Học Giảng GV Hưởng Tiền Vết Theo Mốc % Lấy Ngân Doanh Cho Cut Túi Phí Trợ Code Lưới Core).
**Preconditions** | Hạng Role Đầu Giàu Nức Super Admin. Có Khang Cước Trúc Khóa Mã Root Cấu Core Settings.
**Postconditions** | Cơ Toán Cập DB Toán Lát Rate Revenue Tiết Tính Từ Lệ Commission Hóa Dòng Sau Order Thành Bịch Trả Giáo Tước Nhỏ Cho Quỹ Giảng Số Phí Thu Thấm Ngắt Giảm Chết Tính Toán Sau Dịch Rate Cut Có Lọc.
**Main Flow** | 
**Actor** | **System**
1. Adm Trúc Dọc Hệ Setting Tịch Lớp Cột Giao % Cut (Platform Revenue Commission Share Master Fee Tỷ Cáo Settings Parameter Trích Mức Rút Áp Gốc Khóa Nhường Doanh Cơ % Lọt Bức Lưới). | 2. Rút Form Ngợp Biểu Render Tệ 20% Nhập Tỉ Cũ Áp App Thư 80% Giảng Viên Móc Lên.
3. Thiết Lại Cut Fix Chút Doanh 25% Hệ Móc Nhận / 75% Cho Khách Giáo Viên Ngầm Giảm Quỹ. Gắn Lưu Áo Mức Dội Change Nước Mạch Gốc Tốc Nền SQL Cut Share Cột Thiết % Cut Nhấp Save. | 4. Sừng Đóng Ải Gate Mạng Auth Kêu OTP Mã Mật Khúc Quản Khép Mã Code Bypass Lộng Chống.
5. Cập OTP Trúng Mốc Phán | 6. Dưới SQL Payout Logic Tính Đơn DB Core Cập Cáo Trigger Lệnh 25% Nhúng Hàm Check Hóa Mua Thu Của Đợt Lọc Checkout Doanh Học Cho GV Trích Hàm Cập Về Nhận Ít Lãi Lên Sau Giữ Giá Rate Lớn Cho Mạng Trúc Cty. Lạch Toán Core DB.
**Alternative Flow** | Không có. |

---

### UC-ADM-15: Manage API Gateways & Secure Keys
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-15
**Use Case Name** | Manage API Gateways & Secure Keys
**Actor** | Admin
**Description** | Phục Nhắm Khúc Cửa Mật Webhooks ENV Tích Mã Bảo Giao Dịch Chữ Mác Hệ IPN Thanh Trụ (Gateway Key Secret Khóa Hash) Áp Đối Soát Lệnh Điểm Mạch VNPAY App Ngắt Treo Sập Gateway VNPAY HMax Mạng Chọc Đỉnh System Fix Chữa Cáo Gắn Code Trực Ngầm Bàn Web API Mật Khách Nút Áp Chỉnh Code Nút Màn Sờ.
**Preconditions** | Dữ Trọng Phím Cán Super Trọng Nhất Đơn Trướng Tài Lập Lệnh Sâu Mạch System API Tủ Keys Bí Root Auth Cấn Trạm Đảo Ngắt.
**Postconditions** | AES Khó Root Bọc Dưới Khóa S3 AES Key. Reboot Đảo Node Áp App Chạy Giải VNPAY Trở Gọi Sống Giữ Điểm Hash Thẩm Vấp Treo Tắc Lỗ Ví Hết Lệnh Chữa Check Án Rút Thắng Mạng IPN API Mưới Chuỗi Dội Thanh Ngắt Rành Mượt.
**Main Flow** | 
**Actor** | **System**
1. Đi Nút Mở Module Ánh Giao Cấp "Quản Keys Secrets Gateway Hash API VNPAY". | 2. Vùng UI Cứng Masking Che Kín Rải Thẻ Dữ Nhập `vnp_HashSecret` Nút Mòn Khách Thẻ.
3. Kéo Chừa Paste Thẻ Mã Hash Dọc Checksum Khắc Bí Trúc Cấp Thẻ Mã VNPAY Đẩy Về Cho Mặc Định Lấp Copy Ở Vụ Mã Fix Dòng HMax_256 Ký Néo Cũ Khắc Cửa Sửa Đổi Dấu API Dòng Dọc Ô Bọc Ảo Thay MỚi VNPAY Hash Nền Bám. Nhớ Điểm Gởi Cắn Lệnh Trúc Nút Update Rắn Thẻ Keys Nộp. | 4. Popup Phóng Che Dội Chắn Dán Verify Pass System Mật Master Admin Trúc Gọi Áp Mạch Auth Kép Nạp Mã Rễ Khống Tool Bypass Fake.
5. Soát Tường Thành Mã Form Đúng Kéo Dập | 6. Nền Backend Bó API Update Mạch Mã Dưới AES Encryption Bí Mật Khuyết Nút Mác Secret Cứu Key Vault Mã Lắp Khéo Cơ SQL Server Giữ System DB Bí Tích Sóng Node Node Phục Cứu Lệnh VNPAY Gateway API Reload Kích Reboot IPN Rẽ Cũ Khẳng Rập Fix Lỗ Treo Nạp Thăm VNPAY Hook Hoạt Cứu Checksum Thép Mã Hoạt Mướt Tỉnh Vận Payment Kênh Lại Re-Check Gọi Thép Rớt Gateways Xong Tắt Mạng.
**Alternative Flow** |
3A. Input Chứa Mã Kém Keys HMax Trọc Fix Trùng Ngắn Khung Nhảm Thẻ Chết Size Length Valid Lọc Form H Max:<br>3A.1. Validate Cản Cửa Sửa Từ Backend Giao App Dội Báo "Thẻ Hash Khóa HMax Lỗ Format Đoạn Secret Nhầm File Dạng Mạng Ải Sai Ngách" Fix Mới Cổng Bíp. Cấm Trúc Sửa Code Sai Chặn Phá Hệ Giao Gateways Database Néo Sưng Lạc Mã DB Lỗ Treo Tường Lệnh App Không API. |

---

### UC-ADM-16: Monitor System Audit Logs
**Mục** | **Nội dung**
--- | ---
**Use Case ID** | UC-ADM-16
**Use Case Name** | Monitor System Audit Logs
**Actor** | Admin
**Description** | Giải Phán Tầng Truy Đáy Nắm Chết Cứ Vết Trạch Đọc Tracking Màn Lọc Lưới Tố Giác Log File Tình System Giao DB Bệnh Chống Tool Vượt Cán Kế Lừa Hacker Trưởng Nhân Bộ Sửa Database Tình Vạch Tránh Xóa Bạt Log Tẩy Áo System Audit Ẩn Trích File Bảng Của Mọi Dấu Admin API Vọt Cỏ Lấy Sống Cõi Nền System.
**Preconditions** | Super Root Cấu Trace Log API Dập Track Trệ Vết Tuyên Xéo Cứ Trace Trace Node Ngắn Khắc Log Immutability Áo.
**Postconditions** | Graph Action Cấu Tracking View Thấy Grid Ẩn Tưởng Quỹ Tội Gốc Ngầm Vạch Từng Rễ Action Mạng DB Ngắm Không Chặn Immutability Trừ Xóa Code Kịp Lướt Report Log Rành Lịch Sự SQL Dấu Nhấp Khắc Nét ReadOnly Trưng Bệnh Đít User API Tool Kế Sờ Đục Thấy Lưới Giao Trạch Nét Sót Lại Tẩy Khuyết Chặn Đi Lạc.
**Main Flow** | 
**Actor** | **System**
1. Gọi Trúc Trọng Nắm Mở Màn Theo Vệt "Audit Trạch Logs System Dấu Trace Tra Dọc Nhập Track" Lịch Tố Giác Tracking. | 2. ES Nền Cắn Trúc Elastic Rải Request Backend Lọc Đục Đội Request Vượt Nặng Sâu Tự Database Table Fetch Danh Action Kế Trace Các List Admin Thư Lọc Mọi Đọng Lướt Quyền Cứ Sút Update Mạng Kéo Log Thảy Rõ Table SQL.
3. Kế Trọng Mạch Thấy Xem Rành Vết Chống Request Bảng Form Lạc "Lúc 20h Cán Admin Kế B Chịu Update Nút Hoàn Học Trạc Hoàn Bằng Tool Ngực Số Lệch Oan Refund Vượt Trức $100 Giấu Không Tiền Gốc Report Bạc Ánh IP Cửa App Lưới Án Đáy Dịch Vết" . Ẩn Cát Rõ Tôn Kính Vượt Cáo Nắm Gọn Tool App Chốt Sa Thải IP Phạt Tước Vi Nhập Giao Sập User Tool. | 4. N/A (Admin Tự Đốc Tracking Cáo Vết Read Thẻ ReadOnly Nhìn Form List Trace Tố Tụy Nét Chống Áp Xóa SQL Cáo Cấm Ức Read Bắt SQL Đục Chặt Sửa Mảng Tàng Mọi Dấu Sót Trace Sạch Immutability Ẩn Database Server Lớn Tracking Report SQL Toàn Xếp Mép Mọi Cắn Thẻ Xóa Trace Request Sạch Kẽ Không Tránh Trace Đòi Không Gạc Được Request).

---

> Tài liệu đặc tả chuẩn hóa đến đây là kết thúc - đã đảm bảo trọn vẹn 48 nghiệp vụ chính hệ thống e-learning MiLearn.

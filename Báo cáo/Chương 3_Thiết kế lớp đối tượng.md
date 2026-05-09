3.2.3.Thiết kế lớp đối tượng
a)Biểu đồ lớp VOPC của các ca sử dụng

b)Biểu đồ tuần tự

Biểu đồ tuần tự mô tả luồng tương tác giữa các đối tượng trong các use case chính của hệ thống. Dưới đây là các biểu đồ tuần tự cho các luồng nghiệp vụ quan trọng:

**1. Luồng Đăng ký và Mua khóa học (Student)**
- **Bước 1:** Người dùng --(Chọn mục Đăng ký)--> Frontend --(Gửi request)--> Backend --(Validate dữ liệu)--> Database --(Lưu thông tin)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị thành công)--> Người dùng
- **Bước 2:** Người dùng --(Tìm kiếm khóa học)--> Frontend --(Gửi request)--> Backend --(Query courses)--> Database --(Trả danh sách)--> Backend --(Truyền dữ liệu)--> Frontend --(Hiển thị danh sách)--> Người dùng
- **Bước 3:** Người dùng --(Thêm vào giỏ hàng)--> Frontend --(Gửi request)--> Backend --(Cập nhật cart)--> Database --(Lưu cart)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị cart)--> Người dùng
- **Bước 4:** Người dùng --(Thanh toán)--> Frontend --(Gửi request)--> Payment Gateway --(Xử lý thanh toán)--> Backend --(Cập nhật enrollment)--> Database --(Ghi nhận giao dịch)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị thành công)--> Người dùng

**2. Luồng Tạo khóa học (Instructor)**
- **Bước 1:** Giảng viên --(Tạo khóa học mới)--> Frontend --(Gửi request)--> Backend --(Validate thông tin)--> Database --(Lưu course draft)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị form)--> Giảng viên
- **Bước 2:** Giảng viên --(Thêm sections/lessons)--> Frontend --(Gửi request)--> Backend --(Cập nhật curriculum)--> Database --(Lưu cấu trúc)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị curriculum)--> Giảng viên
- **Bước 3:** Giảng viên --(Upload video)--> Frontend --(Gửi file)--> Media Server --(Xử lý file)--> Backend --(Tạo HLS streams)--> Database --(Lưu media info)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị video)--> Giảng viên
- **Bước 4:** Giảng viên --(Tạo quiz)--> Frontend --(Gửi request)--> Backend --(Lưu quiz)--> Database --(Ghi nhận câu hỏi)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị quiz)--> Giảng viên
- **Bước 5:** Giảng viên --(Submit duyệt)--> Frontend --(Gửi request)--> Backend --(Cập nhật status)--> Database --(Lưu status PENDING)--> Backend --(Gửi notification)--> Admin --(Nhận thông báo)--> Admin

**3. Luồng Kiểm duyệt khóa học (Administrator)**
- **Bước 1:** Admin --(Xem danh sách chờ duyệt)--> Frontend --(Gửi request)--> Backend --(Query pending courses)--> Database --(Trả danh sách)--> Backend --(Truyền dữ liệu)--> Frontend --(Hiển thị danh sách)--> Admin
- **Bước 2:** Admin --(Review khóa học)--> Frontend --(Gửi request)--> Backend --(Lấy course details)--> Database --(Trả thông tin)--> Backend --(Truyền dữ liệu)--> Frontend --(Hiển thị details)--> Admin
- **Bước 3:** Admin --(Approve/Reject)--> Frontend --(Gửi request)--> Backend --(Cập nhật status)--> Database --(Lưu decision)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị thành công)--> Admin
- **Bước 4:** Backend --(Gửi email)--> Email Service --(Gửi notification)--> Giảng viên --(Nhận kết quả)--> Giảng viên
- **Bước 5:** Backend --(Publish course)--> Database --(Cập nhật status PUBLISHED)--> Backend --(Gửi notification)--> Student --(Có thể mua)--> Student

**4. Luồng Học tập và Progress Tracking (Student)**
- **Bước 1:** Học viên --(Truy cập khóa học)--> Frontend --(Gửi request)--> Backend --(Kiểm tra enrollment)--> Database --(Trả enrollment)--> Backend --(Trả kết quả)--> Frontend --(Load course content)--> Học viên
- **Bước 2:** Học viên --(Xem video lesson)--> Frontend --(Gửi request)--> Backend --(Track progress)--> Database --(Cập nhật completion)--> Backend --(Trả kết quả)--> Frontend --(Cập nhật UI)--> Học viên
- **Bước 3:** Học viên --(Làm quiz)--> Frontend --(Gửi answers)--> Backend --(Validate answers)--> Database --(Lưu kết quả)--> Backend --(Calculate score)--> Frontend --(Hiển thị điểm)--> Học viên
- **Bước 4:** Backend --(Cập nhật XP)--> Gamification Engine --(Calculate XP)--> Database --(Lưu XP)--> Backend --(Gửi notification)--> Frontend --(Hiển thị XP)--> Học viên
- **Bước 5:** Học viên --(Hoàn thành khóa học)--> Frontend --(Gửi request)--> Backend --(Kiểm tra conditions)--> Database --(Validate completion)--> Backend --(Generate certificate)--> Frontend --(Hiển thị certificate)--> Học viên

**5. Luồng AI Assistant và Learning Path**
- **Bước 1:** Học viên --(Chat với AI)--> Frontend --(Gửi message)--> AI Service --(Process message)--> Backend --(Query user context)--> Database --(Trả profile)--> AI Service --(Generate response)--> Backend --(Trả response)--> Frontend --(Hiển thị response)--> Học viên
- **Bước 2:** AI Service --(Đề xuất learning path)--> Backend --(Tạo curriculum)--> Database --(Lưu path)--> Backend --(Trả recommendations)--> Frontend --(Hiển thị path)--> Học viên
- **Bước 3:** Học viên --(Chọn learning path)--> Frontend --(Gửi request)--> Backend --(Enroll courses)--> Database --(Lưu enrollments)--> Backend --(Trả kết quả)--> Frontend --(Hiển thị success)--> Học viên
- **Bước 4:** Backend --(Track progress)--> AI Service --(Adjust recommendations)--> Database --(Cập nhật path)--> Backend --(Gửi updates)--> Frontend --(Hiển thị progress)--> Học viên


c)Biểu đồ lớp chi tiết

**A. Vùng Tài Khoản & Quản Lý Người Dùng**

**1. Lớp đối tượng Người dùng (User)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| User | Class | Đối tượng người dùng cơ bản của hệ thống |
| id | Integer | ID duy nhất của người dùng |
| email | String | Email đăng ký tài khoản |
| password_hash | String | Mật khẩu đã mã hóa |
| full_name | String | Họ và tên đầy đủ |
| avatar_url | String | URL ảnh đại diện |
| role | Enum | Vai trò (STUDENT, INSTRUCTOR, ADMIN, SUPER_ADMIN) |
| status | Integer | Trạng thái tài khoản |
| username | String | Tên đăng nhập |
| email_verified | Boolean | Email đã xác thực chưa |
| last_login_at | DateTime | Lần đăng nhập cuối cùng |
| created_at | DateTime | Ngày tạo tài khoản |
| deleted_at | DateTime | Ngày xóa mềm |

**2. Lớp đối tượng Hồ sơ người dùng (UserProfile)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| UserProfile | Class | Đối tượng hồ sơ chi tiết người dùng |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| bio | String | Tiểu sử |
| phone | String | Số điện thoại |
| gender | String | Giới tính |
| country | String | Quốc gia |
| language | String | Ngôn ngữ |
| address | String | Địa chỉ |
| city | String | Thành phố |
| date_of_birth | Date | Ngày sinh |
| timezone | String | Múi giờ |

**3. Lớp đối tượng Xác thực Giảng viên (InstructorVerification)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| InstructorVerification | Class | Đối tượng xác thực giảng viên |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| experience | String | Kinh nghiệm giảng dạy |
| education | String | Học vấn |
| documents_url | String | URL tài liệu xác thực |
| status | Enum | Trạng thái (PENDING, APPROVED, REJECTED) |
| rejection_reason | String | Lý do từ chối |
| reviewed_by | Integer | ID người duyệt |
| reviewed_at | DateTime | Ngày duyệt |
| created_at | DateTime | Ngày tạo |

**B. Vùng Lõi Khóa Học & Bài Học**

**4. Lớp đối tượng Danh mục Khóa học (CourseCategory)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| CourseCategory | Class | Đối tượng danh mục khóa học |
| id | Integer | ID duy nhất |
| name | String | Tên danh mục |
| slug | String | Slug URL |
| icon | String | Icon danh mục |
| description | String | Mô tả danh mục |
| parent_id | Integer | ID danh mục cha |
| is_active | Boolean | Trạng thái hoạt động |

**5. Lớp đối tượng Khóa học (Course)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Course | Class | Đối tượng khóa học trong hệ thống |
| id | Integer | ID duy nhất của khóa học |
| instructor_id | Integer | ID giảng viên tạo khóa học |
| category_id | Integer | ID danh mục khóa học |
| title | String | Tiêu đề khóa học |
| slug | String | Slug URL |
| short_description | String | Mô tả ngắn |
| description | String | Mô tả chi tiết |
| level | String | Cấp độ |
| language | String | Ngôn ngữ |
| price | Decimal | Giá khóa học |
| discount_price | Decimal | Giá giảm giá |
| status | Enum | Trạng thái (DRAFT, PENDING, PUBLISHED, REJECTED, ARCHIVED) |
| parent_course_id | Integer | ID khóa học cha |
| version | String | Phiên bản |
| is_ai_generated | Boolean | Có do AI tạo không |
| ai_flagged | Boolean | AI đã đánh dấu |
| ai_review_notes | String | Ghi chú AI review |
| review_notes | String | Ghi chú review |
| rejection_reason | String | Lý do từ chối |
| thumbnail_url | String | URL ảnh thumbnail |
| allow_preview | Boolean | Cho phép preview |
| requirements | JSON | Yêu cầu khóa học |
| what_you_will_learn | JSON | Nội dung sẽ học |
| submitted_at | DateTime | Ngày nộp duyệt |
| reviewed_at | DateTime | Ngày duyệt |
| reviewed_by | Integer | ID người duyệt |
| created_at | DateTime | Ngày tạo |
| updated_at | DateTime | Ngày cập nhật |

**6. Lớp đối tượng Chương (Section)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Section | Class | Đối tượng chương trong khóa học |
| id | Integer | ID duy nhất |
| course_id | Integer | ID khóa học |
| title | String | Tiêu đề chương |
| order_index | Integer | Thứ tự chương |
| description | String | Mô tả chương |

**7. Lớp đối tượng Bài học (Lesson)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Lesson | Class | Đối tượng bài học trong khóa học |
| id | Integer | ID duy nhất của bài học |
| section_id | Integer | ID chương |
| title | String | Tiêu đề bài học |
| order_index | Integer | Thứ tự bài học |
| lesson_type | Enum | Loại bài học (THEORY, PRACTICE, EXAM) |
| layout_preset | String | Layout preset |
| blocks | JSON | Nội dung bài học |
| lesson_config | JSON | Cấu hình bài học |
| allow_preview | Boolean | Cho phép preview |

**8. Lớp đối tượng Đăng ký khóa học (CourseEnrollment)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| CourseEnrollment | Class | Đối tượng đăng ký khóa học của học viên |
| id | Integer | ID duy nhất của đăng ký |
| course_id | Integer | ID khóa học |
| student_id | Integer | ID học viên |
| progress | Float | Tiến độ hoàn thành (%) |
| status | Enum | Trạng thái (ACTIVE, COMPLETED, CANCELLED) |
| enrolled_at | DateTime | Ngày đăng ký |
| completed_at | DateTime | Ngày hoàn thành |
| last_accessed_at | DateTime | Lần truy cập cuối |

**9. Lớp đối tượng Tiến độ bài học (LessonProgress)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| LessonProgress | Class | Đối tượng theo dõi tiến độ bài học |
| id | Integer | ID duy nhất của tiến độ |
| enrollment_id | Integer | ID đăng ký khóa học |
| lesson_id | Integer | ID bài học |
| is_completed | Boolean | Đã hoàn thành chưa |
| progress | Float | Tiến độ hoàn thành |
| time_spent | Integer | Thời gian học (giây) |
| completion_data | JSON | Dữ liệu hoàn thành |
| attempts | Integer | Số lần thử |
| score | Decimal | Điểm số |
| passed | Boolean | Đã qua chưa |
| last_updated_at | DateTime | Ngày cập nhật cuối |

**10. Lớp đối tượng Đánh giá khóa học (CourseReview)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| CourseReview | Class | Đối tượng đánh giá khóa học |
| id | Integer | ID duy nhất |
| course_id | Integer | ID khóa học |
| user_id | Integer | ID người dùng |
| rating | Integer | Đánh giá sao |
| comment | String | Bình luận |
| is_public | Boolean | Công khai |
| created_at | DateTime | Ngày tạo |

**C. Vùng Kiểm Tra & Đánh Giá**

**11. Lớp đối tượng Bài kiểm tra (Exam)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Exam | Class | Đối tượng bài kiểm tra |
| id | Integer | ID duy nhất |
| lesson_id | Integer | ID bài học |
| config | JSON | Cấu hình bài kiểm tra |
| is_ai_generated | Boolean | AI tạo |

**12. Lớp đối tượng Câu hỏi (Question)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Question | Class | Đối tượng câu hỏi trong bài kiểm tra |
| id | Integer | ID duy nhất |
| exam_id | Integer | ID bài kiểm tra |
| question_type | String | Loại câu hỏi |
| content | String | Nội dung câu hỏi |
| answers_data | JSON | Dữ liệu câu trả lời |

**13. Lớp đối tượng Nộp bài kiểm tra (ExamSubmission)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| ExamSubmission | Class | Đối tượng nộp bài kiểm tra |
| id | Integer | ID duy nhất |
| exam_id | Integer | ID bài kiểm tra |
| student_id | Integer | ID học viên |
| submission_data | JSON | Dữ liệu nộp bài |
| score | Float | Điểm số |
| feedback | String | Phản hồi |
| submitted_at | DateTime | Ngày nộp |

**D. Vùng Thương Mại & Thanh Toán**

**14. Lớp đối tượng Hóa đơn (Invoice)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Invoice | Class | Đối tượng hóa đơn thanh toán |
| id | Integer | ID duy nhất |
| invoice_number | String | Số hóa đơn |
| user_id | Integer | ID người dùng |
| total_amount | Decimal | Tổng số tiền |
| subtotal | Decimal | Thành tiền |
| discount | Decimal | Giảm giá |
| tax | Decimal | Thuế |
| payment_method | String | Phương thức thanh toán |
| status | Enum | Trạng thái (PENDING, PAID, FAILED, REFUNDED) |
| issued_at | DateTime | Ngày phát hành |
| paid_at | DateTime | Ngày thanh toán |

**15. Lớp đối tượng Giỏ hàng (Cart)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Cart | Class | Đối tượng giỏ hàng |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |

**16. Lớp đối tượng Mục giỏ hàng (CartItem)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| CartItem | Class | Đối tượng mục trong giỏ hàng |
| id | Integer | ID duy nhất |
| cart_id | Integer | ID giỏ hàng |
| item_type | String | Loại mục |
| item_id | Integer | ID mục |
| added_at | DateTime | Ngày thêm |

**17. Lớp đối tượng Ví (Wallet)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Wallet | Class | Đối tượng ví tiền |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| balance | Decimal | Số dư |
| updated_at | DateTime | Ngày cập nhật |

**18. Lớp đối tượng Giao dịch ví (WalletTransaction)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| WalletTransaction | Class | Đối tượng giao dịch ví |
| id | Integer | ID duy nhất |
| wallet_id | Integer | ID ví |
| amount | Decimal | Số tiền |
| transaction_type | String | Loại giao dịch |
| status | String | Trạng thái |
| created_at | DateTime | Ngày tạo |

**E. Vùng Hệ Sinh Thái Học Tập & Gamification**

**19. Lớp đối tượng Q&A Bài học (LessonQna)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| LessonQna | Class | Đối tượng Q&A bài học |
| id | Integer | ID duy nhất |
| lesson_id | Integer | ID bài học |
| student_id | Integer | ID học viên |
| content | String | Nội dung câu hỏi |
| video_timestamp | Integer | Thời gian video |
| created_at | DateTime | Ngày tạo |

**20. Lớp đối tượng Trả lời Q&A (QnaReply)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| QnaReply | Class | Đối tượng trả lời Q&A |
| id | Integer | ID duy nhất |
| qna_id | Integer | ID câu hỏi |
| user_id | Integer | ID người dùng |
| content | String | Nội dung trả lời |
| created_at | DateTime | Ngày tạo |

**21. Lớp đối tượng Thông báo (Notification)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Notification | Class | Đối tượng thông báo hệ thống |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| title | String | Tiêu đề thông báo |
| content | String | Nội dung thông báo |
| type | Enum | Loại thông báo (SYSTEM, SOCIAL, TRANSACTIONAL) |
| category | String | Danh mục |
| priority | String | Mức độ ưu tiên |
| event_key | String | Key sự kiện |
| reference_type | String | Loại tham chiếu |
| reference_id | Integer | ID tham chiếu |
| action_url | String | URL hành động |
| data_json | JSON | Dữ liệu bổ sung |
| is_read | Boolean | Đã đọc chưa |
| seen_at | DateTime | Ngày xem |
| read_at | DateTime | Ngày đọc |
| created_at | DateTime | Ngày tạo |

**22. Lớp đối tượng Thông báo (Announcement)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Announcement | Class | Đối tượng thông báo khóa học |
| id | Integer | ID duy nhất |
| instructor_id | Integer | ID giảng viên |
| course_id | Integer | ID khóa học |
| title | String | Tiêu đề |
| content | String | Nội dung |
| created_at | DateTime | Ngày tạo |

**23. Lớp đối tượng Lộ trình học tập (LearningPath)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| LearningPath | Class | Đối tượng lộ trình học tập AI |
| id | Integer | ID duy nhất |
| student_id | Integer | ID học viên |
| ai_prompt | String | Prompt AI |
| roadmap_json | JSON | Lộ trình JSON |
| created_at | DateTime | Ngày tạo |

**24. Lớp đối tượng XP Người dùng (UserXpProgress)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| UserXpProgress | Class | Đối tượng tiến độ XP |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| current_xp | Integer | XP hiện tại |
| current_level | Integer | Cấp độ hiện tại |
| total_xp_earned | Integer | Tổng XP đã kiếm |
| daily_xp | Integer | XP hàng ngày |
| weekly_xp | Integer | XP hàng tuần |
| monthly_xp | Integer | XP hàng tháng |
| streak_days | Integer | Số ngày liên tục |
| longest_streak | Integer | Chuỗi dài nhất |
| last_activity_date | DateTime | Ngày hoạt động cuối |
| created_at | DateTime | Ngày tạo |
| updated_at | DateTime | Ngày cập nhật |

**25. Lớp đối tượng Giao dịch XP (XpTransaction)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| XpTransaction | Class | Đối tượng giao dịch XP |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| xp_amount | Integer | Số XP |
| source_type | String | Loại nguồn |
| source_id | Integer | ID nguồn |
| description | String | Mô tả |
| created_at | DateTime | Ngày tạo |

**26. Lớp đối tượng Thành tựu (Achievement)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Achievement | Class | Đối tượng thành tựu |
| id | Integer | ID duy nhất |
| name | String | Tên thành tựu |
| description | String | Mô tả |
| icon_url | String | URL icon |
| category | String | Danh mục |
| rarity | String | Độ hiếm |
| xp_reward | Integer | Thưởng XP |
| condition_type | String | Loại điều kiện |
| condition_target | Integer | Mục tiêu điều kiện |
| condition_data | JSON | Dữ liệu điều kiện |
| is_active | Boolean | Đang hoạt động |
| created_at | DateTime | Ngày tạo |

**27. Lớp đối tượng Thành tựu người dùng (UserAchievement)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| UserAchievement | Class | Đối tượng thành tựu người dùng |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| achievement_id | Integer | ID thành tựu |
| progress | Integer | Tiến độ |
| is_unlocked | Boolean | Đã mở khóa |
| unlocked_at | DateTime | Ngày mở khóa |
| created_at | DateTime | Ngày tạo |
| updated_at | DateTime | Ngày cập nhật |

**28. Lớp đối tượng Chuỗi ngày học (UserStreak)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| UserStreak | Class | Đối tượng chuỗi ngày học |
| id | Integer | ID duy nhất |
| user_id | Integer | ID người dùng |
| current_streak | Integer | Chuỗi hiện tại |
| longest_streak | Integer | Chuỗi dài nhất |
| last_activity_date | DateTime | Ngày hoạt động cuối |

**F. Vùng Chứng Chỉ**

**29. Lớp đối tượng Chứng chỉ (Certificate)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| Certificate | Class | Đối tượng chứng chỉ |
| id | Integer | ID duy nhất |
| student_id | Integer | ID học viên |
| course_id | Integer | ID khóa học |
| certificate_code | String | Mã chứng chỉ |
| certificate_url | String | URL chứng chỉ |
| issued_at | DateTime | Ngày cấp |
| created_at | DateTime | Ngày tạo |

**G. Vùng Practice & Exam**

**30. Lớp đối tượng Nộp bài Practice (PracticeSubmission)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| PracticeSubmission | Class | Đối tượng nộp bài practice |
| id | Integer | ID duy nhất |
| lesson_id | Integer | ID bài học |
| user_id | Integer | ID người dùng |
| code | String | Code nộp |
| language | String | Ngôn ngữ |
| test_results | JSON | Kết quả test |
| score | Decimal | Điểm số |
| passed | Boolean | Đã qua |
| submitted_at | DateTime | Ngày nộp |

**31. Lớp đối tượng Làm bài kiểm tra (ExamAttempt)**
| Tên lớp | Kiểu dữ liệu | Mô tả |
|---------|-------------|-------|
| ExamAttempt | Class | Đối tượng lần làm bài kiểm tra |
| id | Integer | ID duy nhất |
| lesson_id | Integer | ID bài học |
| user_id | Integer | ID người dùng |
| answers | JSON | Câu trả lời |
| score | Decimal | Điểm số |
| passed | Boolean | Đã qua |
| time_spent | Integer | Thời gian làm |
| started_at | DateTime | Thời gian bắt đầu |
| submitted_at | DateTime | Thời gian nộp |
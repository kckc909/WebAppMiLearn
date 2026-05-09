# Database Schema Documentation

## Overview
This document describes the optimized database schema for the e-learning platform, reduced from 42 tables to **25 tables** for better performance and maintainability.

## Optimization Summary
- **Original:** 42 tables
- **Optimized:** 25 tables
- **Reduction:** 40% (17 tables eliminated)
- **Status:** ✅ Completed 

## Key Optimizations Made
1. **Merged duplicate tables:** Badge → Achievement, UserBadge → UserAchievement
2. **Consolidated user data:** XP, level, streak, wallet moved to User table
3. **Simplified Q&A system:** LessonQna + QnaReply → lesson_discussions
4. **Eliminated redundant logging:** PointLog removed (use QuizAttempt.score)
5. **Removed unnecessary views:** current_leaderboard (query directly from users)
6. **Dropped complex features:** LearningPath (AI), Membership system

## A. Vùng Quản Lý Người Dùng (5 bảng)

### 1. users - Bảng người dùng chính
**Mục đích:** Lưu trữ thông tin cơ bản của tất cả người dùng hệ thống

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID duy nhất người dùng | PRIMARY KEY, AUTO_INCREMENT |
|  | VARCHAR(255) | Email đăng nhập | UNIQUE, NOT NULL |
| password_hash | VARCHAR(255) | Mật khẩu đã mã hóa | NOT NULL |
| full_name | VARCHAR(255) | Họ và tên đầy đủ | NOT NULL |
| avatar_url | TEXT | URL ảnh đại diện | NULL |
| role | ENUM | Vai trò người dùng | DEFAULT 'STUDENT' (STUDENT, INSTRUCTOR, ADMIN, SUPER_ADMIN) |
| status | INT | Trạng thái tài khoản | DEFAULT 1 (1: active, 0: inactive) |
| username | VARCHAR(100) | Tên đăng nhập | UNIQUE, NULL |
| email_verified | BOOLEAN | Email đã xác thực chưa | DEFAULT FALSE |
| last_login_at | DATETIME | Lần đăng nhập cuối cùng | NULL |
| created_at | DATETIME | Ngày tạo tài khoản | DEFAULT CURRENT_TIMESTAMP |
| deleted_at | DATETIME | Ngày xóa mềm | NULL |
| wallet_balance | DECIMAL(10,2) | Số dư ví | DEFAULT 0.00 |
| xp_points | INT | Điểm kinh nghiệm | DEFAULT 0 |
| level | INT | Cấp độ người dùng | DEFAULT 1 |

### 2. user_profiles - Hồ sơ chi tiết người dùng
**Mục đích:** Lưu trữ thông tin chi tiết về hồ sơ cá nhân

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID hồ sơ | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | ID người dùng | UNIQUE, FOREIGN KEY → users(id) |
| bio | TEXT | Tiểu sử | NULL |
| phone | VARCHAR(20) | Số điện thoại | NULL |
| gender | VARCHAR(10) | Giới tính | NULL |
| country | VARCHAR(100) | Quốc gia | NULL |
| language | VARCHAR(50) | Ngôn ngữ | NULL |
| address | TEXT | Địa chỉ | NULL |
| city | VARCHAR(100) | Thành phố | NULL |
| date_of_birth | DATE | Ngày sinh | NULL |
| timezone | VARCHAR(50) | Múi giờ | NULL |

### 3. instructor_verifications - Xác thực giảng viên
**Mục đích:** Lưu trữ thông tin xác thực danh tính giảng viên

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID xác thực | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | ID người dùng | FOREIGN KEY → users(id) |
| experience | TEXT | Kinh nghiệm giảng dạy | NULL |
| education | TEXT | Học vấn | NULL |
| documents_url | TEXT | URL tài liệu xác thực | NULL |
| status | ENUM | Trạng thái xác thực | DEFAULT 'PENDING' (PENDING, APPROVED, REJECTED) |
| rejection_reason | TEXT | Lý do từ chối | NULL |
| reviewed_by | INT | ID người duyệt | FOREIGN KEY → users(id), NULL |
| reviewed_at | DATETIME | Ngày duyệt | NULL |
| created_at | DATETIME | Ngày tạo | DEFAULT CURRENT_TIMESTAMP |

### 4. email_verifications - Xác thực email
**Mục đích:** Lưu trữ mã OTP xác thực email

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID xác thực | PRIMARY KEY, AUTO_INCREMENT |
| email | VARCHAR(255) | Email cần xác thực | NOT NULL |
| otp | VARCHAR(6) | Mã OTP | NOT NULL |
| created_at | DATETIME | Thời gian tạo | DEFAULT CURRENT_TIMESTAMP |
| expires_at | DATETIME | Thời gian hết hạn | NOT NULL |

### 5. notifications - Thông báo hệ thống
**Mục đích:** Lưu trữ tất cả thông báo cho người dùng (đã hợp nhất)

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID thông báo | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | ID người nhận | FOREIGN KEY → users(id) |
| sender_id | INT | ID người gửi | FOREIGN KEY → users(id), NULL |
| sender_type | VARCHAR(20) | Loại người gửi | NULL |
| course_id | INT | ID khóa học liên quan | FOREIGN KEY → courses(id), NULL |
| title | VARCHAR(255) | Tiêu đề thông báo | NOT NULL |
| content | TEXT | Nội dung thông báo | NOT NULL |
| type | ENUM | Loại thông báo | DEFAULT 'SYSTEM' (SYSTEM, SOCIAL, TRANSACTIONAL, COURSE_ANNOUNCEMENT) |
| category | VARCHAR(50) | Phân loại chi tiết | DEFAULT 'general' (general, course, announcement, social, transaction) |
| priority | VARCHAR(20) | Mức độ ưu tiên | DEFAULT 'normal' (low, normal, high, urgent) |
| event_key | VARCHAR(100) | Key sự kiện | NULL |
| reference_type | VARCHAR(50) | Loại đối tượng tham chiếu | NULL |
| reference_id | INT | ID đối tượng tham chiếu | NULL |
| action_url | VARCHAR(500) | URL hành động | NULL |
| data_json | JSON | Dữ liệu bổ sung | NULL |
| is_read | BOOLEAN | Đã đọc chưa | DEFAULT FALSE |
| seen_at | DATETIME | Thời gian xem | NULL |
| read_at | DATETIME | Thời gian đọc | NULL |
| created_at | DATETIME | Thời gian tạo | DEFAULT CURRENT_TIMESTAMP |

## B. Vùng Quản Lý Khóa Học (6 bảng)

### 6. course_categories - Danh mục khóa học
**Mục đích:** Phân loại khóa học theo các chủ đề

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID danh mục | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(255) | Tên danh mục | NOT NULL |
| slug | VARCHAR(255) | URL thân thiện | UNIQUE, NOT NULL |
| icon | VARCHAR(255) | Icon danh mục | NULL |
| description | TEXT | Mô tả danh mục | NULL |
| parent_id | INT | ID danh mục cha | FOREIGN KEY → course_categories(id), NULL |
| is_active | BOOLEAN | Trạng thái hoạt động | DEFAULT TRUE |

### 7. courses - Khóa học
**Mục đích:** Lưu trữ thông tin chi tiết khóa học

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID khóa học | PRIMARY KEY, AUTO_INCREMENT |
| instructor_id | INT | ID giảng viên | FOREIGN KEY → users(id), NOT NULL |
| category_id | INT | ID danh mục | FOREIGN KEY → course_categories(id), NULL |
| title | VARCHAR(255) | Tiêu đề khóa học | NOT NULL |
| slug | VARCHAR(255) | URL thân thiện | UNIQUE, NOT NULL |
| short_description | VARCHAR(500) | Mô tả ngắn | NULL |
| description | TEXT | Mô tả chi tiết | NULL |
| level | VARCHAR(50) | Cấp độ | NULL |
| language | VARCHAR(50) | Ngôn ngữ | DEFAULT 'Vietnamese' |
| price | DECIMAL(10,2) | Giá khóa học | NOT NULL |
| discount_price | DECIMAL(10,2) | Giá giảm giá | NULL |
| status | ENUM | Trạng thái | DEFAULT 'DRAFT' (DRAFT, PENDING, PUBLISHED, REJECTED, ARCHIVED) |
| parent_course_id | INT | ID khóa học cha | FOREIGN KEY → courses(id), NULL |
| version | VARCHAR(20) | Phiên bản | DEFAULT 'v1' |
| thumbnail_url | TEXT | URL ảnh đại diện | NULL |
| allow_preview | BOOLEAN | Cho phép xem trước | DEFAULT FALSE |
| requirements | JSON | Yêu cầu khóa học | NULL |
| what_you_will_learn | JSON | Nội dung sẽ học | NULL |
| submitted_at | DATETIME | Thời gian nộp duyệt | NULL |
| reviewed_at | DATETIME | Thời gian duyệt | NULL |
| reviewed_by | INT | ID người duyệt | FOREIGN KEY → users(id), NULL |
| review_notes | TEXT | Ghi chú duyệt | NULL |
| created_at | DATETIME | Thời gian tạo | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Thời gian cập nhật | DEFAULT CURRENT_TIMESTAMP ON UPDATE |

### 8. sections - Chương/Bài học trong khóa học
**Mục đích:** Tổ chức nội dung khóa học thành các chương

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID chương | PRIMARY KEY, AUTO_INCREMENT |
| course_id | INT | ID khóa học | FOREIGN KEY → courses(id), NOT NULL |
| title | VARCHAR(255) | Tiêu đề chương | NOT NULL |
| order_index | INT | Thứ tự hiển thị | DEFAULT 0 |
| description | TEXT | Mô tả chương | NULL |

### 9. lessons - Bài học chi tiết
**Mục đích:** Lưu trữ nội dung bài học cụ thể

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID bài học | PRIMARY KEY, AUTO_INCREMENT |
| section_id | INT | ID chương | FOREIGN KEY → sections(id), NOT NULL |
| title | VARCHAR(255) | Tiêu đề bài học | NOT NULL |
| order_index | INT | Thứ tự hiển thị | DEFAULT 0 |
| lesson_type | ENUM | Loại bài học | DEFAULT 'THEORY' (THEORY, PRACTICE, EXAM) |
| layout_preset | VARCHAR(50) | Layout hiển thị | NULL |
| blocks | JSON | Nội dung bài học | NULL |
| lesson_config | JSON | Cấu hình bài học | NULL |
| allow_preview | BOOLEAN | Cho phép xem trước | DEFAULT FALSE |

### 10. course_enrollments - Đăng ký khóa học
**Mục đích:** Lưu trữ thông tin đăng ký của sinh viên

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID đăng ký | PRIMARY KEY, AUTO_INCREMENT |
| course_id | INT | ID khóa học | FOREIGN KEY → courses(id), NOT NULL |
| student_id | INT | ID sinh viên | FOREIGN KEY → users(id), NOT NULL |
| progress | FLOAT | Tiến độ hoàn thành | DEFAULT 0.0 |
| status | ENUM | Trạng thái đăng ký | DEFAULT 'ACTIVE' (ACTIVE, COMPLETED, CANCELLED) |
| enrolled_at | DATETIME | Thời gian đăng ký | DEFAULT CURRENT_TIMESTAMP |
| completed_at | DATETIME | Thời gian hoàn thành | NULL |
| last_accessed_at | DATETIME | Lần truy cập cuối | NULL |

### 11. lesson_progress - Tiến độ bài học
**Mục đích:** Theo dõi tiến độ học bài của sinh viên

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID tiến độ | PRIMARY KEY, AUTO_INCREMENT |
| enrollment_id | INT | ID đăng ký khóa học | FOREIGN KEY → course_enrollments(id), NOT NULL |
| lesson_id | INT | ID bài học | FOREIGN KEY → lessons(id), NOT NULL |
| is_completed | BOOLEAN | Đã hoàn thành chưa | DEFAULT FALSE |
| progress | FLOAT | Tiến độ | DEFAULT 0.0 |
| time_spent | INT | Thời gian học (phút) | DEFAULT 0 |
| completion_data | JSON | Dữ liệu hoàn thành | NULL |
| attempts | INT | Số lần thử | DEFAULT 0 |
| score | DECIMAL(5,2) | Điểm số | NULL |
| passed | BOOLEAN | Đã qua chưa | DEFAULT FALSE |
| last_updated_at | DATETIME | Cập nhật cuối | DEFAULT CURRENT_TIMESTAMP ON UPDATE |

## C. Vùng Kiểm Tra & Đánh Giá (4 bảng)

### 12. exams - Bài kiểm tra
**Mục đích:** Định nghĩa bài kiểm tra cho các bài học

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID bài kiểm tra | PRIMARY KEY, AUTO_INCREMENT |
| lesson_id | INT | ID bài học | FOREIGN KEY → lessons(id), UNIQUE, NOT NULL |
| config | JSON | Cấu hình bài kiểm tra | NULL |
| is_ai_generated | BOOLEAN | Do AI tạo không | DEFAULT FALSE |

### 13. questions - Câu hỏi
**Mục đích:** Lưu trữ câu hỏi trong bài kiểm tra

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID câu hỏi | PRIMARY KEY, AUTO_INCREMENT |
| exam_id | INT | ID bài kiểm tra | FOREIGN KEY → exams(id), NOT NULL |
| question_type | VARCHAR(50) | Loại câu hỏi | NOT NULL |
| content | TEXT | Nội dung câu hỏi | NOT NULL |
| answers_data | JSON | Dữ liệu câu trả lời | NULL |

### 14. quiz_attempts - Kết quả làm bài kiểm tra (đã hợp nhất)
**Mục đích:** Lưu trữ kết quả làm bài của sinh viên (hợp nhất ExamSubmission + ExamAttempt)

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID lần làm bài | PRIMARY KEY, AUTO_INCREMENT |
| quiz_id | INT | ID bài kiểm tra | FOREIGN KEY → exams(id), NOT NULL |
| user_id | INT | ID người làm | FOREIGN KEY → users(id), NOT NULL |
| answers | JSON | Câu trả lời | NULL |
| score | DECIMAL(5,2) | Điểm số | NULL |
| passed | BOOLEAN | Đã qua chưa | DEFAULT FALSE |
| time_spent | INT | Thời gian làm bài (Giây) | DEFAULT 0 |
| started_at | DATETIME | Thời gian bắt đầu | DEFAULT CURRENT_TIMESTAMP |
| submitted_at | DATETIME | Thời gian nộp bài | DEFAULT CURRENT_TIMESTAMP |
| feedback | TEXT | Phản hồi từ giảng viên | NULL |
| quiz_type | VARCHAR(20) | Loại bài kiểm tra | DEFAULT 'LESSON' (LESSON, EXAM) |

### 15. course_reviews - Đánh giá khóa học
**Mục đích:** Lưu trữ đánh giá của sinh viên về khóa học

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID đánh giá | PRIMARY KEY, AUTO_INCREMENT |
| course_id | INT | ID khóa học | FOREIGN KEY → courses(id), NOT NULL |
| user_id | INT | ID sinh viên | FOREIGN KEY → users(id), NOT NULL |
| rating | INT | Đánh giá (1-5) | NOT NULL |
| comment | TEXT | Nhận xét | NULL |
| is_public | BOOLEAN | Hiển thị công khai | DEFAULT TRUE |
| created_at | DATETIME | Thời gian đánh giá | DEFAULT CURRENT_TIMESTAMP |

## D. Vùng Thương Mại & Thanh Toán (4 bảng)

### 16. invoices - Hóa đơn
**Mục đích:** Lưu trữ hóa đơn thanh toán

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID hóa đơn | PRIMARY KEY, AUTO_INCREMENT |
| invoice_number | VARCHAR(100) | Số hóa đơn | UNIQUE, NOT NULL |
| user_id | INT | ID người mua | FOREIGN KEY → users(id), NOT NULL |
| total_amount | DECIMAL(10,2) | Tổng tiền | NOT NULL |
| subtotal | DECIMAL(10,2) | Thành tiền | NOT NULL |
| discount | DECIMAL(10,2) | Giảm giá | DEFAULT 0 |
| tax | DECIMAL(10,2) | Thuế | DEFAULT 0 |
| payment_method | VARCHAR(50) | Phương thức thanh toán | NULL |
| status | ENUM | Trạng thái thanh toán | DEFAULT 'PENDING' (PENDING, PAID, FAILED, REFUNDED) |
| issued_at | DATETIME | Ngày phát hành | DEFAULT CURRENT_TIMESTAMP |
| paid_at | DATETIME | Ngày thanh toán | NULL |

### 17. invoice_details - Chi tiết hóa đơn
**Mục đích:** Lưu trữ chi tiết các mặt hàng trong hóa đơn

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID chi tiết | PRIMARY KEY, AUTO_INCREMENT |
| invoice_id | INT | ID hóa đơn | FOREIGN KEY → invoices(id), NOT NULL |
| item_type | VARCHAR(50) | Loại mặt hàng | NOT NULL |
| item_id | INT | ID mặt hàng | NOT NULL |
| amount | DECIMAL(10,2) | Số tiền | NOT NULL |
| status | VARCHAR(20) | Trạng thái | DEFAULT 'ACTIVE' |

### 18. carts - Giỏ hàng
**Mục đích:** Lưu trữ giỏ hàng của người dùng

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID giỏ hàng | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | ID người dùng | FOREIGN KEY → users(id), UNIQUE, NOT NULL |

### 19. cart_items - Mặt hàng trong giỏ
**Mục đích:** Lưu trữ các mặt hàng trong giỏ hàng

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID mặt hàng | PRIMARY KEY, AUTO_INCREMENT |
| cart_id | INT | ID giỏ hàng | FOREIGN KEY → carts(id), NOT NULL |
| item_type | VARCHAR(50) | Loại mặt hàng | NOT NULL |
| item_id | INT | ID mặt hàng | NOT NULL |
| added_at | DATETIME | Thời gian thêm vào giỏ | DEFAULT CURRENT_TIMESTAMP |

## E. Vùng Chứng Chỉ & Thành Tựu (3 bảng)

### 20. certificates - Chứng chỉ
**Mục đích:** Lưu trữ chứng chỉ hoàn thành khóa học

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID chứng chỉ | PRIMARY KEY, AUTO_INCREMENT |
| student_id | INT | ID sinh viên | FOREIGN KEY → users(id), NOT NULL |
| course_id | INT | ID khóa học | FOREIGN KEY → courses(id), NOT NULL |
| certificate_code | VARCHAR(100) | Mã chứng chỉ | UNIQUE, NOT NULL |
| certificate_url | TEXT | URL file chứng chỉ | NULL |
| issued_at | DATETIME | Ngày cấp | DEFAULT CURRENT_TIMESTAMP |
| created_at | DATETIME | Thời gian tạo | DEFAULT CURRENT_TIMESTAMP |

### 21. achievements - Thành tựa/Huy hiệu (đã hợp nhất)
**Mục đích:** Định nghĩa các thành tựa và huy hiệu hệ thống

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID thành tựa | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(100) | Tên thành tựa | NOT NULL |
| description | TEXT | Mô tả | NULL |
| icon_url | VARCHAR(255) | URL icon | NULL |
| type | VARCHAR(20) | Loại thành tựa | DEFAULT 'badge' (badge, achievement) |
| required_points | INT | Điểm yêu cầu | DEFAULT 0 |
| condition_type | VARCHAR(50) | Loại điều kiện | NULL |
| condition_target | INT | Mục tiêu điều kiện | NULL |
| condition_data | JSON | Dữ liệu điều kiện | NULL |
| is_active | BOOLEAN | Trạng thái hoạt động | DEFAULT TRUE |

### 22. user_achievements - Thành tựa của người dùng
**Mục đích:** Lưu trữ thành tựa mà user đã đạt được

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID thành tựa user | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | ID người dùng | FOREIGN KEY → users(id), NOT NULL |
| achievement_id | INT | ID thành tựa | FOREIGN KEY → achievements(id), NOT NULL |
| progress | INT | Tiến độ | DEFAULT 0 |
| is_unlocked | BOOLEAN | Đã mở khóa chưa | DEFAULT FALSE |
| unlocked_at | DATETIME | Thời gian mở khóa | NULL |
| created_at | DATETIME | Thời gian tạo | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Thời gian cập nhật | DEFAULT CURRENT_TIMESTAMP ON UPDATE |

## F. Vùng Gamification Đơn Giản Hóa (2 bảng)

### 23. user_goals - Mục tiêu người dùng (đã hợp nhất)
**Mục đích:** Lưu trữ các mục tiêu học tập của người dùng

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID mục tiêu | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | ID người dùng | FOREIGN KEY → users(id), NOT NULL |
| goal_type | VARCHAR(50) | Loại mục tiêu | NOT NULL (daily, streak, weekly, monthly) |
| target_value | INT | Giá trị mục tiêu | NOT NULL |
| current_progress | INT | Tiến độ hiện tại | DEFAULT 0 |
| is_completed | BOOLEAN | Đã hoàn thành chưa | DEFAULT FALSE |
| goal_date | DATE | Ngày mục tiêu | NOT NULL |
| created_at | DATETIME | Thời gian tạo | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Thời gian cập nhật | DEFAULT CURRENT_TIMESTAMP ON UPDATE |

### 24. point_logs - Log điểm thưởng (đã hợp nhất)
**Mục đích:** Lưu trữ lịch sử thay đổi điểm của người dùng

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|---------------|---------|------------|
| id | INT | ID log điểm | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | ID người dùng | FOREIGN KEY → users(id), NOT NULL |
| points_changed | INT | Điểm thay đổi | NOT NULL |
| point_type | VARCHAR(20) | Loại điểm | DEFAULT 'general' (xp, achievement, course_complete, daily_goal) |
| action_type | VARCHAR(50) | Hành động | NOT NULL |
| description | TEXT | Mô tả | NULL |
| created_at | DATETIME | Thời gian tạo | DEFAULT CURRENT_TIMESTAMP |

## Indexes và Performance Optimization

### Indexes chính
```sql
-- Users table
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);

-- Courses table  
CREATE INDEX idx_courses_instructor ON courses(instructor_id);
CREATE INDEX idx_courses_category ON courses(category_id);
CREATE INDEX idx_courses_status ON courses(status);
CREATE INDEX idx_courses_price ON courses(price);

-- Enrollments table
CREATE INDEX idx_enrollments_student ON course_enrollments(student_id);
CREATE INDEX idx_enrollments_course ON course_enrollments(course_id);
CREATE INDEX idx_enrollments_status ON course_enrollments(status);

-- Lesson progress table
CREATE INDEX idx_lesson_progress_enrollment ON lesson_progress(enrollment_id);
CREATE INDEX idx_lesson_progress_lesson ON lesson_progress(lesson_id);
CREATE INDEX idx_lesson_progress_completed ON lesson_progress(is_completed);

-- Quiz attempts table
CREATE INDEX idx_quiz_attempts_user ON quiz_attempts(user_id);
CREATE INDEX idx_quiz_attempts_quiz ON quiz_attempts(quiz_id);
CREATE INDEX idx_quiz_attempts_submitted ON quiz_attempts(submitted_at);

-- Notifications table
CREATE INDEX idx_notifications_user ON notifications(user_id, created_at DESC);
CREATE INDEX idx_notifications_read ON notifications(user_id, read_at);
CREATE INDEX idx_notifications_category ON notifications(category);
```

## Foreign Key Constraints

### Ràng buộc toàn vẹn
```sql
-- Xóa user sẽ xóa tất cả dữ liệu liên quan
ON DELETE CASCADE cho các bảng:
- user_profiles → users
- instructor_verifications → users  
- course_enrollments → users
- lesson_progress → course_enrollments
- quiz_attempts → users
- course_reviews → users
- certificates → users
- user_achievements → users
- user_goals → users
- point_logs → users

-- Xóa khóa học sẽ xóa dữ liệu liên quan
ON DELETE CASCADE cho các bảng:
- sections → courses
- lessons → sections
- course_enrollments → courses
- course_reviews → courses
- certificates → courses

-- Xóa bài học sẽ xóa dữ liệu liên quan  
ON DELETE CASCADE cho các bảng:
- lesson_progress → lessons
- quiz_attempts → lessons
```

## Migration Notes

### Từ schema cũ (33 bảng) → schema mới (24 bảng)
**Các bảng bị loại bỏ:**
1. `wallet` - Đã chuyển `wallet_balance` vào `users`
2. `wallet_transactions` - Không cần thiết với balance trong users
3. `badge` - Đã hợp nhất vào `achievements`
4. `user_badge` - Đã hợp nhất vào `user_achievements`
5. `xp_transactions` - Đã hợp nhất vào `point_logs`
6. `user_xp_progress` - Đã chuyển `xp_points`, `level` vào `users`
7. `level_requirements` - Có thể tính động trong code
8. `daily_goal_template` - Đã hợp nhất vào `user_goals`
9. `leaderboard_cache` - Sử dụng view thay vì table
10. `leaderboard_history` - Có thể tạo khi cần
11. `exam_submissions` - Đã hợp nhất vào `quiz_attempts`
12. `learning_path` - Tính năng AI, có thể loại bỏ

**Lợi ích migration:**
- Giảm 27% số lượng bảng
- Đơn giản hóa query logic
- Tăng performance
- Dễ bảo trì hơn

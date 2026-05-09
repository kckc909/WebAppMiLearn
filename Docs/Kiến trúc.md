# STRUCTURE — MILEARN SYSTEM
**Mô tả hệ thống theo phân hệ nghiệp vụ**
Version: 3.0 | Cập nhật: 03/03/2026

> Tài liệu này mô tả **8 phân hệ nghiệp vụ** của MiLearn, mỗi phân hệ gồm:
> 1. Chức năng (theo vai trò)
> 2. Giao diện (màn hình / trang)
> 3. Luồng nghiệp vụ (sơ đồ)

---

## MỤC LỤC

| # | Phân hệ (Tên chuyên mục) | Vai trò chính | Bắt đầu tại Dòng |
|---|---------------------------|---------------|------------------|
| 1 | [Identity & Access Management](#1-identity--access-management) | Tất cả | Dòng 26 |
| 2 | [Course Marketplace](#2-course-marketplace) | Student, Visitor | Dòng 115 |
| 3 | [Course Authoring & Curriculum](#3-course-authoring--curriculum) | Instructor, Admin | Dòng 197 |
| 4 | [Learning & Progress Tracking](#4-learning--progress-tracking) | Student | Dòng 297 |
| 5 | [Gamification & Retention](#5-gamification--retention) | Student | Dòng 401 |
| 6 | [Tokenomics, Payment & Revenue](#6-tokenomics-payment--revenue) | Student, Instructor, Admin | Dòng 662 |
| 7 | [Administration & Governance](#7-administration--governance) | Admin | Dòng 780 |
| 8 | [Membership & Subscriptions](#8-membership--subscriptions) | Student, Admin | Dòng 878 |
---

# 1. IDENTITY & ACCESS MANAGEMENT

> **Mục tiêu:** Quản lý danh tính, xác thực, phân quyền và hồ sơ người dùng cho toàn hệ thống.

## 1.1. Chức năng

### 1.1.1. Đăng ký & Đăng nhập

| Chức năng | Mô tả | Vai trò |
|-----------|-------|---------|
| Đăng ký email | Nhập Email + Password + xác nhận email qua link | Tất cả |
| Đăng nhập email | Email + Password, Remember me, rate-limit 5 lần → CAPTCHA | Tất cả |
| Quên mật khẩu | Gửi reset link qua email, link hết hạn sau 1h | Tất cả |
| Đổi mật khẩu | Nhập mật khẩu cũ + mới, không trùng 3 lần trước | Tất cả |
| Đăng xuất | Xóa session, logout khỏi tất cả thiết bị (tùy chọn) | Tất cả |
| Quản lý phiên | Xem danh sách phiên đăng nhập, thiết bị, IP, thu hồi | Tất cả |

### 1.1.2. Quản lý hồ sơ

| Chức năng | Mô tả | Vai trò |
|-----------|-------|---------|
| Cập nhật thông tin | Họ tên, ngày sinh, giới tính, bio (500 ký tự) | Tất cả |
| Ảnh đại diện | Upload ảnh, crop, resize, giới hạn 5MB, lưu vào Storage Server | Tất cả |
| Thông tin chuyên môn | Trường học / công ty / chức vụ / ngành nghề / kinh nghiệm | Student, Instructor |
| Social links | LinkedIn, GitHub, website cá nhân | Instructor, Student |
| Cài đặt riêng tư | Ẩn/hiện profile, tiến độ, chứng chỉ, streak | Tất cả |
| Hồ sơ công khai | Trang profile hiển thị cho người khác (slug: /instructors/:username) | Instructor |

### 1.1.3. Phân quyền

| Role | Quyền truy cập |
|------|----------------|
| `visitor` | Xem danh sách khóa học, trang giới thiệu |
| `student` | Mua khóa, học, theo dõi tiến độ, gamification |
| `instructor` | Tạo/quản lý khóa học, xem doanh thu, phân tích |
| `admin` | Toàn quyền hệ thống, duyệt nội dung, quản lý user |

---

## 1.2. Giao diện

| Trang | Route | Mô tả |
|-------|-------|-------|
| Đăng nhập | `/login` | Form email + password, link quên mật khẩu, nút đăng nhập |
| Đăng ký | `/register` | Form đăng ký, validation real-time, password strength |
| Quên mật khẩu | `/forgot-password` | Nhập email → gửi link reset |
| Đặt lại mật khẩu | `/reset-password?token=` | Form mật khẩu mới (từ link email) |
| Hồ sơ cá nhân | `/profile` | Xem và chỉnh sửa thông tin cá nhân, avatar, bio |
| Cài đặt tài khoản | `/settings` | Đổi email, mật khẩu, phiên đăng nhập, thông báo, giao diện |
| Hồ sơ công khai GV | `/instructors/:username` | Trang công khai của giảng viên, khóa học, đánh giá |

---

## 1.3. Luồng nghiệp vụ

### Luồng đăng ký tài khoản
```
Visitor → /register
  → Nhập Email + Password
  → Validation (email hợp lệ, password đủ mạnh)
  → Submit → Backend tạo user (status: unverified)
  → Gửi email xác nhận
  → Người dùng click link trong email
  → Backend kích hoạt tài khoản (status: active)
  → Redirect → /login (hoặc auto-login)
```

### Luồng đăng nhập & JWT
```
Client → POST /auth/login { email, password }
  → Backend xác thực credential
  → Trả về: Access Token (15m) + Refresh Token (7d)
  → Client lưu token (Memory + HttpOnly Cookie)
  → Các request sau: Authorization: Bearer <access_token>
  → Access token hết hạn → POST /auth/refresh (dùng refresh token)
  → Refresh token hết hạn → Redirect /login
```

### Luồng phân quyền API
```
Request → JwtAuthGuard (xác thực token)
        → RolesGuard (kiểm tra role)
        → Controller xử lý (nếu pass)
        → 401 Unauthorized (nếu token invalid)
        → 403 Forbidden (nếu sai role)
```

---

# 2. COURSE MARKETPLACE

> **Mục tiêu:** Trưng bày, tìm kiếm và mua khóa học. Là "mặt tiền" của hệ thống.

## 2.1. Chức năng

### 2.1.1. Khám phá khóa học (Visitor / Student)

| Chức năng | Mô tả |
|-----------|-------|
| Trang chủ | Banner hero, khóa học nổi bật, danh mục, đánh giá, CTA đăng ký |
| Danh sách khóa học | Grid/list khóa học toàn bộ, lọc, sắp xếp, phân trang |
| Tìm kiếm | Full-text search theo tên, mô tả, giảng viên, tag |
| Lọc nâng cao | Theo danh mục, mức độ, giá, rating, thời lượng, ngôn ngữ |
| Chi tiết khóa học | Thông tin đầy đủ: mô tả, mục tiêu, yêu cầu, curriculum preview, rating |
| Xem trước nội dung | Bài học preview miễn phí (do giảng viên đánh dấu) |
| Wishlist | Lưu khóa học yêu thích (cần đăng nhập) |

### 2.1.2. Đánh giá & xếp hạng (Student)

| Chức năng | Mô tả |
|-----------|-------|
| Viết đánh giá | Rating 1-5 sao + nhận xét text (sau khi mua và học ≥ 30%) |
| Chỉnh sửa đánh giá | Sửa/xóa đánh giá của chính mình |
| Xem tất cả đánh giá | Lọc theo số sao, sắp xếp theo mới nhất / hữu ích |
| Báo cáo đánh giá | Báo cáo đánh giá spam/không phù hợp |

### 2.1.3. Gợi ý AI (Student đã đăng nhập)

| Chức năng | Mô tả |
|-----------|-------|
| Khóa học gợi ý | Dựa trên lịch sử học, profile, mục tiêu (Gemini API) |
| Lộ trình học | Gợi ý thứ tự các khóa học để đạt mục tiêu |
| "Có thể bạn thích" | Collaborative filtering dựa trên user tương tự |

### 2.1.4. Quản lý danh mục (Admin)

| Chức năng | Mô tả |
|-----------|-------|
| Tạo/sửa danh mục | Tên, slug, icon, mô tả, danh mục cha |
| Phân cấp danh mục | 2 cấp: Category → Sub-category |
| Ẩn/hiện danh mục | Tạm ẩn khi ít nội dung |

---

## 2.2. Giao diện

| Trang | Route | Mô tả |
|-------|-------|-------|
| Trang chủ | `/` | Landing page: hero, featured, categories, testimonials |
| Danh sách khóa học | `/courses` | Grid + sidebar lọc, sắp xếp, phân trang |
| Chi tiết khóa học | `/courses/:slug` | Thông tin đầy đủ, CTA mua/học |
| Trang tìm kiếm | `/search?q=` | Kết quả tìm kiếm, filter, sắp xếp |
| Danh sách giảng viên | `/instructors` | Trang liệt kê giảng viên nổi bật |
| Wishlist | `/student/wishlist` | Danh sách khóa học đã lưu |
| Quản lý danh mục | `/admin/categories` | CRUD danh mục (Admin) |

---

## 2.3. Luồng nghiệp vụ

### Luồng tìm kiếm & chọn khóa học
```
Visitor/Student → Nhập từ khóa hoặc chọn danh mục
  → Xem danh sách kết quả (lọc / sắp xếp)
  → Click vào khóa học → Trang chi tiết
  → Xem curriculum preview, đánh giá, thông tin GV
  → [Nếu miễn phí] → Click "Đăng ký miễn phí" → Enrollment
  → [Nếu trả phí] → Click "Mua ngay" → Luồng thanh toán
```

### Luồng đánh giá khóa học
```
Student (đã mua, học ≥ 30%) → Vào trang chi tiết khóa học
  → Click "Viết đánh giá"
  → Chọn số sao (1-5) + nhập nhận xét
  → Submit → Backend lưu review, cập nhật rating trung bình
  → Hiển thị đánh giá trong danh sách
```

---

# 3. COURSE AUTHORING & CURRICULUM

> **Mục tiêu:** Cho phép giảng viên xây dựng nội dung khóa học và quản lý vòng đời xuất bản.

## 3.1. Chức năng

### 3.1.1. Tạo & quản lý khóa học (Instructor)

| Chức năng | Mô tả |
|-----------|-------|
| Tạo khóa học | Tên, mô tả, danh mục, cấp độ, ngôn ngữ, thumbnail |
| Xây dựng curriculum | Thêm Section (chương) → Lesson (bài) theo thứ tự |
| Nội dung bài học | Video / Text (Markdown) / Quiz / Assignment |
| Upload video | Gửi file lên Storage Server, lưu URL vào DB |
| Cài đặt bài preview | Đánh dấu bài học được xem miễn phí trước khi mua |
| Quản lý tài liệu | Đính kèm PDF, slide vào bài học |
| Định giá | Free / Paid (VND), cài đặt khuyến mãi |
| Nộp duyệt | Submit khóa học lên Admin duyệt trước khi publish |
| Lịch sử phiên bản | Xem lịch sử thay đổi, cập nhật nội dung sau publish |
| Ẩn/xóa khóa học | Tạm ẩn (giữ enrollment) hoặc xóa (nếu chưa có student) |

### 3.1.2. Công cụ tạo nội dung (Instructor)

| Công cụ | Mô tả |
|---------|-------|
| Video Upload | Upload MP4/WebM, hiển thị thanh tiến trình, tự động lưu URL |
| Text Editor | Markdown editor với preview, hỗ trợ code block, table, image |
| Quiz Builder | Tạo câu hỏi: Trắc nghiệm 1 đáp án / nhiều đáp án / Đúng-Sai / Điền vào chỗ trống |
| Assignment | Giao bài tập: mô tả, file đính kèm, hạn nộp, rubric chấm điểm |
| Manage Q&A | Trả lời câu hỏi của học viên trong khóa học |

### 3.1.3. Quản lý vòng đời (Admin)

| Chức năng | Mô tả |
|-----------|-------|
| Hàng đợi duyệt | Danh sách khóa học chờ duyệt |
| Xem xét nội dung | Preview đầy đủ nội dung trước khi phê duyệt |
| Phê duyệt / Từ chối | Kèm lý do nếu từ chối, thông báo cho giảng viên |
| Yêu cầu chỉnh sửa | Gửi danh sách vấn đề cần sửa cho giảng viên |
| Gỡ xuất bản | Gỡ khóa học vi phạm chính sách |

---

## 3.2. Giao diện

| Trang | Route | Vai trò | Mô tả |
|-------|-------|---------|-------|
| Dashboard GV | `/instructor/studio` | Instructor | Tổng quan: doanh thu, học viên, rating, khóa học |
| Danh sách khóa học GV | `/instructor/courses` | Instructor | CRUD khóa học của tôi, trạng thái |
| Tạo khóa học | `/instructor/courses/create` | Instructor | Form tạo mới theo các bước |
| Chỉnh sửa thông tin | `/instructor/courses/:id/edit` | Instructor | Sửa tên, mô tả, giá, thumbnail |
| Curriculum Builder | `/instructor/courses/:id/curriculum` | Instructor | Kéo-thả Section/Lesson, upload video, tạo quiz |
| Quản lý học viên | `/instructor/courses/:id/students` | Instructor | Danh sách học viên, tiến độ, liên hệ |
| Analytics khóa học | `/instructor/courses/:id/analytics` | Instructor | Biểu đồ views, completion rate, revenue |
| Hàng đợi duyệt | `/admin/courses/pending` | Admin | Danh sách chờ duyệt, filter, search |
| Review khóa học | `/admin/courses/:id/review` | Admin | Preview toàn bộ, approve/reject |

---

## 3.3. Luồng nghiệp vụ

### Luồng xây dựng & xuất bản khóa học
```
Instructor → /instructor/courses/create
  → Nhập thông tin cơ bản (Tên, danh mục, cấp độ, giá)
  → Vào Curriculum Builder
    → Tạo Section 1 → Thêm Lesson (Video/Text/Quiz)
    → Upload video → Gửi lên Storage Server → Nhận URL → Lưu DB
    → Tiếp tục thêm Section, Lesson
  → Cài đặt bài preview miễn phí
  → Nhập mô tả, mục tiêu, yêu cầu học trước
  → Click "Nộp duyệt"
  → Backend gửi thông báo cho Admin

Admin → /admin/courses/pending
  → Xem danh sách chờ duyệt
  → Mở /admin/courses/:id/review → Preview toàn bộ
  → [Phê duyệt] → Course status = published → Hiển thị trên Marketplace
  → [Từ chối] → Nhập lý do → Gửi thông báo cho Instructor
  → [Yêu cầu sửa] → Gửi checklist vấn đề → Course về Draft

Instructor (nhận từ chối/sửa)
  → Xem lý do → Chỉnh sửa → Nộp duyệt lại
```

### Luồng upload video lên Storage Server
```
Instructor chọn file video (MP4, ≤500MB)
  → Frontend gửi POST /media/upload (multipart)
  → Backend nhận, kiểm tra mime type, kích thước
  → Backend forward file lên Storage Server: POST /upload
  → Storage Server lưu vào MinIO bucket "videos"
  → Trả về { key, url, size }
  → Backend lưu media_asset vào DB (url, key, uploader_id)
  → Trả URL về Frontend
  → Frontend cập nhật lesson.videoUrl = URL nhận được
```

---

# 4. LEARNING & PROGRESS TRACKING

> **Mục tiêu:** Tổ chức trải nghiệm học tập, theo dõi tiến độ và cấp phát chứng chỉ.

## 4.1. Chức năng

### 4.1.1. Học viên đăng ký & học (Student)

| Chức năng | Mô tả |
|-----------|-------|
| Đăng ký khóa học | Tạo enrollment sau thanh toán thành công (hoặc free) |
| Danh sách khóa đang học | Xem tất cả khóa đã đăng ký, tiến độ, trạng thái |
| Trang học bài | Video player + sidebar curriculum + ghi chú + Q&A |
| Tiếp tục học | Resume từ vị trí dừng lại, tự động lưu mỗi 10 giây |
| Đánh dấu hoàn thành | Tự động khi xem ≥ 90% video, hoặc submit quiz/assignment |
| Ghi chú thời điểm | Ghi chú gắn với timestamp video, export PDF |
| Hỏi & Đáp | Đặt câu hỏi gắn timestamp, xem câu trả lời của GV/học viên khác |

### 4.1.2. Video Player

| Tính năng | Mô tả |
|-----------|-------|
| Controls cơ bản | Play/Pause, Seek, Volume, Fullscreen, Timeline |
| Tốc độ phát | 0.5x → 2x (bước 0.25) |
| Chất lượng | Auto / 360p / 720p / 1080p (tùy file upload) |
| Picture-in-Picture | Tách cửa sổ player ra ngoài khi đọc nội dung khác |
| Phím tắt | Space=Play/Pause, ←/→=±5s, ↑/↓=Volume, F=Fullscreen |
| Phụ đề | Hiển thị phụ đề nếu giảng viên upload file .srt/.vtt |
| Streaming an toàn | Signed URL từ Storage Server (hết hạn sau 1h) |

### 4.1.3. Theo dõi tiến độ (Student)

| Chức năng | Mô tả |
|-----------|-------|
| Tiến độ khóa học | % hoàn thành = lessons_done / total_lessons × 100 |
| Tiến độ bài học | Đã xem / Đang xem / Chưa xem |
| Biểu đồ học tập | Thời gian học theo ngày/tuần |
| Mục tiêu học | Tự đặt mục tiêu số bài/tuần |
| Lịch sử học | Danh sách các bài đã hoàn thành, có timestamp |

### 4.1.4. Chứng chỉ (Certificate)

| Chức năng | Mô tả |
|-----------|-------|
| Điều kiện nhận | Hoàn thành 100% lessons + đạt ≥ 70% điểm quiz trung bình |
| Tạo chứng chỉ | Auto-generate PDF, lưu file vào Storage Server (bucket: certificates) |
| Tải về | Download PDF, PNG |
| Chia sẻ | Link public xác thực, chia sẻ LinkedIn |
| Xác thực | Trang public `/verify/:certificateId` với QR code |
| Danh sách | Xem tất cả chứng chỉ đã nhận |

---

## 4.2. Giao diện

| Trang | Route | Mô tả |
|-------|-------|-------|
| Danh sách khóa đang học | `/student/my-courses` | Grid khóa học + tiến độ, nút tiếp tục học |
| Trang học bài | `/student/my-courses/:courseId/learn/:lessonId` | Full-screen player + sidebar curriculum + tabs ghi chú/Q&A |
| Tiến độ chi tiết | `/student/progress` | Biểu đồ, thống kê, mục tiêu |
| Danh sách chứng chỉ | `/student/certificates` | Grid chứng chỉ, tải về, chia sẻ |
| Xác thực chứng chỉ | `/verify/:certificateId` | Trang public hiển thị thông tin hợp lệ/không hợp lệ |
| Dashboard học viên | `/student/dashboard` | Tổng quan: tiếp tục học, streak, gợi ý, thông báo |

---

## 4.3. Luồng nghiệp vụ

### Luồng học bài & cập nhật tiến độ
```
Student → /student/my-courses/:courseId/learn/:lessonId
  → Backend kiểm tra enrollment tồn tại
  → [Lesson = Video]
      → Frontend gọi GET /media/signed-url/:assetId
      → Backend kiểm tra enrollment → Gọi Storage Server lấy signed URL
      → Video player stream từ Storage Server qua signed URL
      → Cứ 10 giây: POST /enrollments/progress { lessonId, position }
      → Khi đạt ≥ 90% duration → POST /enrollments/complete { lessonId }
      → Backend cập nhật lesson_progress (status = completed)
      → Tính lại course_progress (%)
      → Kiểm tra điều kiện chứng chỉ
  → [Lesson = Quiz]
      → Hiển thị câu hỏi → Student trả lời → Submit
      → Backend chấm điểm, lưu kết quả, cập nhật progress
  → [Đủ điều kiện chứng chỉ]
      → Backend generate PDF → Upload lên Storage Server (bucket: certificates)
      → Lưu certificate entity (url, issued_at)
      → Gửi email + thông báo cho Student
```

### Luồng cấp chứng chỉ
```
Trigger: course_progress = 100% AND avg_quiz_score ≥ 70%
  → Backend tạo Certificate entity
  → Gọi template engine tạo HTML
  → Convert sang PDF (puppeteer)
  → Upload PDF lên Storage Server (bucket: certificates)
  → Lưu URL vào certificate.file_url
  → Gửi thông báo Student
  → Student → /student/certificates → Download / Share
```

---

# 5. GAMIFICATION & RETENTION

> **Mục tiêu:** Xây dựng thói quen học tập bền vững, tăng tỉ lệ hoàn thành khóa học và tạo vòng lặp tái mua.

---

## 5.0. Tổng quan kinh tế Gamification

Hệ thống dùng **2 loại tiền tệ độc lập**:

```
┌──────────────────────────────────────────────────────────┐
│   XP (Kinh nghiệm)          │   💎 Điểm (Xu)            │
├─────────────────────────────┼────────────────────────────┤
│  Chỉ KIẾM được (học tập)    │  KIẾM được + MUA được      │
│  Không chi tiêu được        │  Dùng để mua/mở nội dung   │
│  Xác định Level & Danh hiệu │  Không ảnh hưởng Level     │
│  Không bao giờ mất đi       │  Có thể tiêu hết           │
└─────────────────────────────┴────────────────────────────┘
```

---

## 5.1. Chức năng

### 5.1.1. XP & Cấp độ (Level)

**Cách kiếm XP:**

| Hành động | XP |
|-----------|-----|
| Xem xong video bài học (≥ 90%) | +3 XP |
| Học ngày liên tiếp (streak daily) | +5 XP/ngày |
| Hoàn thành quiz (70–84%) | +10 XP |
| Hoàn thành quiz (85–99%) | +12 XP |
| Hoàn thành quiz (100%) | +15 XP |
| Nộp assignment | +25 XP |
| Hoàn thành mục tiêu tuần | +20 XP |
| Hoàn thành khóa học | +50 XP |
| Nhận chứng chỉ | +100 XP |
| Được upvote câu trả lời Q&A | +2 XP/upvote (tối đa 20 XP/ngày) |

**Bảng Level & Quyền lợi tích lũy** (mỗi level chứa tất cả quyền lợi cấp thấp hơn):

| Level | XP cần | Danh hiệu | Quyền lợi mới tại level này |
|-------|--------|-----------|------------------------------|
| 1 | 0 | Người mới bắt đầu | Học khóa free, đặt câu hỏi Q&A |
| 2 | 100 | Học viên | Mua khóa học bằng tiền/điểm, viết đánh giá |
| 3 | 300 | Người học chuyên cần | +50 💎 bonus, trả lời Q&A người khác |
| 4 | 550 | Người học tích cực | Streak Freeze slot tăng: tối đa 4 |
| 5 | 800 | Người học nâng cao | **Giảm giá 5%** mọi giao dịch, +80 💎 bonus |
| 6 | 1,200 | Người học xuất sắc | Badge profile đặc biệt (màu xanh) |
| 7 | 1,500 | Thành thạo | +100 💎 bonus, Streak Freeze slot tăng: tối đa 5 |
| 8 | 2,000 | Học giả | Ưu tiên hiển thị câu trả lời Q&A |
| 9 | 2,200 | Học giả cao cấp | +120 💎 bonus |
| 10 | 2,500 | Chuyên gia | **Giảm giá 10%**, +150 💎/tháng tự động |
| 12 | 3,500 | Chuyên gia cấp cao | Avatar frame đặc biệt |
| 15 | 5,000 | Tinh hoa | **1 khóa học free/quý** (≤ 300,000đ), Streak Freeze max → 6 |
| 18 | 6,500 | Huyền thoại | +300 💎/tháng tự động, badge vàng |
| 20 | 8,000 | Bậc thầy | **Giảm giá 15% vĩnh viễn**, VIP support, tên màu vàng |

---

### 5.1.2. 💎 Hệ thống Điểm (Xu)

**Cách KIẾM Điểm:**

| Nguồn | Điểm | Ghi chú |
|-------|------|---------|
| Nạp tiền | 1,000đ = 10 💎 | Kênh chính |
| Tăng Level | Theo bảng level | Bonus 1 lần |
| Streak milestone | Xem bảng streak bên dưới | |
| Mở Badge mới | 20–100 💎 tuỳ độ hiếm | |
| Hoàn thành mục tiêu tuần | 30 💎 | Reset mỗi tuần |
| Welcome bonus (lần đầu) | 100 💎 | 1 lần duy nhất |
| Điểm danh hàng ngày | 5 💎/ngày | Yêu cầu streak > 0 |
| Được upvote Q&A | 2 💎/upvote | Tối đa 20 💎/ngày |
| Giới thiệu bạn bè mua khóa | 200 💎 | Khi bạn mua khóa đầu tiên |

**Cách DÙNG Điểm:**

| Mục đích | Điểm | Ghi chú |
|----------|------|---------|
| Mua khóa học (thay tiền mặt) | Quy đổi: 10 💎 = 1,000đ | Có thể dùng kết hợp tiền + điểm |
| Mở preview 1 bài học | 50 💎 | Xem thử trước khi mua khóa |
| Mua Streak Freeze thêm | 100 💎/lần | Tích vào kho dự trữ |
| Đặt lại mục tiêu tuần | 30 💎 | Thay đổi mục tiêu giữa chừng |
| Mua Avatar Frame đặc biệt | 200–500 💎 | Cosmetic |

---

### 5.1.3. Streak (Chuỗi ngày học)

| Chức năng | Mô tả |
|-----------|-------|
| Tính streak | Mỗi ngày học ≥ 7 phút → +1 ngày streak |
| Hiển thị | 🔥 N ngày liên tiếp trên dashboard và profile |
| Mất streak | Không học trong 24h → streak về 0 (cảnh báo lúc 21:00 và 22:00) |
| Streak Freeze | Mặc định tối đa 3; tăng lên theo Level; mua thêm bằng 💎 |
| Streak dài nhất | Lưu kỷ lục riêng, không thay đổi khi mất streak hiện tại |

**Phần thưởng Streak Milestone:**

| Milestone | Điểm nhận | Badge | Bonus khác |
|-----------|-----------|-------|-----------|
| 7 ngày | +50 💎 | Streak Starter | — |
| 14 ngày | +80 💎 | — | — |
| 30 ngày | +200 💎 | 30-Day Warrior | — |
| 60 ngày | +400 💎 | — | — |
| 100 ngày | +1,000 💎 | Unbreakable | Avatar Frame đặc biệt |
| 180 ngày | +2,000 💎 | — | — |
| 365 ngày | +5,000 💎 | Legendary | Tên màu vàng + Badge huyền thoại |

---

### 5.1.4. Huy hiệu (Badge) & Voucher ngẫu nhiên

**Bảng Badge:**

| Nhóm | Badge | Điều kiện | 💎 thưởng |
|------|-------|-----------|-----------|
| Học tập | First Step | Hoàn thành bài học đầu tiên | 20 💎 |
| Học tập | Perfect Score | Đạt 100% một bài quiz | 30 💎 |
| Học tập | Bookworm | Hoàn thành 5 khóa học | 80 💎 |
| Học tập | Polymath | Chứng chỉ trong 5 danh mục | 100 💎 |
| Streak | Streak Starter | 7 ngày liên tiếp | 50 💎 |
| Streak | 30-Day Warrior | 30 ngày liên tiếp | 200 💎 |
| Streak | Unbreakable | 100 ngày liên tiếp | 1,000 💎 |
| Cộng đồng | Helpful | Trả lời 10 câu Q&A được upvote | 50 💎 |
| Đặc biệt | Early Adopter | Đăng ký trong tháng đầu ra mắt | 100 💎 |

**Cơ chế Voucher ngẫu nhiên:**

Mỗi khi **Tăng Level** hoặc **Mở Badge mới** → hệ thống tặng 1 Voucher ngẫu nhiên:

```
Rủi ro Voucher:
├── Thường  (70%): Giảm 10% cho 1 khóa bất kỳ  HOẶC  +100 💎
├── Hiếm    (25%): Giảm 30% cho 1 khóa bất kỳ  HOẶC  +300 💎
└── Siêu hiếm (5%): 1 khóa học miễn phí (≤ 500,000đ) HOẶC  +1,000 💎
```

Học viên chọn nhận Voucher hoặc quy đổi sang 💎.  
Voucher có hạn sử dụng 30 ngày.

---

### 5.1.5. Bảng xếp hạng (Leaderboard)

| Loại | Mô tả |
|------|-------|
| Tuần này | Top XP trong tuần, reset mỗi thứ 2 |
| Tháng này | Top XP trong tháng |
| Toàn thời gian | Top học viên all-time |
| Bạn bè | Xếp hạng trong nhóm theo dõi lẫn nhau |

---

### 5.1.6. Mục tiêu học tập

| Chức năng | Mô tả |
|-----------|-------|
| Đặt mục tiêu tuần | Tự chọn: số bài / số giờ / số XP |
| Theo dõi mục tiêu | Progress bar real-time |
| Hoàn thành mục tiêu | Thông báo + 30 💎 + 20 XP bonus |
| Đổi mục tiêu giữa chừng | Tốn 30 💎 |
| Đề xuất mục tiêu | AI đề xuất dựa trên lịch sử tuần trước |

---

## 5.2. Giao diện

| Trang | Route | Mô tả |
|-------|-------|-------|
| Dashboard (Gamification widget) | `/student/dashboard` | Streak, XP bar, Điểm 💎, leaderboard mini, mục tiêu tuần |
| Thành tích & Huy hiệu | `/student/achievements` | Badge (earned/locked), XP timeline, level progress |
| Bảng xếp hạng | `/student/leaderboard` | Tab tuần/tháng/all-time/bạn bè |
| Ví điểm & Nạp điểm | `/student/wallet` | Số dư 💎, lịch sử giao dịch, nạp thêm |
| Voucher của tôi | `/student/vouchers` | Danh sách voucher, hạn dùng, áp dụng |
| Mục tiêu | (widget trong dashboard) | Đặt và theo dõi mục tiêu tuần |

> **Lưu ý:** Thêm 2 màn hình mới vào kế hoạch Stitch: **S18 — Ví điểm** và **S19 — Voucher**

---

## 5.3. Luồng nghiệp vụ

### Luồng tính XP, Điểm & kiểm tra streak
```
Student hoàn thành bài học (video ≥ 90% / quiz submit)
  → Backend: POST /enrollments/complete { lessonId }
  → GamificationService.onLessonComplete(userId, lessonId)
    1. Cộng XP tương ứng → lưu xp_log
    2. Kiểm tra level-up (tổng XP >= ngưỡng level tiếp theo?)
       → Nếu level-up:
           Cộng 💎 bonus theo level
           Tặng 1 Voucher ngẫu nhiên
           Gửi thông báo "Level Up!"
    3. Cập nhật streak:
         hôm nay đã học → bỏ qua
         hôm qua đã học → streak + 1, last_activity = now, +5 XP, +5 💎
         lâu hơn → kiểm tra streak_freeze:
           Có freeze → dùng 1 freeze, streak giữ
           Không → streak = 1 (reset), ghi nhận streak dài nhất nếu cần
    4. Kiểm tra streak milestone (7/14/30/60/100/180/365)
       → Nếu đạt milestone: cộng 💎 + badge + thông báo
    5. Kiểm tra badge mới (Any badge condition met?)
       → Nếu có badge mới: cộng 💎 + tặng Voucher ngẫu nhiên
  → Trả về { xpEarned, coinsEarned, newXpTotal, levelUp, newLevel, badgesEarned, voucher }
  → Frontend hiển thị popup "+XP +💎" animation
```

### Luồng nạp Điểm (💎)
```
Student → /student/wallet → [Nạp điểm]
  → Chọn gói: 50k/100k/200k/500k
  → Redirect sang VNPay/MoMo
  → Thanh toán thành công
  → Backend: cộng 💎 vào wallet (tỉ lệ 1,000đ = 10 💎)
  → Lưu coin_transaction { userId, amount, type: 'purchase', ref: orderId }
  → Gửi thông báo "Nạp điểm thành công"
```

### Luồng dùng Điểm mua khóa học
```
Student → Trang khóa học → [Mua bằng 💎]
  → Hệ thống kiểm tra số dư 💎 >= giá quy đổi
  → Tạo order { paymentMethod: 'coins', coinsUsed: X }
  → Trừ 💎 khỏi wallet
  → Tạo enrollment
  → Lưu coin_transaction { type: 'spent', ref: orderId }
  → Cộng XP "Nhận chứng chỉ mới" nếu áp dụng
```

### Luồng nhắc nhở streak sắp mất
```
Mỗi tối 21:00 → Scheduled Job chạy
  → Lấy danh sách user: streak > 0 AND chưa học hôm nay
  → Gửi push notification / email: "🔥 Streak X ngày sắp mất!"
  → Nếu đến 22:00 vẫn chưa học → gửi reminder lần 2
  → Nếu user có streak_freeze → hint "Bạn còn N lần bảo vệ streak"
```

---

## 5.4. Entities bổ sung

| Entity | Mô tả |
|--------|-------|
| `xp_log` | user_id, amount, action, ref_id, created_at |
| `coin_wallet` | user_id, balance, updated_at |
| `coin_transaction` | user_id, amount, type (earn/spend/purchase), ref_id, created_at |
| `user_badge` | user_id, badge_id, earned_at |
| `voucher` | id, user_id, type, discount_value, expires_at, used_at |
| `user_streak` | user_id, current_streak, longest_streak, last_activity_date, freeze_count |

---




# 6. TOKENOMICS, PAYMENT & REVENUE


> **Mục tiêu:** Quản lý cơ chế ví điểm nội bộ (Tokenomics), xử lý giao dịch nạp/rút tiền, chia sẻ doanh thu và quản lý tài chính nền tảng.

## 6.0. Cơ chế Ví Điện Tử & Tokenomics

Hệ thống hoạt động dựa trên mô hình **Quy đổi Tiền Thật thành Điểm Nền Tảng (💎) / Token**. 
* Mọi giao dịch nạp tiền mặt của người dùng đều chuyển thẳng vào tài khoản thu hộ ngân hàng của Admin (Nền tảng).
* Người dùng sử dụng Điểm để giao dịch mua bán khóa học bên trong hệ thống.

### 6.0.1. Chính sách Nạp Điểm (Top-up)
- **Tỉ lệ quy đổi mặc định:** `1,000 VND = 10 💎`
- Người dùng (Học viên) thanh toán qua VNPay/MoMo để nạp điểm vào ví nội bộ. Hệ thống chịu phí cổng thanh toán ở bước này.

### 6.0.2. Chính sách Rút Tiền (Cash-out & Platform Fee)
Hệ thống xử lý việc rút điểm ngược trở lại thành Tiền VNĐ với mức **Khấu hao (n%)** theo cơ chế thu hồi doanh thu nền tảng, phân cụ thể thành 2 đối tượng:

1. **Đối với Giảng Viên (Rút doanh thu): `n = 20%`**
   - Giảng viên kiếm được Điểm từ việc học viên mua khóa học.  
   - Khi rút tiền từ ví, hệ thống nền tảng thu phí **20%** (Đã bao gồm chi phí bảo trì hệ thống, phí lưu trữ Video và phí ngân hàng). Giảng viên thực nhận về 80% giá trị tiền thật. Đoạn xử lý chuyển tiền là giao dịch **bán thủ công** nhằm mục đích bảo vệ tài sản doanh nghiệp.
2. **Đối với Học viên (Hoàn tiền / Rút điểm thừa): `n = 10%`**
   - Về nguyên tắc, Điểm nạp vào không được phép rút tự do để tránh rủi ro vi phạm pháp luật tài chính (chống rửa tiền). Điểm chỉ có giá trị lưu hành nội bộ.
   - Trong trường hợp bất khả kháng, nếu học viên yêu cầu hoàn trả số dư trong ví, Admin xử lý bồi hoàn thủ công nhưng áp dụng mức phí dịch vụ phạt cứng lên tới **10%**. Bù đắp cho việc nền tảng đã bị trừ phí nạp cửa trên và chi phí nhân sự theo dõi hoàn lại.

---

## 6.1. Chức năng chính

### 6.1.1. Nạp điểm & Mua khóa học (Student)

| Chức năng | Mô tả |
|-----------|-------|
| Nạp Điểm vào Ví | Thanh toán tiền thật qua MoMo/VNPay để nhận tức thời 💎 |
| Mua khóa học bằng 💎 | Thanh toán trực tiếp khóa học bằng số dư Điểm đang có |
| Mã giảm giá | Nhập coupon code, giảm thẳng Điểm phải trả |
| Lịch sử giao dịch | Xem biến động ví điểm (nạp, trừ do mua, cộng do hoàn) |

### 6.1.2. Quản lý doanh thu (Instructor)

| Chức năng | Mô tả |
|-----------|-------|
| Theo dõi doanh thu | Số Điểm kiếm được từ khóa bán ra theo ngày / tuần / tháng |
| Yêu cầu rút tiền | Màn hình đăng ký quy đổi từ 💎 sang VNĐ vào STK ngân hàng |
| Lịch sử chi tiết | Biến động dòng tiền trong ví dựa theo từng giao dịch từ học viên |

### 6.1.3. Quản lý tài chính (Admin)

| Chức năng | Mô tả |
|-----------|-------|
| Quản lý dòng tiền thật| Giám sát tổng tiền nạp thực tế chuyển vào thẻ tài khoản của Nền tảng |
| Quản lý Token Supply | Theo dõi số lượng Điểm đang lưu hành, điểm đã tiêu thụ, điểm nợ |
| Xử lý Rút tiền (Payout) | Phê duyệt chuyển khoản cho Giảng Viên và khấu trừ đúng 20% phí hệ thống |

---

## 6.2. Màn hình Giao diện

| Trang | Route | Vai trò | Mô tả |
|-------|-------|---------|-------|
| Chi tiết khóa học | `/courses/:slug` | Visitor/Student | Nút "Mở khóa bằng X Điểm 💎" |
| Top-up Ví (Nạp điểm) | `/student/wallet/topup` | Student | Nút chọn số lượng nạp, chuyển sang VNPAY |
| Lịch sử mua Điểm | `/student/transactions` | Student | Danh sách giao dịch nạp/tiêu 💎 |
| Doanh thu GV | `/instructor/revenue` | Instructor | Biểu đồ doanh thu Điểm, bảng rút tiền về tài khoản |
| Quản lý Cash-out | `/admin/cashout` | Admin | Quản lý bảng các yêu cầu rút tiền đang chờ thanh toán |

---

## 6.3. Sơ đồ Luồng nghiệp vụ cụ thể

### Luồng nạp Điểm vào ví cá nhân
```
Student → Click "Nạp 100,000 VND để nhận 1000 💎"
  → POST /payments/topup { amount, provider: "vnpay" }
  → Backend gọi VNPay API → Nhận payment URL
  → Redirect Student đến trang cổng thanh toán VNPay/MoMo

[Sau khi thanh toán]
  → VNPay/MoMo callback → POST /payments/callback
  → Backend xác thực chữ ký chống giả mạo
  → [Thành công] → Cộng tức thì 1000 💎 vào ví, lưu Transaction logs
```

### Luồng học viên sử dụng Ví Điểm để mua khóa học
```
Student → Click "Mua khóa học - Giá 1000 💎"
  → Backend kiểm tra số dư Ví phải >= 1000 💎
  → Trừ 1000 💎 khỏi Ví Học Viên (Ví A)
  → Sinh mã Enroll cho tài khoản Học viên
  → Trực tiếp cộng 1000 💎 vào Ví Giảng Viên (Ví B) (Chưa trừ phí ở khâu này)
```

### Luồng thanh khoản / Rút tiền của Giảng viên (Cash-out Rule)
```
Instructor → Tại ví có 10,000 💎 rảnh rỗi → Tạo Lệnh rút (Quy đổi = 1,000,000 VNĐ)
  → Backend sinh yêu cầu báo cáo có status='pending' (đang chờ)
  → Backend tự động tính toán Phí vận hành Nền tảng (Platform cut 20%) = 200,000 VNĐ
  → Tính ra Giảng Viên Thực nhận qua chuyển khoản = 800,000 VNĐ
  → Admin đọc lệnh rút → Admin thao tác mở App Banking thật chuyển khoản 80k cho Giảng Viên
  → Admin bấm xác nhận "Đã chuyển tiền" trên bản dashboard hệ thống
  → Backend thay đổi trạng thái Withdraw thành 'completed', hủy 10,000 💎 vĩnh viễn khỏi ví của Instructor
```

### Luồng kiểm tra & áp dụng mã giảm giá
```
Student nhập coupon code tại trang Checkout
  → POST /coupons/validate { code, courseId }
  → Backend kiểm tra:
      - Coupon tồn tại?
      - Còn hạn sử dụng?
      - Đủ số lần dùng tối đa?
      - Áp dụng được cho khóa học này?
  → [Hợp lệ] → Trả về { discount, newTotal }
  → [Không hợp lệ] → Trả về error message
```

---

# 7. ADMINISTRATION & GOVERNANCE

> **Mục tiêu:** Vận hành, kiểm soát chất lượng và cấu hình toàn bộ hệ thống.

## 7.1. Chức năng

### 7.1.1. Quản lý người dùng

| Chức năng | Mô tả |
|-----------|-------|
| Danh sách người dùng | Tìm kiếm, lọc theo role/trạng thái, phân trang |
| Xem hồ sơ chi tiết | Thông tin, lịch sử học, giao dịch, báo cáo nhận được |
| Đổi role | Student ↔ Instructor, cấp / thu hồi quyền GV |
| Khoá tài khoản | Tạm khóa đăng nhập (vẫn giữ data) |
| Xóa tài khoản | Xóa vĩnh viễn sau 30 ngày ân hạn |
| Gửi thông báo | Gửi thông báo trực tiếp tới một / nhóm user |

### 7.1.2. Kiểm duyệt nội dung

| Chức năng | Mô tả |
|-----------|-------|
| Duyệt khóa học | Xem xét và phê duyệt / từ chối khóa học mới |
| Kiểm duyệt đánh giá | Ẩn/xóa đánh giá spam, không phù hợp |
| Kiểm duyệt Q&A | Ẩn/xóa câu hỏi / câu trả lời vi phạm |
| Kiểm duyệt Blog | Duyệt bài viết trước khi publish |
| Xử lý báo cáo | Xem xét báo cáo từ user, quyết định hành động |

### 7.1.3. Báo cáo & thống kê

| Báo cáo | Mô tả |
|---------|-------|
| Tổng quan hệ thống | Số user, khóa học, doanh thu, enrollment trong kỳ |
| Tăng trưởng | Biểu đồ đăng ký mới, mua khóa theo ngày/tuần/tháng |
| Khóa học phổ biến | Top khóa học theo doanh thu / enrollment / rating |
| GV hàng đầu | Top giảng viên theo doanh thu / học viên |
| Tỷ lệ hoàn thành | Completion rate theo khóa học |

### 7.1.4. Cấu hình hệ thống

| Cấu hình | Mô tả |
|----------|-------|
| Tỷ lệ chia hoa hồng | Điều chỉnh % chia cho GV (mặc định 80/20) |
| Chính sách hoàn tiền | Số ngày hoàn tiền, điều kiện |
| Cài đặt email | SMTP, template email |
| Cài đặt Storage | URL Storage Server, giới hạn file size |
| Cấu hình Gamification | Điểm XP theo hành động, ngưỡng level |
| Quản lý danh mục | CRUD danh mục khóa học |
| Quản lý Banner | Cài đặt banner trang chủ, thông báo hệ thống |

---

## 7.2. Giao diện

| Trang | Route | Mô tả |
|-------|-------|-------|
| Dashboard Admin | `/admin/dashboard` | Tổng quan: KPI, biểu đồ tăng trưởng, cảnh báo |
| Quản lý User | `/admin/users` | Danh sách, tìm kiếm, filter, action |
| Chi tiết User | `/admin/users/:id` | Profile đầy đủ, lịch sử, action |
| Duyệt khóa học | `/admin/courses/pending` | Hàng đợi phê duyệt |
| Quản lý khóa học | `/admin/courses` | Toàn bộ khóa học, filter, action |
| Giao dịch | `/admin/transactions` | Tất cả giao dịch, hoàn tiền |
| Báo cáo | `/admin/reports` | Biểu đồ thống kê, export CSV |
| Cài đặt hệ thống | `/admin/settings` | Cấu hình chung |
| Danh mục | `/admin/categories` | CRUD danh mục |
| Thông báo hệ thống | `/admin/notifications` | Gửi broadcast |

---

## 7.3. Luồng nghiệp vụ

### Luồng xử lý báo cáo vi phạm
```
User → Nhấn "Báo cáo" trên nội dung (khóa học / đánh giá / Q&A)
  → Chọn lý do → Submit
  → Backend tạo Report record (status: pending)

Admin → /admin/reports → Danh sách báo cáo chờ xử lý
  → Mở chi tiết báo cáo → Xem nội dung bị báo cáo
  → [Hợp lệ] → Ẩn/xóa nội dung + Cảnh cáo/Khóa user vi phạm
             → Gửi thông báo cho người báo cáo (đã xử lý)
  → [Không hợp lệ] → Đánh dấu False Positive, bỏ qua
  → Report status = resolved
```

### Luồng tổng quan hệ thống (Dashboard Admin)
```
Admin đăng nhập → /admin/dashboard
  → Hiển thị real-time KPI:
      Tổng user | User mới 30 ngày | Tổng doanh thu | Doanh thu tháng
      Tổng khóa học | Khóa chờ duyệt | Tỷ lệ hoàn thành TB
  → Biểu đồ đường: Đăng ký mới theo ngày (30 ngày gần nhất)
  → Biểu đồ cột: Doanh thu theo tháng (12 tháng)
  → Bảng: Top 5 khóa học phổ biến tuần này
  → Cảnh báo: [Khóa học chờ duyệt] [Báo cáo chưa xử lý]
```

---

---

# 8. MEMBERSHIP & SUBSCRIPTIONS

> **Mục tiêu:** Cung cấp gói dịch vụ thành viên định kỳ dành cho học viên, mang đến trải nghiệm học tập không giới hạn và các đặc quyền cao cấp. Khuyến khích user dùng điểm 💎 để gia hạn.

## 8.1. Chức năng

### 8.1.1. Khám phá & Đăng ký (Student)

| Chức năng | Mô tả |
|-----------|-------|
| Bảng giá gói cước | Hiển thị thông tin quyền lợi của các gói: Free / Premium / Enterprise |
| Thanh toán Membership | Sử dụng Điểm 💎 có sẵn hoặc trực tiếp nạp tiền qua MoMo/VNPay |
| Quản lý chu kỳ | Xem thời hạn còn lại (ví dụ: hết hạn 15/05/2026) |
| Tự động gia hạn | Bật/tắt tự động trừ điểm 💎 gia hạn mỗi tháng |
| Hủy gói cước | Ngừng tự động gia hạn, bảo lưu quyền lợi đến hết chu kỳ |

### 8.1.2. Quyền lợi Membership Premium (Student)

| Đặc quyền | Mô tả |
|-----------|-------|
| Khóa học Free Premium | Truy cập xem không giới hạn kho nội dung danh cho Premium |
| Loại bỏ rào cản | Bỏ qua hoàn toàn quảng cáo nếu có, không bị block thời gian làm quiz |
| Quyền lợi Gamification | Tự động cộng +100 💎 mỗi tháng duy trì, x1.2 lượng XP nhận được |
| Badge đặc quyền | Khung Avatar và Icon riêng cho hội viên Premium |

### 8.1.3. Quản lý hệ thống gói (Admin)

| Chức năng | Mô tả |
|-----------|-------|
| Tạo sửa gói | Thêm mới gói/chu kỳ (Tháng/Năm) và thiết lập giá Điểm |
| Quản lý Subscription | Danh sách tất cả học viên đang là hội viên và lịch sử gia hạn |
| Giới hạn quyền | Đóng, mở gói cũ mà không ảnh hưởng người dùng đang xài |

---

## 8.2. Giao diện

| Trang | Route | Vai trò | Mô tả |
|-------|-------|---------|-------|
| Bảng giá Membership | `/membership` | Visitor/Student | So sánh quyền lợi Free vs Premium, nút Đăng ký |
| Cài đặt gói cước | `/student/settings/subscription` | Student | Tình trạng gói hiện tại, thanh toán, hủy gói, lịch sử |
| Quản lý Membership | `/admin/memberships` | Admin | Quản lý giá các gói và danh sách user Premium |

---

## 8.3. Luồng nghiệp vụ

### Luồng mua / gia hạn Membership bằng Vi Điểm (💎)
```
Student → /membership → Chọn gói Premium (VD: 1500 💎 / tháng)
  → Click "Đăng ký bằng Điểm"
  → Backend kiểm tra số dư > 1500 💎
  → [Không đủ] → Redirect sang trang Nạp 💎
  → [Đủ Điểm] → Trừ 1500 💎 từ ví Student
  → Lưu log coin_transaction (type: 'subscription_payment')
  → Backend tạo/cập nhật Subscription Record (expires_at + 30 ngày)
  → Cập nhật User Role (thêm cờ is_premium=true)
  → Gửi thông báo thành công.
```

---

# TỔNG KẾT: MAPPING CHỨC NĂNG ↔ PHÂN HỆ ↔ VAI TRÒ

```
┌─────────────────────────────────────────────────────────────────┐
│                    HỆ THỐNG MILEARN                             │
├──────────────────────┬──────────────┬──────────────┬───────────┤
│ PHÂN HỆ              │ VISITOR      │ STUDENT      │ INSTRUCTOR│  ADMIN
├──────────────────────┼──────────────┼──────────────┼───────────┤
│ 1. Identity & Access │ Đăng ký/nhập │ ✓ đầy đủ     │ ✓ đầy đủ  │  ✓ + quản lý
│ 2. Course Marketplace│ Xem, tìm kiếm│ + Wishlist   │ Xem       │  + Phê duyệt
│ 3. Course Authoring  │ ✗            │ ✗            │ ✓ đầy đủ  │  + Duyệt
│ 4. Learning & Progress│ ✗            │ ✓ đầy đủ     │ Xem GV    │  Xem thống kê
│ 5. Gamification      │ ✗            │ ✓ đầy đủ     │ ✗         │  Xem/cấu hình
│ 6. Tokenomics        │ ✗            │ Mua/xem đơn  │ Xem/Rút 💎│  ✓ đầy đủ
│ 7. Administration    │ ✗            │ ✗            │ ✗         │  ✓ đầy đủ
│ 8. Membership        │ Xem giá      │ Mua gói      │ ✗         │  ✓ đầy đủ
└──────────────────────┴──────────────┴──────────────┴───────────┘
```

## Sơ đồ tổng thể hệ thống

```
                        ┌─────────────────────────────────────────┐
                        │               MILEARN PLATFORM          │
                        └────────────────────┬────────────────────┘
                                             │
              ┌──────────────────────────────┼───────────────────────────┐
              │                             │                             │
   ┌──────────┴──────────┐    ┌─────────────┴──────────┐    ┌─────────────┴──────────┐
   │   VISITOR / PUBLIC  │    │  STUDENT ZONE           │    │  INSTRUCTOR ZONE       │
   │   /                │    │  /student/*             │    │  /instructor/*         │
   │   /courses          │    │  •  Dashboard           │    │  •  Studio Dashboard   │
   │   /search           │    │  •  My Courses + Learn  │    │  •  Course Builder     │
   │   /courses/:slug    │    │  •  Progress            │    │  •  Curriculum Editor  │
   │   /instructors      │    │  •  Certificates        │    │  •  Analytics          │
   │   /blog             │    │  •  Achievements        │    │  •  Revenue            │
   │   /login /register  │    │  •  Leaderboard         │    │  •  Student Manager    │
   └─────────────────────┘    │  •  Orders              │    └────────────────────────┘
                              └─────────────────────────┘
                                                                ┌────────────────────────┐
                                                                │  ADMIN ZONE            │
                                                                │  /admin/*              │
                                                                │  •  Dashboard          │
                                                                │  •  User Management    │
                                                                │  •  Course Moderation  │
                                                                │  •  Transactions       │
                                                                │  •  Reports            │
                                                                │  •  System Config      │
                                                                └────────────────────────┘
              │
              ▼
   ┌──────────────────────────────────────────────────────────────────────────────┐
   │                       NestJS REST API (Backend)                              │
   │   /auth   /users   /courses   /enrollments   /payments   /gamification       │
   │   /media  /certificates  /reviews  /notifications  /admin  /ai               │
   └────────────────────────────────────────────────────────────────────────────┬─┘
                          │                                          │
              ┌──────────┴──────────┐                  ┌────────────┴──────────┐
              │    PostgreSQL DB    │                  │  Custom Storage Server │
              │   (Railway / VPS)  │                  │  MinIO + NestJS + nginx│
              └─────────────────────┘                  └───────────────────────┘
```

# KIẾN TRÚC THƯ MỤC - MILEARN

**Tech Stack:**

## Frontend (Website)
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5.3+
- **Styling:** Tailwind CSS 3.4+
- **UI Components:** shadcn/ui (Radix UI primitives)
- **State Management:** Zustand 4.4+
- **Form Handling:** React Hook Form + Zod validation
- **HTTP Client:** Axios 1.6+
- **Real-time:** Socket.io-client (cho Live Classes & Practice Sessions)
- **Video Player:** Video.js / Plyr (custom controls)
- **Code Editor:** Monaco Editor (cho Practice Sessions)
- **Markdown:** react-markdown + remark/rehype plugins
- **Charts:** Recharts / Chart.js
- **Date/Time:** date-fns
- **Icons:** Lucide React
- **Animations:** Framer Motion

## Backend (API Server)
- **Framework:** NestJS 10+ (Node.js)
- **Language:** TypeScript 5.3+
- **ORM:** TypeORM 0.3+
- **Database:** PostgreSQL 15+
- **Validation:** class-validator + class-transformer
- **Auth:** Passport.js (JWT Strategy)
- **Real-time:** Socket.io (WebSocket)
- **File Upload:** Multer
- **Email:** Nodemailer + Handlebars (templates)
- **Caching:** Redis (optional, cho session & rate limiting)
- **Queue:** Bull (background jobs - certificates, notifications)
- **Logging:** Winston / Pino
- **API Docs:** Swagger / OpenAPI
- **Testing:** Jest + Supertest

## Storage Server
- **Framework:** NestJS 10+
- **Object Storage:** MinIO (S3-compatible)
- **Web Server:** nginx (reverse proxy + static file serving)
- **Image Processing:** Sharp (resize, optimize thumbnails)
- **Video Processing:** FFmpeg (transcoding, thumbnails)
- **Security:** Signed URLs, CORS, rate limiting

## Mobile (Mobile - Giai đoạn sau)
- **Framework:** React Native 0.73+ (Expo)
- **Language:** TypeScript
- **Navigation:** React Navigation 6+
- **State:** Zustand
- **HTTP:** Axios
- **Video:** react-native-video
- **Notifications:** Expo Notifications
- **Storage:** AsyncStorage / MMKV

## AI & Machine Learning
- **Primary:** Google Gemini API (recommendations, chatbot)
- **Fallback:** OpenAI API (nếu cần)
- **Use Cases:**
  - Course recommendations (collaborative filtering)
  - English module suggestions
  - AI chatbot Q&A
  - Content moderation

## Payment Gateway
- **VNPay:** REST API integration
- **MoMo:** REST API integration
- **Webhook:** Signature verification (HMAC-SHA256)

## Authentication & Security
- **Strategy:** JWT (Access Token 15m + Refresh Token 7d)
- **Storage:** HttpOnly Cookies (Refresh) + Memory (Access)
- **Password:** bcrypt (hash)
- **Rate Limiting:** express-rate-limit / @nestjs/throttler
- **CORS:** Configured per environment
- **Helmet:** Security headers

## DevOps & Deployment
- **Frontend Deploy:** Vercel (auto-deploy from main branch)
- **Backend Deploy:** Railway / Render / VPS
- **Storage Deploy:** VPS (Docker Compose)
- **Database:** Railway PostgreSQL / Supabase
- **CI/CD:** GitHub Actions
- **Monitoring:** Sentry (error tracking)
- **Analytics:** Google Analytics / Mixpanel
- **CDN:** Cloudflare (optional)

## Development Tools
- **Package Manager:** pnpm (workspace monorepo)
- **Linting:** ESLint + Prettier
- **Git Hooks:** Husky + lint-staged
- **Commit Convention:** Conventional Commits
- **API Testing:** Postman / Insomnia
- **Database GUI:** DBeaver / pgAdmin

> ⚠️ **Lý do không dùng Firebase Storage**: Plan miễn phí giới hạn dung lượng (5 GB), băng thông (1 GB/ngày) và số lượt download. Với nền tảng LMS có nhiều video bài giảng, cần một storage server tự quản lý để không bị giới hạn và có full control.

---

## NGUYÊN TẮC KIẾN TRÚC

> ✅ **Một Backend duy nhất** phục vụ tất cả clients (Web + Mobile).
> Backend NestJS expose RESTful API — website và Mobile đều gọi cùng một endpoint.

```
                    ┌─────────────────────────────┐
                    │   NestJS REST API (backend) │
                    │   Railway · Port 3001        │
                    └────┬──────────────────┬──────┘
                         │ Cùng 1 API       │ Internal HTTP
              ┌──────────┴─────────┐   ┌────▼────────────────────────┐
              │                    │   │  Custom Storage Server      │
   ┌──────────▼──────┐  ┌─────────▼─┐ │  NestJS + MinIO · Port 9000 │
   │ Next.js (web)   │  │ React     │ │  nginx · Port 80/443         │
   │ Vercel · :3000  │  │ Native    │ └─────────────────────────────┘
   └─────────────────┘  │ (Mobile) │
                        └───────────┘
```

**Luồng upload file:**
```
Client → POST /media/upload (backend API) → backend xử lý → gửi file lên Storage Server
       → Storage Server lưu vào MinIO/Disk → trả về public URL
       → backend lưu URL vào media_assets (PostgreSQL)
       → trả URL về cho Client
```

**Luồng phát video (streaming):**
```
Client → nginx (Storage Server) → serve file trực tiếp (HLS / range request)
       [Không qua backend để giảm tải]
```

---

## CẤU TRÚC TỔNG THỂ

```
WebAppMiLearn_DATN/
│
├── .github/
│   └── workflows/
│       ├── backend-ci.yml           # Build + test + deploy Railway
│       ├── frontend-ci.yml          # Build + test + deploy Vercel
│       ├── storage-ci.yml           # Build + test + deploy Storage Server
│       └── Mobile-ci.yml           # Build + test Expo (giai đoạn sau)
│
├── backend/                         # ⚙️  NestJS API — SHARED (Web + Mobile)
│
├── storage/                         # 🗄️  Custom Storage Server (NestJS + MinIO)
│
├── website/                         # 🌐 Next.js Web Client
│
├── Mobile/                         # 📱 React Native Mobile Client (Giai đoạn sau)
│
├── Báo cáo/                         # Tài liệu báo cáo
│   ├── Báo cáo.md
│   ├── M03.md
│   └── M04.md
│
├── Document.md                      # Tài liệu thiết kế hệ thống
├── Kiến trúc.md                     # File này
├── Structure.md                     # Phân tích chức năng
├── UIUX.md                          # Thiết kế UI/UX
└── Note.md                          # Ghi chú
```

---

## FRONTEND — `frontend/`

> **Next.js 15** · App Router · Tailwind CSS · shadcn/ui

```
frontend/
│
├── public/                          # Static assets
│   ├── icons/
│   ├── images/
│   └── fonts/
│
├── src/
│   │
│   ├── app/                         # Next.js App Router (Pages)
│   │   │
│   │   ├── (public)/                # Layout: Public (không cần đăng nhập)
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx             # Landing page
│   │   │   ├── courses/             # Danh sách & chi tiết khóa học
│   │   │   │   ├── page.tsx         # /courses - Marketplace catalog
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # /courses/:slug - Chi tiết khóa học
│   │   │   ├── english-for-skills/  # Kênh học miễn phí
│   │   │   │   ├── page.tsx
│   │   │   │   └── [moduleSlug]/
│   │   │   │       └── page.tsx
│   │   │   ├── blog/                # Blog & Content Marketing
│   │   │   │   ├── page.tsx
│   │   │   │   └── [postSlug]/
│   │   │   │       └── page.tsx
│   │   │   ├── instructors/         # Trang giới thiệu giảng viên
│   │   │   │   └── [username]/
│   │   │   │       └── page.tsx
│   │   │   ├── about/
│   │   │   ├── pricing/
│   │   │   └── contact/
│   │   │
│   │   ├── (auth)/                  # Layout: Authentication
│   │   │   ├── layout.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── forgot-password/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (student)/               # Layout: Student Dashboard
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx         # Tổng quan: streak, XP, khóa đang học
│   │   │   ├── my-courses/
│   │   │   │   ├── page.tsx         # Danh sách khóa đã mua
│   │   │   │   └── [courseId]/
│   │   │   │       └── learn/
│   │   │   │           └── [lessonId]/
│   │   │   │               └── page.tsx  # Trang học bài
│   │   │   ├── profile/             # Hồ sơ cá nhân, avatar, bio
│   │   │   ├── progress/            # Tiến độ học tập chi tiết
│   │   │   ├── certificates/        # Chứng chỉ đã đạt được
│   │   │   ├── orders/              # Lịch sử đơn hàng & thanh toán
│   │   │   ├── wishlist/            # Khóa học yêu thích
│   │   │   ├── notifications/       # Thông báo
│   │   │   ├── achievements/        # Badges, Leaderboard, XP history
│   │   │   └── settings/            # Cài đặt tài khoản
│   │   │
│   │   ├── (instructor)/            # Layout: Instructor Studio
│   │   │   ├── layout.tsx
│   │   │   ├── studio/
│   │   │   │   └── page.tsx         # Tổng quan: doanh thu, học viên, rating
│   │   │   ├── courses/
│   │   │   │   ├── page.tsx         # Danh sách khóa học của tôi
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx     # Tạo khóa mới
│   │   │   │   └── [courseId]/
│   │   │   │       ├── edit/        # Chỉnh sửa thông tin khóa
│   │   │   │       ├── curriculum/  # Quản lý bài giảng, section
│   │   │   │       ├── students/    # Danh sách học viên
│   │   │   │       └── analytics/   # Phân tích hiệu quả khóa học
│   │   │   ├── live-classes/        # Quản lý lớp học trực tuyến
│   │   │   ├── revenue/             # Doanh thu & lịch sử payout
│   │   │   └── profile/             # Hồ sơ giảng viên công khai
│   │   │
│   │   └── (admin)/                 # Layout: Admin Dashboard
│   │       ├── layout.tsx
│   │       ├── dashboard/
│   │       │   └── page.tsx         # Tổng quan hệ thống
│   │       ├── users/               # Quản lý người dùng
│   │       ├── courses/             # Duyệt & quản lý khóa học
│   │       ├── transactions/        # Quản lý giao dịch
│   │       ├── live-classes/        # Quản lý lớp học live
│   │       ├── english-for-skills/  # Quản lý nội dung miễn phí
│   │       ├── blog/                # Quản lý bài viết
│   │       ├── categories/          # Danh mục khóa học
│   │       ├── reports/             # Báo cáo & analytics
│   │       └── settings/            # Cấu hình hệ thống
│   │
│   ├── components/                  # UI Components tái sử dụng
│   │   ├── ui/                      # shadcn/ui base components (auto-gen)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── card.tsx
│   │   │   └── ...
│   │   │
│   │   ├── common/                  # Components dùng nhiều nơi
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── PageLoader.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── StarRating.tsx
│   │   │   └── ...
│   │   │
│   │   ├── course/                  # Components liên quan khóa học
│   │   │   ├── CourseCard.tsx       # Thẻ khóa học (thumbnail, title, price)
│   │   │   ├── CourseGrid.tsx       # Lưới danh sách khóa học
│   │   │   ├── CourseHero.tsx       # Banner chi tiết khóa học
│   │   │   ├── CourseCurriculum.tsx # Accordion danh sách bài học
│   │   │   ├── VideoPlayer.tsx      # Trình phát video
│   │   │   ├── QuizBlock.tsx        # Câu hỏi trắc nghiệm
│   │   │   ├── ProgressBar.tsx      # Tiến độ học
│   │   │   └── ...
│   │   │
│   │   ├── gamification/            # Components Gamification
│   │   │   ├── StreakCounter.tsx     # 🔥 Chuỗi ngày học
│   │   │   ├── XPBar.tsx            # Thanh điểm kinh nghiệm
│   │   │   ├── BadgeCard.tsx        # Huy hiệu
│   │   │   ├── Leaderboard.tsx      # Bảng xếp hạng
│   │   │   └── ...
│   │   │
│   │   ├── payment/                 # Components thanh toán
│   │   │   ├── CheckoutModal.tsx
│   │   │   ├── PaymentMethodSelect.tsx
│   │   │   └── ...
│   │   │
│   │   └── ai/                      # Components AI
│   │       ├── CourseRecommend.tsx  # Gợi ý khóa học AI
│   │       ├── AiChatWidget.tsx     # Chat AI hỗ trợ học tập
│   │       └── ...
│   │
│   ├── lib/                         # Thư viện & helpers
│   │   ├── api/                     # Axios instances & API calls
│   │   │   ├── axios.ts             # Cấu hình base axios + interceptors
│   │   │   ├── auth.api.ts
│   │   │   ├── courses.api.ts
│   │   │   ├── enrollments.api.ts
│   │   │   ├── payments.api.ts
│   │   │   ├── gamification.api.ts
│   │   │   └── ...
│   │   ├── storage.ts               # HTTP client gọi Storage Server API
│   │   ├── utils.ts                 # Hàm tiện ích chung
│   │   └── validations.ts           # Zod schemas
│   │
│   ├── hooks/                       # Custom React Hooks
│   │   ├── useAuth.ts
│   │   ├── useCourse.ts
│   │   ├── useStreak.ts
│   │   ├── useVideoPlayer.ts
│   │   └── ...
│   │
│   ├── store/                       # Zustand global state
│   │   ├── authStore.ts             # Trạng thái đăng nhập, user info
│   │   ├── cartStore.ts             # Giỏ hàng
│   │   ├── gamificationStore.ts     # Streak, XP, badges
│   │   └── ...
│   │
│   ├── types/                       # TypeScript type definitions
│   │   ├── user.types.ts
│   │   ├── course.types.ts
│   │   ├── payment.types.ts
│   │   ├── gamification.types.ts
│   │   └── ...
│   │
│   └── styles/
│       └── globals.css              # Tailwind directives + CSS variables
│
├── .env.local                       # Biến môi trường local
├── .env.example                     # Mẫu biến môi trường
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## BACKEND — `backend/`

> **NestJS** · TypeORM · PostgreSQL · JWT · Swagger

```
backend/
│
├── src/
│   │
│   ├── main.ts                      # Bootstrap app, Swagger, CORS, pipes
│   ├── app.module.ts                # Root module
│   │
│   ├── config/                      # Cấu hình ứng dụng
│   │   ├── app.config.ts            # Port, env, app metadata
│   │   ├── database.config.ts       # PostgreSQL connection
│   │   ├── jwt.config.ts            # Secret, expiry
│   │   ├── storage.config.ts        # Storage Server URL, secret key
│   │   └── payment.config.ts        # VNPay / MoMo keys
│   │
│   ├── common/                      # Dùng chung toàn app
│   │   ├── decorators/              # @CurrentUser, @Roles, @Public ...
│   │   ├── guards/                  # JwtAuthGuard, RolesGuard
│   │   ├── interceptors/            # ResponseTransform, Logging
│   │   ├── filters/                 # GlobalExceptionFilter
│   │   ├── pipes/                   # ValidationPipe, ParseUUIDPipe
│   │   └── utils/                   # hash, pagination, slug, date helpers
│   │
│   └── modules/                     # Feature modules
│       │
│       ├── auth/                    # Xác thực & phân quyền
│       │   ├── auth.module.ts
│       │   ├── auth.controller.ts   # POST /auth/login, /register, /refresh
│       │   ├── auth.service.ts      # ...
│       │   ├── strategies/          # jwt.strategy, local.strategy
│       │   └── dto/                 # LoginDto, RegisterDto, RefreshDto
│       │
│       ├── users/                   # Quản lý người dùng
│       │   ├── users.module.ts
│       │   ├── users.controller.ts  # GET/PUT /users/:id, /me
│       │   ├── users.service.ts     # ...
│       │   ├── entities/
│       │   │   └── user.entity.ts   # id, email, role, avatar, xp, streak...
│       │   └── dto/                 # CreateUserDto, UpdateProfileDto
│       │
│       ├── courses/                 # Khóa học
│       │   ├── courses.module.ts
│       │   ├── courses.controller.ts # GET/POST/PUT/DELETE /courses
│       │   ├── courses.service.ts   # ...
│       │   ├── entities/
│       │   │   ├── course.entity.ts      # id, title, price, status, instructor...
│       │   │   ├── section.entity.ts     # Chương học
│       │   │   ├── lesson.entity.ts      # Bài học (video/text/quiz)
│       │   │   └── category.entity.ts   # Danh mục
│       │   └── dto/                 # CreateCourseDto, UpdateCourseDto...
│       │
│       ├── enrollments/             # Đăng ký khóa học & tiến độ
│       │   ├── enrollments.module.ts
│       │   ├── enrollments.controller.ts # POST /enroll, GET /my-courses
│       │   ├── enrollments.service.ts   # ...
│       │   ├── entities/
│       │   │   ├── enrollment.entity.ts      # user ↔ course
│       │   │   ├── lesson-progress.entity.ts # Bài đã xem
│       │   │   └── course-progress.entity.ts # % hoàn thành
│       │   └── dto/                 # ...
│       │
│       ├── payments/                # Thanh toán
│       │   ├── payments.module.ts
│       │   ├── payments.controller.ts # POST /payments/create, /callback
│       │   ├── payments.service.ts  # ...
│       │   ├── entities/
│       │   │   ├── order.entity.ts            # Đơn hàng
│       │   │   ├── transaction.entity.ts      # Giao dịch
│       │   │   └── revenue-record.entity.ts   # Chia doanh thu 80/20
│       │   ├── providers/
│       │   │   ├── vnpay.provider.ts
│       │   │   └── momo.provider.ts
│       │   └── dto/                 # ...
│       │
│       ├── gamification/            # Streak, XP, Badge, Leaderboard
│       │   ├── gamification.module.ts
│       │   ├── gamification.controller.ts # GET /streak, /xp, /badges
│       │   ├── gamification.service.ts  # Logic tính XP, kiểm tra streak
│       │   ├── entities/
│       │   │   ├── streak.entity.ts     # user, current_streak, last_activity
│       │   │   ├── xp-log.entity.ts     # user, amount, action, created_at
│       │   │   └── badge.entity.ts      # Huy hiệu đã đạt
│       │   └── dto/                 # ...
│       │
│       ├── live-classes/            # Lớp học trực tuyến
│       │   ├── classes.module.ts
│       │   ├── classes.controller.ts # POST /classes, GET /classes/:id
│       │   ├── classes.service.ts   # ...
│       │   ├── entities/
│       │   │   ├── class.entity.ts           # Lớp học
│       │   │   ├── class-schedule.entity.ts  # Lịch học
│       │   │   └── class-participant.entity.ts
│       │   └── dto/                 # ...
│       │
│       ├── memberships/             # Gói thành viên
│       │   ├── memberships.module.ts
│       │   ├── memberships.controller.ts # GET /plans, POST /subscribe
│       │   ├── memberships.service.ts   # ...
│       │   ├── entities/
│       │   │   ├── plan.entity.ts          # Free/Premium/Enterprise
│       │   │   └── subscription.entity.ts  # user ↔ plan, expires_at
│       │   └── dto/                 # ...
│       │
│       ├── certificates/            # Chứng chỉ hoàn thành
│       │   ├── certificates.module.ts
│       │   ├── certificates.controller.ts # GET /certificates/:id
│       │   ├── certificates.service.ts  # Generate PDF, verify
│       │   ├── entities/
│       │   │   └── certificate.entity.ts
│       │   └── templates/           # HTML template cho PDF export
│       │
│       ├── reviews/                 # Đánh giá & xếp hạng
│       │   ├── reviews.module.ts
│       │   ├── reviews.controller.ts # POST /reviews, GET /courses/:id/reviews
│       │   ├── reviews.service.ts   # ...
│       │   ├── entities/
│       │   │   └── review.entity.ts # user, course, rating, comment
│       │   └── dto/                 # ...
│       │
│       ├── notifications/           # Thông báo thông minh
│       │   ├── notifications.module.ts
│       │   ├── notifications.controller.ts
│       │   ├── notifications.service.ts # Push/email, streak alerts
│       │   ├── entities/
│       │   │   └── notification.entity.ts
│       │   └── dto/                 # ...
│       │
│       ├── media/                   # Upload & quản lý file qua Storage Server
│       │   ├── media.module.ts
│       │   ├── media.controller.ts  # POST /media/upload, DELETE /media/:id
│       │   ├── media.service.ts     # Gọi Storage Server API, lưu metadata
│       │   └── entities/
│       │       └── media-asset.entity.ts # id, filename, url, size, mime, uploader
│       │
│       ├── ai/                      # AI Recommendation (Gemini API)
│       │   ├── ai.module.ts
│       │   ├── ai.controller.ts     # GET /ai/recommend, /ai/learning-path
│       │   └── ai.service.ts        # Gọi Gemini API, phân tích hành vi
│       │
│       ├── english-for-skills/      # Nội dung học miễn phí
│       │   ├── efs.module.ts
│       │   ├── efs.controller.ts    # GET /efs/modules, /efs/:slug
│       │   ├── efs.service.ts       # ...
│       │   └── entities/
│       │       └── efs-module.entity.ts
│       │
│       └── blog/                    # Blog & Content Marketing
│           ├── blog.module.ts
│           ├── blog.controller.ts   # GET /blog, /blog/:slug
│           ├── blog.service.ts      # ...
│           └── entities/
│               └── post.entity.ts
│
├── database/
│   ├── migrations/                  # TypeORM migration files
│   └── seeds/                       # Seed data mẫu
│
├── .env                             # Biến môi trường production
├── .env.example                     # Mẫu biến môi trường
├── nest-cli.json
├── tsconfig.json
└── package.json
```

---

## STORAGE SERVER — `storage/`

> **NestJS** · MinIO (Object Storage) · nginx (reverse proxy / CDN-like)
> Triển khai độc lập trên VPS hoặc Railway instance riêng

```
storage/
│
├── src/
│   │
│   ├── main.ts                      # Bootstrap, port 9000
│   ├── app.module.ts
│   │
│   ├── config/
│   │   ├── minio.config.ts          # MinIO endpoint, bucket, credentials
│   │   ├── storage.config.ts        # Max file size, allowed MIME types
│   │   └── auth.config.ts           # Internal API secret key
│   │
│   ├── common/
│   │   ├── guards/
│   │   │   └── storage-api-key.guard.ts  # Bảo vệ endpoint bằng API Key
│   │   ├── interceptors/
│   │   │   └── file-size.interceptor.ts  # Kiểm tra kích thước file
│   │   └── utils/
│   │       ├── mime.util.ts         # Validate MIME type
│   │       └── filename.util.ts     # UUID rename, giữ extension
│   │
│   └── modules/
│       │
│       ├── upload/                  # Nhận file upload từ Backend
│       │   ├── upload.module.ts
│       │   ├── upload.controller.ts # POST /upload (multipart/form-data)
│       │   └── upload.service.ts    # Đẩy file vào MinIO bucket
│       │
│       ├── files/                   # Quản lý file đã lưu
│       │   ├── files.module.ts
│       │   ├── files.controller.ts  # GET /files/:key, DELETE /files/:key
│       │   └── files.service.ts     # MinIO getObject, removeObject, presign
│       │
│       └── health/                  # Health check endpoint
│           └── health.controller.ts # GET /health
│
├── minio/
│   └── data/                        # Mount vào Docker volume (prod)
│
├── nginx/
│   └── nginx.conf                   # Reverse proxy + cache headers cho static file
│
├── docker-compose.yml               # MinIO + Storage NestJS service
├── Dockerfile
├── .env
├── .env.example
├── nest-cli.json
├── tsconfig.json
└── package.json
```

### Cấu trúc MinIO Buckets

| Bucket | Mục đích | Access |
|--------|--------------------------|--------|
| `videos` | Video bài giảng | Private (signed URL) |
| `thumbnails` | Ảnh thumbnail khóa học | Public |
| `avatars` | Ảnh đại diện người dùng | Public |
| `documents` | Tài liệu PDF đính kèm | Private (signed URL) |
| `certificates` | File chứng chỉ PDF | Private (signed URL) |

### Luồng Signed URL (bảo vệ video)

```
1. Client gọi: GET /media/signed-url/:assetId  (qua backend chính)
2. Backend kiểm tra quyền truy cập (đã mua khóa học?)
3. Backend gọi Storage Server: GET /files/sign/:key?expires=3600
4. Storage Server tạo MinIO presigned URL (hết hạn sau 1h)
5. Backend trả URL về Client
6. Client stream video trực tiếp từ MinIO qua URL đó
```

### Biến môi trường Storage Server (`.env.example`)

```bash
# App
PORT=9000
NODE_ENV=development

# MinIO
MINIO_ENDPOINT=localhost
MINIO_PORT=9001
MINIO_USE_SSL=false
MINIO_ACCESS_KEY=your_minio_access_key
MINIO_SECRET_KEY=your_minio_secret_key
MINIO_REGION=us-east-1

# Buckets
BUCKET_VIDEOS=videos
BUCKET_THUMBNAILS=thumbnails
BUCKET_AVATARS=avatars
BUCKET_DOCUMENTS=documents
BUCKET_CERTIFICATES=certificates

# Bảo mật internal API
STORAGE_API_SECRET=your_internal_secret_key

# Giới hạn upload
MAX_FILE_SIZE_MB=500
ALLOWED_VIDEO_TYPES=video/mp4,video/webm
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp
ALLOWED_DOC_TYPES=application/pdf

# Public base URL (dùng cho public buckets)
PUBLIC_BASE_URL=https://storage.milearn.vn
```

---

## DATABASE — Entity Relationship (Tóm tắt)

```
users               ──< enrollments >── courses
users               ──< orders
users               ──< streak
users               ──< xp_logs
users               ──< badges
users               ──< subscriptions >── membership_plans
users               ──< reviews >── courses
users               ──< certificates >── courses
courses             ──< sections ──< lessons
courses             ──< course_progress >── users
live_classes        ──< class_participants >── users
efs_modules         ──< efs_lessons
blog_posts          ── users (author)
notifications       ── users
media_assets        ── users (uploader)
```

---

## BIẾN MÔI TRƯỜNG — `.env.example`

```bash
# App
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=milearn_db
DB_USER=postgres
DB_PASS=your_password

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d

# Storage Server (Custom)
STORAGE_SERVER_URL=http://localhost:9000
STORAGE_API_SECRET=your_internal_secret_key
STORAGE_PUBLIC_URL=https://storage.milearn.vn

# Gemini AI
GEMINI_API_KEY=...

# VNPay
VNPAY_TMN_CODE=...
VNPAY_HASH_SECRET=...
VNPAY_URL=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html

# MoMo
MOMO_PARTNER_CODE=...
MOMO_ACCESS_KEY=...
MOMO_SECRET_KEY=...
```

---

## NGUYÊN TẮC ĐẶT TÊN

| Loại | Convention | Ví dụ |
|------|-----------|-------|
| Component | PascalCase | `CourseCard.tsx` |
| Hook | camelCase + use | `useCourse.ts` |
| Store | camelCase + Store | `authStore.ts` |
| API file | camelCase + .api | `courses.api.ts` |
| Type | PascalCase + Types | `course.types.ts` |
| Entity | PascalCase + .entity | `course.entity.ts` |
| DTO | PascalCase + Dto | `CreateCourseDto` |
| Module | kebab-case folder | `live-classes/` |
| Route (FE) | kebab-case | `/my-courses` |
| API endpoint | kebab-case | `/live-classes` |

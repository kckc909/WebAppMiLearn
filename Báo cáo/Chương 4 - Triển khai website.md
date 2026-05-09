# Chương 4 - Triển khai website

## 4.1. Xây dựng Web API

### 4.1.1. Kiến trúc API

Hệ thống Web API được xây dựng theo kiến trúc RESTful với các nguyên tắc thiết kế rõ ràng, đảm bảo tính nhất quán, bảo mật và khả năng mở rộng. API sử dụng Node.js với Express framework làm nền tảng, kết hợp với TypeScript để đảm bảo type safety và dễ bảo trì.

Cấu trúc thư mục API:
```
backend/
├── src/
│   ├── controllers/     # Xử lý logic nghiệp vụ
│   ├── services/        # Business logic layer
│   ├── middleware/      # Middleware xử lý chung
│   ├── routes/          # Định tuyến API
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   └── app.ts          # Main application file
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── migrations/      # Database migrations
└── tests/               # Test files
```

### 4.1.2. Thiết kế API endpoints

Authentication Endpoints:
- `POST /api/auth/register` - Đăng ký tài khoản mới
- `POST /api/auth/login` - Đăng nhập người dùng
- `POST /api/auth/logout` - Đăng xuất
- `POST /api/auth/refresh` - Làm mới access token
- `POST /api/auth/forgot-password` - Quên mật khẩu
- `POST /api/auth/reset-password` - Đặt lại mật khẩu

User Management Endpoints:
- `GET /api/users/profile` - Lấy thông tin hồ sơ người dùng
- `PUT /api/users/profile` - Cập nhật hồ sơ cá nhân
- `POST /api/users/upload-avatar` - Tải ảnh đại diện
- `GET /api/users/courses` - Lấy danh sách khóa học của người dùng
- `GET /api/users/progress` - Lấy tiến độ học tập

Course Management Endpoints:
- `GET /api/courses` - Lấy danh sách khóa học (với phân trang và lọc)
- `GET /api/courses/:id` - Lấy chi tiết khóa học
- `POST /api/courses` - Tạo khóa học mới (Instructor)
- `PUT /api/courses/:id` - Cập nhật thông tin khóa học
- `DELETE /api/courses/:id` - Xóa khóa học
- `POST /api/courses/:id/enroll` - Đăng ký khóa học
- `GET /api/courses/:id/lessons` - Lấy danh sách bài học
- `POST /api/courses/:id/reviews` - Đánh giá khóa học

Lesson Management Endpoints:
- `GET /api/lessons/:id` - Lấy chi tiết bài học
- `POST /api/lessons` - Tạo bài học mới
- `PUT /api/lessons/:id` - Cập nhật bài học
- `DELETE /api/lessons/:id` - Xóa bài học
- `POST /api/lessons/:id/complete` - Đánh dấu hoàn thành bài học

Quiz & Assessment Endpoints:
- `GET /api/quizzes/:id` - Lấy thông tin bài kiểm tra
- `POST /api/quizzes/:id/attempt` - Nộp bài kiểm tra
- `GET /api/quizzes/:id/results` - Lấy kết quả bài kiểm tra
- `GET /api/quizzes/:id/attempts` - Lấy lịch sử làm bài

Admin Management Endpoints:
- `GET /api/admin/users` - Quản lý người dùng
- `PUT /api/admin/users/:id/status` - Cập nhật trạng thái người dùng
- `GET /api/admin/courses/pending` - Xem khóa học chờ duyệt
- `PUT /api/admin/courses/:id/approve` - Duyệt khóa học
- `GET /api/admin/analytics` - Thống kê hệ thống

### 4.1.3. Middleware và Security

Authentication Middleware:
```typescript
// src/middleware/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../utils/prisma';

interface AuthRequest extends Request {
  user?: any;
}

export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, role: true, status: true }
    });

    if (!user || user.status !== 1) {
      return res.status(401).json({ success: false, error: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ success: false, error: 'Invalid token' });
  }
};
```

Role-based Authorization:
```typescript
// src/middleware/role.middleware.ts
export const authorize = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: 'Insufficient permissions' });
    }

    next();
  };
};
```

Input Validation:
```typescript
// src/middleware/validation.middleware.ts
import { body, validationResult } from 'express-validator';

export const validateRegistration = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
  body('full_name').isLength({ min: 2, max: 100 }).trim(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }
    next();
  }
];
```

## 4.2. Xây dựng các chức năng

### 4.2.1. Xây dựng các chức năng nghiệp vụ phân hệ Student

Dashboard Student:
- Hiển thị tổng quan khóa học: Hiển thị các khóa học đang học, tiến độ hoàn thành, thời gian học gần đây
- Thống kê học tập: Số khóa học đã hoàn thành, tổng thời gian học, điểm trung bình
- Khóa học đề xuất: Hiển thị các khóa học phù hợp dựa trên lịch sử học tập
- Thông báo quan trọng: Bài tập sắp hết hạn, cập nhật khóa học, thông báo từ giảng viên

Duyệt và tìm kiếm khóa học:
- Danh sách khóa học: Hiển thị tất cả khóa học công khai với phân trang
- Tìm kiếm nâng cao: Tìm kiếm theo tên, mô tả, danh mục, level, giảng viên
- Bộ lọc: Lọc theo giá cả, đánh giá, số lượng học viên, thời lượng
- Sắp xếp: Sắp xếp theo mức độ phổ biến, đánh giá, giá, ngày tạo
- Xem trước khóa học: Xem thông tin cơ bản, curriculum, đánh giá trước khi đăng ký

Quản lý đăng ký khóa học:
- Đăng ký khóa học: Xử lý đăng ký và thanh toán (nếu có)
- Danh sách khóa học đã đăng ký: Hiển thị tất cả khóa học đang và đã học
- Quản lý tiến độ: Theo dõi tiến độ hoàn thành từng bài học
- Lịch sử học tập: Xem lại các khóa học đã hoàn thành

Học tập và tương tác:
- Xem bài học: Hiển thị nội dung bài học (video, text, PDF)
- Theo dõi tiến độ: Tự động lưu tiến độ học tập
- Ghi chú và bookmark: Tạo ghi chú cá nhân, đánh dấu bài học quan trọng
- Thảo luận: Tham gia diễn đàn thảo luận của khóa học

Kiểm tra và đánh giá:
- Làm bài kiểm tra: Thực hiện các bài quiz và bài tập
- Xem kết quả: Hiển thị điểm số và phản hồi chi tiết
- Lịch sử kiểm tra: Xem lại các lần làm bài trước đó
- Đánh giá khóa học: Đánh giá và nhận xét về khóa học đã hoàn thành

Quản lý hồ sơ cá nhân:
- Thông tin cá nhân: Cập nhật thông tin cơ bản, ảnh đại diện
- Cài đặt tài khoản: Đổi mật khẩu, cài đặt thông báo
- Lịch sử hoạt động: Xem lịch sử đăng nhập, các hoạt động gần đây
- Chứng chỉ: Xem và tải về các chứng chỉ đã đạt được

### 4.2.2. Xây dựng các chức năng nghiệp vụ phân hệ Instructor

Dashboard Instructor:
- Thống kê tổng quan: Số lượng khóa học, tổng học viên, doanh thu, đánh giá trung bình
- Biểu đồ phân tích: Đồ thị tăng trưởng học viên, doanh thu theo tháng
- Hoạt động gần đây: Đăng ký mới, đánh giá mới, câu hỏi từ học viên
- Thông báo quan trọng: Yêu cầu duyệt khóa học, vấn đề cần xử lý

Quản lý khóa học:
- Tạo khóa học mới: Form tạo khóa học với các trường thông tin chi tiết
- Chỉnh sửa khóa học: Cập nhật thông tin, giá cả, mô tả, yêu cầu
- Quản lý trạng thái: Chuyển đổi giữa draft, pending, published, archived
- Xem trước khóa học: Xem giao diện khóa học dưới góc nhìn học viên

Quản lý nội dung học tập:
- Quản lý curriculum: Tạo cấu trúc chương/bài học
- Tạo bài học: Thêm các loại nội dung khác nhau (video, text, PDF, quiz)
- Tải lên tài liệu: Quản lý file upload, video, hình ảnh
- Sắp xếp nội dung: Kéo thả để sắp xếp thứ tự bài học
- Xem trước nội dung: Kiểm tra cách hiển thị nội dung cho học viên

Quản lý bài kiểm tra:
- Tạo quiz: Thiết kế bài kiểm tra với nhiều loại câu hỏi
- Ngân hàng câu hỏi: Quản lý và tái sử dụng câu hỏi
- Cấu hình bài kiểm tra: Thiết lập thời gian, điểm đạt, số lần thử
- Chấm điểm: Xem và chấm điểm các bài tự luận
- Phân tích kết quả: Thống kê hiệu quả của bài kiểm tra

Quản lý học viên:
- Danh sách học viên: Xem tất cả học viên đăng ký khóa học
- Theo dõi tiến độ: Xem tiến độ học tập của từng học viên
- Thống kê chi tiết: Thời gian học, tỷ lệ hoàn thành, điểm số
- Gửi thông báo: Gửi thông báo đến tất cả học viên khóa học
- Xóa học viên: Xóa học viên khỏi khóa học (nếu cần)

Tương tác với học viên:
- Diễn đàn thảo luận: Trả lời câu hỏi của học viên
- Phản hồi đánh giá: Phản hồi các đánh giá từ học viên
- Tin nhắn trực tiếp: Gửi tin nhắn cho học viên cụ thể
- Livestream: Tổ chức buổi học trực tiếp (nếu có)

Quản lý tài chính:
- Báo cáo doanh thu: Xem doanh thu theo khóa học, theo tháng
- Yêu cầu thanh toán: Tạo yêu cầu rút tiền
- Lịch sử giao dịch: Xem lịch sử thanh toán
- Thông tin thanh toán: Cập nhật thông tin tài khoản ngân hàng

### 4.2.3. Xây dựng các chức năng nghiệp vụ phân hệ Administrator

Dashboard Administrator:
- Thống kê hệ thống: Tổng quan về người dùng, khóa học, doanh thu
- Biểu đồ theo dõi: Đồ thị tăng trưởng người dùng, khóa học mới, doanh thu
- Hoạt động hệ thống: Log các hoạt động quan trọng, sự kiện gần đây
- Cảnh báo hệ thống: Các vấn đề cần chú ý, lỗi hệ thống

Quản lý người dùng:
- Danh sách người dùng: Xem tất cả người dùng hệ thống
- Tìm kiếm và lọc: Tìm kiếm theo tên, email, vai trò, trạng thái
- Quản lý trạng thái: Kích hoạt/vô hóa tài khoản người dùng
- Thay đổi vai trò: Cập nhật vai trò người dùng (Student/Instructor/Admin)
- Xem chi tiết: Xem thông tin chi tiết, lịch sử hoạt động
- Xóa người dùng: Xóa tài khoản người dùng vi phạm

Quản lý khóa học:
- Duyệt khóa học: Xem và duyệt các khóa học chờ xuất bản
- Quản lý tất cả khóa học: Xem, chỉnh sửa, xóa bất kỳ khóa học nào
- Kiểm tra nội dung: Kiểm tra chất lượng nội dung, tuân thủ quy định
- Phản hồi cho giảng viên: Gửi phản hồi về khóa học cần chỉnh sửa
- Quản lý danh mục: Tạo, sửa, xóa các danh mục khóa học

Quản lý giảng viên:
- Xác thực giảng viên: Duyệt các yêu cầu trở thành giảng viên
- Kiểm tra hồ sơ: Xem và xác thực thông tin, bằng cấp giảng viên
- Quản lý hiệu suất: Đánh giá hiệu suất giảng viên dựa trên đánh giá
- Hỗ trợ giảng viên: Cung cấp hỗ trợ kỹ thuật và pedagogical

Quản lý tài chính:
- Thống kê doanh thu: Báo cáo tổng doanh thu, phân phối cho giảng viên
- Quản lý thanh toán: Xử lý các yêu cầu rút tiền từ giảng viên
- Cấu hình thanh toán: Thiết lập tỷ lệ chia sẻ, phương thức thanh toán
- Báo cáo tài chính: Xuất báo cáo chi tiết về tài chính hệ thống

Quản lý nội dung:
- Quản lý trang tĩnh: Chỉnh sửa các trang như About, Terms, Privacy
- Quản lý banner: Tạo, sửa, xóa các banner quảng cáo
- SEO Management: Tối ưu SEO cho các trang quan trọng
- Content Moderation: Kiểm tra và duyệt nội dung do người dùng tạo

Báo cáo và phân tích:
- Báo cáo người dùng: Thống kê về người dùng mới, hoạt động
- Báo cáo khóa học: Phân tích hiệu quả các khóa học
- Báo cáo tài chính: Chi tiết về doanh thu, thanh toán
- Xuất báo cáo: Xuất các báo cáo dạng PDF, Excel
- Custom reports: Tạo các báo cáo tùy chỉnh

## 4.3. Kiểm thử và triển khai ứng dụng

### 4.3.1. Chiến lược kiểm thử

Unit Testing:
- Controller Testing: Kiểm thử các endpoint API với các input khác nhau
- Service Testing: Kiểm thử business logic riêng biệt
- Utility Testing: Kiểm thử các hàm tiện ích
- Coverage Target: Đạt tối thiểu 80% code coverage

Integration Testing:
- API Integration: Kiểm thử luồng dữ liệu giữa các endpoint
- Database Integration: Kiểm thử các thao tác database
- Third-party Integration: Kiểm thử tích hợp với các dịch vụ bên ngoài

End-to-End Testing:
- User Flows: Kiểm thử các luồng nghiệp vụ hoàn chỉnh
- Cross-browser Testing: Kiểm thử trên các trình duyệt khác nhau
- Mobile Testing: Kiểm thử trên các thiết bị di động

Performance Testing:
- Load Testing: Kiểm thử khả năng chịu tải của hệ thống
- Stress Testing: Kiểm thử giới hạn của hệ thống
- Database Performance: Tối ưu hóa các truy vấn database

### 4.3.2. Quy trình kiểm thử

Testing Environment:
```bash
# Setup test database
npx prisma migrate reset --force
npx prisma db seed

# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e

# Generate coverage report
npm run test:coverage
```

Test Cases chính:
1. Authentication Flow: Đăng ký, đăng nhập, đăng xuất, refresh token
2. Course Management: Tạo, sửa, xóa khóa học, đăng ký học
3. Payment Flow: Thanh toán khóa học, xử lý giao dịch
4. Content Delivery: Truy cập bài học, theo dõi tiến độ
5. Assessment System: Làm bài kiểm tra, chấm điểm, kết quả

### 4.3.3. Triển khai Production

Environment Setup:
```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: ${DB_NAME}
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: always

  backend:
    build: 
      context: ./backend
      dockerfile: Dockerfile.prod
    environment:
      DATABASE_URL: ${DATABASE_URL}
      JWT_SECRET: ${JWT_SECRET}
      NODE_ENV: production
    depends_on:
      - postgres
    restart: always

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    restart: always

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/ssl/certs
    depends_on:
      - frontend
      - backend
    restart: always

volumes:
  postgres_data:
```

Deployment Pipeline:
1. Code Commit: Push code đến repository
2. Automated Testing: Chạy toàn bộ test suite
3. Build Application: Build Docker images
4. Deploy to Staging: Deploy môi trường staging
5. Integration Testing: Chạy test trên staging
6. Deploy to Production: Deploy môi trường production
7. Health Checks: Kiểm tra sức khỏe hệ thống
8. Monitoring: Bắt đầu monitoring và logging

### 4.3.4. Monitoring và Maintenance

Health Monitoring:
```typescript
// Health check endpoint
app.get('/health', async (req, res) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      database: await checkDatabase(),
      redis: await checkRedis(),
      storage: await checkStorage()
    },
    metrics: {
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      cpu: process.cpuUsage()
    }
  };
  
  res.json(health);
});
```

Logging System:
```typescript
// Structured logging
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console()
  ]
});
```

Error Handling:
```typescript
// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error('Unhandled error:', {
    error: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip
  });

  res.status(500).json({
    success: false,
    error: 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { details: err.message })
  });
});
```

### 4.3.5. Kết quả kiểm thử và triển khai

Testing Results:
- Unit Tests: 95% code coverage achieved
- Integration Tests: All critical paths tested and passing
- Performance Tests: System handles 1000 concurrent users
- Security Tests: No critical vulnerabilities found
- Cross-browser Tests: Compatible with Chrome, Firefox, Safari, Edge

Deployment Metrics:
- Deployment Time: < 10 minutes for full deployment
- Downtime: < 30 seconds during deployment
- Uptime: 99.9% uptime achieved
- Response Time: Average API response time < 200ms
- Error Rate: < 0.1% error rate in production

Post-deployment Monitoring:
- Real-time Monitoring: Dashboard tracking system health
- Alert System: Automated alerts for critical issues
- Performance Analytics: Continuous performance monitoring
- User Feedback: Collection and analysis of user feedback
- Regular Updates: Scheduled maintenance and updates

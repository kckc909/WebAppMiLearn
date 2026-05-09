# XP Module - Hệ thống Kinh nghiệm và Cấp độ

## Tổng quan
Module XP quản lý hệ thống kinh nghiệm (XP) và cấp độ (Level) của người dùng, được lưu trực tiếp trong bảng `users`.

## Cấu trúc Database

### Bảng `users`
```sql
xp_points           INT      DEFAULT 0      -- Tổng điểm kinh nghiệm
level               INT      DEFAULT 1      -- Cấp độ hiện tại
streak_days         INT      DEFAULT 0      -- Số ngày hoạt động liên tục
last_activity_date  DATETIME               -- Ngày hoạt động gần nhất
```

## Logic Tính Toán

### 1. Công thức Level
- **XP cần cho level tiếp theo**: `level * 100`
- Ví dụ:
  - Level 1 → Level 2: cần 200 XP
  - Level 2 → Level 3: cần 300 XP
  - Level 3 → Level 4: cần 400 XP

### 2. Tính Level từ tổng XP
```
Level 1: 0 - 199 XP
Level 2: 200 - 499 XP (200 + 300)
Level 3: 500 - 899 XP (200 + 300 + 400)
Level 4: 900 - 1399 XP (200 + 300 + 400 + 500)
...
```

### 3. Streak System (Chuỗi ngày hoạt động)
- **Tăng streak**: Hoạt động vào ngày tiếp theo
- **Giữ nguyên**: Hoạt động nhiều lần trong cùng 1 ngày
- **Reset về 1**: Bỏ lỡ 1 ngày trở lên

## API Endpoints

### 1. Lấy thông tin XP của user
```
GET /api/xp/user/:userId
```
Response:
```json
{
  "user_id": 1,
  "xp_points": 350,
  "level": 2,
  "xp_for_current_level": 150,
  "xp_for_next_level": 300,
  "progress_percentage": 50,
  "streak_days": 5,
  "last_activity_date": "2024-01-15T10:30:00Z"
}
```

### 2. Thêm XP cho user
```
POST /api/xp/user/:userId/award
Body: {
  "amount": 50,
  "source": "complete_lesson",
  "description": "Hoàn thành bài học JavaScript cơ bản",
  "reference_id": 123
}
```
Response:
```json
{
  "success": true,
  "message": "Chúc mừng! Bạn đã lên level 3!",
  "new_xp": 550,
  "new_level": 3,
  "leveled_up": true,
  "rewards": {
    "xp_gained": 50,
    "level_gained": 1
  }
}
```

### 3. Cập nhật streak
```
POST /api/xp/user/:userId/streak
```

### 4. Lấy thống kê XP
```
GET /api/xp/user/:userId/stats
```
Response:
```json
{
  "user_id": 1,
  "xp_points": 550,
  "level": 3,
  "xp_for_current_level": 50,
  "xp_for_next_level": 400,
  "progress_percentage": 12,
  "streak_days": 5,
  "rank": 15,
  "total_users": 1000,
  "days_since_joined": 30,
  "avg_xp_per_day": 18
}
```

### 5. Lấy bảng xếp hạng
```
GET /api/xp/leaderboard?page=1&limit=10
```

### 6. Lấy rank của user
```
GET /api/xp/user/:userId/rank
```

## Cách sử dụng trong code

### Import XpService
```typescript
import { XpService } from '../gamification/xp/xp.service.js';

constructor(private readonly xpService: XpService) {}
```

### Thêm XP khi user hoàn thành bài học
```typescript
await this.xpService.awardXp(userId, {
  amount: 50,
  source: 'complete_lesson',
  description: 'Hoàn thành bài học',
  reference_id: lessonId,
});
```

### Cập nhật streak khi user đăng nhập
```typescript
await this.xpService.updateStreak(userId);
```

## Nguồn XP phổ biến

| Hành động | XP | Source |
|-----------|-----|--------|
| Hoàn thành bài học | 50 | complete_lesson |
| Hoàn thành bài tập | 30 | complete_practice |
| Đạt điểm cao trong exam | 100 | pass_exam |
| Hoàn thành khóa học | 500 | complete_course |
| Đăng nhập hàng ngày | 10 | daily_login |
| Streak 7 ngày | 100 | weekly_streak |
| Mở khóa achievement | 50-200 | unlock_achievement |

## Lưu ý
- XP chỉ tăng, không giảm
- Level được tính tự động từ tổng XP
- Streak được reset nếu user không hoạt động trong 1 ngày
- Tất cả dữ liệu được lưu trực tiếp trong bảng `users`, không cần bảng phụ

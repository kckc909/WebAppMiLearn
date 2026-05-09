# Phân tích các đối tượng cần merge và tối ưu database
**Database thực tế: 42 bảng → Cần giảm xuống 24 bảng**

## 1. Phân tích chi tiết các bảng trùng lặp

### 1.1. Badge vs Achievement (TRÙNG LẶP 100%)
**Badge (dòng 468-478):**
```sql
id, name, description, icon_url, required_points, achievement_type
```

**Achievement (dòng 565-584):**
```sql
id, name, description, icon_url, category, rarity, xp_reward, condition_type, condition_target, condition_data, is_active
```

**Quyết định:** **Bỏ Badge, giữ Achievement**
- Achievement có nhiều trường hơn (category, rarity, condition_data)
- Achievement có logic điều kiện phức tạp hơn
- Badge chỉ là subset của Achievement

### 1.2. UserBadge vs UserAchievement (TRÙNG LẶP 100%)
**UserBadge (dòng 480-491):**
```sql
id, user_id, badge_id, unlocked_at
```

**UserAchievement (dòng 586-603):**
```sql
id, user_id, achievement_id, progress, is_unlocked, unlocked_at, created_at, updated_at
```

**Quyết định:** **Bỏ UserBadge, giữ UserAchievement**
- UserAchievement có progress tracking
- UserAchievement có tracking created_at, updated_at

### 1.3. PointLog vs XpTransaction (TRÙNG LẶP 80%)
**PointLog (dòng 493-504):**
```sql
id, user_id, points_changed, action_type, description, created_at
```

**XpTransaction (dòng 537-551):**
```sql
id, user_id, xp_amount, source_type, source_id, description, created_at
```

**Quyết định:** **Hợp nhất → PointLog với thêm point_type**
```sql
ALTER TABLE point_logs ADD COLUMN point_type VARCHAR(20) DEFAULT 'general';
-- Values: 'xp', 'achievement', 'course_complete', 'daily_goal'
```

### 1.4. UserXpProgress + UserStreak (CÓ THỂ GỘP)
**UserXpProgress (dòng 517-535):**
```sql
id, user_id, current_xp, current_level, total_xp_earned, daily_xp, weekly_xp, monthly_xp, streak_days, longest_streak, last_activity_date
```

**UserStreak (dòng 506-515):**
```sql
id, user_id, current_streak, longest_streak, last_activity_date
```

**Quyết định:** **Chuyển vào User table**
```sql
ALTER TABLE users ADD COLUMN xp_points INT DEFAULT 0;
ALTER TABLE users ADD COLUMN level INT DEFAULT 1;
ALTER TABLE users ADD COLUMN streak_days INT DEFAULT 0;
ALTER TABLE users ADD COLUMN last_activity_date DATETIME;
```

### 1.5. DailyGoalTemplate + UserDailyGoal (PHỨC TẠP)
**DailyGoalTemplate (dòng 605-620):** Template cho mục tiêu
**UserDailyGoal (dòng 622-642):** Mục tiêu user thực tế

**Quyết định:** **Đơn giản hóa thành UserGoals**
```sql
CREATE TABLE user_goals (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  goal_type VARCHAR(50) NOT NULL,
  target_value INT NOT NULL,
  current_progress INT DEFAULT 0,
  is_completed BOOLEAN DEFAULT FALSE,
  goal_date DATE NOT NULL,
  created_at DATETIME DEFAULT NOW()
);
```

### 1.6. Wallet vs WalletTransaction (CÓ THỂ TỐI Ưu)
**Wallet (dòng 339-348):** Chỉ có balance
**WalletTransaction (dòng 350-361):** Log giao dịch

**Quyết định:** **Chuyển balance vào User, giữ WalletTransaction**
```sql
ALTER TABLE users ADD COLUMN wallet_balance DECIMAL(10,2) DEFAULT 0.00;
-- Đổi tên WalletTransaction → PointLog (đã hợp nhất ở trên)
```

## 2. Các bảng cần loại bỏ hoàn toàn

### 2.1. LeaderboardCache + LeaderboardHistory
**Vấn đề:** Dùng cache table thay vì view/query động
**Giải pháp:** **Xóa cả hai, tạo view khi cần**
```sql
CREATE VIEW current_leaderboard AS
SELECT user_id, xp_points as score, 
       RANK() OVER (ORDER BY xp_points DESC) as rank_position
FROM users WHERE role = 'STUDENT';
```

### 2.2. LevelRequirement
**Vấn đề:** Có thể tính động trong code
**Giải pháp:** **Xóa, tính level trong application logic**

### 2.3. LearningPath (AI feature)
**Vấn đề:** Tính năng AI phức tạp, không cần thiết cho core
**Giải pháp:** **Xóa hoàn toàn**

### 2.4. LessonQna + QnaReply
**Vấn đề:** Có thể dùng Notification thay thế
**Giải pháp:** **Xóa, dùng Notification với category 'qna'**

### 2.5. CourseReviewLog
**Vấn đề:** Log thừa, có thể dùng audit trail chung
**Giải pháp:** **Xóa, tạo audit log table chung nếu cần**

### 2.6. MembershipPlan + UserMembership
**Vấn đề:** E-commerce phức tạp, không cần thiết
**Giải pháp:** **Xóa, đơn giản hóa thành Coupon**

## 3. Bảng QuizAttempt đã tồn tại (KHÔNG CẦN MERGE)
**QuizAttempt (dòng 691-715):** Đã có đầy đủ functionality
```sql
id, quiz_id, quiz_type, user_id, lesson_id, score, passed, time_spent, 
started_at, submitted_at, answers, code, language, test_results, feedback
```

**Quyết định:** **Giữ nguyên**, không cần merge từ ExamSubmission

## 4. Cấu trúc database tối ưu cuối cùng

### 4.1. Các bảng giữ lại (24 bảng)

**A. Core System (15 bảng):**
1. `users` (đã thêm xp_points, level, streak_days, wallet_balance)
2. `user_profiles`
3. `instructor_verifications`
4. `email_verifications`
5. `course_categories`
6. `courses`
7. `sections`
8. `lessons`
9. `course_enrollments`
10. `lesson_progress`
11. `exams`
12. `questions`
13. `quiz_attempts` (đã tồn tại)
14. `course_reviews`
15. `certificates`

**B. E-commerce Simple (4 bảng):**
16. `invoices`
17. `invoice_details`
18. `carts`
19. `cart_items`
20. `coupons`

**C. Achievement System (2 bảng):**
21. `achievements` (hợp nhất từ Badge)
22. `user_achievements` (hợp nhất từ UserBadge)

**D. Simple Gamification (2 bảng):**
23. `user_goals` (đơn giản hóa từ DailyGoalTemplate + UserDailyGoal)
24. `point_logs` (hợn nhất từ PointLog + XpTransaction)

**E. Communication (1 bảng):**
25. `notifications` (đã có category)

### 4.2. Các bảng loại bỏ (18 bảng):
- `badge`, `user_badge` → đã merge vào achievements
- `user_xp_progress`, `user_streak` → đã chuyển vào users
- `xp_transaction` → đã merge vào point_logs
- `daily_goal_template`, `user_daily_goal` → đã thành user_goals
- `leaderboard_cache`, `leaderboard_history` → xóa, dùng view
- `level_requirement` → xóa, tính trong code
- `learning_path` → xóa (AI feature)
- `lesson_qna`, `qna_reply` → xóa, dùng notifications
- `course_review_log` → xóa
- `wallet`, `wallet_transaction` → balance vào users
- `membership_plan`, `user_membership` → xóa

## 5. Migration Plan

### Phase 1: Merge các bảng trùng lặp
1. **Badge → Achievement**
   ```sql
   INSERT INTO achievements (name, description, icon_url, required_points, category)
   SELECT name, description, icon_url, required_points, achievement_type 
   FROM badges;
   DROP TABLE badges;
   ```

2. **UserBadge → UserAchievement**
   ```sql
   INSERT INTO user_achievements (user_id, achievement_id, progress, is_unlocked, unlocked_at)
   SELECT user_id, badge_id, 100, true, unlocked_at FROM user_badges;
   DROP TABLE user_badges;
   ```

3. **XpTransaction → PointLog**
   ```sql
   ALTER TABLE point_logs ADD COLUMN point_type VARCHAR(20) DEFAULT 'xp';
   INSERT INTO point_logs (user_id, points_changed, action_type, description, point_type)
   SELECT user_id, xp_amount, source_type, description, 'xp' FROM xp_transactions;
   DROP TABLE xp_transactions;
   ```

### Phase 2: Chuyển dữ liệu vào User
```sql
ALTER TABLE users ADD COLUMN xp_points INT DEFAULT 0;
ALTER TABLE users ADD COLUMN level INT DEFAULT 1;
ALTER TABLE users ADD COLUMN streak_days INT DEFAULT 0;
ALTER TABLE users ADD COLUMN wallet_balance DECIMAL(10,2) DEFAULT 0.00;

UPDATE users u SET xp_points = (
  SELECT COALESCE(current_xp, 0) FROM user_xp_progress xp WHERE xp.user_id = u.id
);
UPDATE users u SET level = (
  SELECT COALESCE(current_level, 1) FROM user_xp_progress xp WHERE xp.user_id = u.id
);
UPDATE users u SET streak_days = (
  SELECT COALESCE(current_streak, 0) FROM user_streak s WHERE s.user_id = u.id
);
UPDATE users u SET wallet_balance = (
  SELECT COALESCE(balance, 0) FROM wallets w WHERE w.user_id = u.id
);
```

### Phase 3: Xóa các bảng không cần thiết
```sql
DROP TABLE user_xp_progress;
DROP TABLE user_streak;
DROP TABLE wallets;
DROP TABLE leaderboards_cache;
DROP TABLE leaderboards_history;
DROP TABLE level_requirements;
DROP TABLE learning_paths;
DROP TABLE lesson_qna;
DROP TABLE qna_reply;
DROP TABLE course_review_log;
DROP TABLE membership_plans;
DROP TABLE user_memberships;
```

## 6. Kết quả cuối cùng

**Từ 42 bảng → 24 bảng (giảm 43%)**

**Lợi ích:**
- Database gọn gàng hơn 43%
- Query đơn giản hơn
- Performance tốt hơn
- Dễ bảo trì hơn
- Giảm storage cost

**Tính năng giữ nguyên:**
- Tất cả core functionality
- Achievement system (đơn giản hóa)
- Point tracking (đơn giản hóa)
- E-commerce cơ bản
```sql
-- Bảng mới hợp nhất
CREATE TABLE quiz_attempts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  quiz_id INT NOT NULL,           -- ID của bài kiểm tra (Exam hoặc Lesson)
  user_id INT NOT NULL,
  answers JSON,                    -- Câu trả lời
  score DECIMAL(5,2),
  passed BOOLEAN DEFAULT FALSE,
  time_spent INT DEFAULT 0,
  started_at DATETIME,
  submitted_at DATETIME DEFAULT NOW(),
  feedback TEXT,
  quiz_type VARCHAR(20) DEFAULT 'LESSON', -- 'LESSON' hoặc 'EXAM'
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### 1.2. Notification vs User Announcements
**Vấn đề:** Cả hai đều là thông báo cho người dùng
- `Notification`: Thông báo hệ thống chung
- `User Announcements`: Thông báo riêng cho user

**Giải pháp:** Gộp vào `Notification` với trường `category`
```sql
-- Thêm trường category để phân loại
ALTER TABLE notifications ADD COLUMN category VARCHAR(50) DEFAULT 'general';
-- Values: 'system', 'course', 'announcement', 'social', 'transaction'
```

### 1.3. Badge vs Achievement vs User Badge vs User Achievement
**Vấn đề:** Quá nhiều bảng cho cùng mục đích thành tựa/huy hiệu
- `Badge`: Định nghĩa huy hiệu
- `Achievement`: Định nghĩa thành tựa  
- `UserBadge`: Huy hiệu user đã đạt
- `UserAchievement`: Thành tựa user đã đạt

**Giải pháp:** Gộp thành 2 bảng duy nhất
```sql
-- Bảng định nghĩa thành tựa/huy hiệu
CREATE TABLE achievements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  description TEXT,
  icon_url VARCHAR(255),
  type VARCHAR(20) DEFAULT 'badge', -- 'badge' hoặc 'achievement'
  required_points INT DEFAULT 0,
  condition_type VARCHAR(50),
  condition_target INT,
  condition_data JSON,
  is_active BOOLEAN DEFAULT TRUE
);

-- Bảng thành tựa của user
CREATE TABLE user_achievements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  achievement_id INT NOT NULL,
  unlocked_at DATETIME DEFAULT NOW(),
  progress INT DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (achievement_id) REFERENCES achievements(id)
);
```

### 1.4. Point Log vs XP Transaction
**Vấn đề:** Cả hai đều log điểm/thưởng cho user
- `PointLog`: Log điểm thông thường
- `XpTransaction`: Log điểm XP

**Giải pháp:** Gộp thành `PointLog` với trường `point_type`
```sql
ALTER TABLE point_logs ADD COLUMN point_type VARCHAR(20) DEFAULT 'general';
-- Values: 'xp', 'achievement', 'course_complete', 'daily_goal'
```

### 1.5. Wallet vs Wallet Transaction
**Vấn đề:** Có thể tối ưu bằng cách thêm balance trực tiếp vào User
**Giải pháp:** Thêm balance vào User và giữ WalletTransaction
```sql
ALTER TABLE users ADD COLUMN wallet_balance DECIMAL(10,2) DEFAULT 0.00;
-- Có thể bỏ bảng Wallet riêng biệt
```

## 2. Các đối tượng gamification có thể loại bỏ

### 2.1. Hệ thống XP phức tạp
**Các bảng liên quan:**
- `UserXpProgress`
- `XpTransaction` 
- `LevelRequirement`

**Giải pháp:** Đơn giản hóa thành 1 trường trong User
```sql
ALTER TABLE users ADD COLUMN xp_points INT DEFAULT 0;
ALTER TABLE users ADD COLUMN level INT DEFAULT 1;
-- Bỏ các bảng XP phức tạp
```

### 2.2. Daily Goals & Streaks
**Các bảng:**
- `DailyGoalTemplate`, `UserDailyGoal`
- `UserStreak`

**Giải pháp:** Gộp thành 1 bảng `UserGoals`
```sql
CREATE TABLE user_goals (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  goal_type VARCHAR(50), -- 'daily', 'streak', 'weekly'
  target_value INT,
  current_progress INT DEFAULT 0,
  is_completed BOOLEAN DEFAULT FALSE,
  goal_date DATE,
  created_at DATETIME DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### 2.3. Leaderboard phức tạp
**Các bảng:**
- `LeaderboardCache`
- `LeaderboardHistory`

**Giải pháp:** Tạo view hoặc query động thay vì cache table
```sql
-- View cho bảng xếp hạng hiện tại
CREATE VIEW current_leaderboard AS
SELECT 
  user_id,
  'xp' as category,
  xp_points as score,
  RANK() OVER (ORDER BY xp_points DESC) as rank_position
FROM users 
WHERE role = 'STUDENT';
```

## 3. Cấu trúc database tối ưu cuối cùng

### 3.1. Các bảng core giữ lại

**A. User Management (5 bảng)**
1. `users` - Thông tin user chính
2. `user_profiles` - Hồ sơ chi tiết  
3. `instructor_verifications` - Xác thực giảng viên
4. `email_verifications` - Xác thực email
5. `notifications` - Thông báo (đã hợp nhất)

**B. Course Management (6 bảng)**
6. `course_categories` - Danh mục khóa học
7. `courses` - Khóa học
8. `sections` - Chương/bài học trong khóa học
9. `lessons` - Bài học chi tiết
10. `course_enrollments` - Đăng ký khóa học
11. `lesson_progress` - Tiến độ học bài

**C. Assessment System (4 bảng)**
12. `exams` - Bài kiểm tra
13. `questions` - Câu hỏi
14. `quiz_attempts` - Kết quả làm bài (đã hợp nhất)
15. `course_reviews` - Đánh giá khóa học

**D. E-commerce (4 bảng)**
16. `invoices` - Hóa đơn
17. `invoice_details` - Chi tiết hóa đơn
18. `carts` - Giỏ hàng
19. `cart_items` - Mặt hàng trong giỏ

**E. Certificates & Achievements (3 bảng)**
20. `certificates` - Chứng chỉ
21. `achievements` - Thành tựa/huy hiệu (đã hợp nhất)
22. `user_achievements` - Thành tựa của user

**F. Simple Gamification (2 bảng)**
23. `user_goals` - Mục tiêu user (đã hợp nhất)  
24. `point_logs` - Log điểm (đã hợp nhất)

### 3.2. Tổng cộng: 24 bảng (giảm từ 33 bảng)

## 4. Lợi ích của việc tối ưu

### 4.1. Giảm độ phức tạp
- **Từ 33 bảng xuống 24 bảng** (giảm 27%)
- Loại bỏ các quan hệ phức tạp
- Đơn giản hóa logic nghiệp vụ

### 4.2. Tăng performance
- Ít table joins hơn
- Query đơn giản hơn
- Index hiệu quả hơn

### 4.3. Dễ bảo trì
- Developer dễ hiểu cấu trúc
- Ít lỗi do logic phức tạp
- Dễ mở rộng sau này

### 4.4. Giảm storage
- Ít dữ liệu trùng lặp
- Tối ưu disk space
- Backup nhanh hơn

## 5. Migration plan

### 5.1. Phase 1: Hợp nhất các bảng trùng lặp
1. Merge ExamSubmission + ExamAttempt → QuizAttempts
2. Merge Badge + Achievement → Achievements  
3. Merge UserBadge + UserAchievement → UserAchievements
4. Thêm category vào Notification

### 5.2. Phase 2: Loại bỏ gamification phức tạp
1. Di chuyển XP vào users table
2. Hợp nhất Daily Goals + Streaks → UserGoals
3. Xóa Leaderboard tables, tạo view

### 5.3. Phase 3: Tối ưu E-commerce
1. Thêm wallet_balance vào users
2. Giữ lại Invoice tables cho thanh toán

### 5.4. Phase 4: Testing & Deployment
1. Test migration script
2. Verify data integrity
3. Update application code
4. Deploy to production

## 6. Kết luận

Việc hợp nhất và tối ưu database sẽ mang lại:
- **Cấu trúc rõ ràng hơn**
- **Performance tốt hơn**  
- **Dễ bảo trì hơn**
- **Chi phí vận hành thấp hơn**

Database tối ưu cuối cùng sẽ có **24 bảng** so với **33 bảng hiện tại**, giảm **27% độ phức tạp** mà vẫn giữ đầy đủ tính năng cần thiết.

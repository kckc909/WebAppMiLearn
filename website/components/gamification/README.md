# Gamification Components

Hệ thống gamification components cho MiLearn platform.

## 📦 Components

### XP & Level System
- **XPProgressBar** - Thanh tiến trình XP với animation
- **LevelBadge** - Huy hiệu cấp độ (3 sizes: sm, md, lg)
- **XPNotification** - Toast notification khi nhận XP
- **LevelUpModal** - Modal celebration khi lên cấp
- **XPHistory** - Lịch sử giao dịch XP

### Achievement System
- **AchievementCard** - Card hiển thị từng achievement
- **AchievementGrid** - Grid với filters (category, status)
- **AchievementModal** - Modal chi tiết achievement
- **AchievementShare** - Share achievement lên social media

### Leaderboard System
- **LeaderboardTable** - Bảng xếp hạng với rank icons
- **LeaderboardFilters** - Filters (time, category)
- **LeaderboardRank** - Rank badge component
- **LeaderboardStats** - Personal stats dashboard

### Daily Goals & Streak
- **DailyGoals** - Mục tiêu hàng ngày với progress
- **StreakCalendar** - Calendar hiển thị chuỗi ngày học

## 🎯 Usage Examples

### XP Progress Bar
```tsx
import { XPProgressBar } from '@/components/gamification/XPProgressBar';

<XPProgressBar
  currentXP={1250}
  nextLevelXP={1500}
  currentLevel={5}
  showLabel={true}
/>
```

### Level Badge
```tsx
import { LevelBadge } from '@/components/gamification/LevelBadge';

<LevelBadge level={5} size="md" />
```

### Achievement Grid
```tsx
import { AchievementGrid } from '@/components/gamification/AchievementGrid';

<AchievementGrid
  achievements={achievements}
  onAchievementClick={(achievement) => {
    console.log('Clicked:', achievement);
  }}
/>
```

### Daily Goals
```tsx
import { DailyGoals } from '@/components/gamification/DailyGoals';

<DailyGoals
  goals={dailyGoals}
  onGoalClick={(goal) => {
    console.log('Goal clicked:', goal);
  }}
/>
```

### Leaderboard Table
```tsx
import { LeaderboardTable } from '@/components/gamification/LeaderboardTable';

<LeaderboardTable
  entries={leaderboardEntries}
  currentUserId={userId}
  onUserClick={(userId) => {
    console.log('User clicked:', userId);
  }}
/>
```

## 🔌 Backend Integration

Tất cả components hiện đang sử dụng mock data. Để tích hợp backend:

1. Tìm TODO comments trong code
2. Thay thế mock data bằng API calls
3. Update types nếu cần

### Example TODO Comment
```typescript
// TODO: Backend Integration - Fetch XP data from API
// Endpoint: GET /api/gamification/xp/:userId
// Response: { currentXP, currentLevel, nextLevelXP, totalXP }
const mockXPData = {
  currentXP: 1250,
  currentLevel: 5,
  nextLevelXP: 1500,
  totalXP: 3750
};
```

## 🎨 Styling

Components sử dụng Tailwind CSS với:
- Primary color: `bg-primary`, `text-primary`
- Gradient backgrounds
- Smooth animations
- Responsive design

## 📱 Responsive

Tất cả components đều responsive và hoạt động tốt trên:
- Desktop (1920px+)
- Tablet (768px - 1919px)
- Mobile (< 768px)

## 🧪 Testing

Xem demo page để test tất cả components:
```
/gamification-demo
```

## 📚 Documentation

Chi tiết implementation: `Docs/Gamification Implementation Summary.md`

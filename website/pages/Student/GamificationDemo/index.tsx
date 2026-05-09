import React, { useState } from 'react';
import { BookOpen, Clock, Target, Trophy, Flame, Star } from 'lucide-react';
import { XPProgressBar } from '../../../components/gamification/XPProgressBar';
import { LevelBadge } from '../../../components/gamification/LevelBadge';
import { XPNotification } from '../../../components/gamification/XPNotification';
import { LevelUpModal } from '../../../components/gamification/LevelUpModal';
import { XPHistory } from '../../../components/gamification/XPHistory';
import { AchievementCard } from '../../../components/gamification/AchievementCard';
import { AchievementGrid } from '../../../components/gamification/AchievementGrid';
import { AchievementModal } from '../../../components/gamification/AchievementModal';
import { LeaderboardTable } from '../../../components/gamification/LeaderboardTable';
import { LeaderboardFilters, TimeFilter, CategoryFilter } from '../../../components/gamification/LeaderboardFilters';
import { LeaderboardRank } from '../../../components/gamification/LeaderboardRank';
import { LeaderboardStats } from '../../../components/gamification/LeaderboardStats';
import { DailyGoals } from '../../../components/gamification/DailyGoals';
import { StreakCalendar } from '../../../components/gamification/StreakCalendar';

/**
 * GAMIFICATION DEMO PAGE
 * 
 * This page demonstrates all gamification components with mock data.
 * 
 * TODO: Backend Integration Points:
 * 1. XP System:
 *    - GET /api/gamification/xp/:userId - Fetch user XP data
 *    - POST /api/gamification/xp/award - Award XP to user
 * 
 * 2. Achievements:
 *    - GET /api/gamification/achievements/:userId - Fetch user achievements
 *    - POST /api/gamification/achievements/unlock - Unlock achievement
 * 
 * 3. Leaderboard:
 *    - GET /api/gamification/leaderboard - Fetch leaderboard data with filters
 * 
 * 4. Daily Goals:
 *    - GET /api/gamification/daily-goals/:userId - Fetch daily goals
 *    - PUT /api/gamification/daily-goals/:goalId/progress - Update goal progress
 * 
 * 5. Streak:
 *    - GET /api/gamification/streak/:userId - Fetch streak data
 *    - POST /api/gamification/streak/update - Update streak
 */

const GamificationDemo: React.FC = () => {
  const [showXPNotification, setShowXPNotification] = useState(false);
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState<any>(null);
  const [isAchievementModalOpen, setIsAchievementModalOpen] = useState(false);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('weekly');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('overall');

  // Mock Data
  const mockXPData = {
    currentXP: 1250,
    currentLevel: 5,
    nextLevelXP: 1500,
    totalXP: 3750
  };

  const mockXPHistory = [
    {
      id: 1,
      amount: 50,
      source: 'lesson_complete',
      description: 'Hoàn thành bài học: Introduction to React',
      timestamp: '2024-05-06T10:30:00Z'
    },
    {
      id: 2,
      amount: 100,
      source: 'achievement',
      description: 'Mở khóa thành tựu: Người mới bắt đầu',
      timestamp: '2024-05-05T15:20:00Z'
    },
    {
      id: 3,
      amount: 30,
      source: 'daily_goal',
      description: 'Hoàn thành mục tiêu hàng ngày',
      timestamp: '2024-05-05T09:00:00Z'
    }
  ];

  const mockAchievements = [
    {
      id: 1,
      title: 'Người mới bắt đầu',
      description: 'Hoàn thành khóa học đầu tiên',
      icon: '🎓',
      category: 'learning',
      xpReward: 100,
      isUnlocked: true,
      unlockedAt: '2024-01-15'
    },
    {
      id: 2,
      title: 'Chuỗi 7 ngày',
      description: 'Học liên tục 7 ngày',
      icon: '🔥',
      category: 'streak',
      xpReward: 150,
      isUnlocked: true,
      unlockedAt: '2024-02-01'
    },
    {
      id: 3,
      title: 'Bậc thầy',
      description: 'Hoàn thành 10 khóa học',
      icon: '👑',
      category: 'mastery',
      xpReward: 500,
      isUnlocked: false,
      progress: 3,
      maxProgress: 10
    },
    {
      id: 4,
      title: 'Người giúp đỡ',
      description: 'Trả lời 50 câu hỏi trong diễn đàn',
      icon: '🤝',
      category: 'engagement',
      xpReward: 200,
      isUnlocked: false,
      progress: 12,
      maxProgress: 50
    }
  ];

  const mockLeaderboardEntries = [
    {
      rank: 1,
      userId: 1,
      username: 'nguyenvana',
      fullName: 'Nguyễn Văn A',
      avatarUrl: null,
      xp: 5000,
      level: 10,
      previousRank: 2,
      coursesCompleted: 15,
      streakDays: 30
    },
    {
      rank: 2,
      userId: 2,
      username: 'tranthib',
      fullName: 'Trần Thị B',
      avatarUrl: null,
      xp: 4500,
      level: 9,
      previousRank: 1,
      coursesCompleted: 12,
      streakDays: 25
    },
    {
      rank: 3,
      userId: 3,
      username: 'levanc',
      fullName: 'Lê Văn C',
      avatarUrl: null,
      xp: 4000,
      level: 8,
      previousRank: 3,
      coursesCompleted: 10,
      streakDays: 20
    }
  ];

  const mockDailyGoals = [
    {
      id: '1',
      title: 'Hoàn thành 1 bài học',
      description: 'Học ít nhất 1 bài học hôm nay',
      progress: 1,
      target: 1,
      xpReward: 50,
      isCompleted: true,
      icon: <BookOpen className="w-5 h-5 text-primary" />
    },
    {
      id: '2',
      title: 'Học 30 phút',
      description: 'Dành 30 phút để học tập',
      progress: 15,
      target: 30,
      xpReward: 30,
      isCompleted: false,
      icon: <Clock className="w-5 h-5 text-purple-600" />
    },
    {
      id: '3',
      title: 'Hoàn thành 1 quiz',
      description: 'Làm và hoàn thành 1 bài quiz',
      progress: 0,
      target: 1,
      xpReward: 40,
      isCompleted: false,
      icon: <Target className="w-5 h-5 text-emerald-600" />
    }
  ];

  const mockStreakData = {
    currentStreak: 7,
    longestStreak: 15,
    totalDaysActive: 45,
    streakDays: Array.from({ length: 35 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (34 - i));
      const hasActivity = Math.random() > 0.3;
      return {
        date: date.toISOString(),
        hasActivity,
        xpEarned: hasActivity ? Math.floor(Math.random() * 200) + 50 : 0
      };
    })
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Gamification System Demo</h1>
        <p className="text-slate-600">
          Trang demo các component gamification với mock data. Tích hợp backend để sử dụng dữ liệu thực.
        </p>
      </div>

      {/* XP & Level System */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">XP & Level System</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold mb-4">Level Badges</h3>
            <div className="flex items-center gap-4">
              <LevelBadge level={1} size="sm" />
              <LevelBadge level={5} size="md" />
              <LevelBadge level={10} size="lg" />
            </div>
          </div>

          <div className="md:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-semibold mb-4">XP Progress Bar</h3>
            <XPProgressBar
              currentXP={mockXPData.currentXP}
              nextLevelXP={mockXPData.nextLevelXP}
              currentLevel={mockXPData.currentLevel}
              showLabel={true}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setShowXPNotification(true)}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover"
          >
            Show XP Notification
          </button>
          <button
            onClick={() => setShowLevelUpModal(true)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Show Level Up Modal
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold mb-4">XP History</h3>
          <XPHistory transactions={mockXPHistory} />
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Achievement System</h2>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <AchievementGrid
            achievements={mockAchievements}
            onAchievementClick={(achievement) => {
              setSelectedAchievement(achievement);
              setIsAchievementModalOpen(true);
            }}
          />
        </div>
      </section>

      {/* Leaderboard */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Leaderboard System</h2>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <LeaderboardFilters
            timeFilter={timeFilter}
            categoryFilter={categoryFilter}
            onTimeFilterChange={setTimeFilter}
            onCategoryFilterChange={setCategoryFilter}
          />
        </div>

        <LeaderboardStats
          currentRank={5}
          totalUsers={1000}
          xp={mockXPData.totalXP}
          level={mockXPData.currentLevel}
          coursesCompleted={8}
          streakDays={7}
        />

        <div className="flex gap-4 items-center">
          <LeaderboardRank rank={1} size="lg" showLabel />
          <LeaderboardRank rank={2} size="lg" showLabel />
          <LeaderboardRank rank={3} size="lg" showLabel />
          <LeaderboardRank rank={10} size="md" showLabel />
        </div>

        <LeaderboardTable
          entries={mockLeaderboardEntries}
          currentUserId={2}
          onUserClick={(userId) => {}}
        />
      </section>

      {/* Daily Goals & Streak */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Daily Goals & Streak</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DailyGoals
            goals={mockDailyGoals}
            onGoalClick={(goal) => {}}
          />

          <StreakCalendar
            currentStreak={mockStreakData.currentStreak}
            longestStreak={mockStreakData.longestStreak}
            streakDays={mockStreakData.streakDays}
            totalDaysActive={mockStreakData.totalDaysActive}
          />
        </div>
      </section>

      {/* Modals */}
      {showXPNotification && (
        <XPNotification
          xpAmount={50}
          source="lesson_complete"
          onClose={() => setShowXPNotification(false)}
        />
      )}

      <LevelUpModal
        isOpen={showLevelUpModal}
        newLevel={mockXPData.currentLevel + 1}
        xpEarned={mockXPData.totalXP}
        unlockedFeatures={['Truy cập khóa học nâng cao', 'Badge đặc biệt', 'Ưu đãi 10%']}
        onClose={() => setShowLevelUpModal(false)}
      />

      <AchievementModal
        achievement={selectedAchievement}
        isOpen={isAchievementModalOpen}
        onClose={() => {
          setIsAchievementModalOpen(false);
          setSelectedAchievement(null);
        }}
        onShare={(achievement) => {}}
      />
    </div>
  );
};

export default GamificationDemo;

import React, { useState } from 'react';
import { Trophy, Award, Star, Target, Loader2 } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { AchievementGrid } from '../../../components/gamification/AchievementGrid';
import { AchievementModal } from '../../../components/gamification/AchievementModal';
import { AchievementShare } from '../../../components/gamification/AchievementShare';
import { useUserAchievements, useAchievementStats } from '../../../hooks/useGamification';
import toast from 'react-hot-toast';

/**
 * ACHIEVEMENTS PAGE
 * 
 * Displays all available achievements with progress tracking.
 * 
 * TODO: Backend Integration Points:
 * 1. GET /api/gamification/achievements/:userId
 *    Response: {
 *      achievements: Achievement[],
 *      stats: {
 *        totalAchievements: number,
 *        unlockedCount: number,
 *        totalXPEarned: number,
 *        recentUnlocks: Achievement[]
 *      }
 *    }
 * 
 * 2. POST /api/gamification/achievements/share
 *    Body: { achievementId, platform }
 *    Response: { shareUrl: string }
 */

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
  isUnlocked: boolean;
  progress?: number;
  maxProgress?: number;
  unlockedAt?: string;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
}

const AchievementsPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Fetch achievements data from backend
  const { achievements, loading, error } = useUserAchievements();
  const { stats, loading: statsLoading } = useAchievementStats();

  // Calculate stats from real data
  const unlockedCount = stats?.unlockedCount || 0;
  const totalCount = stats?.totalCount || 0;
  const totalXPEarned = stats?.totalXPEarned || 0;
  const completionPercentage = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  const recentUnlocks = achievements
    .filter(a => a.isUnlocked && a.unlockedAt)
    .sort((a, b) => new Date(b.unlockedAt!).getTime() - new Date(a.unlockedAt!).getTime())
    .slice(0, 3);

  const handleAchievementClick = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setIsModalOpen(true);
  };

  const handleShare = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setIsShareModalOpen(true);
  };

  const getRarityColor = (rarity?: string) => {
    switch (rarity) {
      case 'common': return 'text-slate-600';
      case 'rare': return 'text-blue-600';
      case 'epic': return 'text-purple-600';
      case 'legendary': return 'text-amber-600';
      default: return 'text-slate-600';
    }
  };

  const getRarityBg = (rarity?: string) => {
    switch (rarity) {
      case 'common': return 'bg-slate-100';
      case 'rare': return 'bg-blue-100';
      case 'epic': return 'bg-purple-100';
      case 'legendary': return 'bg-amber-100';
      default: return 'bg-slate-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Thành tựu</h1>
        </div>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Mở khóa các thành tựu để nhận XP thưởng và khoe với bạn bè!
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Tổng thành tựu</p>
              <p className="text-2xl font-bold text-slate-900">{totalCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Đã mở khóa</p>
              <p className="text-2xl font-bold text-slate-900">{unlockedCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Tổng XP nhận</p>
              <p className="text-2xl font-bold text-slate-900">{totalXPEarned.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Hoàn thành</p>
              <p className="text-2xl font-bold text-slate-900">{completionPercentage}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Unlocks */}
      {recentUnlocks.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            Thành tựu mới mở khóa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentUnlocks.map(achievement => (
              <div
                key={achievement.id}
                onClick={() => handleAchievementClick(achievement)}
                className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{achievement.title}</h3>
                    <p className="text-xs text-slate-600">
                      {achievement.unlockedAt
                        ? new Date(achievement.unlockedAt).toLocaleDateString('vi-VN')
                        : 'Gần đây'}
                    </p>
                    <div className="flex items-center gap-1 text-amber-600 mt-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs font-bold">+{achievement.xpReward} XP</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievement Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-600 mb-2">Không thể tải thành tựu</p>
            <p className="text-sm text-slate-500">{error}</p>
          </div>
        ) : (
          <AchievementGrid
            useRealData={true}
            onAchievementClick={handleAchievementClick}
          />
        )}
      </div>

      {/* Rarity Legend */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-slate-900 mb-4">Độ hiếm</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-200 rounded"></div>
            <span className="text-sm text-slate-600">Phổ biến</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-200 rounded"></div>
            <span className="text-sm text-blue-600">Hiếm</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-200 rounded"></div>
            <span className="text-sm text-purple-600">Sử thi</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-200 rounded"></div>
            <span className="text-sm text-amber-600">Huyền thoại</span>
          </div>
        </div>
      </div>

      {/* Achievement Modal */}
      <AchievementModal
        achievement={selectedAchievement}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedAchievement(null);
        }}
        onShare={handleShare}
      />

      {/* Share Modal */}
      {isShareModalOpen && selectedAchievement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <AchievementShare
              achievement={selectedAchievement}
              onClose={() => {
                setIsShareModalOpen(false);
                setSelectedAchievement(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementsPage;

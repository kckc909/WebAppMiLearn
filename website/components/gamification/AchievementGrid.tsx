import React, { useState } from 'react';
import { AchievementCard } from './AchievementCard';
import { Filter, Loader2 } from 'lucide-react';
import { useUserAchievements } from '../../hooks/useGamification';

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
}

interface AchievementGridProps {
  achievements?: Achievement[];
  onAchievementClick?: (achievement: Achievement) => void;
  useRealData?: boolean; // If true, fetch from API; if false, use props
}

export const AchievementGrid: React.FC<AchievementGridProps> = ({
  achievements: propAchievements,
  onAchievementClick,
  useRealData = true
}) => {
  const { achievements: apiAchievements, loading, error } = useUserAchievements();
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Use real data if available and useRealData is true, otherwise use props
  const achievements = useRealData && apiAchievements ? apiAchievements : (propAchievements || []);

  if (useRealData && loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (useRealData && error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 mb-4">Không thể tải thành tựu</p>
        <p className="text-sm text-slate-500">{error}</p>
      </div>
    );
  }

  const categories = [
    { value: 'all', label: 'Tất cả' },
    { value: 'learning', label: 'Học tập' },
    { value: 'streak', label: 'Chuỗi ngày' },
    { value: 'engagement', label: 'Tương tác' },
    { value: 'mastery', label: 'Thành thạo' },
    { value: 'social', label: 'Cộng đồng' }
  ];

  const filteredAchievements = achievements.filter(achievement => {
    if (filter === 'unlocked' && !achievement.isUnlocked) return false;
    if (filter === 'locked' && achievement.isUnlocked) return false;
    if (categoryFilter !== 'all' && achievement.category !== categoryFilter) return false;
    return true;
  });

  const unlockedCount = achievements.filter(a => a.isUnlocked).length;
  const totalCount = achievements.length;

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Thành tựu</h2>
            <p className="text-slate-600">
              {unlockedCount} / {totalCount} đã mở khóa
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="all">Tất cả</option>
              <option value="unlocked">Đã mở khóa</option>
              <option value="locked">Chưa mở khóa</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setCategoryFilter(cat.value)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors
                ${categoryFilter === cat.value
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filteredAchievements.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-xl">
          <p className="text-slate-600">Không tìm thấy thành tựu nào</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAchievements.map(achievement => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              onClick={() => onAchievementClick?.(achievement)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AchievementGrid;

import React from 'react';
import { X, Trophy, Star, Share2 } from 'lucide-react';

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

interface AchievementModalProps {
  achievement: Achievement | null;
  isOpen: boolean;
  onClose: () => void;
  onShare?: (achievement: Achievement) => void;
}

export const AchievementModal: React.FC<AchievementModalProps> = ({
  achievement,
  isOpen,
  onClose,
  onShare
}) => {
  if (!isOpen || !achievement) return null;

  const categoryColors: Record<string, string> = {
    learning: 'from-blue-500 to-indigo-600',
    streak: 'from-orange-500 to-red-600',
    engagement: 'from-purple-500 to-pink-600',
    mastery: 'from-emerald-500 to-teal-600',
    social: 'from-amber-500 to-orange-600'
  };

  const gradientClass = categoryColors[achievement.category] || 'from-slate-500 to-slate-600';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
        <div className={`bg-gradient-to-r ${gradientClass} p-6 text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center text-center">
            <div className={`
              w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-4
              ${achievement.isUnlocked ? 'bg-white/20' : 'bg-black/20'}
            `}>
              {achievement.icon}
            </div>
            <h2 className="text-2xl font-bold mb-2">{achievement.title}</h2>
            <p className="text-white/90 text-sm">{achievement.description}</p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {achievement.isUnlocked ? (
            <>
              <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Đã mở khóa</p>
                    <p className="text-xs text-slate-500">
                      {achievement.unlockedAt
                        ? new Date(achievement.unlockedAt).toLocaleDateString('vi-VN')
                        : 'Gần đây'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-amber-600">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold">+{achievement.xpReward} XP</span>
                </div>
              </div>

              {onShare && (
                <button
                  onClick={() => onShare(achievement)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  Chia sẻ thành tựu
                </button>
              )}
            </>
          ) : (
            <>
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Tiến độ</span>
                  <span className="text-sm font-bold text-slate-900">
                    {achievement.progress || 0} / {achievement.maxProgress || 100}
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`bg-gradient-to-r ${gradientClass} h-2 rounded-full transition-all`}
                    style={{
                      width: `${((achievement.progress || 0) / (achievement.maxProgress || 100)) * 100}%`
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-amber-50 rounded-lg">
                <span className="text-sm text-slate-600">Phần thưởng</span>
                <div className="flex items-center gap-1 text-amber-600">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold">+{achievement.xpReward} XP</span>
                </div>
              </div>
            </>
          )}

          <button
            onClick={onClose}
            className="w-full px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default AchievementModal;

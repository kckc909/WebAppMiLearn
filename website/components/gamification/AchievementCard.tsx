import React from 'react';
import { Lock, Check, Trophy, Star, Target, Award, Flame, BookOpen } from 'lucide-react';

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

interface AchievementCardProps {
  achievement: Achievement;
  onClick?: () => void;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  onClick
}) => {
  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      trophy: Trophy,
      star: Star,
      target: Target,
      award: Award,
      flame: Flame,
      book: BookOpen
    };
    return icons[iconName] || Trophy;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      learning: 'from-blue-500 to-blue-600',
      streak: 'from-orange-500 to-red-600',
      engagement: 'from-purple-500 to-pink-600',
      mastery: 'from-green-500 to-emerald-600',
      social: 'from-indigo-500 to-purple-600'
    };
    return colors[category] || 'from-slate-500 to-slate-600';
  };

  const Icon = getIcon(achievement.icon);
  const colorClass = getCategoryColor(achievement.category);
  const progressPercentage = achievement.maxProgress
    ? ((achievement.progress || 0) / achievement.maxProgress) * 100
    : 0;

  return (
    <div
      onClick={onClick}
      className={`
        relative p-6 rounded-xl border-2 transition-all duration-300
        ${achievement.isUnlocked
          ? 'bg-white border-yellow-300 shadow-lg hover:shadow-xl cursor-pointer'
          : 'bg-slate-50 border-slate-200 opacity-60'
        }
        ${onClick ? 'hover:scale-105' : ''}
      `}
    >
      {achievement.isUnlocked && (
        <div className="absolute top-3 right-3">
          <div className="p-1 bg-green-500 rounded-full">
            <Check className="w-4 h-4 text-white" />
          </div>
        </div>
      )}

      <div className="flex flex-col items-center text-center">
        <div
          className={`
            relative w-20 h-20 rounded-full
            bg-gradient-to-br ${colorClass}
            flex items-center justify-center
            mb-4 shadow-lg
            ${achievement.isUnlocked ? '' : 'grayscale'}
          `}
        >
          {achievement.isUnlocked ? (
            <Icon className="w-10 h-10 text-white" />
          ) : (
            <Lock className="w-10 h-10 text-white" />
          )}
          
          {achievement.isUnlocked && (
            <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
          )}
        </div>

        <h3 className={`font-bold text-lg mb-2 ${
          achievement.isUnlocked ? 'text-slate-900' : 'text-slate-500'
        }`}>
          {achievement.title}
        </h3>

        <p className={`text-sm mb-3 ${
          achievement.isUnlocked ? 'text-slate-600' : 'text-slate-400'
        }`}>
          {achievement.description}
        </p>

        {!achievement.isUnlocked && achievement.maxProgress && (
          <div className="w-full mb-3">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Tiến độ</span>
              <span>{achievement.progress} / {achievement.maxProgress}</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${colorClass} transition-all duration-500`}
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        )}

        <div className={`
          inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold
          ${achievement.isUnlocked
            ? 'bg-yellow-100 text-yellow-700'
            : 'bg-slate-200 text-slate-500'
          }
        `}>
          <Trophy className="w-4 h-4" />
          <span>+{achievement.xpReward} XP</span>
        </div>

        {achievement.isUnlocked && achievement.unlockedAt && (
          <p className="text-xs text-slate-400 mt-2">
            Mở khóa {new Date(achievement.unlockedAt).toLocaleDateString('vi-VN')}
          </p>
        )}
      </div>
    </div>
  );
};

export default AchievementCard;

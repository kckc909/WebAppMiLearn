import React from 'react';
import { Crown, Star, Sparkles, Loader2 } from 'lucide-react';
import { useUserXP } from '../../hooks/useGamification';

interface LevelBadgeProps {
  level?: number;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTitle?: boolean;
  animated?: boolean;
  onClick?: () => void;
  useRealData?: boolean; // If true, fetch from API; if false, use props
}

export const LevelBadge: React.FC<LevelBadgeProps> = ({
  level: propLevel,
  title,
  size = 'md',
  showTitle = false,
  animated = true,
  onClick,
  useRealData = true
}) => {
  const { xpData, loading, error } = useUserXP();

  // Define size classes first
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6'
  };

  // Use real data if available and useRealData is true, otherwise use props
  const level = useRealData && xpData ? xpData.currentLevel : (propLevel || 1);

  if (useRealData && loading) {
    return (
      <div className={`${sizeClasses[size]} flex items-center justify-center`}>
        <Loader2 className={`${iconSizes[size]} animate-spin text-primary`} />
      </div>
    );
  }

  if (useRealData && error) {
    return (
      <div className={`${sizeClasses[size]} flex items-center justify-center bg-slate-200 rounded-full`}>
        <span className="text-xs text-slate-500">?</span>
      </div>
    );
  }

  const getLevelColor = (level: number) => {
    if (level >= 10) return 'from-purple-500 to-pink-500';
    if (level >= 7) return 'from-orange-500 to-red-500';
    if (level >= 5) return 'from-blue-500 to-indigo-500';
    if (level >= 3) return 'from-green-500 to-emerald-500';
    return 'from-slate-500 to-slate-600';
  };

  const getLevelIcon = (level: number) => {
    if (level >= 10) return Crown;
    if (level >= 5) return Star;
    return Sparkles;
  };

  const Icon = getLevelIcon(level);
  const colorClass = getLevelColor(level);

  return (
    <div 
      className={`inline-flex flex-col items-center gap-1 ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div
        className={`
          ${sizeClasses[size]}
          bg-gradient-to-br ${colorClass}
          rounded-full
          flex items-center justify-center
          text-white font-bold
          shadow-lg
          relative
          ${animated ? 'hover:scale-110 transition-transform duration-200' : ''}
        `}
      >
        <span className="relative z-10">{level}</span>
        <Icon className={`absolute top-1 right-1 ${iconSizes[size]} opacity-50`} />
        
        {animated && (
          <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
        )}
      </div>
      
      {showTitle && title && (
        <span className="text-xs font-medium text-slate-700">{title}</span>
      )}
    </div>
  );
};

export default LevelBadge;

import React from 'react';
import { Trophy, Medal, Award, Crown, Loader2 } from 'lucide-react';
import { useUserRank } from '../../hooks/useGamification';

interface LeaderboardRankProps {
  rank?: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  category?: string;
  timePeriod?: string;
  useRealData?: boolean; // If true, fetch from API; if false, use props
}

export const LeaderboardRank: React.FC<LeaderboardRankProps> = ({
  rank: propRank,
  size = 'md',
  showLabel = false,
  category,
  timePeriod,
  useRealData = true
}) => {
  const { rank: apiRank, loading, error } = useUserRank(category, timePeriod);

  // Define size classes first
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  // Use real data if available and useRealData is true, otherwise use props
  const rank = useRealData && apiRank ? apiRank.rank : (propRank || 0);

  if (useRealData && loading) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className={`${sizeClasses[size]} flex items-center justify-center`}>
          <Loader2 className={`${iconSizes[size]} animate-spin text-primary`} />
        </div>
      </div>
    );
  }

  if (useRealData && error) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className={`${sizeClasses[size]} bg-slate-200 rounded-full flex items-center justify-center`}>
          <span className="text-xs text-slate-500">?</span>
        </div>
      </div>
    );
  }

  if (!rank || rank === 0) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className={`${sizeClasses[size]} bg-slate-200 rounded-full flex items-center justify-center`}>
          <span className="text-xs text-slate-500">-</span>
        </div>
        {showLabel && (
          <span className="text-xs font-semibold text-slate-500">Chưa xếp hạng</span>
        )}
      </div>
    );
  }

  const getRankDisplay = () => {
    if (rank === 1) {
      return {
        icon: <Trophy className={`${iconSizes[size]} text-amber-500 fill-current`} />,
        bgClass: 'bg-gradient-to-br from-amber-400 to-amber-600',
        label: 'Hạng 1',
        borderClass: 'border-4 border-amber-300'
      };
    } else if (rank === 2) {
      return {
        icon: <Medal className={`${iconSizes[size]} text-slate-400 fill-current`} />,
        bgClass: 'bg-gradient-to-br from-slate-300 to-slate-500',
        label: 'Hạng 2',
        borderClass: 'border-4 border-slate-300'
      };
    } else if (rank === 3) {
      return {
        icon: <Medal className={`${iconSizes[size]} text-orange-600 fill-current`} />,
        bgClass: 'bg-gradient-to-br from-orange-400 to-orange-600',
        label: 'Hạng 3',
        borderClass: 'border-4 border-orange-300'
      };
    } else if (rank <= 10) {
      return {
        icon: <Award className={`${iconSizes[size]} text-blue-600`} />,
        bgClass: 'bg-gradient-to-br from-blue-400 to-blue-600',
        label: `Hạng ${rank}`,
        borderClass: 'border-2 border-blue-300'
      };
    } else {
      return {
        icon: <span className="font-bold text-white">#{rank}</span>,
        bgClass: 'bg-gradient-to-br from-slate-400 to-slate-600',
        label: `Hạng ${rank}`,
        borderClass: 'border-2 border-slate-300'
      };
    }
  };

  const display = getRankDisplay();

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`
          ${sizeClasses[size]} ${display.bgClass} ${display.borderClass}
          rounded-full flex items-center justify-center
          shadow-lg transform transition-transform hover:scale-110
        `}
      >
        {display.icon}
      </div>
      {showLabel && (
        <span className="text-xs font-semibold text-slate-700">
          {display.label}
        </span>
      )}
    </div>
  );
};

export default LeaderboardRank;

import React from 'react';
import { Zap, Loader2 } from 'lucide-react';
import { useUserXP } from '../../hooks/useGamification';

interface XPProgressBarProps {
  currentXP?: number;
  requiredXP?: number;
  currentLevel?: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  useRealData?: boolean; // If true, fetch from API; if false, use props
}

export const XPProgressBar: React.FC<XPProgressBarProps> = ({
  currentXP: propCurrentXP,
  requiredXP: propRequiredXP,
  currentLevel: propCurrentLevel,
  showLabel = true,
  size = 'md',
  animated = true,
  useRealData = true
}) => {
  const { xpData, loading, error } = useUserXP();

  // Use real data if available and useRealData is true, otherwise use props
  const currentXP = useRealData && xpData ? (xpData.currentXP ?? 0) : (propCurrentXP ?? 0);
  const requiredXP = useRealData && xpData ? (xpData.nextLevelXP ?? 100) : (propRequiredXP ?? 100);
  const currentLevel = useRealData && xpData ? (xpData.currentLevel ?? 1) : (propCurrentLevel ?? 1);

  if (useRealData && loading) {
    return (
      <div className="w-full flex items-center justify-center py-4">
        <Loader2 className="w-5 h-5 animate-spin text-primary" />
      </div>
    );
  }

  if (useRealData && error) {
    return (
      <div className="w-full text-center py-2">
        <p className="text-xs text-red-500">Không thể tải dữ liệu XP</p>
      </div>
    );
  }

  const progress = Math.min((currentXP / requiredXP) * 100, 100);
  
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className={`flex items-center justify-between mb-2 ${textSizeClasses[size]}`}>
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <Zap className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span>Level {currentLevel}</span>
          </div>
          <span className="text-slate-600">
            {currentXP.toLocaleString()} / {requiredXP.toLocaleString()} XP
          </span>
        </div>
      )}
      
      <div className={`relative ${sizeClasses[size]} bg-slate-200 rounded-full overflow-hidden`}>
        <div
          className={`h-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 rounded-full transition-all duration-500 ease-out ${
            animated ? 'animate-pulse-slow' : ''
          }`}
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
};

export default XPProgressBar;

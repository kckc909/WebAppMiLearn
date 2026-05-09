import React, { useEffect, useState } from 'react';
import { Trophy, X, Star, Sparkles } from 'lucide-react';

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
}

interface AchievementUnlockNotificationProps {
  achievement: Achievement;
  onClose?: () => void;
  duration?: number;
}

export const AchievementUnlockNotification: React.FC<AchievementUnlockNotificationProps> = ({
  achievement,
  onClose,
  duration = 5000
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const categoryColors: Record<string, string> = {
    learning: 'from-blue-500 to-indigo-600',
    streak: 'from-orange-500 to-red-600',
    engagement: 'from-purple-500 to-pink-600',
    mastery: 'from-emerald-500 to-teal-600',
    social: 'from-amber-500 to-orange-600'
  };

  const gradientClass = categoryColors[achievement.category] || 'from-slate-500 to-slate-600';

  return (
    <div
      className={`
        fixed top-20 right-4 z-50
        max-w-md w-full
        transform transition-all duration-500
        ${isAnimating ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-full opacity-0 scale-95'}
      `}
    >
      <div className={`
        bg-gradient-to-r ${gradientClass}
        text-white
        rounded-2xl
        shadow-2xl
        overflow-hidden
        relative
      `}>
        {/* Sparkle animation background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full">
            {[...Array(20)].map((_, i) => (
              <Sparkles
                key={i}
                className="absolute animate-ping"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                  opacity: 0.3,
                  width: '12px',
                  height: '12px'
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative p-6">
          <button
            onClick={() => {
              setIsVisible(false);
              onClose?.();
            }}
            className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4">
            {/* Achievement Icon */}
            <div className="relative">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl animate-bounce">
                {achievement.icon}
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
                <Trophy className="w-5 h-5 text-yellow-900" />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 pt-1">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5" />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  Thành tựu mới!
                </span>
              </div>
              
              <h3 className="text-xl font-bold mb-1">
                {achievement.title}
              </h3>
              
              <p className="text-sm text-white/90 mb-3">
                {achievement.description}
              </p>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold">+{achievement.xpReward} XP</span>
                </div>
                
                <div className="text-xs text-white/80 uppercase tracking-wider">
                  {achievement.category}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-white/20">
          <div 
            className="h-full bg-white transition-all"
            style={{
              width: '100%',
              animation: `shrink ${duration}ms linear forwards`
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};

export default AchievementUnlockNotification;

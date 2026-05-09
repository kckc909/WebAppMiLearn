import React, { useEffect, useState } from 'react';
import { X, Crown, Star, Gift, Sparkles } from 'lucide-react';

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  newLevel: number;
  levelTitle: string;
  unlockedFeatures?: string[];
  xpEarned?: number;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  isOpen,
  onClose,
  newLevel,
  levelTitle,
  unlockedFeatures = [],
  xpEarned = 0
}) => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>
          ))}
        </div>
      )}

      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-slate-600" />
        </button>

        <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-4 shadow-xl animate-bounce">
              <Crown className="w-12 h-12 text-yellow-500" />
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-2">
              Thăng cấp!
            </h2>
            
            <div className="text-white/90 text-lg mb-2">
              Bạn đã đạt
            </div>
            
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <Star className="w-6 h-6 text-white fill-white" />
              <span className="text-2xl font-bold text-white">
                Level {newLevel}
              </span>
            </div>
            
            <div className="text-xl font-semibold text-white mt-2">
              {levelTitle}
            </div>
          </div>
        </div>

        <div className="p-6">
          {xpEarned > 0 && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center gap-2 text-orange-700">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">+{xpEarned} XP Bonus</span>
              </div>
            </div>
          )}

          {unlockedFeatures.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-slate-700 font-semibold mb-3">
                <Gift className="w-5 h-5 text-primary" />
                <span>Tính năng mới mở khóa</span>
              </div>
              
              <ul className="space-y-2">
                {unlockedFeatures.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg"
                  >
                    <Star className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-primary to-indigo-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            Tiếp tục học tập
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelUpModal;

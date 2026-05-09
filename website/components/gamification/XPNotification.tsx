import React, { useEffect, useState } from 'react';
import { Zap, X } from 'lucide-react';

interface XPNotificationProps {
  xpAmount: number;
  message: string;
  onClose?: () => void;
  duration?: number;
}

export const XPNotification: React.FC<XPNotificationProps> = ({
  xpAmount,
  message,
  onClose,
  duration = 3000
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

  return (
    <div
      className={`
        fixed top-20 right-4 z-50
        bg-gradient-to-r from-yellow-400 to-orange-500
        text-white
        px-6 py-4
        rounded-xl
        shadow-2xl
        flex items-center gap-3
        min-w-[280px]
        transform transition-all duration-500
        ${isAnimating ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      <div className="relative">
        <Zap className="w-8 h-8 fill-white animate-bounce" />
        <div className="absolute inset-0 animate-ping">
          <Zap className="w-8 h-8 fill-white opacity-50" />
        </div>
      </div>
      
      <div className="flex-1">
        <div className="font-bold text-lg">+{xpAmount} XP</div>
        <div className="text-sm text-white/90">{message}</div>
      </div>

      <button
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        className="p-1 hover:bg-white/20 rounded-lg transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default XPNotification;

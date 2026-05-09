import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { XPNotification } from '../components/gamification/XPNotification';
import { AchievementUnlockNotification } from '../components/gamification/AchievementUnlockNotification';
import { LevelUpModal } from '../components/gamification/LevelUpModal';

interface XPNotificationData {
  xpAmount: number;
  message: string;
}

interface AchievementData {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
}

interface LevelUpData {
  newLevel: number;
  levelTitle: string;
  unlockedFeatures?: string[];
  xpEarned?: number;
}

interface GamificationContextType {
  showXPNotification: (data: XPNotificationData) => void;
  showAchievementUnlock: (achievement: AchievementData) => void;
  showLevelUp: (data: LevelUpData) => void;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export const GamificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [xpNotification, setXpNotification] = useState<XPNotificationData | null>(null);
  const [achievementNotification, setAchievementNotification] = useState<AchievementData | null>(null);
  const [levelUpData, setLevelUpData] = useState<LevelUpData | null>(null);

  const showXPNotification = useCallback((data: XPNotificationData) => {
    setXpNotification(data);
    setTimeout(() => setXpNotification(null), 3000);
  }, []);

  const showAchievementUnlock = useCallback((achievement: AchievementData) => {
    setAchievementNotification(achievement);
    setTimeout(() => setAchievementNotification(null), 5000);
  }, []);

  const showLevelUp = useCallback((data: LevelUpData) => {
    setLevelUpData(data);
  }, []);

  return (
    <GamificationContext.Provider
      value={{
        showXPNotification,
        showAchievementUnlock,
        showLevelUp,
      }}
    >
      {children}

      {/* XP Notification */}
      {xpNotification && (
        <XPNotification
          xpAmount={xpNotification.xpAmount}
          message={xpNotification.message}
          onClose={() => setXpNotification(null)}
        />
      )}

      {/* Achievement Unlock Notification */}
      {achievementNotification && (
        <AchievementUnlockNotification
          achievement={achievementNotification}
          onClose={() => setAchievementNotification(null)}
        />
      )}

      {/* Level Up Modal */}
      {levelUpData && (
        <LevelUpModal
          isOpen={true}
          onClose={() => setLevelUpData(null)}
          newLevel={levelUpData.newLevel}
          levelTitle={levelUpData.levelTitle}
          unlockedFeatures={levelUpData.unlockedFeatures}
          xpEarned={levelUpData.xpEarned}
        />
      )}
    </GamificationContext.Provider>
  );
};

export const useGamificationNotifications = (): GamificationContextType => {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamificationNotifications must be used within a GamificationProvider');
  }
  return context;
};

export default GamificationContext;

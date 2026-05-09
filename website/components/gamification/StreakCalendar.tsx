import React from 'react';
import { Flame, Calendar, TrendingUp } from 'lucide-react';

interface StreakDay {
  date: string;
  hasActivity: boolean;
  xpEarned?: number;
}

interface StreakCalendarProps {
  currentStreak: number;
  longestStreak: number;
  streakDays: StreakDay[];
  totalDaysActive: number;
}

export const StreakCalendar: React.FC<StreakCalendarProps> = ({
  currentStreak,
  longestStreak,
  streakDays,
  totalDaysActive
}) => {
  const today = new Date();
  const daysOfWeek = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  const getIntensityClass = (xp?: number) => {
    if (!xp || xp === 0) return 'bg-slate-100';
    if (xp < 50) return 'bg-emerald-200';
    if (xp < 100) return 'bg-emerald-400';
    if (xp < 200) return 'bg-emerald-600';
    return 'bg-emerald-800';
  };

  const isToday = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
          <Flame className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Chuỗi học tập</h3>
          <p className="text-sm text-slate-600">Duy trì thói quen học mỗi ngày</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-200">
          <div className="flex items-center justify-center gap-1 mb-2">
            <Flame className="w-5 h-5 text-orange-600" />
            <p className="text-3xl font-bold text-orange-600">{currentStreak}</p>
          </div>
          <p className="text-xs font-medium text-slate-600">Chuỗi hiện tại</p>
        </div>

        <div className="text-center p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center justify-center gap-1 mb-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <p className="text-3xl font-bold text-primary">{longestStreak}</p>
          </div>
          <p className="text-xs font-medium text-slate-600">Kỷ lục</p>
        </div>

        <div className="text-center p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center justify-center gap-1 mb-2">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <p className="text-3xl font-bold text-emerald-600">{totalDaysActive}</p>
          </div>
          <p className="text-xs font-medium text-slate-600">Tổng ngày</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">Hoạt động 30 ngày gần đây</span>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Ít</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 bg-slate-100 rounded-sm"></div>
              <div className="w-3 h-3 bg-emerald-200 rounded-sm"></div>
              <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
              <div className="w-3 h-3 bg-emerald-600 rounded-sm"></div>
              <div className="w-3 h-3 bg-emerald-800 rounded-sm"></div>
            </div>
            <span>Nhiều</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {daysOfWeek.map((day, index) => (
            <div key={index} className="text-center text-xs font-medium text-slate-500">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {streakDays.slice(-35).map((day, index) => {
            const date = new Date(day.date);
            const dayOfWeek = date.getDay();
            
            return (
              <div
                key={index}
                className="aspect-square relative group"
                style={{ gridColumnStart: index === 0 ? dayOfWeek + 1 : undefined }}
              >
                <div
                  className={`
                    w-full h-full rounded-md transition-all
                    ${getIntensityClass(day.xpEarned)}
                    ${day.hasActivity ? 'ring-2 ring-emerald-500 ring-offset-1' : ''}
                    ${isToday(day.date) ? 'ring-2 ring-primary ring-offset-1' : ''}
                    hover:scale-110 cursor-pointer
                  `}
                  title={`${date.toLocaleDateString('vi-VN')}: ${day.xpEarned || 0} XP`}
                >
                  {isToday(day.date) && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>

                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                  {date.toLocaleDateString('vi-VN')}
                  <br />
                  {day.xpEarned || 0} XP
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {currentStreak >= 7 && (
        <div className="mt-4 p-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg text-white">
          <div className="flex items-center gap-3">
            <Flame className="w-8 h-8" />
            <div>
              <p className="font-bold">Tuyệt vời! 🔥</p>
              <p className="text-sm text-orange-100">
                Bạn đã duy trì chuỗi {currentStreak} ngày. Tiếp tục phát huy!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StreakCalendar;

import React from 'react';
import { TrendingUp, Award, BookOpen, Flame, Users } from 'lucide-react';

interface LeaderboardStatsProps {
  currentRank: number;
  totalUsers: number;
  xp: number;
  level: number;
  coursesCompleted: number;
  streakDays: number;
  percentile?: number;
}

export const LeaderboardStats: React.FC<LeaderboardStatsProps> = ({
  currentRank,
  totalUsers,
  xp,
  level,
  coursesCompleted,
  streakDays,
  percentile
}) => {
  const calculatePercentile = () => {
    if (percentile !== undefined) return percentile;
    return Math.round((1 - currentRank / totalUsers) * 100);
  };

  const stats = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      label: 'Hạng hiện tại',
      value: `#${currentRank}`,
      subValue: `Top ${calculatePercentile()}%`,
      color: 'blue'
    },
    {
      icon: <Award className="w-5 h-5" />,
      label: 'Cấp độ',
      value: level,
      subValue: `${xp.toLocaleString()} XP`,
      color: 'purple'
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      label: 'Khóa học',
      value: coursesCompleted,
      subValue: 'Đã hoàn thành',
      color: 'emerald'
    },
    {
      icon: <Flame className="w-5 h-5" />,
      label: 'Chuỗi ngày',
      value: streakDays,
      subValue: 'Ngày liên tiếp',
      color: 'orange'
    }
  ];

  const colorClasses: Record<string, { bg: string; text: string; icon: string }> = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-900', icon: 'text-blue-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-900', icon: 'text-purple-600' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-900', icon: 'text-emerald-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-900', icon: 'text-orange-600' }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Users className="w-5 h-5 text-slate-600" />
        <h3 className="text-lg font-bold text-slate-900">Thống kê của bạn</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const colors = colorClasses[stat.color];
          
          return (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center mb-3`}>
                <div className={colors.icon}>
                  {stat.icon}
                </div>
              </div>
              <p className={`text-2xl font-bold ${colors.text} mb-1`}>
                {stat.value}
              </p>
              <p className="text-xs font-medium text-slate-600 mb-1">
                {stat.label}
              </p>
              <p className="text-xs text-slate-500">
                {stat.subValue}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-lg border border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700">Vị trí của bạn</p>
            <p className="text-xs text-slate-600 mt-1">
              Bạn đang xếp hạng {currentRank} trong tổng số {totalUsers.toLocaleString()} học viên
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-primary">
              {calculatePercentile()}%
            </p>
            <p className="text-xs text-slate-600">Top học viên</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardStats;

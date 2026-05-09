import React from 'react';
import { Zap, TrendingUp, Award, Calendar, Loader2 } from 'lucide-react';
import { useUserXPStats } from '../../hooks/useGamification';

interface XPHistoryProps {
  useRealData?: boolean;
}

export const XPHistory: React.FC<XPHistoryProps> = ({
  useRealData = true
}) => {
  const { stats, loading, error } = useUserXPStats();

  if (useRealData && error) {
    return (
      <div className="text-center py-12">
        <Zap className="w-16 h-16 text-red-300 mx-auto mb-4" />
        <p className="text-red-600">Không thể tải thông tin XP</p>
        <p className="text-sm text-slate-500 mt-1">{error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg animate-pulse">
            <div className="w-10 h-10 bg-slate-200 rounded-lg" />
            <div className="flex-1">
              <div className="h-4 bg-slate-200 rounded w-3/4 mb-2" />
              <div className="h-3 bg-slate-200 rounded w-1/2" />
            </div>
            <div className="h-6 bg-slate-200 rounded w-16" />
          </div>
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <Zap className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-600">Chưa có dữ liệu XP</p>
      </div>
    );
  }

  const statCards = [
    {
      icon: Zap,
      label: 'Tổng XP',
      value: stats.xp_points?.toLocaleString() || '0',
      color: 'text-yellow-600 bg-yellow-50',
      description: `Level ${stats.level || 1}`,
    },
    {
      icon: TrendingUp,
      label: 'XP trung bình/ngày',
      value: stats.avg_xp_per_day?.toLocaleString() || '0',
      color: 'text-blue-600 bg-blue-50',
      description: `${stats.days_since_joined || 0} ngày tham gia`,
    },
    {
      icon: Award,
      label: 'Xếp hạng',
      value: `#${stats.rank || 0}`,
      color: 'text-purple-600 bg-purple-50',
      description: `Trong ${stats.total_users || 0} người`,
    },
    {
      icon: Calendar,
      label: 'Streak',
      value: `${stats.streak_days || 0} ngày`,
      color: 'text-orange-600 bg-orange-50',
      description: 'Hoạt động liên tục',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className={`p-3 rounded-lg ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>

              <div className="flex-1">
                <p className="text-sm text-slate-600 mb-1">{card.label}</p>
                <p className="text-2xl font-bold text-slate-900">{card.value}</p>
                <p className="text-xs text-slate-500 mt-1">{card.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress to next level */}
      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">
            Tiến độ lên Level {(stats.level || 1) + 1}
          </span>
          <span className="text-sm font-bold text-yellow-600">
            {stats.progress_percentage || 0}%
          </span>
        </div>
        <div className="w-full bg-white rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500 ease-out"
            style={{ width: `${stats.progress_percentage || 0}%` }}
          />
        </div>
        <p className="text-xs text-slate-600 mt-2">
          {stats.xp_for_current_level || 0} / {stats.xp_for_next_level || 0} XP
        </p>
      </div>

      {/* Info note */}
      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          💡 <strong>Mẹo:</strong> Hoàn thành bài học, bài tập và duy trì streak để nhận thêm XP!
        </p>
      </div>
    </div>
  );
};

export default XPHistory;

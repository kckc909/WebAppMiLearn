import React from 'react';
import { Calendar, Trophy, BookOpen, Flame, Award } from 'lucide-react';

export type TimeFilter = 'weekly' | 'monthly' | 'all-time';
export type CategoryFilter = 'overall' | 'course-mastery' | 'streak' | 'achievements';

interface LeaderboardFiltersProps {
  timeFilter: TimeFilter;
  categoryFilter: CategoryFilter;
  onTimeFilterChange: (filter: TimeFilter) => void;
  onCategoryFilterChange: (filter: CategoryFilter) => void;
}

export const LeaderboardFilters: React.FC<LeaderboardFiltersProps> = ({
  timeFilter,
  categoryFilter,
  onTimeFilterChange,
  onCategoryFilterChange
}) => {
  const timeFilters: { value: TimeFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'weekly', label: 'Tuần này', icon: <Calendar className="w-4 h-4" /> },
    { value: 'monthly', label: 'Tháng này', icon: <Calendar className="w-4 h-4" /> },
    { value: 'all-time', label: 'Mọi thời gian', icon: <Trophy className="w-4 h-4" /> }
  ];

  const categoryFilters: { value: CategoryFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'overall', label: 'Tổng XP', icon: <Trophy className="w-4 h-4" /> },
    { value: 'course-mastery', label: 'Hoàn thành khóa học', icon: <BookOpen className="w-4 h-4" /> },
    { value: 'streak', label: 'Chuỗi ngày học', icon: <Flame className="w-4 h-4" /> },
    { value: 'achievements', label: 'Thành tựu', icon: <Award className="w-4 h-4" /> }
  ];

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Thời gian
        </label>
        <div className="flex flex-wrap gap-2">
          {timeFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => onTimeFilterChange(filter.value)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${timeFilter === filter.value
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }
              `}
            >
              {filter.icon}
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Danh mục
        </label>
        <div className="flex flex-wrap gap-2">
          {categoryFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => onCategoryFilterChange(filter.value)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${categoryFilter === filter.value
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }
              `}
            >
              {filter.icon}
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeaderboardFilters;

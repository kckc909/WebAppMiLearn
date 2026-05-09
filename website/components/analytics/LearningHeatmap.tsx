import React from 'react';
import { Calendar } from 'lucide-react';

interface HeatmapDay {
  date: string;
  value: number; // 0-4 intensity level
  label?: string;
}

interface LearningHeatmapProps {
  data: HeatmapDay[];
  title?: string;
  weeks?: number;
}

export const LearningHeatmap: React.FC<LearningHeatmapProps> = ({
  data,
  title = 'Hoạt động học tập',
  weeks = 12
}) => {
  const daysOfWeek = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const totalDays = weeks * 7;
  
  // Pad data to fill the grid
  const paddedData = [...data];
  while (paddedData.length < totalDays) {
    paddedData.unshift({
      date: '',
      value: 0
    });
  }

  // Take only the last totalDays
  const displayData = paddedData.slice(-totalDays);

  // Group by weeks
  const weekData: HeatmapDay[][] = [];
  for (let i = 0; i < displayData.length; i += 7) {
    weekData.push(displayData.slice(i, i + 7));
  }

  const getIntensityClass = (value: number) => {
    if (value === 0) return 'bg-slate-100';
    if (value === 1) return 'bg-emerald-200';
    if (value === 2) return 'bg-emerald-400';
    if (value === 3) return 'bg-emerald-600';
    return 'bg-emerald-800';
  };

  const getIntensityLabel = (value: number) => {
    if (value === 0) return 'Không hoạt động';
    if (value === 1) return 'Ít hoạt động';
    if (value === 2) return 'Hoạt động vừa';
    if (value === 3) return 'Hoạt động nhiều';
    return 'Rất tích cực';
  };

  const totalActivity = data.reduce((sum, d) => sum + d.value, 0);
  const activeDays = data.filter(d => d.value > 0).length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-slate-900">{title}</h3>
        </div>
        
        <div className="text-sm text-slate-600">
          <span className="font-semibold text-slate-900">{activeDays}</span> ngày hoạt động
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto">
        <div className="inline-flex flex-col gap-1 min-w-full">
          {/* Day labels */}
          <div className="flex gap-1 mb-2">
            <div className="w-8" /> {/* Spacer for day labels */}
            {daysOfWeek.map((day, index) => (
              <div key={index} className="text-xs text-slate-500 text-center" style={{ width: '14px' }}>
                {day}
              </div>
            ))}
          </div>

          {/* Weeks */}
          {weekData.map((week, weekIndex) => (
            <div key={weekIndex} className="flex gap-1">
              {/* Week number */}
              <div className="w-8 text-xs text-slate-400 flex items-center">
                {weekIndex % 4 === 0 && `T${Math.floor(weekIndex / 4) + 1}`}
              </div>
              
              {/* Days */}
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className="group relative"
                >
                  <div
                    className={`
                      w-3.5 h-3.5 rounded-sm transition-all cursor-pointer
                      ${getIntensityClass(day.value)}
                      hover:ring-2 hover:ring-primary hover:ring-offset-1
                    `}
                    title={day.date ? `${day.date}: ${getIntensityLabel(day.value)}` : ''}
                  >
                    {/* Tooltip */}
                    {day.date && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                        {day.date}
                        <br />
                        {day.label || getIntensityLabel(day.value)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Ít</span>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`w-3 h-3 rounded-sm ${getIntensityClass(level)}`}
              />
            ))}
          </div>
          <span>Nhiều</span>
        </div>

        <div className="text-sm text-slate-600">
          Tổng: <span className="font-semibold text-slate-900">{totalActivity}</span> hoạt động
        </div>
      </div>
    </div>
  );
};

export default LearningHeatmap;
